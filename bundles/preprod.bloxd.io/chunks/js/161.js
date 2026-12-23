export const id = 161;
export const ids = [161, 292];
export const modules = {
  39356: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV
    });
    var kV = FV(76);
    const iV = 2e3,
      lV = 10;

    function fV(VV) {
      let {
        waiting: GV,
        store: FV,
        data: fV,
        arrived: KV,
        onArrived: yV,
        onGaveUp: IV
      } = VV;
      const dV = (0, kV.useRef)({
        arrived: KV,
        onArrived: yV,
        onGaveUp: IV
      });
      dV.current = {
        arrived: KV,
        onArrived: yV,
        onGaveUp: IV
      }, (0, kV.useEffect)((() => {
        GV && dV.current.arrived(fV) && dV.current.onArrived()
      }), [GV, fV]), (0, kV.useEffect)((() => {
        if (!GV) return;
        let VV, kV = !1,
          fV = 0;
        const KV = () => {
            VV = setTimeout((() => {
              yV()
            }), iV)
          },
          yV = async () => {
            fV++, await FV.refresh(), kV || dV.current.arrived(FV.getState().data) || (fV >= lV ? dV.current.onGaveUp() : KV())
          };
        return KV(), () => {
          kV = !0, clearTimeout(VV)
        }
      }), [GV, FV])
    }
  },
  39038: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      EverythingMenu: () => de
    });
    var kV = FV(76),
      iV = FV(89),
      lV = FV(1472),
      fV = FV(1223),
      KV = FV(4304),
      yV = FV(116),
      IV = FV(1565),
      dV = FV(2645),
      XV = FV(6966),
      MV = FV(1913),
      LV = FV(21),
      jV = FV(1422),
      RV = FV(1428),
      eV = FV(1966),
      gV = FV(481),
      YV = FV(472),
      wV = FV(862),
      oV = FV(39046),
      OV = FV(2603),
      tV = FV(5161),
      qV = FV(1909),
      AV = FV(36),
      TV = FV(6819);
    const cV = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function pV(VV) {
      return cV.has(VV) ? dV.gameBridge.lookup("bq", null) : null
    }

    function aV(VV) {
      if (!(0, YV.E)(LV.e.get("clientEscMenuOptions")[VV])) return LV.e.get("clientEscMenuOptions")[VV];
      const GV = pV(VV);
      return null !== GV ? GV[cV.get(VV)] : AV.j.getItem(VV)
    }

    function BV(VV, GV, FV) {
      return null !== FV && VV >= GV && FV > VV
    }

    function mV(VV) {
      let GV, FV = null;
      const kV = {
        own(kV) {
          const iV = function(VV, GV) {
            if ((0, YV.E)(AV.j.getItem(VV))) return null;
            const FV = "vertical" === cV.get(VV) ? 1 : 0;
            return (0, OV.d)((0, XV.d)()[FV], GV[FV], (0, oV.c)(GV)[FV])
          }(VV, kV);
          return void 0 !== GV && iV === GV || (FV = iV), FV
        },
        toSave(VV, FV, iV) {
          const lV = kV.own(iV);
          return GV = BV(VV, FV, lV) ? lV : VV, GV
        }
      };
      return kV
    }

    function DV(VV, GV, FV) {
      return kV => {
        const iV = GV.own(FV);
        return BV(kV, VV, iV) ? `\u2066${`${iV}\xa0\u2192\xa0${kV}`}\u2069` : String(kV)
      }
    }

    function CV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GV;
      if ("useTouchControls" === VV) return void(0, TV.b)(GV);
      VV in LV.e.get("clientEscMenuOptions") && LV.e.setClientEscMenuOptions({
        [VV]: GV
      });
      const kV = pV(VV);
      null !== kV && dV.gameBridge.send("setChunkAddDistance", {
        ...kV,
        [cV.get(VV)]: GV
      }), AV.j.setItem(VV, FV)
    }
    var UV = FV(940),
      JV = FV(1996);
    const EV = /party\s*voice/i;
    let uV = !1;

    function rV(VV) {
      return Object.keys(VV).some((VV => VV.startsWith("__reactFiber$")))
    }
    const ZV = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";

    function WV(VV) {
      var GV;
      return (null !== (GV = VV.textContent) && void 0 !== GV ? GV : "").replace(/\s+/g, " ").trim()
    }

    function vV(VV) {
      for (const GV of function(VV) {
          const GV = new Set;
          for (const FV of VV.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) GV.add(FV);
          for (const FV of [VV, ...VV.querySelectorAll(ZV)])
            for (const VV of FV.children) GV.add(VV);
          return [...GV]
        }(VV))
        if (!rV(GV) || !GV.matches(ZV) && EV.test(WV(GV))) return GV;
      return null
    }

    function SV(VV) {
      return VV.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const PV = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function HV(VV) {
      const GV = document.createTreeWalker(VV, NodeFilter.SHOW_TEXT, {
        acceptNode: VV => {
          var GV, FV;
          return PV.has(null !== (GV = null === (FV = VV.parentElement) || void 0 === FV ? void 0 : FV.tagName.toUpperCase()) && void 0 !== GV ? GV : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let lV = GV.nextNode(); null !== lV; lV = GV.nextNode()) {
        var FV;
        const VV = (null !== (FV = lV.textContent) && void 0 !== FV ? FV : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== VV) {
          var kV, iV;
          return (null !== (kV = null === (iV = VV.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === iV ? void 0 : iV[0]) && void 0 !== kV ? kV : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function nV(VV, GV) {
      const FV = SV(GV).slice(0, 40) || "blank";
      return `${(SV(VV.toLowerCase())||"none").slice(0,Math.max(23,UV.gb-1-FV.length))}:${FV}`.slice(0, UV.gb)
    }
    const xV = ["bug", "feedback"],
      sV = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      NV = ["idea", "balance", "like", "dislike", "other"],
      zV = {
        bug: sV,
        feedback: NV
      },
      bV = ["minor", "moderate", "urgent"];
    const hV = ["image/png", "image/jpeg", "image/webp"],
      QV = [...hV, "video/mp4", "video/webm"];
    const VG = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      GG = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var FG = FV(39050),
      kG = FV(453),
      iG = FV(1591),
      lG = FV(1572),
      fG = FV(1475);
    const KG = 1024 * Number.parseInt("32KB", 10),
      yG = ["recentErrors", "deviceLines"];

    function IG(VV) {
      var GV;
      return (new TextEncoder).encode(null !== (GV = JSON.stringify(VV)) && void 0 !== GV ? GV : "").length
    }

    function dG(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var VV, GV;
          const FV = null !== (VV = null === (GV = fG.userContextManager.peekCurrentUserContext()) || void 0 === GV ? void 0 : GV.getMetricsCookies()) && void 0 !== VV ? VV : null;
          return KG - (null === FV ? 4096 : IG(FV) + 512)
        }(),
        FV = VV;
      for (const kV of yG) {
        if (IG(FV) <= GV) break;
        const VV = {
          ...FV.context
        };
        delete VV[kV], FV = {
          ...FV,
          context: VV
        }
      }
      return FV
    }
    var XG = FV(479),
      MG = FV(786),
      LG = FV(2005),
      jG = FV(2366),
      RG = FV(7327),
      eG = FV(2517),
      gG = FV(1837),
      YG = FV(1274),
      wG = FV(1623),
      oG = FV(2415),
      OG = FV(1257),
      tG = FV(1841),
      qG = FV(1954);

    function AG(VV, GV) {
      const FV = 10 ** GV;
      return Math.round(VV * FV) / FV
    }

    function TG(VV, GV) {
      return `${AG(VV,1)}x${AG(GV,1)}`
    }

    function cG(VV, GV, FV, kV) {
      return `${TG(VV,GV)}+${AG(FV,1)}+${AG(kV,1)}`
    }

    function pG() {
      var VV, GV;
      const FV = [`inner ${TG(window.innerWidth,window.innerHeight)}`, `screen ${TG(window.screen.width,window.screen.height)}`],
        kV = window.visualViewport;
      kV && FV.push(`visual ${cG(kV.width,kV.height,kV.offsetLeft,kV.offsetTop)}@${AG(kV.scale,2)}`), FV.push(`dpr ${AG(window.devicePixelRatio,2)}`, "fullscreen " + ((0, qG.r)() ? "yes" : "no"));
      const iV = null === (VV = window.screen.orientation) || void 0 === VV ? void 0 : VV.type;
      iV && FV.push(`orientation ${iV}`);
      const lV = null !== (GV = document.getElementById("wasm-game-canvas")) && void 0 !== GV ? GV : document.getElementById("noa-canvas");
      if (lV) {
        const VV = lV.getBoundingClientRect(),
          GV = "hidden" === getComputedStyle(lV).visibility ? " hidden" : "";
        FV.push(`canvas ${cG(VV.width,VV.height,VV.left,VV.top)}${GV}`)
      } else FV.push("canvas none");
      return FV.join(" ")
    }
    let aG = null;
    var BG = FV(2484);
    async function mG(VV) {
      const GV = VG,
        kV = (0, YG.g)(),
        iV = {
          build: "" === kV ? String(XG.e) : `${XG.e}+${kV}`,
          client: eG.p.client,
          site: wV.siteUsed,
          userAgent: navigator.userAgent.slice(0, GV.userAgentLength),
          language: wG.f.get().getCurrentLanguageCode()
        },
        lV = (0, OG.peekVisitSessionId)();
      null !== lV && (iV.visitSessionId = lV);
      const fV = (0, LG.e)().route.slice(0, GV.routeLength);
      "" !== fV && (iV.route = fV), iV.viewport = function() {
        var VV;
        return null !== (VV = aG) && void 0 !== VV ? VV : pG()
      }().slice(0, GV.stringLength);
      const KV = (0, RG.f)();
      null !== KV && (iV.replayRecordingId = KV);
      const yV = jG.appBridge.appHello;
      if (yV) {
        iV.app = {
          platform: yV.platform
        };
        const VV = [yV.appVersion, "" === yV.build ? "" : `(${yV.build})`].filter(Boolean).join(" ");
        "" !== VV && (iV.app.version = VV.slice(0, GV.stringLength))
      }
      const IV = (0, tG.s)();
      null !== IV.renderBackend && (iV.renderBackend = IV.renderBackend.slice(0, GV.stringLength));
      const dV = (0, gG.b)();
      if (null !== dV.gameNameWithVariation) {
        iV.game = dV.gameNameWithVariation, null !== dV.lobbyName && (iV.lobby = (0, MG.B)(dV.lobbyName) ? String(dV.lobbyName) : "private");
        const VV = function(VV) {
          if (null !== VV) try {
            return new URL(VV).host || void 0
          } catch {
            return
          }
        }(dV.websocketUrl);
        void 0 !== VV && (iV.serverId = VV.slice(0, GV.stringLength)), null !== IV.fps && (iV.fps = Math.round(10 * IV.fps) / 10), null !== IV.pingMs && (iV.pingMs = Math.round(IV.pingMs))
      } else void 0 !== VV && "" !== VV && (iV.game = VV.slice(0, GV.stringLength));
      const XV = function() {
        const VV = VG.recentErrorFieldLength;
        return (0, BG.n)().slice(-VG.recentErrors).map((GV => {
          let {
            atMs: FV,
            kind: kV,
            code: iV,
            message: lV,
            fingerprint: fV
          } = GV;
          const KV = {
            atMs: Math.round(FV),
            kind: kV.slice(0, VV),
            code: iV.slice(0, VV),
            message: lV
          };
          return null !== fV && (KV.fingerprint = fV), KV
        }))
      }();
      XV.length > 0 && (iV.recentErrors = XV);
      const MV = await async function() {
        let VV;
        return await (0, oG.c)((async () => {
          const GV = await FV.e(38).then((() => FV(10476)));
          await (0, oG.c)(GV.clientHintsRead, 300), VV = GV.debugDeviceLines().slice(0, VG.deviceLines).map((VV => VV.slice(0, VG.deviceLineLength)))
        })().catch((VV => {
          console.warn("The player report's device lines didn't load", VV)
        })), 1500), VV
      }();
      return void 0 !== MV && (iV.deviceLines = MV), iV
    }
    var DG = FV(1828),
      CG = FV(1795);
    let UG = null,
      JG = null,
      EG = !1,
      uG = null,
      rG = 0;
    const ZG = new Set;

    function WG() {
      var VV;
      return !0 === (null !== (VV = UG) && void 0 !== VV ? VV : JG) && !EG
    }

    function vG() {
      for (const GV of [...ZG]) try {
        GV()
      } catch (VV) {
        console.warn("A player report listener threw", VV)
      }
    }

    function SG() {
      return null !== uG || null !== UG || performance.now() < rG || (uG = (0, CG.n)(DG.X).catch((VV => (console.warn("The player reports flag couldn't be read", VV), null))).then((VV => {
        uG = null;
        const GV = WG();
        var FV;
        null === VV || VV.tX ? (rG = performance.now() + 6e4, JG = null !== (FV = null === VV || void 0 === VV ? void 0 : VV.on) && void 0 !== FV ? FV : null) : UG = VV.on, WG() !== GV && vG()
      }))), WG()
    }

    function PG(VV) {
      const {
        maxAttachments: GV,
        contentTypes: FV
      } = function(VV) {
        return VV ? {
          maxAttachments: 2,
          contentTypes: hV
        } : {
          maxAttachments: 5,
          contentTypes: QV
        }
      }(VV);
      return {
        maxFiles: GV,
        contentTypes: FV,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function HG() {
      return PG(function() {
        var VV;
        const GV = null === (VV = fG.userContextManager.peekCurrentUserContext()) || void 0 === VV ? void 0 : VV.signedInAccountId();
        return void 0 === GV || null === GV
      }())
    }

    function nG(VV, GV) {
      let {
        kind: FV,
        category: kV,
        severity: iV,
        text: lV,
        files: fV
      } = VV;
      if (!(FV in zV)) return "invalid";
      if (!zV[FV].includes(kV)) return "badCategory";
      if (! function(VV, GV) {
          return void 0 === GV || null === GV ? "bug" !== VV : bV.includes(GV)
        }(FV, iV)) return "badSeverity";
      if (lV.length < GV.minTextLength) return "textTooShort";
      if (lV.length > GV.maxTextLength) return "textTooLong";
      if (fV.length > GV.maxFiles) return "tooManyAttachments";
      for (const KV of fV) {
        if (!GV.contentTypes.includes(KV.type)) return "attachmentTypeNotAllowed";
        if (KV.size < 1) return "invalid";
        if (KV.size > GV.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function xG(VV, GV) {
      const FV = new Set,
        kV = new Set;
      return await Promise.all(VV.map((async VV => {
        const iV = GV[VV.index];
        void 0 === iV || kV.has(VV.index) || (kV.add(VV.index), await async function(VV, GV) {
          try {
            const FV = await fetch(VV.uploadUrl, {
                method: "PUT",
                headers: VV.headers,
                body: GV,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, iG.w)(FG.y + (0, FG.C)(GV.size))
              }),
              kV = FV.ok || 412 === FV.status;
            return kV || console.warn(`A player report attachment's upload was answered ${FV.status}`), kV
          } catch (FV) {
            return console.warn("A player report attachment didn't upload", FV instanceof Error ? FV.name : ""), !1
          }
        }(VV, iV) && FV.add(VV.index))
      }))), GV.flatMap(((VV, GV) => FV.has(GV) ? [] : [GV]))
    }

    function sG(VV) {
      if (!(VV instanceof kG.e)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === VV.httpCode) {
        const GV = VV.responseBody,
          FV = function(VV) {
            return "string" === typeof VV && GG.includes(VV)
          }(null === GV || void 0 === GV ? void 0 : GV.reason) ? GV.reason : "invalid";
        return "disabled" === FV ? (function() {
          const VV = WG();
          EG = !0, VV && vG()
        }(), {
          ok: !1,
          reason: FV
        }) : "rateLimited" === FV ? {
          ok: !1,
          reason: FV
        } : {
          ok: !1,
          reason: "refused",
          refusal: FV
        }
      }
      return 429 === VV.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === VV.httpCode || 400 === VV.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function NG(VV) {
      return (0, fG.postJsonWithMetricsCookiesAndJsonResponse)(`${lG.clientSideServerUrls.indexUrl}/index/player-report/submit`, VV, {
        retries: 0
      })
    }
    async function zG(VV) {
      try {
        if (!1 === UG || EG) return {
          ok: !1,
          reason: "disabled"
        };
        const FV = {
            ...VV,
            text: VV.text.trim(),
            files: [...VV.files]
          },
          kV = nG(FV, HG());
        if (null !== kV) return {
          ok: !1,
          reason: "refused",
          refusal: kV
        };
        const iV = FV.files.map((VV => ({
            contentType: VV.type,
            byteLength: VV.size
          }))),
          lV = await mG(FV.game).catch((VV => (console.warn("A player report's context couldn't be read", VV), {}))),
          fV = {
            kind: FV.kind,
            category: FV.category,
            text: FV.text,
            attachments: iV,
            context: lV
          };
        let KV;
        void 0 !== FV.severity && (fV.severity = FV.severity);
        try {
          KV = await async function(VV) {
            const GV = dG(VV);
            try {
              return await NG(GV)
            } catch (FV) {
              const kV = dG(VV, 0);
              if (!(FV instanceof kG.e) || 413 !== FV.httpCode || JSON.stringify(kV) === JSON.stringify(GV)) throw FV;
              return await NG(kV)
            }
          }(fV)
        } catch (GV) {
          return sG(GV)
        }
        const yV = !0 === KV.attachmentsRefused,
          IV = yV ? [] : await xG(Array.isArray(KV.uploads) ? KV.uploads : [], FV.files);
        return {
          ok: !0,
          reportId: String(KV.reportId),
          attachmentsFailed: IV.length,
          attachmentsRefused: yV
        }
      } catch (FV) {
        return console.warn("A player report couldn't be sent", FV instanceof Error ? FV.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }

    function bG() {
      const [VV, GV] = (0, kV.useState)(SG);
      return (0, kV.useEffect)((() => {
        const VV = () => {
          GV(SG())
        };
        return VV(), FV = VV, ZG.add(FV), () => {
          ZG.delete(FV)
        };
        var FV
      }), []), VV
    }
    var hG = FV(39059),
      QG = FV(39062),
      VF = FV(1979),
      GF = FV(1897),
      FF = FV(1988),
      kF = FV(2351),
      iF = FV(10440),
      lF = FV(39091),
      fF = FV(4521),
      KF = FV(1444);

    function yF(VV) {
      let {
        setApplySettingsCallback: GV
      } = VV;
      const {
        clientEscMenuOptions: FV
      } = (0, LV.l)(["clientEscMenuOptions"]), [iV, lV] = (0, kV.useState)(!1), [fV, KV] = (0, kV.useState)(!1), [yV, IV] = (0, kV.useState)(6400), [dV, XV] = (0, kV.useState)(3600), [MV, jV] = (0, kV.useState)(!1), [RV, eV] = (0, kV.useState)(!1);

      function gV(VV) {
        const GV = "screenshot" === VV ? KV : lV;
        GV(!0);
        const FV = MV ? "normals" : RV ? "depth" : null;
        lF.devTools.downloadScene(VV, {
          width: yV,
          height: dV,
          colouring: FV
        }).catch((VV => {
          console.error("Couldn't download the scene", VV)
        })).finally((() => {
          GV(!1)
        }))
      }
      return (0, KF.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, KF.jsxs)("div", {
          className: "SettingBox",
          children: [(0, KF.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, KF.jsx)(VF.d, {
            onClick: fF.d,
            children: "Open Console"
          })]
        }), (0, KF.jsx)(iF.d, {
          label: "Disable Ambient Occlusion",
          checked: FV.disableAmbientOcclusion,
          onClick: VV => {
            LV.e.setClientEscMenuOptions({
              disableAmbientOcclusion: VV
            }), GV(iF.h)
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), lF.devTools.supports("ambientLight") && (0, KF.jsx)(iF.g, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: FV.ambientLightIntensity,
          onChange: VV => {
            lF.devTools.setAmbientLightIntensity(VV).then((() => {
              LV.e.setClientEscMenuOptions({
                ambientLightIntensity: VV
              })
            })).catch((VV => {
              console.error("Couldn't set the ambient light", VV)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), lF.devTools.supports("weaponRaycasts") && (0, KF.jsx)(iF.d, {
          label: "Show Weapon Raycasts",
          checked: FV.showWeaponRaycasts,
          onClick: VV => {
            LV.e.setClientEscMenuOptions({
              showWeaponRaycasts: VV
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, KF.jsx)(iF.d, {
          label: "Hide Nametags",
          checked: FV.hideNametags,
          onClick: VV => {
            LV.e.setClientEscMenuOptions({
              hideNametags: VV
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), lF.devTools.supports("sceneDownload") && (0, KF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, KF.jsx)(iF.d, {
            label: "Apply normal-based coloring",
            checked: MV,
            onClick: VV => {
              jV(VV), VV && eV(!1)
            },
            circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
          }), (0, KF.jsx)(iF.d, {
            label: "Apply depth-based coloring",
            checked: RV,
            onClick: VV => {
              eV(VV), VV && jV(!1)
            },
            circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
          }), (0, KF.jsxs)("div", {
            className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
            children: [(0, KF.jsx)("div", {
              className: "SettingLabel",
              children: "Screenshot size in pixels (width x height)"
            }), (0, KF.jsx)(kF.c, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (VV, GV) => {
                const FV = parseInt(VV) || 6400;
                IV(FV)
              },
              placeholderText: "width",
              maxLength: 10,
              defaultValue: yV.toString()
            }), (0, KF.jsx)("span", {
              children: "X"
            }), (0, KF.jsx)(kF.c, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (VV, GV) => {
                const FV = parseInt(VV) || 3600;
                XV(FV)
              },
              placeholderText: "height",
              maxLength: 10,
              defaultValue: dV.toString()
            }), (0, KF.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, KF.jsxs)(VF.d, {
                onClick: () => {
                  gV("screenshot")
                },
                disabled: fV,
                children: [fV && (0, KF.jsx)(FF.c, {}), "Download Screenshot"]
              }), (0, KF.jsxs)(VF.d, {
                onClick: () => {
                  gV("glb")
                },
                disabled: iV,
                children: [iV && (0, KF.jsx)(FF.c, {}), "Download GLB"]
              })]
            })]
          }), (0, KF.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var IF = FV(3989),
      dF = FV(5755),
      XF = FV(38948),
      MF = FV(4951),
      LF = FV(4964),
      jF = FV(1634),
      RF = FV(797),
      eF = FV(2043),
      gF = FV(4618);

    function YF() {
      const {
        t: VV
      } = (0, IV.D)(), {
        userContext: GV
      } = (0, lV.e)(), FV = (0, eF.useNavigatePreserveSearch)();
      return (0, KF.jsxs)("div", {
        className: "AccountSettingsInGameNameRow",
        children: [(0, KF.jsx)("div", {
          className: "AccountSettingsInGameName",
          children: (0, jF.d)(GV.getPlayerName(), !yV.featureFlags.canSeeRealPlayerNames)
        }), (0, KF.jsxs)(VF.W, {
          className: "AccountSettingsEditName",
          title: VV("playerProfile:changeName"),
          onClick: () => {
            (0, gF.l)(), FV((0, RF.h)({
              name: GV.getPlayerName()
            }), {
              state: gF.e
            })
          },
          children: [(0, KF.jsx)(GF.e, {
            name: "pen"
          }), " ", VV("general:edit")]
        })]
      })
    }
    var wF = FV(4541),
      oF = FV(2866),
      OF = FV(2984),
      tF = FV(38935),
      qF = FV(2019),
      AF = FV(169),
      TF = FV(430),
      cF = FV(4189),
      pF = FV(2785),
      aF = FV(6774),
      BF = FV(1598),
      mF = FV(4770),
      DF = FV(1863),
      CF = FV(4713),
      UF = FV(5156);

    function JF(VV) {
      let {
        preview: GV
      } = VV;
      const {
        t: FV
      } = (0, IV.D)(), kV = (0, UF.k)(GV, "store:retiredRankRefundText"), iV = GV.premiumCurrency.toLocaleString();
      return (0, KF.jsx)(KF.Fragment, {
        children: FV("store:retiredRankRefundText", {
          time: kV,
          amount: iV,
          superFriendLimit: (0, BF.b)([TF.s.rank]),
          friendLimit: (0, BF.b)([])
        })
      })
    }

    function EF(VV, GV) {
      DF.NotificationProvider.showAlertPopup({
        title: VV,
        textOpts: GV,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function uF(VV, GV, FV) {
      const kV = GV instanceof kG.e ? GV.errorMessageForUser : null;
      null === kV && console.error(`Retired rank refund: ${VV} failed:`, GV), EF(null !== kV && void 0 !== kV ? kV : FV)
    }

    function rF(VV) {
      let {
        className: GV
      } = VV;
      const {
        t: FV
      } = (0, IV.D)(), [iV, lV] = (0, kV.useState)(!1);
      return (0, KF.jsx)(VF.e, {
        className: GV,
        loading: iV,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          lV(!0), async function() {
            let VV;
            try {
              VV = await (0, mF.l)()
            } catch (GV) {
              return void uF("loading the preview", GV, "store:rankCheckFailed")
            }
            if (!0 === await DF.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, KF.jsx)(JF, {
                  preview: VV
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const VV = await (0, mF.p)();
              (await fG.userContextManager.getCurrentUserContext()).setRanks(VV.ranks), CF.premiumCurrencyWalletStore.refresh(), EF("store:retiredRankRefunded", {
                title: {
                  amount: VV.premiumCurrency.toLocaleString()
                }
              })
            } catch (GV) {
              uF("refunding", GV, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            lV(!1)
          }))
        },
        children: FV("store:retiredRankRefund")
      })
    }
    var ZF = FV(4797),
      WF = FV(6760),
      vF = FV(6766);
    var SF = FV(6650),
      PF = FV(4955),
      HF = FV(4863),
      nF = FV(2762),
      xF = FV(10078);
    var sF = FV(5143);

    function NF(VV) {
      var GV;
      let {
        className: FV
      } = VV;
      const {
        t: kV
      } = (0, IV.D)(), iV = function() {
        const {
          userContext: VV
        } = (0, lV.e)(), {
          superRankInfo: GV
        } = VV, FV = (0, AF.hc)(GV) ? GV.tier : null, kV = null === FV ? null : (0, TF.k)(FV), iV = null === kV ? null : {
          entitlementId: kV,
          placementId: (0, cF.l)(TF.e.id).placementId,
          renewalPlacementIdOf: VV => (0, HF.b)({
            productId: VV
          }) ? nF.r : null
        }, fV = (0, xF.h)(iV, null !== FV || VV.ranksMayChange);
        return {
          ...fV,
          tierId: null === fV.subscription ? null : FV
        }
      }(), fV = null === iV.tierId ? "" : kV((0, cF.l)(iV.tierId).nameKey), KV = null === (GV = iV.subscription) || void 0 === GV ? void 0 : GV.info, yV = void 0 !== KV && (0, HF.b)({
        productId: (0, xF.d)(KV)
      });
      return (0, KF.jsx)(sF.i, {
        management: iV,
        name: fV,
        weeklyName: yV ? kV("store:weeklyPlan", {
          rank: fV
        }) : null,
        className: FV
      })
    }
    var zF = FV(5128),
      bF = FV(3249),
      hF = FV(4748),
      QF = FV(2727),
      Vk = FV(4824),
      Gk = FV(4722),
      Fk = FV(2223),
      kk = FV(4875),
      ik = FV(5132),
      lk = FV(5113);

    function fk(VV) {
      const {
        t: GV,
        selectedLanguage: FV
      } = (0, IV.D)(), {
        userContext: iV
      } = (0, lV.e)(), {
        superRankInfo: fV
      } = iV, KV = (0, QF.usePurchasesAllowed)(), yV = VV && ((0, AF.hc)(fV) || iV.ranksMayChange) && KV, {
        accountId: dV,
        data: XV
      } = (0, Gk.i)(kk.d, yV);
      if ((0, kV.useEffect)((() => {
          if (yV) return kk.d.watchAccount(), kk.d.refreshOnPush(Fk.c, "billing")
        }), [yV]), !yV || !(0, AF.hc)(fV) || null === XV || dV !== iV.whamm) return null;
      const MV = (0, TF.k)(fV.tier),
        LV = null === MV ? null : (0, lk.c)(XV, MV, Date.now());
      if (null === LV) return null;
      const jV = LV.renews ? "store:renewsOn" : "store:endsOn",
        RV = (0, IV.i)(FV.code, jV, LV.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        eV = (0, QF.getBillingStore)(),
        gV = null !== eV && (0, Vk.h)(eV) ? (0, ik.l)(XV, eV) : null;
      return {
        text: GV(jV, {
          date: RV
        }),
        manageUrl: gV
      }
    }
    var Kk = FV(5259),
      yk = FV(5329),
      Ik = FV(1414),
      dk = FV.n(Ik);

    function Xk(VV) {
      let {
        subscribable: GV,
        days: FV,
        price: iV,
        buying: lV,
        onBuyDays: fV
      } = VV;
      const {
        t: KV
      } = (0, IV.D)(), [yV, dV] = (0, kV.useState)(QF.subscriptionsSold), XV = (0, Kk.f)(GV && yV), MV = GV && yV && !XV;
      return (0, KF.jsxs)(KF.Fragment, {
        children: [GV && (0, KF.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, KF.jsx)(yk.e, {
            onOfferedChange: dV,
            source: "accountSettings"
          })
        }), MV && (0, KF.jsx)(Kk.c, {
          days: FV,
          price: iV,
          disabled: lV,
          onClick: fV
        }), !MV && (0, KF.jsxs)(VF.h, {
          className: dk()("AccountSettingsHyperRankProlong", {
            GemSalientB: XV
          }),
          loading: lV,
          onClick: fV,
          children: [(0, KF.jsx)(cF.h, {}), KV("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: FV,
            price: iV
          })]
        })]
      })
    }
    var Mk = FV(1649),
      Lk = FV(38950),
      jk = FV(5686),
      Rk = FV(4256);

    function ek() {
      const {
        t: VV
      } = (0, IV.D)(), {
        data: GV,
        failed: FV
      } = (0, Gk.i)(jk.e, !0);
      return 0 === (null === GV || void 0 === GV ? void 0 : GV.length) || null === GV && !FV ? null : (0, KF.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, KF.jsx)("div", {
          className: "AccountSettingsLabel",
          children: VV("paymentHistory:title")
        }), null === GV && FV && (0, KF.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: VV("paymentHistory:loadFailed")
        }), null !== GV && (0, KF.jsx)("ul", {
          className: "PaymentHistoryList",
          children: GV.map((GV => (0, KF.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, KF.jsx)(Rk.b, {
              entry: GV
            }), (0, KF.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, KF.jsx)("div", {
                children: (0, Rk.i)(VV, GV)
              }), (0, KF.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(GV.at).toLocaleDateString(), "number" === typeof GV.orderId && ` \xb7 ${VV("paymentHistory:order",{orderId:GV.orderId})}`]
              })]
            })]
          }, (0, jk.c)(GV))))
        })]
      })
    }
    var gk = FV(2760),
      Yk = FV(5106),
      wk = FV(10066),
      Ok = FV(10068),
      tk = FV(10076),
      qk = FV(10104),
      Ak = FV(3198),
      Tk = FV(10083),
      ck = FV(4260),
      pk = FV(10102);

    function ak() {
      return gk.k ? (0, KF.jsx)(Bk, {}) : null
    }

    function Bk() {
      var VV, GV;
      const {
        t: FV
      } = (0, IV.D)(), {
        data: kV,
        failed: iV
      } = (0, wk.j)(), lV = (0, xF.h)(Ok.i, !0), fV = null !== (VV = null === kV || void 0 === kV ? void 0 : kV.active) && void 0 !== VV ? VV : [], KV = (0, tk.g)(lV), yV = (0, Ok.h)(lV.subscription, null !== (GV = null === KV || void 0 === KV ? void 0 : KV.movingTo) && void 0 !== GV ? GV : null, fV), dV = null !== kV && (kV.ownedCores > 0 || fV.length > 0) || null !== lV.subscription && (null !== kV || iV), XV = null !== kV && lV.loaded && !dV, MV = (0, pk.h)(XV);
      return dV || null !== MV ? (0, KF.jsxs)("div", {
        className: "SettingBox AccountSettingsMemberCores",
        children: [(0, KF.jsxs)("div", {
          className: "AccountSettingsLabel AccountSettingsLabelMemberCores",
          children: [(0, KF.jsx)(ck.i, {}), FV("memberCores:planName"), null !== kV && kV.ownedCores > 0 && (0, KF.jsxs)("div", {
            className: "AccountSettingsMemberCoresFree",
            children: ["(", FV("memberCores:freeCount", {
              free: String(kV.freeCores),
              owned: String(kV.ownedCores)
            }), ")"]
          })]
        }), null !== MV && (0, KF.jsxs)(KF.Fragment, {
          children: [(0, KF.jsx)("div", {
            className: "SettingNote",
            children: FV("memberCores:getNote")
          }), (0, KF.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, KF.jsxs)(VF.h, {
              className: "AccountSettingsMemberCoresAction",
              to: Ak.e,
              analyticsClick: {
                id: "settings.member_cores",
                value: "get"
              },
              onClick: jV.d,
              children: [(0, KF.jsx)(ck.i, {}), FV("memberCores:fromPrice", {
                price: (0, Yk.d)(FV, MV.smallestPlan, "long")
              })]
            })
          })]
        }), dV && (0, KF.jsxs)(KF.Fragment, {
          children: [(0, KF.jsx)(Tk.d, {
            management: lV,
            backsMemberships: null === kV || fV.length > 0
          }), null === kV && (0, KF.jsx)("div", {
            className: "SettingNote",
            children: FV("memberCores:loadFailed")
          }), fV.length > 0 && (0, KF.jsxs)("div", {
            className: "AccountSettingsMemberCoresList",
            children: [(0, wk.f)(kV, lV) && (0, KF.jsx)("div", {
              className: "SettingNote",
              children: FV("memberCores:coresEnded")
            }), fV.map((VV => {
              var GV;
              return (0, KF.jsx)(qk.e, {
                delegation: VV,
                endsAt: null !== (GV = yV.get(VV.delegationId)) && void 0 !== GV ? GV : null,
                compact: !0
              }, VV.delegationId)
            }))]
          }), (0, KF.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, KF.jsx)(VF.e, {
              className: "AccountSettingsMemberCoresAction",
              to: Ak.e,
              analyticsClick: {
                id: "settings.member_cores",
                value: "mine"
              },
              onClick: jV.d,
              children: FV("memberCores:title")
            })
          })]
        })]
      }) : null
    }
    var mk = FV(2991),
      Dk = FV(39100),
      Ck = FV(39106);

    function Uk() {
      DF.NotificationProvider.showCustomPopup({
        body: VV => (0, KF.jsx)(Ck.d, {
          initialCode: null,
          onSpend: () => {
            VV(), (0, bF.p)({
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

    function Jk() {
      const {
        t: VV
      } = (0, IV.D)();
      return (0, Dk.g)() ? (0, KF.jsxs)("div", {
        className: "SettingBox",
        children: [(0, KF.jsx)("div", {
          className: "AccountSettingsLabel",
          children: VV("giftCardRedeem:settingsLabel")
        }), (0, KF.jsx)(mk.c, {
          onClick: Uk,
          children: VV("giftCardRedeem:link")
        })]
      }) : null
    }
    var Ek = FV(5337),
      uk = FV(1614),
      rk = FV(7270),
      Zk = FV(1173),
      Wk = FV(1832),
      vk = FV(3024),
      Sk = FV(4472);
    const Pk = {
      appStore: {
        name: ik.p.appStore,
        ...gV.Kc.appStore
      },
      googlePlay: {
        name: ik.p.googlePlay,
        ...gV.Kc.googlePlay
      },
      discord: {
        name: ik.p.discord,
        ...gV.Kc.discord
      }
    };

    function Hk(VV) {
      let {
        warnings: GV,
        subscriptions: FV
      } = VV;
      const {
        t: kV
      } = (0, IV.D)();
      return (0, KF.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [GV.map((VV => (0, KF.jsx)("div", {
          className: "DeleteAccountSubtitleWarning",
          children: kV(VV)
        }, VV))), null === FV && (0, KF.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: kV("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== FV && FV.length > 0 && (0, KF.jsxs)(KF.Fragment, {
          children: [(0, KF.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: kV("auth:deleteAccountStoreSubscriptions")
          }), (0, KF.jsx)(Sk.b, {
            className: "DeleteAccountSubtitleLinks",
            links: FV.map((VV => {
              let {
                store: GV,
                managementUrl: FV
              } = VV;
              return {
                ...Pk[GV],
                url: FV
              }
            }))
          })]
        })]
      })
    }

    function nk(VV) {
      let {
        deletion: GV
      } = VV;
      const {
        t: FV,
        selectedLanguage: kV
      } = (0, IV.D)(), iV = VV => null === VV ? "" : (0, IV.i)(kV.code, GV.message, VV, {
        dateStyle: "medium"
      });
      return (0, KF.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [FV(GV.message, {
          date: iV(GV.erasesAt),
          until: iV(GV.keptUntil),
          reviewDate: iV(GV.reviewAt)
        }), (0, KF.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: FV("auth:accountDeletionFooter")
        })]
      })
    }
    var xk = FV(7295);

    function sk() {
      const {
        userContext: VV,
        isUserContextUpdating: GV
      } = (0, lV.e)(), {
        t: FV
      } = (0, IV.D)(), [iV, fV] = (0, kV.useState)(!1), [KV, dV] = (0, kV.useState)(null), [XV, MV] = (0, kV.useState)(null), jV = (0, vk.d)(), RV = GV || iV, eV = iV || GV && (null === XV || void 0 === XV ? void 0 : XV.account) === VV.whamm;
      return (0, KF.jsxs)("div", {
        className: "AccountSettingsDeleteAccount",
        children: [(0, KF.jsxs)(mk.c, {
          onClick: async function() {
            if (!iV) {
              fV(!0);
              try {
                const GV = await async function() {
                  const [GV, kV] = await Promise.all([(0, ik.e)(), zk(VV)]);
                  if (!jV.current) return uk.c.ok();
                  const iV = (0, jF.d)(VV.getPlayerName(), !yV.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await DF.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: iV
                        }
                      },
                      subtitle: (0, KF.jsx)(Hk, {
                        warnings: Nk(VV.hasLogin(), kV),
                        subscriptions: GV
                      }),
                      confirmText: "auth:deleteAccount",
                      tone: "destructive",
                      typedConfirm: kV ? FV("auth:deleteAccountTypedConfirm", {
                        playerName: iV
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return uk.c.ok();
                  const lV = await (0, fG.postJsonWithMetricsCookiesAndJsonResponse)(`${lG.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: LV.e.get("gameState")
                  }, {
                    retries: 3
                  }, VV.getMetricsCookies());
                  if (lV.error) return uk.c.error(lV.error);
                  const {
                    deletion: fV
                  } = lV;
                  return await DF.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, KF.jsx)(nk, {
                      deletion: fV
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, wV.isDiscordClient)() && (0, Wk.s)("User deleted their account"), xk.e.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), MV({
                    account: VV.whamm
                  }), (0, rk.i)(VV.whamm, {
                    keepStoredGuest: !0
                  }), uk.c.ok()
                }(), kV = GV.isError() ? GV.asError().message : null;
                dV(kV)
              } catch (GV) {
                console.error("Failed to delete account:", GV), dV(FV("auth:genericDeleteAccountError"))
              }
              fV(!1)
            }
          },
          className: "AccountSettingsDeleteAccountLink",
          disabled: RV,
          children: [FV("auth:deleteAccount"), eV ? (0, KF.jsx)("span", {
            className: "DeletingAccountLoader",
            children: (0, KF.jsx)(FF.c, {})
          }) : (0, KF.jsx)(GF.e, {
            name: "arrow-up-right-from-square"
          })]
        }), KV && (0, KF.jsx)("div", {
          className: "DeleteAccountError",
          children: KV
        })]
      })
    }

    function Nk(VV, GV) {
      const FV = VV ? ["auth:deleteAccountPromptWarning"] : [GV ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"];
      return (0, wV.isDiscordClient)() ? [...FV, "auth:discordActivityKickWarning"] : FV
    }
    async function zk(VV) {
      try {
        const {
          accountCreatedAt: GV
        } = await (0, Zk.l)(qF.e.getPlayerProfile(VV, {
          lowerCaseName: VV.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== GV && Date.now() - GV >= 7 * AF.f
      } catch (GV) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", GV), !0
      }
    }
    var bk = FV(5450),
      hk = FV(6621),
      Qk = FV(6619);

    function Vi() {
      const {
        t: VV
      } = (0, IV.D)(), {
        blockNonFriends: GV
      } = (0, LV.l)(["blockNonFriends"]), {
        userContext: FV
      } = (0, lV.e)(), [iV, fV] = (0, kV.useState)(!1), [KV, yV] = (0, kV.useState)(!1);
      return (0, KF.jsx)(iF.d, {
        label: VV("settingsMenu:blockNonFriends"),
        circleInfoText: VV("settingsMenu:blockNonFriendsInfo"),
        note: KV ? VV("settingsMenu:blockNonFriendsFailed") : void 0,
        checked: GV,
        disabled: iV,
        onClick: VV => {
          (0, JV.reportAnalyticsClick)({
            id: "social.block_non_friends",
            value: VV ? "on" : "off"
          }), fV(!0), yV(!1), qF.e.setBlockNonFriends(FV, VV).then((() => {
            LV.e.set({
              blockNonFriends: VV
            })
          })).catch((VV => {
            console.error("[BlockNonFriendsCheckbox] Failed to change blocking non-friends", VV), yV(!0)
          })).finally((() => {
            fV(!1)
          }))
        }
      })
    }

    function Gi() {
      const {
        t: VV
      } = (0, IV.D)(), {
        data: GV,
        failed: FV
      } = (0, Gk.i)(bk.e, !0), kV = null === GV ? null : (0, bk.i)(GV);
      return (0, KF.jsxs)(KF.Fragment, {
        children: [(0, KF.jsx)(Vi, {}), (0, KF.jsxs)("div", {
          className: "SettingBox BlockedAndIgnoredPlayers",
          children: [(0, KF.jsx)("div", {
            className: "AccountSettingsLabel",
            children: VV("settingsMenu:blockedAndIgnoredPlayers")
          }), null === kV && !FV && (0, KF.jsx)(FF.c, {}), null === kV && FV && (0, KF.jsxs)("div", {
            className: "BlockedAndIgnoredPlayersError",
            children: [VV("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, KF.jsx)(VF.d, {
              className: "SmallTextLight",
              onClick: () => {
                bk.e.refresh()
              },
              children: VV("general:tryAgain")
            })]
          }), 0 === (null === kV || void 0 === kV ? void 0 : kV.length) && (0, KF.jsx)("div", {
            className: "BlockedAndIgnoredPlayersEmpty",
            children: VV("settingsMenu:noBlockedOrIgnoredPlayers")
          }), null !== kV && kV.length > 0 && (0, KF.jsx)("ul", {
            className: "BlockedAndIgnoredPlayersList",
            children: kV.map((GV => {
              let {
                name: FV,
                exclusion: kV
              } = GV;
              const iV = Qk.e[kV];
              return (0, KF.jsxs)("li", {
                className: "BlockedAndIgnoredPlayer",
                children: [(0, KF.jsx)("div", {
                  className: "BlockedAndIgnoredPlayerName",
                  children: FV
                }), (0, KF.jsx)(VF.e, {
                  className: "SmallTextLight",
                  onClick: () => {
                    (0, hk.f)(iV, FV, {
                      chatMessage: null
                    })
                  },
                  children: VV(Qk.g[iV].text)
                })]
              }, FV)
            }))
          })]
        })]
      })
    }
    const Fi = (0, kV.memo)((function(VV) {
      var GV;
      let {
        inGame: FV
      } = VV;
      const {
        t: iV,
        selectedLanguage: fV
      } = (0, IV.D)(), {
        hideSocialLocationFrom: KV
      } = (0, LV.l)(["hideSocialLocationFrom"]), dV = (0, QF.usePurchasesAllowed)(), XV = (0, Ek.g)();
      (0, PF.d)();
      const MV = (0, IF.b)(),
        {
          userContext: jV,
          isUserContextUpdating: RV
        } = (0, lV.e)();
      (0, wF.o)();
      const eV = (0, AF.Zb)((0, IV.p)(fV.code, "general:timeLeft"), jV.superRankInfo),
        gV = null === (GV = fk(!0)) || void 0 === GV ? void 0 : GV.text,
        YV = Date.now(),
        wV = (0, pF.i)(YV),
        oV = (0, cF.t)(YV),
        OV = (0, pF.e)(YV),
        tV = (0, cF.l)(wV.id),
        {
          purchasing: qV,
          error: AV,
          purchase: TV
        } = (0, MF.e)(LF.c),
        cV = OV && (0, KF.jsxs)(VF.h, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, hF.b)({
              productId: oV.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, KF.jsx)(cF.h, {}), iV(tV.giftKey)]
        }),
        pV = (0, cF.j)(jV.getPlayerRanks(), YV),
        aV = (0, cF.n)(jV.superRankInfo, YV),
        BV = function() {
          var VV;
          return (0, ZF.c)(DG.jb, (null !== (VV = (0, vF.h)()) && void 0 !== VV ? VV : WF.g).settingsLine)
        }(),
        mV = (0, SF.c)(null !== aV && void 0 !== aV ? aV : YV, "superRankEnds:settingsLine"),
        DV = wV.id !== TF.s.id || (0, AF.hc)(jV.superRankInfo),
        CV = DV && !pV && (0, AF.hc)(jV.superRankInfo) ? jV.superRankInfo : null,
        UV = eV ? iV("general:timeLeft", {
          time: eV
        }) : !(DV && dV) && gV,
        [EV, uV] = (0, kV.useState)(!1),
        rV = (0, kV.useRef)(null);
      (0, dF.e)(rV, FV);
      const ZV = (0, oF.e)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        WV = jV !== fG.NULL_USER_CONTEXT && !jV.isLoggedIn() && 0 !== (null === ZV || void 0 === ZV ? void 0 : ZV.length),
        [vV, SV] = (0, kV.useState)([]),
        [PV, HV] = (0, kV.useState)(!1),
        nV = jV.playerHasRank("youtuber"),
        xV = (0, kV.useCallback)((() => qF.e.getPlayerProfile(jV, {
          lowerCaseName: jV.getPlayerName().toLowerCase()
        }).then((VV => {
          SV(VV.socialLinks)
        })).catch((VV => {
          console.error("Failed to refresh social links", VV)
        }))), [jV]);
      (0, kV.useEffect)((() => {
        const VV = setInterval(MV, 1e3);
        return () => {
          clearInterval(VV)
        }
      }), [MV]), (0, kV.useEffect)((() => {
        if (!nV || RV) return;
        let VV = !1;
        return HV(!0), SV([]), qF.e.getPlayerProfile(jV, {
          lowerCaseName: jV.getPlayerName().toLowerCase()
        }).then((GV => {
          VV || SV(GV.socialLinks)
        })).catch((VV => {
          console.error("Failed to load social links", VV)
        })).finally((() => {
          VV || HV(!1)
        })), () => {
          VV = !0
        }
      }), [nV, RV, jV]);
      const sV = (0, KF.jsxs)("div", {
        className: "AccountSettingsLabel AccountSettingsNameLabel",
        children: [iV("homePage:discordNamePopupTitle"), (0, KF.jsxs)(eF.LinkPreserveSearch, {
          className: "AccountSettingsViewProfile",
          to: (0, RF.h)({
            name: jV.getPlayerName()
          }),
          showPress: !0,
          ...(0, wF.h)(jV, {
            closeMenus: !FV,
            plainClicksOnly: !0
          }),
          children: [(0, KF.jsx)(GF.e, {
            name: "arrow-up-right-from-square"
          }), " ", iV(FV ? "profileCard:viewProfileLeavesGame" : "profileCard:viewProfile")]
        })]
      });
      return (0, KF.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [FV && (0, KF.jsx)(Mk.e, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: iV("settingsMenu:accountSettingsInGameWarning")
        }), FV && (0, KF.jsxs)("div", {
          className: "SettingBox AccountSettingsInGameProfile SmallTextLight",
          children: [sV, (0, KF.jsx)(YF, {})]
        }), (0, KF.jsxs)("div", {
          ref: rV,
          className: dk()("AccountSettingsLockable", {
            AccountSettingsLocked: FV
          }),
          "data-pad-ignore": FV || void 0,
          children: [!FV && (0, KF.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [sV, (0, KF.jsx)(tF.d, {})]
          }), (0, KF.jsx)(iF.d, {
            label: (() => {
              if ((0, BF.k)(KV)) {
                const VV = (0, IV.p)(fV.code, "general:timeLeft"),
                  GV = (0, AF.R)(VV, Date.now(), KV + BF.h);
                return `${iV("settingsMenu:hideSocialLocation")} (${iV("general:timeLeft",{time:GV})})`
              }
              return iV("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const VV = !(0, BF.k)(KV);
              (0, JV.reportAnalyticsClick)({
                id: "social.hide_location",
                value: VV ? "on" : "off"
              }), uV(!0), qF.e.setHideSocialLocation(jV, VV).then((() => {
                LV.e.set({
                  hideSocialLocationFrom: VV ? Date.now() : null
                })
              })).finally((() => {
                uV(!1)
              }))
            },
            checked: (0, BF.k)(KV),
            disabled: EV
          }), nV && (0, KF.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, KF.jsx)("div", {
              className: "AccountSettingsLabel",
              children: iV("settingsMenu:socialLinks")
            }), PV && (0, KF.jsx)(FF.c, {}), !PV && (0, KF.jsx)(Lk.d, {
              socialLinks: vV,
              editable: !0,
              userContext: jV,
              onLinksUpdated: xV
            })]
          }), !FV && (0, KF.jsxs)("div", {
            className: "SettingBox",
            children: [(0, KF.jsx)("div", {
              className: "AccountSettingsLabel",
              children: iV(WV ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, KF.jsx)(OF.e, {
              showProgressUpdateMessage: !0,
              withLostAccountLink: !0
            }), (0, XF.d)(jV) && (0, KF.jsxs)(KF.Fragment, {
              children: [(0, KF.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, KF.jsx)(XF.b, {
                className: "AccountSettingsSignedInButton"
              })]
            }), (0, KF.jsx)(sk, {})]
          }), FV && (0, KF.jsx)(sk, {}), null !== CV && (0, KF.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, KF.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, KF.jsx)(cF.g, {
                tierId: CV.tier
              })
            }), (0, KF.jsx)(NF, {})]
          }), !pV && dV && (0, KF.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, KF.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, KF.jsx)(cF.g, {
                tierId: wV.id
              })
            }), null !== aV && (0, KF.jsx)(aF.e, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: aV,
              timeLeft: BV ? mV : void 0
            }), (0, KF.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, KF.jsxs)(VF.h, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, bF.p)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, KF.jsx)(cF.h, {}), iV(null !== aV ? "store:upgradeToHyperRank" : tV.getKey)]
              }), null !== aV && (0, KF.jsx)(rF, {
                className: "AccountSettingsHyperRankProlong"
              }), cV]
            }), (0, KF.jsx)(Ek.b, {
              ...XV
            })]
          }), pV && (0, KF.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, KF.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, KF.jsx)(cF.g, {
                tierId: wV.id
              }), UV && (0, KF.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", UV, ")"]
              })]
            }), DV && (0, KF.jsx)(NF, {}), dV && OV && (0, KF.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, AF.hc)(jV.superRankInfo) && (0, KF.jsx)(Xk, {
                subscribable: wV.id === TF.e.id,
                days: oV.product.days,
                price: oV.price,
                buying: qV,
                onBuyDays: () => {
                  TV(oV.id, "accountSettings")
                }
              }), cV]
            }), AV && (0, KF.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: iV(AV)
            }), (0, KF.jsx)(Ek.b, {
              ...XV
            })]
          }), (0, KF.jsx)(zF.c, {
            className: "SettingBox",
            labelClassName: "AccountSettingsLabel"
          }), (0, KF.jsx)(ak, {}), (0, KF.jsx)(Jk, {}), (0, KF.jsx)(ek, {}), yV.featureFlags.useSocialFeatures && (0, KF.jsx)(Gi, {})]
        })]
      })
    }));
    var ki = FV(39135),
      ii = FV(5288),
      li = FV(39146),
      fi = FV(2696),
      Ki = FV(13032),
      yi = FV(39153);

    function Ii() {
      const {
        t: VV
      } = (0, IV.D)();
      return (0, fi.i)("localPlayerAlive") ? (0, KF.jsx)(Ki.e, {
        icon: "camera-alt",
        title: VV("screenshotMode:title"),
        sub: VV("screenshotMode:entrySub"),
        onClick: yi.e
      }) : null
    }
    var di = FV(39160),
      Xi = FV(39162);
    const Mi = [.8, .9, 1, 1.1, 1.25];

    function Li(VV, GV) {
      if (null !== VV && "site" !== VV) return GV("disableChat" === VV ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
    }
    const ji = (0, kV.memo)((function(VV) {
      let {
        inGame: GV
      } = VV;
      const {
        t: FV,
        selectedLanguage: kV
      } = (0, IV.D)(), {
        clientEscMenuOptions: iV,
        showDebugOverlay: lV,
        isTouchScreen: fV
      } = (0, LV.l)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), dV = (0, KV.l)("hideCoordinates"), XV = (0, li.f)(), MV = (0, Xi.d)(iV, fV);
      let jV = "settingsMenu:showCoordinates",
        RV = "settingsMenu:showChunkCoordinates";

      function eV(VV) {
        const GV = new Intl.DisplayNames([VV], {
          type: "language"
        }).of(VV);
        return GV.charAt(0).toUpperCase() + GV.slice(1)
      }
      return dV && (jV = "settingsMenu:showCoordinatesHidden", RV = "settingsMenu:showChunkCoordinatesHidden"), (0, KF.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [GV && yV.featureFlags.canUseInviteLinks && (0, KF.jsxs)("div", {
          className: "SettingBox",
          children: [(0, KF.jsx)("div", {
            className: "SettingsMenuInviteHeader",
            children: FV("settingsMenu:inviteLink")
          }), (0, KF.jsx)(ki.e, {})]
        }), (0, KF.jsxs)("div", {
          className: "SettingBox",
          children: [(0, KF.jsx)("div", {
            className: "SliderText SettingsMenuLanguageLabel",
            children: FV("settingsMenu:language")
          }), (0, KF.jsx)(ii.b, {
            options: Object.entries(IV.m).map((VV => {
              let [GV, FV] = VV;
              return {
                label: (0, KF.jsxs)("div", {
                  className: "SettingsMenuLanguageOption",
                  children: [(0, KF.jsx)("img", {
                    src: FV.flagImg,
                    alt: "flag"
                  }), (0, KF.jsxs)("span", {
                    children: [eV(GV), " ", (0, KF.jsxs)("span", {
                      className: "SettingsMenuLanguageOptionCode",
                      children: ["(", GV, ")"]
                    })]
                  })]
                }),
                value: GV
              }
            })),
            value: kV.code,
            onChange: VV => {
              wG.f.get().setCurrentLanguage(VV.value)
            }
          })]
        }), (0, KF.jsx)(iF.e, {
          label: FV("settingsMenu:uiSize"),
          options: Mi.map((VV => ({
            value: String(VV),
            label: `${Math.round(100*VV)}%`
          }))),
          value: String(iV.uiSize),
          onChange: VV => {
            LV.e.setClientEscMenuOptions({
              uiSize: Number(VV)
            })
          },
          circleInfoText: FV("settingsMenu:uiSizeInfo")
        }), GV && fV && (0, di.b)() && (0, KF.jsx)(Ii, {}), !(0, yV.isMobileApp)() && (0, qG.l)() && yV.featureFlags.useForceRotateForceFullscreenOverlay && (0, KF.jsx)(iF.d, {
          label: FV("settingsMenu:disableFullscreenMode"),
          checked: iV.disableFullscreen,
          onClick: VV => {
            LV.e.setClientEscMenuOptions({
              disableFullscreen: VV
            })
          }
        }), (0, KF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, KF.jsx)(iF.d, {
            label: FV(jV),
            checked: iV.showCoordinates,
            onClick: VV => {
              LV.e.setClientEscMenuOptions({
                showCoordinates: VV
              })
            },
            disabled: dV
          }), (0, KF.jsx)(iF.d, {
            label: FV(RV),
            checked: iV.showChunkCoordinates,
            onClick: VV => {
              LV.e.setClientEscMenuOptions({
                showChunkCoordinates: VV
              })
            },
            disabled: dV
          }), (0, KF.jsx)(iF.d, {
            label: FV("settingsMenu:showFps"),
            checked: iV.showFPS,
            onClick: VV => {
              LV.e.setClientEscMenuOptions({
                showFPS: VV
              })
            }
          }), iV.experimentalNewHud && (0, KF.jsx)(iF.e, {
            label: FV("hudInfo:position"),
            options: gV.Rb.filter((VV => (0, Xi.c)(VV, fV))).map((VV => ({
              value: VV,
              label: FV(`hudInfo:${VV}`)
            }))),
            value: MV,
            onChange: VV => {
              !async function(VV) {
                if ("topRight" === VV) {
                  const VV = DF.NotificationProvider.showPromptPopup({
                    title: "hudInfo:topRightPopupTitle",
                    subtitle: "hudInfo:topRightNote",
                    confirmText: "hudInfo:topRightPopupConfirm",
                    confirmTooltip: "",
                    cancelText: "general:cancel",
                    cancelTooltip: "",
                    unlockPointerKey: "hudInfoTopRightPopup"
                  });
                  if (!0 !== await VV.getResult()) return
                }
                LV.e.setClientEscMenuOptions({
                  hudInfoPosition: VV
                })
              }(VV)
            },
            circleInfoText: FV("hudInfo:positionInfo"),
            note: "topRight" === MV ? FV("hudInfo:topRightNote") : void 0
          }), "site" !== XV && (0, KF.jsx)(iF.d, {
            label: FV("settingsMenu:showChat"),
            checked: null === XV && iV.showChat,
            onClick: VV => {
              LV.e.setClientEscMenuOptions({
                showChat: VV
              })
            },
            disabled: null !== XV,
            note: Li(XV, FV)
          }), (0, KF.jsx)(iF.d, {
            label: FV("settingsMenu:showDebugOverlay"),
            checked: lV,
            onClick: VV => {
              LV.e.set({
                showDebugOverlay: VV
              })
            }
          }), (0, KF.jsx)(iF.d, {
            label: FV("settingsMenu:showNewItemIndicator"),
            checked: iV.showNewItemIndicator,
            onClick: VV => {
              LV.e.setClientEscMenuOptions({
                showNewItemIndicator: VV
              })
            }
          }), (0, KF.jsx)(iF.d, {
            label: FV("settingsMenu:showTeamSymbols"),
            checked: iV.showTeamSymbols,
            onClick: VV => {
              LV.e.setClientEscMenuOptions({
                showTeamSymbols: VV
              })
            },
            circleInfoText: FV("settingsMenu:showTeamSymbolsInfo")
          })]
        }), (0, KF.jsx)(iF.d, {
          label: FV("settingsMenu:legacyNavigationBar"),
          checked: iV.legacyNavigationBar,
          onClick: VV => {
            LV.e.setClientEscMenuOptions({
              legacyNavigationBar: VV
            })
          },
          circleInfoText: FV("settingsMenu:legacyNavigationBarInfo")
        }), (0, KF.jsx)(iF.d, {
          label: FV("newHud:setting"),
          checked: iV.experimentalNewHud,
          onClick: VV => {
            LV.e.setClientEscMenuOptions({
              experimentalNewHud: VV
            }), (0, JV.reportAnalyticsClick)({
              id: "settings.new_hud",
              value: VV ? "on" : "off"
            })
          },
          circleInfoText: FV("newHud:settingInfo")
        })]
      })
    }));

    function Ri(VV) {
      return `${Math.round(100*VV)}%`
    }
    const ei = (0, kV.memo)((function() {
      const {
        t: VV
      } = (0, IV.D)(), {
        soundVolume: GV,
        musicVolume: FV,
        clientEscMenuOptions: kV
      } = (0, LV.l)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
      return (0, KF.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, KF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, KF.jsx)(iF.g, {
            name: VV("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: FV,
            onChange: VV => {
              LV.e.set({
                musicVolume: Math.round(100 * VV) / 100
              })
            },
            format: Ri
          }), (0, KF.jsx)(iF.g, {
            name: VV("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: GV,
            onChange: VV => {
              LV.e.set({
                soundVolume: Math.round(100 * VV) / 100
              })
            },
            format: Ri
          })]
        }), (0, KF.jsx)(iF.d, {
          label: VV("settingsMenu:showSoundDirections"),
          checked: kV.showSoundDirections,
          onClick: VV => {
            LV.e.setClientEscMenuOptions({
              showSoundDirections: VV
            })
          },
          circleInfoText: VV("settingsMenu:showSoundDirectionsInfo")
        })]
      })
    }));
    var gi = FV(1137),
      Yi = FV(3209),
      wi = FV(3205);
    const oi = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function Oi() {
      const {
        t: VV
      } = (0, IV.D)(), GV = (0, vk.d)(), {
        mobilePushNotificationsCanAsk: FV
      } = (0, LV.l)(["mobilePushNotificationsCanAsk"]), [iV, lV] = (0, kV.useState)(null), [fV, KV] = (0, kV.useState)(!1), [yV, dV] = (0, kV.useState)(null), [XV, MV] = (0, kV.useState)(!1), jV = (0, kV.useCallback)((() => {
        (0, Yi.c)().then((VV => {
          GV.current && (lV(VV), KV(!1))
        })).catch((VV => {
          console.error("Failed to load push notification targets:", VV), GV.current && KV(!0)
        }))
      }), [GV]), RV = (0, kV.useCallback)((() => {
        (0, wi.h)().then((VV => {
          GV.current && dV((() => VV))
        }))
      }), [GV]);
      (0, kV.useEffect)((() => {
        jV()
      }), [jV]), (0, kV.useEffect)((() => {
        RV()
      }), [RV, FV]), (0, eV.d)(Yi.k, jV);
      const gV = null === iV ? [] : Object.keys(oi).filter((VV => iV[VV] > 0));
      return (0, KF.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, KF.jsx)("div", {
          className: "SliderText",
          children: VV("notificationSettings:pushNotifications")
        }), null === iV && fV && (0, KF.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: VV("notificationSettings:pushTargetsLoadFailed")
        }), null !== iV && 0 === gV.length && (0, KF.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: VV("notificationSettings:pushTargetsNone")
        }), gV.length > 0 && (0, KF.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: gV.map((GV => {
            var FV;
            return (0, KF.jsx)("li", {
              children: VV(oi[GV], {
                count: null !== (FV = null === iV || void 0 === iV ? void 0 : iV[GV]) && void 0 !== FV ? FV : 0
              })
            }, GV)
          }))
        }), null !== yV && (0, KF.jsx)(VF.d, {
          className: "PushNotificationSettingsButton",
          loading: XV,
          onClick: () => {
            MV(!0), yV().catch((VV => {
              console.error("Failed to turn on push notifications:", VV)
            })).finally((() => {
              GV.current && (MV(!1), RV())
            }))
          },
          children: VV("notificationSettings:pushTurnOn")
        })]
      })
    }
    var ti = FV(4632),
      qi = FV(3175),
      Ai = FV(2235);
    async function Ti() {
      return "dailyDropReminderAsked_" + (await fG.userContextManager.getCurrentUserContext()).whamm
    }

    function ci(VV) {
      return async function(VV) {
        if (VV.remindersOn || (0, LV.f)(LV.e.get("gameState"))) return null;
        const GV = await Ti();
        if (null !== AV.j.getItem(GV)) return null;
        const [FV, kV] = await Promise.all([(0, wi.h)().catch((VV => (console.error("Couldn't tell whether this device can take push notifications:", VV), null))), ai()]);
        if (null === FV && !kV) return null;
        if (null !== FV && ((0, qi.e)() || (0, wi.l)())) return null;
        return {
          askedKey: GV,
          requester: FV
        }
      }(VV).catch((VV => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", VV), null)))
    }

    function ai() {
      return (0, Yi.c)().then((VV => VV.app + VV.browser + VV.msnPlay > 0), (VV => (console.error("Couldn't tell where push notifications reach this account:", VV), !0)))
    }
    async function Bi(VV) {
      const GV = (0, ti.s)({
          remindersOn: !0
        }),
        FV = null === VV ? Promise.resolve() : VV(),
        [kV, iV] = await Promise.allSettled([GV, FV]);
      "rejected" === kV.status && console.error("Failed to turn on Lucky Skin Block reminders:", kV.reason), "rejected" === iV.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", iV.reason), "rejected" !== kV.status && "rejected" !== iV.status || Ai.i.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const mi = {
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
      Di = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function Ci(VV) {
      let {
        setting: GV,
        value: FV
      } = VV;
      const {
        t: iV
      } = (0, IV.D)(), lV = (0, vk.d)(), [fV, KV] = (0, kV.useState)(null), [yV, dV] = (0, kV.useState)(!1), [XV, MV] = (0, kV.useState)(null);
      return (0, kV.useEffect)((() => {
        "remindersOn" === GV && (0, wi.h)().then((VV => {
          lV.current && MV((() => VV))
        }), (VV => {
          console.error("Couldn't tell whether this device can take push notifications:", VV)
        }))
      }), [GV, lV]), (0, KF.jsx)(iF.d, {
        className: dk()({
          DailyDropSettingFailed: yV
        }),
        label: iV(Di[GV].label),
        checked: null !== fV && void 0 !== fV ? fV : FV,
        note: yV ? iV("dailyDrop:settingFailed") : void 0,
        onClick: VV => {
          null === fV && (KV(VV), dV(!1), VV && null !== XV && XV().catch((VV => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", VV)
          })), (0, ti.q)("daily_drop.setting", `${Di[GV].reportAs}_${VV?"on":"off"}`), "remindersOn" === GV && Ti().then((VV => {
            AV.j.setItem(VV, !0)
          }), (VV => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", VV)
          })), (0, ti.s)("hidden" === GV ? {
            hidden: VV
          } : {
            remindersOn: VV
          }).catch((VV => {
            console.error(`Failed to save the Lucky Skin Block's ${GV} setting:`, VV), lV.current && dV(!0)
          })).finally((() => {
            lV.current && KV(null)
          })))
        }
      })
    }
    const Ui = (0, kV.memo)((function() {
      const {
        t: VV
      } = (0, IV.D)(), {
        clientEscMenuOptions: GV
      } = (0, LV.l)(["clientEscMenuOptions"]), {
        userContext: FV
      } = (0, lV.e)(), kV = FV.dailyDrop;
      return (0, KF.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [yV.featureFlags.useSocialFeatures && (0, KF.jsx)(iF.e, {
          label: VV("notificationSettings:friendRequests"),
          options: gi.c.map((GV => ({
            value: GV,
            label: VV(mi[GV].label)
          }))),
          value: GV.friendRequestNotifications,
          onChange: VV => {
            LV.e.setClientEscMenuOptions({
              friendRequestNotifications: VV
            })
          },
          circleInfoText: (0, KF.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: gi.c.map((GV => (0, KF.jsxs)("div", {
              children: [(0, KF.jsx)("b", {
                children: VV(mi[GV].label)
              }), ": ", VV(mi[GV].info)]
            }, GV)))
          })
        }), yV.featureFlags.useSocialFeatures && (0, KF.jsx)(iF.d, {
          label: VV("settingsMenu:showFriendOnlineToasts"),
          checked: GV.showFriendOnlineToasts,
          onClick: VV => {
            LV.e.setClientEscMenuOptions({
              showFriendOnlineToasts: VV
            })
          }
        }), null !== kV && (0, KF.jsxs)(KF.Fragment, {
          children: [(0, KF.jsx)(Ci, {
            setting: "remindersOn",
            value: kV.remindersOn
          }), (0, KF.jsx)(Ci, {
            setting: "hidden",
            value: kV.hidden
          })]
        }), (0, KF.jsx)(Oi, {})]
      })
    }));
    var Ji = FV(948),
      Ei = FV(1035),
      ui = FV(1093),
      ri = FV(10419),
      Zi = FV(5834),
      Wi = FV(27),
      vi = FV(1184),
      Si = FV(1204),
      Pi = FV(1186);

    function Hi() {
      const {
        t: VV
      } = (0, IV.D)(), {
        clientEscMenuOptions: GV
      } = (0, LV.l)(["clientEscMenuOptions"]), FV = (0, Pi.g)(vi.m), iV = (0, kV.useRef)({
        landscape: !1,
        portrait: !1
      });
      iV.current.landscape ||= (0, Si.e)(), iV.current.portrait ||= (0, Si.i)();
      const lV = function(VV, GV, FV) {
        return VV ? GV ? ["portrait", "landscape"] : ["portrait"] : FV ? ["landscape", "portrait"] : ["landscape"]
      }(FV, iV.current.landscape, iV.current.portrait);
      return (0, KF.jsx)(KF.Fragment, {
        children: lV.map((FV => {
          const kV = function(VV) {
              return "portrait" === VV ? "cameraFOVPortrait" : "cameraFOV"
            }(FV),
            iV = "portrait" === FV || lV.length > 1,
            fV = VV("portrait" === FV ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, KF.jsx)(iF.g, {
            name: iV ? `${VV("settingsMenu:fieldOfView")} (${fV})` : VV("settingsMenu:fieldOfView"),
            min: vi.e,
            max: vi.d,
            step: 1,
            initValue: GV[kV],
            onChange: VV => {
              LV.e.setClientEscMenuOptions("cameraFOVPortrait" === kV ? {
                cameraFOVPortrait: VV
              } : {
                cameraFOV: VV
              })
            }
          }, FV)
        }))
      })
    }
    var ni = FV(6969),
      xi = FV(39167);

    function si() {
      var VV;
      const {
        t: GV
      } = (0, IV.D)(), {
        clientEscMenuOptions: FV
      } = (0, LV.l)(["clientEscMenuOptions"]), [iV, lV] = (0, kV.useState)(!1), [fV, KV] = (0, kV.useState)(!1), yV = () => {
        lV((0, xi.z)()), KV((0, ni.f)("pixelScale"))
      };
      (0, kV.useEffect)((() => (yV(), (0, xi.F)(yV))), []), (0, eV.d)("appManagerUpdated|clientEscMenuOptions", yV);
      const dV = FV.pixelSmoothing && (fV || iV) ? (0, KF.jsx)(Ni, {
        on: !fV
      }) : null;
      return (0, KF.jsx)(iF.g, {
        name: GV("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (VV = FV.pixelScale) && void 0 !== VV ? VV : 1,
        onChange: VV => {
          const GV = VV !== LV.e.get("clientEscMenuOptions").pixelScale || (0, xi.w)();
          GV && (0, ni.i)("pixelScale"), LV.e.setClientEscMenuOptions({
            pixelScale: VV
          }), GV && (0, xi.g)()
        },
        circleInfoText: GV("settingsMenu:pixelScaleInfo"),
        note: iV ? GV("settingsMenu:pixelScaleLowered") : void 0,
        format: VV => `${VV}x`,
        labelAction: dV
      })
    }

    function Ni(VV) {
      let {
        on: GV
      } = VV;
      const {
        t: FV
      } = (0, IV.D)();
      return (0, KF.jsx)(VF.W, {
        ariaLabel: FV("settingsMenu:pixelScaleAutoLabel"),
        active: GV,
        pressed: GV,
        onClick: () => {
          GV ? (0, ni.i)("pixelScale") : ((0, ni.d)("pixelScale"), LV.e.setClientEscMenuOptions({
            pixelScale: (0, yV.getDeviceDefaultPixelScale)()
          })), (0, xi.g)()
        },
        children: FV("settingsMenu:pixelScaleAuto")
      })
    }
    var zi = FV(39182),
      bi = FV(39184),
      Qi = FV(39189);

    function Vl(VV) {
      var GV, iV, lV;
      let {
        minChunkAddDist: fV,
        getValue: dV,
        onChange: XV,
        setApplySettingsCallback: MV
      } = VV;
      const {
        t: jV
      } = (0, IV.D)(), {
        clientEscMenuOptions: RV
      } = (0, LV.l)(["clientEscMenuOptions", "showDistantNametags"]), [, wV] = (0, kV.useReducer)((VV => VV + 1), 0);
      (0, eV.d)("updatedChunkLoadDist", wV);
      const OV = (0, kV.useRef)(RV.antiAliasing),
        tV = (0, kV.useRef)(RV.useWebGpu),
        [qV, TV] = (0, kV.useState)(null),
        [cV, pV] = (0, kV.useState)(!1),
        [aV, BV] = (0, kV.useState)((() => (0, Zi.f)(yV.featureFlags.settings.canUseShaderPacks))),
        [CV] = (0, kV.useState)((() => LV.e.isWebGpuDefaultOff())),
        [UV] = (0, kV.useState)(Ei.l),
        [JV] = (0, kV.useState)(ui.g),
        [EV] = (0, kV.useState)((() => !0 === AV.j.getItem(gV._c)));
      (0, kV.useEffect)((() => {
        let VV = !1;
        return (0, yV.hasUsableWebGpuAdapter)().then((async GV => {
          const FV = !GV && await (0, Qi.e)();
          VV || (TV(GV || FV), pV(FV))
        })), (0, Zi.j)(yV.featureFlags.settings.canUseShaderPacks) && (0, ri.i)().then((async GV => {
          const kV = null !== GV && await async function(VV) {
            const [{
              isShaderPackActive: GV
            }, {
              loadPageShaderPackCompiler: kV
            }] = await Promise.all([FV.e(203).then((() => FV(10411))), Promise.all([FV.e(104), FV.e(199), FV.e(202)]).then((() => FV(10375)))]);
            return GV(VV, await kV())
          }(GV);
          VV || BV(kV)
        })), () => {
          VV = !0
        }
      }), []);
      const uV = (!(aV && !EV) || !cV) && qV,
        rV = function(VV, GV, FV, kV, iV, lV) {
          return lV ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : function(VV, GV) {
            return VV && !GV
          }(FV, kV) && !0 === GV ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== GV ? "settingsMenu:newWebGpu" : iV ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: VV && !1 !== GV,
            disabled: !0 !== GV
          }
        }(RV.useWebGpu, uV, aV, CV, UV, JV),
        ZV = (0, KV.l)("lightingOverride"),
        WV = !(0, YV.E)(ZV);
      let vV = "settingsMenu:enableLighting";
      WV && (vV = ZV ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const SV = VV => {
          var GV, FV;
          const kV = null !== (GV = VV.antiAliasing) && void 0 !== GV ? GV : RV.antiAliasing,
            iV = null !== (FV = VV.useWebGpu) && void 0 !== FV ? FV : RV.useWebGpu,
            lV = kV !== OV.current || iV !== tV.current;
          MV(lV ? iF.h : null)
        },
        PV = (0, KV.l)("fogChunkDistanceOverride"),
        HV = (0, KV.l)("fogBlockDistanceOverride"),
        nV = !(0, YV.E)(PV) || !(0, YV.E)(HV),
        xV = nV ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [sV, NV] = (0, oV.c)(fV),
        [zV, bV] = (0, bi.b)(fV),
        hV = jV("settingsMenu:chunkLoadDistanceDeviceLimit"),
        QV = Math.min(null !== (GV = dV("chunkHorizAddDist")) && void 0 !== GV ? GV : fV[0], zV),
        [VG] = (0, kV.useState)((() => mV("chunkHorizAddDist"))),
        [GG] = (0, kV.useState)((() => mV("chunkVertAddDist"))),
        FG = !nV && function(VV, GV) {
          return !0 === VV.showFog && VV.fogChunkDistance > GV
        }(RV, QV);
      return (0, KF.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, KF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, KF.jsx)(iF.g, {
            name: jV("settingsMenu:horizontalChunkLoadDistance"),
            min: fV[0],
            max: sV,
            selectableMax: zV,
            cappedNote: hV,
            cappedNoteOnPush: !0,
            formatLabel: DV(zV, VG, fV),
            step: 1,
            initValue: QV,
            onChange: VV => {
              !0 === dV("showFog") && VV < dV("fogChunkDistance") && XV("fogChunkDistance", VV), XV("chunkHorizAddDist", VV, VG.toSave(VV, zV, fV)), Wi.i.wX("updatedChunkLoadDist")
            },
            circleInfoText: jV("settingsMenu:chunkLoadDistanceInfo")
          }), (0, KF.jsx)(iF.g, {
            name: jV("settingsMenu:verticalChunkLoadDistance"),
            min: fV[1],
            max: NV,
            selectableMax: bV,
            cappedNote: hV,
            cappedNoteOnPush: !0,
            formatLabel: DV(bV, GG, fV),
            step: 1,
            initValue: Math.min(null !== (iV = dV("chunkVertAddDist")) && void 0 !== iV ? iV : fV[1], bV),
            onChange: VV => {
              XV("chunkVertAddDist", VV, GG.toSave(VV, bV, fV)), Wi.i.wX("updatedChunkLoadDist")
            },
            circleInfoText: jV("settingsMenu:chunkLoadDistanceInfo")
          })]
        }), (0, KF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, KF.jsx)(iF.d, {
            label: jV(xV),
            checked: RV.showFog,
            onClick: VV => {
              LV.e.setClientEscMenuOptions({
                showFog: VV
              })
            },
            disabled: nV,
            className: dk()({
              SettingBoxWarning: FG
            })
          }), (0, KF.jsx)(iF.g, {
            name: jV("settingsMenu:fogChunkDistance"),
            min: fV[0],
            max: Ji.h.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (lV = RV.fogChunkDistance) && void 0 !== lV ? lV : fV[0],
            onChange: VV => {
              LV.e.setClientEscMenuOptions({
                fogChunkDistance: VV
              }), Wi.i.wX("fogChunkDistanceChanged", VV)
            },
            circleInfoText: jV("settingsMenu:fogChunkDistanceInfo"),
            disabled: nV || !1 === dV("showFog"),
            className: dk()({
              SettingBoxWarning: FG
            })
          }), FG && (0, KF.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: jV("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, KF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, KF.jsx)(Hi, {}), (0, KF.jsx)(si, {})]
        }), (0, KF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, KF.jsx)(iF.d, {
            label: jV("settingsMenu:chunkFadeIn"),
            checked: RV.chunkFadeIn,
            onClick: VV => {
              LV.e.setClientEscMenuOptions({
                chunkFadeIn: VV
              })
            },
            circleInfoText: jV("settingsMenu:chunkFadeInInfo")
          }), lF.devTools.supports("chunkBorders") && (0, KF.jsx)(iF.d, {
            label: jV("settingsMenu:showChunkBorders"),
            checked: RV.showChunkBorders,
            onClick: VV => {
              LV.e.setClientEscMenuOptions({
                showChunkBorders: VV
              })
            },
            circleInfoText: jV("settingsMenu:showChunkBordersInfo")
          }), (0, KF.jsx)(iF.d, {
            label: jV(vV),
            checked: RV.enableLighting,
            onClick: VV => {
              LV.e.setClientEscMenuOptions({
                enableLighting: VV
              })
            },
            disabled: WV
          }), (0, KF.jsx)(iF.d, {
            label: jV("settingsMenu:disableViewBobbing"),
            checked: RV.disableBobbing,
            onClick: VV => {
              LV.e.setClientEscMenuOptions({
                disableBobbing: VV
              })
            },
            circleInfoText: jV("settingsMenu:disableViewBobbingInfo")
          }), (0, KF.jsx)(iF.d, {
            label: jV("settingsMenu:antiAliasing"),
            checked: RV.antiAliasing,
            onClick: VV => {
              SV({
                antiAliasing: VV
              }), (0, ni.i)("antiAliasing"), LV.e.setClientEscMenuOptions({
                antiAliasing: VV
              })
            },
            circleInfoText: jV("settingsMenu:antiAliasingInfo")
          }), (0, KF.jsx)(iF.d, {
            label: jV("settingsMenu:pixelSmoothing"),
            checked: RV.pixelSmoothing,
            onClick: VV => {
              LV.e.setClientEscMenuOptions({
                pixelSmoothing: VV
              })
            },
            circleInfoText: jV("settingsMenu:pixelSmoothingInfo")
          }), (0, KF.jsx)(iF.d, {
            label: jV("settingsMenu:distantNametags"),
            checked: (0, zi.c)(),
            onClick: VV => {
              LV.e.set({
                showDistantNametags: VV
              })
            },
            circleInfoText: jV("settingsMenu:distantNametagsInfo")
          }), (0, KF.jsx)(iF.d, {
            label: jV(rV.translationKey),
            checked: rV.checked,
            onClick: VV => {
              SV({
                useWebGpu: VV
              }), LV.e.setWebGpuSettingByToggle(VV)
            },
            circleInfoText: jV("settingsMenu:newWebGpuInfo"),
            disabled: rV.disabled
          })]
        })]
      })
    }
    var Gl = FV(13005),
      Fl = FV(39198),
      kl = FV(13017),
      il = FV(13107),
      ll = FV(39207);
    const fl = {
        color: 16777215,
        name: "white"
      },
      Kl = {
        color: 0,
        name: "black"
      },
      yl = [fl, {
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
      }, Kl],
      Il = [Kl, fl];

    function dl(VV) {
      return `${VV} px`
    }

    function Xl(VV) {
      return `${VV}%`
    }

    function Ml(VV) {
      let {
        settings: GV,
        onChange: FV
      } = VV;
      const {
        t: kV
      } = (0, IV.D)(), iV = (VV, kV) => {
        FV((0, ll.x)(GV, VV, kV))
      }, lV = function(VV, FV) {
        let kV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dl;
        const {
          min: lV,
          max: fV,
          step: KV
        } = ll.e[VV];
        return (0, KF.jsx)(iF.g, {
          name: FV,
          min: lV,
          max: fV,
          step: KV,
          initValue: GV[VV],
          format: kV,
          onChange: GV => {
            iV(VV, GV)
          }
        }, VV)
      }, fV = (VV, FV, lV) => (0, KF.jsx)(il.d, {
        label: VV,
        value: (0, ll.m)(GV[FV]),
        swatches: lV.map((VV => {
          let {
            color: GV,
            name: FV
          } = VV;
          return {
            colour: (0, ll.m)(GV),
            label: kV(`crosshairSettings:color_${FV}`)
          }
        })),
        customLabel: kV("crosshairSettings:customColor"),
        onChange: VV => {
          const GV = (0, ll.q)(VV);
          null !== GV && iV(FV, GV)
        }
      }), KV = ["lines", "dot", "circle"].filter((VV => GV[VV])), yV = (VV, FV, kV) => (0, KF.jsx)(iF.d, {
        label: FV,
        checked: GV[VV],
        disabled: 1 === KV.length && KV[0] === VV,
        circleInfoText: kV,
        onClick: GV => {
          iV(VV, GV)
        }
      }, VV), dV = "shapes" === GV.style;
      return (0, KF.jsxs)(KF.Fragment, {
        children: [(0, KF.jsx)(iF.e, {
          label: kV("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: kV("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: kV("crosshairSettings:styleShapes")
          }],
          value: GV.style,
          onChange: VV => {
            iV("style", VV)
          }
        }), fV(kV("crosshairSettings:color"), "color", yl), lV("opacity", kV("crosshairSettings:opacity"), Xl), !dV && lV("size", kV("crosshairSettings:size"), Xl), dV && (0, KF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [yV("lines", kV("crosshairSettings:lines")), GV.lines && lV("lineLength", kV("crosshairSettings:lineLength")), GV.lines && lV("lineThickness", kV("crosshairSettings:lineThickness")), GV.lines && lV("gap", kV("crosshairSettings:gap")), GV.lines && yV("tStyle", kV("crosshairSettings:tStyle"))]
        }), dV && (0, KF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [yV("dot", kV("crosshairSettings:dot")), GV.dot && lV("dotSize", kV("crosshairSettings:dotSize"))]
        }), dV && (0, KF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [yV("circle", kV("crosshairSettings:circle")), GV.circle && lV("circleRadius", kV("crosshairSettings:circleRadius")), GV.circle && lV("circleThickness", kV("crosshairSettings:circleThickness"))]
        }), (0, KF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [lV("outline", kV("crosshairSettings:outline"), (VV => VV > 0 ? dl(VV) : kV("crosshairSettings:off"))), GV.outline > 0 && fV(kV("crosshairSettings:outlineColor"), "outlineColor", Il)]
        }), yV("growOnClick", kV("crosshairSettings:growOnClick")), dV && yV("forGuns", kV("crosshairSettings:forGuns"), kV("crosshairSettings:forGunsInfo"))]
      })
    }
    var Ll = FV(1664),
      jl = FV(7403),
      Rl = FV(7536),
      el = FV(7560),
      gl = FV(7574);
    const Yl = ["sky", "grass", "stone", "sand", "snow", "night"],
      wl = "4rem";

    function ol(VV) {
      return {
        backgroundImage: `url(${VV})`,
        backgroundSize: `${wl} ${wl}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function Ol(VV) {
      return {
        ...(() => {
          switch (VV) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return ol(jl);
            case "stone":
              return ol(Rl);
            case "sand":
              return ol(el);
            case "snow":
              return ol(gl);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function tl(VV) {
      return Object.freeze({
        ...ll.h,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...VV
      })
    }
    const ql = [{
        id: "default",
        settings: ll.h
      }, {
        id: "cross",
        settings: tl({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: tl({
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
        settings: tl({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: tl({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: tl({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: tl({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: tl({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      Al = ["growOnClick", "forGuns"];
    var Tl = FV(39209);

    function cl(VV) {
      let {
        label: GV,
        selected: FV,
        onClick: kV,
        className: iV,
        style: lV,
        children: fV
      } = VV;
      return (0, KF.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": FV,
        title: GV,
        "aria-label": GV,
        "data-pad-focusable": !0,
        className: dk()("CrosshairBackdropSwatch", iV, {
          Selected: FV
        }),
        style: lV,
        onClick: kV,
        children: fV
      })
    }

    function pl(VV) {
      let {
        backdrop: GV,
        onChange: FV,
        game: kV
      } = VV;
      const {
        t: iV
      } = (0, IV.D)();
      return (0, KF.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": iV("crosshairSettings:background"),
        children: [kV && (0, KF.jsx)(cl, {
          label: iV("crosshairSettings:bg_game"),
          selected: kV.selected,
          onClick: kV.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, KF.jsx)(GF.e, {
            name: "cube"
          })
        }), Yl.map((VV => (0, KF.jsx)(cl, {
          label: iV(`crosshairSettings:bg_${VV}`),
          selected: !(null !== kV && void 0 !== kV && kV.selected) && VV === GV,
          style: Ol(VV),
          onClick: () => {
            FV(VV)
          }
        }, VV)))]
      })
    }

    function al(VV) {
      let {
        settings: GV,
        touch: FV,
        backdrop: kV,
        onChange: iV
      } = VV;
      const {
        t: lV
      } = (0, IV.D)(), fV = function(VV) {
        var GV;
        return null !== (GV = ql.find((GV => (0, ll.u)(GV.settings, VV, Al)))) && void 0 !== GV ? GV : null
      }(GV);
      return (0, KF.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": lV("crosshairSettings:presets"),
        children: ql.map((VV => {
          const KV = (null === fV || void 0 === fV ? void 0 : fV.id) === VV.id;
          return (0, KF.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": KV,
            "data-pad-focusable": !0,
            className: dk()("CrosshairPreset", {
              Selected: KV
            }),
            onClick: () => {
              iV(function(VV, GV) {
                return {
                  ...GV.settings,
                  growOnClick: VV.growOnClick,
                  forGuns: VV.forGuns
                }
              }(GV, VV))
            },
            children: [(0, KF.jsx)("div", {
              className: "CrosshairPresetStage",
              style: Ol(kV),
              children: (0, KF.jsx)(Tl.c, {
                settings: VV.settings,
                touch: FV,
                inPreview: !0
              })
            }), (0, KF.jsx)("div", {
              className: "CrosshairPresetName",
              children: lV(`crosshairSettings:preset_${VV.id}`)
            })]
          }, VV.id)
        }))
      })
    }
    var Bl = FV(2334);

    function ml(VV, GV) {
      const [FV, iV] = (0, kV.useState)(!1), lV = () => {
        iV(!1)
      }, [fV, KV] = (0, kV.useState)(!1), yV = (0, kV.useRef)({
        growOnClick: VV.growOnClick,
        forGuns: VV.forGuns
      });
      (0, kV.useEffect)((() => {
        const GV = yV.current;
        yV.current = {
          growOnClick: VV.growOnClick,
          forGuns: VV.forGuns
        }, (VV.growOnClick && !GV.growOnClick || VV.forGuns && !GV.forGuns) && KV(!0)
      }), [VV.growOnClick, VV.forGuns]), (0, kV.useEffect)((() => {
        if (!fV) return;
        const VV = setTimeout((() => {
          KV(!1)
        }), 600);
        return () => {
          clearTimeout(VV)
        }
      }), [fV]);
      const IV = FV || fV;
      return {
        view: {
          pressed: IV,
          spread: IV && VV.forGuns && !VV.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: VV => {
            !VV.target.closest(GV) && (0, Bl.c)(VV.currentTarget, VV.pointerId) && iV(!0)
          },
          onPointerUp: lV,
          onPointerCancel: lV,
          onLostPointerCapture: lV
        }
      }
    }

    function Dl(VV) {
      let {
        settings: GV,
        touch: FV,
        backdrop: kV,
        className: iV,
        children: lV,
        label: fV
      } = VV;
      const KV = ml(GV, ".CrosshairStageControls");
      return (0, KF.jsxs)(Mk.e, {
        level: 2,
        className: dk()("CrosshairStage", iV),
        style: Ol(kV),
        ...KV.handlers,
        children: [(0, KF.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": fV,
          children: (0, KF.jsx)(Tl.c, {
            settings: GV,
            touch: FV,
            inPreview: !0,
            ...KV.view
          })
        }), lV]
      })
    }
    const Cl = "crosshairFullScreen";

    function Ul(VV) {
      let {
        settings: GV,
        touch: FV,
        backdrop: lV,
        onBackdrop: fV,
        inGame: KV,
        onChange: yV,
        onClose: dV
      } = VV;
      const {
        t: XV
      } = (0, IV.D)(), MV = (0, kV.useRef)(null);
      (0, Ll.v)("popup", MV, dV),
      function(VV) {
        const GV = (0, kV.useRef)(VV);
        GV.current = VV, (0, kV.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [Cl]: !0
          }, "");
          let VV = !1;
          const FV = () => {
            VV = !0, GV.current()
          };
          return window.addEventListener("popstate", FV), () => {
            var GV;
            window.removeEventListener("popstate", FV), !VV && null !== (GV = window.history.state) && void 0 !== GV && GV[Cl] && window.history.back()
          }
        }), [])
      }(dV);
      const jV = (0, kV.useRef)(dV);
      jV.current = dV, (0, kV.useEffect)((() => {
        function VV(VV) {
          "Escape" === VV.key && (VV.stopPropagation(), jV.current())
        }
        return window.addEventListener("keydown", VV, !0), () => {
          window.removeEventListener("keydown", VV, !0)
        }
      }), []);
      const RV = ml(GV, ".CrosshairFullScreenPanel"),
        [eV, gV] = (0, kV.useState)(!0),
        YV = eV && KV;
      (0, kV.useEffect)((() => {
        if (YV) return LV.e.set({
          crosshairGameView: !0
        }), () => {
          LV.e.set({
            crosshairGameView: !1
          })
        }
      }), [YV]);
      const [wV, oV] = (0, kV.useState)(!0);
      return (0, iV.createPortal)((0, KF.jsxs)("div", {
        ref: MV,
        className: "CrosshairFullScreen",
        style: YV ? void 0 : Ol(lV),
        ...RV.handlers,
        children: [(0, KF.jsx)(Tl.c, {
          settings: GV,
          touch: FV,
          inEditor: !0,
          ...RV.view
        }), (0, KF.jsxs)(Mk.e, {
          level: 2,
          className: dk()("CrosshairFullScreenPanel", {
            Collapsed: !wV
          }),
          children: [(0, KF.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, KF.jsx)(pl, {
              backdrop: lV,
              onChange: VV => {
                gV(!1), fV(VV)
              },
              game: KV ? {
                selected: YV,
                onSelect: () => {
                  gV(!0)
                }
              } : void 0
            }), (0, KF.jsx)(VF.W, {
              className: "CrosshairPanelToggle",
              ariaLabel: XV(wV ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                oV(!wV)
              },
              children: (0, KF.jsx)(GF.e, {
                name: wV ? "caret-up" : "pen"
              })
            }), (0, KF.jsx)(VF.d, {
              className: "CrosshairFullScreenDone",
              onClick: dV,
              padDefaultFocus: !0,
              children: XV("crosshairSettings:done")
            })]
          }), wV && (0, KF.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, KF.jsx)(al, {
              settings: GV,
              touch: FV,
              backdrop: lV,
              onChange: yV
            }), (0, KF.jsx)(Ml, {
              settings: GV,
              onChange: yV
            })]
          })]
        })]
      }), document.body)
    }
    var Jl = FV(5488),
      El = FV(39222);

    function ul(VV) {
      let {
        settings: GV,
        onChange: FV
      } = VV;
      const {
        t: iV
      } = (0, IV.D)(), lV = (0, El.i)(GV), [fV, KV] = (0, Jl.j)(), [yV, dV] = (0, kV.useState)(!1), XV = (0, kV.useRef)(null), [MV, LV] = (0, Jl.j)(), [jV, RV] = (0, kV.useState)(!1);
      return (0, KF.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, KF.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, KF.jsxs)(VF.W, {
            className: dk()("CrosshairCopy", {
              ActiveSecondaryButton: fV
            }),
            onClick: () => {
              (0, Jl.g)(lV, {
                useShareSheet: !1,
                onOutcome: VV => {
                  dV("failed" === VV), "copied" === VV && KV()
                }
              })
            },
            children: [(0, KF.jsx)(GF.e, {
              name: fV ? "check" : "copy"
            }), " ", iV(fV ? "general:copied" : "crosshairSettings:copy")]
          }), (0, KF.jsx)(kF.c, {
            className: "CrosshairPaste",
            domRef: XV,
            ariaLabel: iV("crosshairSettings:paste"),
            placeholderText: iV("crosshairSettings:paste"),
            onValueChange: VV => {
              const GV = (0, El.f)(VV);
              RV(!GV && VV.trim().length >= El.e), GV && (FV(GV), XV.current.value = "", LV())
            }
          })]
        }), yV && (0, KF.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: lV,
          "aria-label": iV("crosshairSettings:copy"),
          onFocus: VV => {
            VV.currentTarget.select()
          }
        }), (0, KF.jsxs)("div", {
          "aria-live": "polite",
          children: [jV && (0, KF.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: iV("crosshairSettings:pasteInvalid")
          }), MV && !jV && (0, KF.jsx)("div", {
            className: "CrosshairShareNote",
            children: iV("crosshairSettings:applied")
          })]
        })]
      })
    }
    var rl = FV(39227);
    let Zl = "sky";

    function Wl() {
      const {
        t: VV
      } = (0, IV.D)(), {
        isTouchScreen: GV,
        gameState: FV,
        clientEscMenuOptions: iV
      } = (0, LV.l)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), lV = (0, rl.i)(), [fV, KV] = (0, kV.useState)(Zl), yV = VV => {
        Zl = VV, KV(VV)
      }, [dV, XV] = (0, kV.useState)(!1);
      return (0, KF.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, KF.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, KF.jsx)(Dl, {
            className: "CrosshairPreviewStage",
            settings: lV,
            touch: GV,
            backdrop: fV,
            label: VV("crosshairSettings:preview"),
            children: (0, KF.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, KF.jsx)(pl, {
                backdrop: fV,
                onChange: yV
              }), (0, KF.jsxs)(VF.W, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  XV(!0)
                },
                children: [(0, KF.jsx)(GF.e, {
                  name: "expand"
                }), " ", VV("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, KF.jsx)("div", {
          className: "SettingBox",
          children: (0, KF.jsx)(al, {
            settings: lV,
            touch: GV,
            backdrop: fV,
            onChange: rl.e
          })
        }), (0, KF.jsx)(ul, {
          settings: lV,
          onChange: rl.e
        }), GV && (0, KF.jsx)(kl.e, {
          note: (0, Fl.f)(GV, iV.touchActionButtons) ? VV("crosshairSettings:touchNote") : void 0
        }), (0, KF.jsx)(Ml, {
          settings: lV,
          onChange: rl.e
        }), dV && (0, KF.jsx)(Ul, {
          settings: lV,
          touch: GV,
          backdrop: fV,
          onBackdrop: yV,
          inGame: "inGame" === FV,
          onChange: rl.e,
          onClose: () => {
            XV(!1)
          }
        })]
      })
    }
    var vl = FV(13009),
      Sl = FV(8107),
      Pl = FV(39236),
      Hl = FV(6640),
      nl = FV(2612),
      xl = FV(39241),
      sl = FV(10210),
      Nl = FV(1143);
    const zl = (0, kV.memo)((function() {
      const {
        clientEscMenuOptions: VV
      } = (0, LV.l)(["clientEscMenuOptions"]), {
        recording: GV,
        clipping: FV,
        hasClipBuffer: iV
      } = (0, fi.i)("replayRecorder"), lV = (0, fi.g)("connectedGame", (VV => VV.replay)), fV = (0, Hl.n)(), yV = !1 === (0, KV.l)("canRecordReplays"), IV = !(0, xl.j)();
      (0, kV.useEffect)((() => {
        dV.gameBridge.send("setRecorderPrefs", {
          clipping: VV.enableClipping,
          clipSeconds: VV.clipDurationSeconds
        })
      }), [VV.enableClipping, VV.clipDurationSeconds]);
      const XV = fV || lV,
        MV = !XV && !yV && !IV,
        RV = GV || MV,
        eV = MV,
        gV = eV && FV && !GV;

      function YV() {
        RV && dV.gameBridge.send("toggleRecording", null)
      }
      return (0, KF.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, KF.jsxs)("div", {
          className: "SettingBox",
          children: [(0, KF.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: GV ? (0, KF.jsxs)(KF.Fragment, {
              children: [(0, KF.jsxs)(VF.N, {
                className: "ReplayViewerCategoryButton",
                onClick: YV,
                disabled: !RV,
                children: [(0, KF.jsx)("span", {
                  children: "Stop Recording"
                }), (0, KF.jsx)(nl.e, {
                  noaAction: "recordGame"
                })]
              }), (0, KF.jsx)(Pl.c, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, KF.jsxs)(VF.d, {
              className: "ReplayViewerCategoryButton",
              onClick: YV,
              disabled: !RV,
              children: [(0, KF.jsx)("span", {
                children: "Start Recording"
              }), (0, KF.jsx)(nl.e, {
                noaAction: "recordGame"
              })]
            })
          }), IV && (0, KF.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: sl.b.appCantSave.text
          }), yV && !IV && (0, KF.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), XV && !GV && !IV && (0, KF.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, KF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, KF.jsx)(iF.d, {
            label: "Enable clipping",
            checked: VV.enableClipping,
            disabled: !eV,
            onClick: function(VV) {
              eV && LV.e.setClientEscMenuOptions({
                enableClipping: VV
              })
            },
            className: dk()({
              SettingBoxDisabled: !eV
            })
          }), (0, KF.jsx)(iF.g, {
            name: "Clip duration (seconds)",
            min: Nl.m,
            max: Nl.i,
            step: Nl.b,
            initValue: VV.clipDurationSeconds,
            onChange: function(VV) {
              LV.e.setClientEscMenuOptions({
                clipDurationSeconds: VV
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !eV || !VV.enableClipping
          })]
        }), (0, KF.jsxs)("div", {
          className: "SettingBox",
          children: [(0, KF.jsxs)(VF.d, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              gV && dV.gameBridge.send("saveClip", null)
            },
            disabled: !gV,
            children: [(0, KF.jsx)("span", {
              children: "Record clip"
            }), (0, KF.jsx)(nl.e, {
              noaAction: "recordClip"
            })]
          }), VV.enableClipping && !iV && eV && !GV && (0, KF.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), GV && (0, KF.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, KF.jsxs)("div", {
          className: "SettingBox",
          children: [(0, KF.jsxs)(VF.d, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, Hl.j)(!0), jV.f.close()
            },
            disabled: fV,
            children: [(0, KF.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, KF.jsx)(nl.e, {
              noaAction: "replayViewerOpen"
            })]
          }), fV && (0, KF.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, KF.jsxs)("div", {
          className: "SettingBox",
          children: [(0, KF.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, KF.jsx)("iframe", {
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
    var bl = FV(5086);
    const hl = {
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
    let Ql = hl,
      Vf = null,
      Gf = 0;

    function Ff() {
      var VV;
      const GV = fG.userContextManager.peekCurrentUserContextOwner();
      return null === GV ? null : null !== (VV = GV.signedInAccountId()) && void 0 !== VV ? VV : "guest"
    }

    function kf(VV, GV) {
      return VV.kind === GV.kind && VV.categories.bug === GV.categories.bug && VV.categories.feedback === GV.categories.feedback && VV.severities.bug === GV.severities.bug && VV.severities.feedback === GV.severities.feedback && VV.text === GV.text && VV.game === GV.game
    }

    function lf() {
      const VV = Ff();
      return null !== VV && null !== Vf && VV !== Vf && Kf(), {
        opened: Ql,
        owner: null !== VV && void 0 !== VV ? VV : Vf,
        confirmedSends: Gf
      }
    }

    function ff(VV, GV) {
      Ql = function(VV) {
        let {
          categories: GV,
          text: FV,
          game: kV
        } = VV;
        return null === GV.bug && null === GV.feedback && "" === FV && "" === kV
      }(VV) ? hl : VV, Vf = null !== GV && void 0 !== GV ? GV : Ff()
    }

    function Kf() {
      Ql = hl, Vf = null
    }
    const yf = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      If = {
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
      df = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      Xf = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      Mf = {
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
      Lf = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      jf = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      Rf = 1048576;

    function ef(VV) {
      return VV.contentTypes.some((VV => VV.startsWith("video/")))
    }

    function gf(VV) {
      return {
        min: String(VV.minTextLength),
        max: String(VV.maxFiles),
        size: String(Math.floor(VV.maxFileBytes / Rf))
      }
    }
    const Yf = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function wf(VV, GV) {
      return "attachmentTypeNotAllowed" !== VV || ef(GV) ? Yf[VV] : "feedback:fileTypeImages"
    }
    var of = FV(6088);
    const Of = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function tf(VV) {
      var GV;
      const FV = null === (GV = /\.([a-z0-9]+)$/i.exec(VV.name)) || void 0 === GV ? void 0 : GV[1].toLowerCase(),
        kV = "" === VV.type && void 0 !== FV ? Of[FV] : void 0;
      return void 0 === kV ? VV : new File([VV], VV.name, {
        type: kV,
        lastModified: VV.lastModified
      })
    }

    function qf(VV, GV) {
      return VV.contentTypes.some((VV => VV === GV))
    }

    function Af(VV) {
      let {
        files: GV,
        onChange: FV,
        limits: iV,
        disabled: lV
      } = VV;
      const {
        t: fV
      } = (0, IV.D)(), KV = (0, kV.useRef)(null), [yV, dV] = (0, kV.useState)(null), XV = gf(iV);
      return (0, KF.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, KF.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, KF.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [ef(iV) && fV("feedback:attachHintClips", XV), !ef(iV) && fV("feedback:attachHintImages", XV)]
          }), (0, KF.jsx)("input", {
            ref: KV,
            type: "file",
            accept: iV.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: VV => {
              var kV;
              const lV = Array.from(null !== (kV = VV.target.files) && void 0 !== kV ? kV : []);
              VV.target.value = "";
              const fV = function(VV, GV, FV) {
                const kV = [...VV];
                let iV = null;
                for (const lV of GV.map(tf)) {
                  let VV = null;
                  qf(FV, lV.type) ? 0 === lV.size ? VV = "invalid" : lV.size > FV.maxFileBytes ? VV = "attachmentTooLarge" : kV.length >= FV.maxFiles && (VV = "tooManyAttachments") : VV = "attachmentTypeNotAllowed", null === VV ? kV.push(lV) : iV ??= VV
                }
                return {
                  files: kV,
                  refusal: iV
                }
              }(GV, lV, iV);
              dV(fV.refusal), FV(fV.files)
            }
          }), (0, KF.jsx)(VF.d, {
            className: "PlayerFeedbackAttachButton",
            disabled: lV || GV.length >= iV.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, of.d)(KV.current)
            },
            children: fV("feedback:attach")
          })]
        }), GV.length > 0 && (0, KF.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: GV.map(((VV, kV) => {
            return (0, KF.jsxs)(Mk.e, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, KF.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: VV.name
              }), (0, KF.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (iV = VV.size, iV >= Rf ? `${(iV/Rf).toFixed(1)} MB` : `${Math.max(1,Math.round(iV/1024))} KB`)
              }), (0, KF.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": fV("feedback:removeFile", {
                  name: VV.name
                }),
                onClick: () => {
                  dV(null), FV(GV.filter(((VV, GV) => GV !== kV)))
                },
                children: (0, KF.jsx)(GF.e, {
                  name: "xmark"
                })
              })]
            }, `${kV}:${VV.name}`);
            var iV
          }))
        }), null !== yV && (0, KF.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: fV(wf(yV, iV), XV)
        })]
      })
    }

    function Tf(VV, GV, FV) {
      return VV.attachmentsRefused && GV > 0 ? "feedback:sentWithoutAttachments" : VV.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : jf[FV]
    }

    function pf(VV) {
      let {
        onSent: GV
      } = VV;
      const {
        t: FV
      } = (0, IV.D)(), {
        gameState: iV
      } = (0, LV.l)(["gameState"]), lV = HG(), [fV] = (0, kV.useState)(lf), {
        opened: KV
      } = fV, [dV, XV] = (0, kV.useState)(KV.kind), [MV, RV] = (0, kV.useState)(KV.categories), [eV, YV] = (0, kV.useState)(KV.severities), [wV, oV] = (0, kV.useState)(KV.text), [OV, tV] = (0, kV.useState)(KV.game), [qV, AV] = (0, kV.useState)([]), [TV, cV] = (0, kV.useState)(!1), [pV, aV] = (0, kV.useState)(null), [BV, mV] = (0, kV.useState)(0), DV = (0, kV.useRef)(!0), CV = (0, kV.useRef)(!1), UV = (0, kV.useRef)(KV);
      UV.current = {
        kind: dV,
        categories: MV,
        severities: eV,
        text: wV,
        game: OV
      }, (0, kV.useEffect)((() => () => {
        DV.current = !1, CV.current || function(VV, GV) {
          GV.confirmedSends !== Gf && kf(VV, GV.opened) || ff(VV, GV.owner)
        }(UV.current, fV)
      }), [fV]);
      const JV = "bug" === dV,
        EV = MV[dV],
        uV = eV[dV],
        rV = wV.trim(),
        ZV = rV.length >= lV.minTextLength,
        WV = null !== EV && ZV && !TV,
        vV = "inGame" !== iV,
        SV = !(0, yV.isMobileApp)(),
        PV = gf(lV),
        HV = async () => {
          if (null === EV || !WV) return;
          cV(!0), aV(null);
          const VV = OV.trim(),
            FV = {
              kind: dV,
              category: EV,
              ...null === uV ? {} : {
                severity: uV
              },
              text: rV,
              files: qV,
              ...vV && "" !== VV ? {
                game: VV
              } : {}
            },
            kV = UV.current;
          let iV;
          CV.current = !0, ff(kV, fV.owner);
          try {
            iV = await zG(FV)
          } catch (yV) {
            console.warn("The feedback form's report threw", yV), iV = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === iV.ok) return Gf++, kf(Ql, kV) && Kf(), Ai.i.showMessage({
            translationKey: Tf(iV, qV.length, dV)
          }), void GV();
          if (!DV.current) {
            const VV = "disabled" === iV.reason ? "feedback:disabled" : function(VV) {
              const GV = Ff();
              return kf(Ql, VV) && (null === GV || null === Vf || GV === Vf)
            }(kV) ? "feedback:failedKept" : "feedback:failed";
            return void Ai.i.showMessage({
              translationKey: VV
            })
          }
          const KV = function(VV, GV) {
            switch (VV.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return wf(VV.refusal, GV);
              default:
                return "feedback:failed"
            }
          }(iV, lV);
          CV.current = !1, cV(!1), aV(KV)
        }, nV = JV ? sV.map((VV => ({
          value: VV,
          label: FV(If[VV])
        }))) : NV.map((VV => ({
          value: VV,
          label: FV(df[VV])
        })));
      return (0, KF.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, KF.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: TV,
          children: (0, KF.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, KF.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, KF.jsx)(bl.c, {
                className: "PlayerFeedbackKind",
                ariaLabel: FV("feedback:title"),
                options: xV.map((VV => ({
                  value: VV,
                  label: FV(yf[VV])
                }))),
                value: dV,
                onChange: XV
              })
            }), (0, KF.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, KF.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: FV("feedback:type")
              }), (0, KF.jsx)(ii.b, {
                options: nV,
                value: null !== EV && void 0 !== EV ? EV : "",
                placeholder: FV("feedback:chooseType"),
                disabled: TV,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: VV => {
                  if (JV && "social" === VV.value) return mV(BV + 1), void
                  function(VV) {
                    "inGame" === VV ? (jV.f.openPage(gV.j.LOBBY_LEADERBOARD), Ai.i.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : yV.featureFlags.useSocialFeatures ? (jV.f.openPage(gV.j.SOCIAL), Ai.i.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : Ai.i.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(iV);
                  RV(JV ? {
                    ...MV,
                    bug: VV.value
                  } : {
                    ...MV,
                    feedback: VV.value
                  })
                }
              }, `${dV}-${BV}`)]
            }), (0, KF.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, KF.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: FV(Xf[dV])
              }), (0, KF.jsx)(bl.c, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: FV(Xf[dV]),
                options: bV.map((VV => ({
                  value: VV,
                  label: FV(Mf[dV][VV])
                }))),
                value: uV,
                onChange: VV => {
                  YV({
                    ...eV,
                    [dV]: VV
                  })
                }
              })]
            }), vV && (0, KF.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, KF.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: FV("general:game")
              }), (0, KF.jsx)(kF.c, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: KV.game,
                placeholderText: FV("feedback:gamePlaceholder"),
                ariaLabel: FV("feedback:gamePlaceholder"),
                onValueChange: tV
              })]
            }), (0, KF.jsx)(kF.c, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: lV.maxTextLength,
              defaultValue: KV.text,
              placeholderText: FV(Lf[dV]),
              ariaLabel: FV(Lf[dV]),
              onValueChange: oV
            }), (0, KF.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, KF.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!ZV && FV("feedback:tooShort", PV), ZV && null === EV && FV("feedback:chooseTypeToSend")]
              }), (0, KF.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${wV.length} / ${lV.maxTextLength}`
              })]
            }), SV && (0, KF.jsx)(Af, {
              files: qV,
              onChange: AV,
              limits: lV,
              disabled: TV
            }), JV && (0, KF.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: FV("feedback:playerReportNote")
            })]
          })
        }), null !== pV && (0, KF.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: FV(pV, PV)
        }), (0, KF.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, KF.jsx)(VF.d, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              HV()
            },
            disabled: !WV,
            loading: TV,
            children: FV("feedback:send")
          })
        })]
      })
    }

    function af() {
      const [VV, GV] = (0, kV.useState)(0);
      return (0, kV.useEffect)((() => {
        ! function() {
          try {
            aG = pG()
          } catch (VV) {
            aG = null, console.warn("The player report's viewport wasn't read", VV)
          }
        }()
      }), []), (0, KF.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, KF.jsx)(pf, {
          onSent: () => {
            GV((VV => VV + 1))
          }
        }, VV)
      })
    }
    var Bf = FV(4181),
      mf = FV(4179);

    function Df() {
      jV.f.close()
    }

    function Cf() {
      const [VV, GV] = (0, kV.useState)([]);
      return (0, kV.useEffect)((() => {
        let VV = !1;
        return (0, Bf.d)().then((FV => {
          VV || GV(FV)
        })).catch((VV => {
          console.warn("Failed to load the update logs", VV)
        })), () => {
          VV = !0
        }
      }), []), (0, KF.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, KF.jsx)("div", {
          className: "UpdateLogsContainer",
          children: VV.map(((VV, GV) => (0, KF.jsx)(mf.d, {
            updateLog: VV,
            index: GV,
            close: Df
          }, GV)))
        })
      })
    }

    function Uf() {
      return Promise.all([FV.e(104), FV.e(198), FV.e(199), FV.e(138)]).then((() => FV(44575))).then((VV => ({
        default: VV.ShaderPackCategory
      })), (VV => (console.error("Failed to load the shader pack settings", VV), {
        default: Jf
      })))
    }

    function Jf() {
      const {
        t: VV
      } = (0, IV.D)();
      return (0, KF.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: VV("shaderPack:tabLoadFailed")
      })
    }
    const Ef = (0, kV.lazy)((() => FV.e(350).then((() => FV(44564))).then((VV => ({
        default: VV.BloxdInformation
      }))))),
      uf = (0, kV.lazy)(Uf);

    function rf() {
      const VV = new Date,
        GV = 6 * (VV.getMonth() + VV.getDate()) % gV.D.length;
      return [...gV.D, ...gV.D].slice(GV, GV + 6)
    }

    function Zf() {
      const {
        t: VV
      } = (0, IV.D)(), [GV] = (0, kV.useState)(rf);
      return (0, KF.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, KF.jsxs)("div", {
          className: "SettingBox",
          children: [(0, KF.jsx)("div", {
            className: "AlternativeDomainsTitle",
            children: VV("settingsMenu:unblockedDomainsDescription")
          }), (0, KF.jsx)("div", {
            className: "AlternativeDomainsList",
            children: GV.map((VV => (0, KF.jsxs)(VF.d, {
              onClick: () => {
                window.open(`https://${VV}`)
              },
              children: [(0, KF.jsx)(GF.e, {
                name: "arrow-up-right-from-square"
              }), " ", VV]
            }, VV)))
          })]
        })
      })
    }
    const Wf = (0, kV.memo)((function(VV) {
      let {
        tab: GV,
        inGame: FV,
        minChunkAddDist: iV,
        setApplySettingsCallback: lV
      } = VV;
      switch (GV) {
        case "account":
          return (0, KF.jsx)(Fi, {
            inGame: FV
          });
        case "general":
          return (0, KF.jsx)(ji, {
            inGame: FV
          });
        case "audio":
          return (0, KF.jsx)(ei, {});
        case "notifications":
          return (0, KF.jsx)(Ui, {});
        case "graphics":
          return (0, KF.jsx)(Vl, {
            minChunkAddDist: iV,
            getValue: aV,
            onChange: CV,
            setApplySettingsCallback: lV
          });
        case "texturePack":
          return (0, KF.jsx)(Sl.b, {});
        case "DL":
          return (0, KF.jsx)(kV.Suspense, {
            fallback: (0, KF.jsx)(FF.c, {}),
            children: (0, KF.jsx)(uf, {
              setApplySettingsCallback: lV
            })
          });
        case "controls":
          return (0, KF.jsx)(Gl.h, {});
        case "crosshair":
          return (0, KF.jsx)(Wl, {});
        case "controller":
          return (0, KF.jsx)(vl.d, {});
        case "updateLog":
          return (0, KF.jsx)(Cf, {});
        case "information":
          return (0, KF.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, KF.jsx)("div", {
              className: "SettingBox",
              children: (0, KF.jsx)(kV.Suspense, {
                fallback: null,
                children: (0, KF.jsx)(Ef, {})
              })
            })
          });
        case "alternativeDomains":
          return (0, KF.jsx)(Zf, {});
        case "replayViewer":
          return (0, KF.jsx)(zl, {});
        case "developerTools":
          return (0, KF.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, KF.jsx)(yF, {
              setApplySettingsCallback: lV
            })
          });
        case "feedback":
          return (0, KF.jsx)(af, {})
      }
    }));

    function vf(VV) {
      return VV ? "general" : "account"
    }
    const Sf = new Map,
      Pf = [2, 2],
      Hf = (0, kV.memo)((function(VV) {
        let {
          show: GV
        } = VV;
        const {
          gameState: FV,
          openSettingsCategory: iV
        } = (0, LV.l)(["gameState", "openSettingsCategory"]), {
          userContext: AV
        } = (0, lV.e)(), {
          t: TV
        } = (0, IV.D)(), cV = bG(), pV = (0, kV.useContext)(hG.h).tabs, [BV, mV] = (0, kV.useState)(null), DV = (0, kV.useRef)(null), UV = (0, KV.l)("minChunkAddDist"), EV = "inGame" === FV, [rV, ZV] = (0, kV.useState)({
          tab: vf(EV),
          seq: 0
        }), WV = (0, kV.useRef)(0), [SV, PV] = (0, kV.useState)(null), xV = (0, kV.useRef)(SV);
        xV.current = SV;
        const [sV, NV] = (0, kV.useState)(!1), zV = (0, kV.useRef)(null), bV = (0, eV.f)(MV.g, (0, MV.c)()), hV = (VV, GV, FV) => {
          switch (VV) {
            case "replayViewer":
              return EV;
            case "developerTools":
              return (0, fV.e)(AV);
            case "texturePack":
              return yV.featureFlags.settings.canChangeTexturePack;
            case "DL":
              return yV.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return yV.featureFlags.useSocialFeatures || null !== AV.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== wV.siteUsed;
            case "controller":
              return yV.featureFlags.useControllerSupport && (bV || "controller" === GV);
            case "feedback":
              return FV;
            default:
              return !0
          }
        }, QV = rV.tab, VG = Object.keys(tV.e).filter((VV => hV(VV, QV, cV || sV))), GG = VG.includes(QV) ? QV : vf(EV), [FG, kG] = (0, kV.useState)(!1), iG = (0, kV.useRef)(null);
        if (FG !== GV)
          if (kG(GV), WV.current++, GV) {
            var lG;
            const VV = LV.e.get("openSettingsCategory");
            zV.current = VV, NV(cV);
            const GV = (0, qV.k)() ? Sf.get(EV) : void 0,
              FV = iG.current,
              kV = FV && jV.f.stack().includes(FV.screen) ? FV.tab : null,
              iV = null !== (lG = null !== VV && void 0 !== VV ? VV : kV) && void 0 !== lG ? lG : GV;
            iG.current = null, ZV({
              tab: void 0 !== iV && hV(iV, iV, cV) ? iV : vf(EV),
              seq: rV.seq + 1
            }), PV(null)
          } else {
            const VV = jV.f.stack().find((VV => "page" === VV.kind && VV.page === gV.j.SETTINGS));
            iG.current = VV ? {
              tab: GG,
              screen: VV
            } : null
          }(0, eV.d)("toggleFullCoordinateOverlay", (() => {
            const VV = aV("showCoordinates") && aV("showChunkCoordinates") && aV("showFPS");
            CV("showCoordinates", !VV), CV("showChunkCoordinates", !VV), CV("showFPS", !VV)
          }));
        const fG = null !== BV && void 0 !== BV ? BV : pV;
        (0, kV.useEffect)((() => {
          if (GV && null !== fG) return function(VV) {
            if (uV) return () => {};
            let GV = null,
              FV = null;
            const kV = () => {
                var VV;
                null !== FV && (clearTimeout(FV), FV = null), null === (VV = GV) || void 0 === VV || VV.disconnect(), GV = null
              },
              iV = () => {
                const GV = vV(VV);
                null !== GV && (uV = !0, kV(), (0, JV.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: nV(window.location.hostname, HV(GV))
                }))
              };
            return FV = setTimeout((() => {
              FV = null, iV(), uV || (GV = new MutationObserver(iV), GV.observe(VV, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), kV
          }(fG)
        }), [GV, fG]), (0, kV.useLayoutEffect)((() => {
          null !== DV.current && (DV.current.scrollTop = 0)
        }), [rV.seq]), (0, kV.useEffect)((() => {
          if ((0, YV.E)(UV)) return;
          const [VV, GV] = (0, XV.d)(), [FV, kV] = (0, oV.c)(UV), iV = (0, OV.d)(UV[0], VV, FV), lV = (0, OV.d)(UV[1], GV, kV);
          dV.gameBridge.send("setChunkAddDistance", {
            horizontal: iV,
            vertical: lV
          })
        }), [UV]);
        const KG = (0, kV.useCallback)((VV => {
            PV((() => VV))
          }), []),
          yG = (0, kV.useRef)(!1),
          IG = (0, kV.useRef)(null),
          dG = (0, kV.useCallback)((async () => {
            const VV = xV.current;
            if (null !== VV) {
              xV.current = null, PV(null), yG.current = !0;
              try {
                await VV()
              } finally {
                yG.current = !1;
                const VV = IG.current;
                IG.current = null, VV && (0, RV.B)(jV.f.stack()) === gV.j.SETTINGS && VV()
              }
            }
          }), []),
          XG = (0, kV.useCallback)((async VV => {
            Sf.set(EV, VV);
            const GV = ++WV.current;
            VV !== GG && await dG(), GV === WV.current && ZV((GV => ({
              tab: VV,
              seq: GV.seq + 1
            })))
          }), [EV, GG, dG]);
        return (0, kV.useEffect)((() => {
          if (null !== iV) {
            if (LV.e.set({
                openSettingsCategory: null
              }), zV.current === iV) return zV.current = null, void Sf.set(EV, iV);
            XG(iV)
          }
        }), [iV, EV, XG]), (0, kV.useEffect)((() => {
          if (!GV) return;
          const VV = jV.f.registerHold((VV => yG.current ? (IG.current = VV, !0) : null !== xV.current && (IG.current = VV, dG(), !0)));
          return () => {
            VV(), IG.current = null, dG()
          }
        }), [GV, dG]), GV ? (0, KF.jsx)(QG.e, {
          tabs: VG.map((VV => ({
            value: VV,
            icon: tV.e[VV].icon,
            label: TV(tV.e[VV].displayName)
          }))),
          value: GG,
          ariaLabel: TV("general:settings"),
          swipeable: !0,
          tabsRef: mV,
          tallTabs: !0,
          onChange: VV => {
            XG(VV)
          },
          children: (0, KF.jsx)("div", {
            ref: DV,
            className: "SettingsMenu",
            children: (0, KF.jsxs)("div", {
              className: "SettingsMenuRight",
              children: [(0, KF.jsx)(Wf, {
                tab: GG,
                inGame: EV,
                minChunkAddDist: null !== UV && void 0 !== UV ? UV : Pf,
                setApplySettingsCallback: KG
              }, GG), null !== SV && (0, KF.jsx)("div", {
                className: "SettingsMenuRightFooter",
                children: (0, KF.jsx)(VF.d, {
                  className: "SettingsMenuRightFooterButton",
                  onClick: () => {
                    dG()
                  },
                  children: TV("general:apply")
                })
              })]
            })
          })
        }) : null
      }));
    var nf = FV(4552);

    function xf() {
      const {
        userContext: VV
      } = (0, lV.e)();
      return (0, KF.jsxs)("div", {
        className: "CharacterCustomisationLoading",
        children: [(0, KF.jsx)("div", {
          className: "CharacterCustomisationLoadingItems"
        }), (0, KF.jsx)("div", {
          className: "CharacterCustomisationLoadingFigure",
          children: (0, KF.jsx)(nf.c, {
            outfit: VV.getPlayerCosmetics()
          })
        })]
      })
    }
    var sf = FV(4584),
      Nf = FV(3309),
      zf = FV(39244),
      bf = FV(5387);
    const hf = (0, kV.lazy)((() => (0, sf.e)((VV => VV.loadCharacterCustomisationUI()), (VV => VV.CharacterCustomisationUI)))),
      Qf = "openCustomisationTab";

    function VK(VV) {
      var GV, FV, iV;
      let {
        show: fV
      } = VV;
      const {
        t: KV
      } = (0, IV.D)(), {
        userContext: yV
      } = (0, lV.e)(), dV = (0, QF.usePurchasesAllowed)(), XV = (0, kV.useRef)(null);
      var MV, LV;
      yV !== fG.NULL_USER_CONTEXT && (null === (GV = XV.current) || void 0 === GV ? void 0 : GV.whamm) !== yV.whamm && (XV.current = {
        whamm: yV.whamm,
        mountKey: (null !== (MV = null === (LV = XV.current) || void 0 === LV ? void 0 : LV.mountKey) && void 0 !== MV ? MV : -1) + 1
      });
      const [jV, RV] = (0, kV.useState)("characters"), [YV, wV] = (0, kV.useState)({
        tab: "characters",
        seq: 0
      }), oV = VV => {
        wV((GV => ({
          tab: VV,
          seq: GV.seq + 1
        })))
      };
      (0, eV.d)(Qf, oV);
      const OV = null !== (0, bf.e)(),
        tV = yV.getOwnedCosmeticPacks(),
        qV = gV.Bc.filter((VV => "pet" === VV || "aura" === VV || "hands" === VV || "walk" === VV ? OV || (0, Nf.u)(VV).some((GV => GV !== `${VV}_none` && (0, Nf.J)(VV, GV, tV))) : "cape" !== VV && "nameColour" !== VV || ((0, TF.d)(yV.getPlayerRanks()) || dV || "cape" === VV && (0, Nf.u)(VV).some((GV => !(0, Nf.x)(VV, GV) && (0, Nf.J)(VV, GV, tV)))))).join(),
        AV = (0, kV.useMemo)((() => qV.split(",")), [qV]);
      return fV ? (0, KF.jsx)(QG.e, {
        tabs: AV.map((VV => ({
          value: VV,
          icon: gV.O[VV],
          label: KV(gV.S[VV])
        }))),
        value: jV,
        ariaLabel: KV("general:customize"),
        reselectable: !0,
        onChange: oV,
        children: (0, KF.jsx)("div", {
          className: "Menu CharCustomisation",
          children: (0, KF.jsx)("div", {
            className: "CharCustomisationMain",
            children: (0, KF.jsx)(kV.Suspense, {
              fallback: (0, KF.jsx)(xf, {}),
              children: (0, KF.jsx)(hf, {
                sections: AV,
                jump: YV,
                onSectionShown: RV
              }, null !== (FV = null === (iV = XV.current) || void 0 === iV ? void 0 : iV.mountKey) && void 0 !== FV ? FV : 0)
            })
          })
        })
      }) : null
    }
    var GK = FV(39246),
      FK = FV(7017),
      kK = FV(6427),
      iK = FV(6499),
      lK = FV(12876),
      fK = FV(39251),
      KK = FV(39257),
      yK = FV(9775),
      IK = FV(2812),
      dK = FV(7988);

    function XK(VV) {
      let {
        item: GV,
        size: FV
      } = VV;
      const {
        image: kV,
        schematicId: iV,
        imageColour: lV
      } = GV;
      if (iV) return (0, KF.jsx)("div", {
        className: "ShopSchematic",
        style: FV && {
          width: `${FV.width}rem`,
          height: `${FV.height}rem`
        },
        children: (0, KF.jsx)(dK.d, {
          game: {
            schematicId: iV
          }
        })
      });
      if ((0, yK.i)(kV)) {
        const VV = FV && `${FV.height}rem`;
        return (0, KF.jsx)("img", {
          src: ck.o[kV],
          style: FV && {
            width: VV,
            height: VV
          },
          alt: kV,
          draggable: !1
        })
      }
      var fV, KV, yV;
      if ((0, IK.f)(kV)) return FV ? (0, KF.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${FV.width}rem`,
          height: "0",
          minHeight: `${FV.height}rem`
        },
        children: (0, KF.jsx)(IK.e, {
          itemName: kV,
          amount: null !== (fV = GV.amount) && void 0 !== fV ? fV : 0,
          amountFontSize: FV.height / 4 + "rem",
          enchantmentTier: null === (KV = GV.enchant) || void 0 === KV ? void 0 : KV.tier
        })
      }) : (0, KF.jsx)(IK.e, {
        itemName: kV,
        amount: 0,
        enchantmentTier: null === (yV = GV.enchant) || void 0 === yV ? void 0 : yV.tier
      });
      const IV = kV.slice(-4);
      return ".jpg" === IV || ".png" === IV ? (0, KF.jsx)(MK, {
        image: kV,
        width: null === FV || void 0 === FV ? void 0 : FV.width
      }) : (0, KF.jsx)(GF.e, {
        name: kV,
        className: "SelectedItemImage",
        style: {
          color: lV
        }
      })
    }

    function MK(VV) {
      let {
        image: GV,
        width: FV
      } = VV;
      const {
        gameNameWithVariation: kV
      } = (0, fi.i)("connectedGame"), iV = GV.endsWith(".jpg");
      return (0, KF.jsx)("img", {
        className: dk()({
          ShopPixelImage: !iV
        }),
        style: void 0 === FV ? void 0 : {
          width: `${iV?1.6*FV:FV}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,AF.Ab)(kV)}/${GV}`,
        alt: GV,
        draggable: !1
      })
    }
    var LK = FV(2899),
      jK = FV(39087),
      RK = FV(2605),
      eK = FV(39262),
      gK = FV(1628),
      YK = FV(2325),
      wK = FV(12993),
      oK = FV(4314),
      OK = FV(4316),
      tK = FV(39265);
    const qK = [{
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

    function AK(VV) {
      for (const {
          threshold: GV,
          suffix: FV
        }
        of qK)
        if (VV >= GV) {
          const kV = VV / GV;
          return kV >= 100 ? `${Math.floor(kV)}${FV}` : kV >= 10 ? `${kV.toFixed(1).replace(/\.0$/,"")}${FV}` : `${kV.toFixed(2).replace(/\.?0+$/,"")}${FV}`
        } return String(VV)
    }
    const TK = {
        normal: "0.8em",
        big: "1em"
      },
      cK = (0, kV.memo)((function(VV) {
        let {
          item: GV,
          amount: FV = 0,
          size: kV = "normal",
          tier: iV = null
        } = VV;
        return (0, KF.jsx)("div", {
          className: dk()("SmpSlot", `SmpSlot-${kV}`),
          children: GV && (0, KF.jsx)(IK.e, {
            itemName: GV,
            amount: FV > 1 ? FV : 0,
            amountFontSize: TK[kV],
            enchantmentTier: iV
          })
        })
      }));

    function pK(VV) {
      let {
        enchant: GV
      } = VV;
      const FV = GV ? (0, fK.o)(GV.enchantments) : [];
      return 0 === FV.length ? null : (0, KF.jsx)("small", {
        className: "SmpEnchantments",
        children: FV.map((VV => {
          let [FV, kV] = VV;
          return (0, KF.jsxs)("span", {
            children: [(0, KF.jsx)(RK.c, {
              text: [{
                icon: (0, fK.i)(FV, null === GV || void 0 === GV ? void 0 : GV.enchantmentData)
              }]
            }), (0, fK.l)(FV, kV)]
          }, FV)
        }))
      })
    }

    function aK(VV) {
      let {
        amount: GV,
        exact: FV = !1,
        className: kV
      } = VV;
      return (0, KF.jsxs)("span", {
        className: dk()("SmpGold", kV),
        children: [(0, KF.jsx)("span", {
          className: "SmpCoin",
          children: (0, KF.jsx)(IK.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), FV ? GV.toLocaleString("en-US") : AK(GV)]
      })
    }

    function BK(VV) {
      let {
        className: GV,
        children: FV
      } = VV;
      return (0, KF.jsx)(Mk.e, {
        level: 3,
        size: "medium",
        surface: "raised",
        className: GV,
        children: FV
      })
    }

    function mK(VV) {
      let {
        className: GV,
        children: FV,
        ...kV
      } = VV;
      return (0, KF.jsx)(Mk.e, {
        ...kV,
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: GV,
        children: FV
      })
    }

    function DK(VV) {
      let {
        count: GV = 5,
        grid: FV = !1
      } = VV;
      return (0, KF.jsx)("div", {
        className: FV ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: GV
        }, ((VV, GV) => (0, KF.jsxs)(BK, {
          className: dk()(FV ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, KF.jsx)("div", {
            className: dk()("SmpSlot", FV ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, KF.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, KF.jsx)("b", {}), (0, KF.jsx)("small", {})]
          }), (0, KF.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, GV)))
      })
    }

    function CK(VV) {
      let {
        title: GV,
        children: FV
      } = VV;
      return (0, KF.jsxs)(Mk.e, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, KF.jsx)("b", {
          children: GV
        }), FV && (0, KF.jsx)("small", {
          children: FV
        })]
      })
    }

    function UK(VV) {
      let {
        entry: GV
      } = VV;
      return (0, KF.jsx)(CK, {
        title: (0, KF.jsx)(RK.c, {
          text: GV.item.customTitle
        }),
        children: (0, KF.jsx)(RK.c, {
          text: GV.item.description
        })
      })
    }

    function JK(VV) {
      return 0 === VV.options.length ? null : (0, KF.jsx)(bl.c, {
        ...VV,
        className: dk()("SmpChoice", VV.className),
        reselectable: !0
      })
    }

    function EK() {
      return (0, KF.jsx)("span", {
        className: "SmpLoader",
        children: (0, KF.jsx)(FF.c, {})
      })
    }

    function uK(VV) {
      let {
        value: GV,
        onChange: FV,
        min: iV = 1,
        max: lV,
        step: fV = 1,
        label: KV
      } = VV;
      const yV = (0, kV.useRef)(null),
        IV = (0, kV.useRef)(GV);
      IV.current = GV;
      const [dV, XV] = (0, kV.useState)(null), MV = VV => Math.max(iV, Math.min(lV, Math.floor(VV))), LV = VV => {
        const GV = IV.current,
          kV = "function" === typeof fV ? fV(GV, VV) : fV,
          iV = MV(GV + kV * VV);
        IV.current = iV, FV(iV)
      };
      (0, kV.useEffect)((() => {
        if (null === dV) return;
        let VV;
        const GV = () => {
            XV(null)
          },
          FV = setTimeout((() => {
            VV = setInterval((() => {
              LV(dV);
              const VV = IV.current;
              (dV > 0 ? VV >= lV : VV <= iV) && GV()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", GV), window.addEventListener("pointercancel", GV), window.addEventListener("blur", GV), () => {
          clearTimeout(FV), clearInterval(VV), window.removeEventListener("pointerup", GV), window.removeEventListener("pointercancel", GV), window.removeEventListener("blur", GV)
        }
      }), [dV]), (0, kV.useEffect)((() => {
        const VV = yV.current;
        VV && document.activeElement !== VV && VV.value !== String(GV) && (VV.value = String(GV))
      }), [GV]), (0, kV.useEffect)((() => {
        const VV = yV.current;
        if (!VV) return;
        const GV = () => {
          VV.value = String(IV.current)
        };
        return VV.addEventListener("blur", GV), () => {
          VV.removeEventListener("blur", GV)
        }
      }), []);
      const jV = VV => (0, KF.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${VV>0?"More":"Less"} ${KV}`,
        disabled: VV > 0 ? GV >= lV : GV <= iV,
        onPointerDown: GV => {
          0 === GV.button && (LV(VV), XV(VV))
        },
        onKeyDown: GV => {
          "Enter" !== GV.key && " " !== GV.key || LV(VV)
        },
        onContextMenu: VV => {
          VV.preventDefault()
        },
        children: VV > 0 ? "+" : "\u2212"
      });
      return (0, KF.jsxs)("div", {
        className: "SmpStepper",
        children: [jV(-1), (0, KF.jsx)(kF.c, {
          className: "SmpStepperInput",
          domRef: yV,
          defaultValue: String(GV),
          ariaLabel: KV,
          type: "text",
          blurOnEnter: !0,
          onValueChange: VV => {
            const GV = VV.replace(/[^\d]/g, "");
            yV.current && GV !== VV && (yV.current.value = GV), "" !== GV && FV(MV(Number(GV)))
          }
        }), jV(1)]
      })
    }

    function rK(VV) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, VV))) - 1))
    }
    var ZK = FV(39271),
      WK = FV(799);
    const vK = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    WK.t, AF.oc.length;
    new Map;
    var SK = FV(6317);

    function PK(VV, GV) {
      var FV;
      return GV && (null === (FV = VV[GV]) || void 0 === FV ? void 0 : FV.smp) || null
    }

    function HK(VV, GV) {
      const FV = [];
      for (const iV of (0, tK.q)(VV)) {
        var kV;
        const lV = VV[iV];
        (null === (kV = lV.smp) || void 0 === kV ? void 0 : kV.kind) === GV && FV.push({
          key: iV,
          item: lV,
          meta: lV.smp
        })
      }
      return FV
    }

    function nK(VV, GV) {
      var FV;
      return null !== (FV = HK(VV, GV)[0]) && void 0 !== FV ? FV : null
    }
    const xK = "50% 0% 50% 0%",
      sK = [{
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

    function NK(VV) {
      const GV = VV - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: FV,
          suffix: kV
        }
        of sK)
        if (GV >= FV) return `${Math.floor(GV/FV)}${kV}`;
      return "<1s"
    }

    function zK(VV) {
      const GV = VV.map(lK.i),
        FV = [];
      return GV.forEach(((VV, kV) => {
        const iV = function(VV) {
            const GV = VV.match(/\d+/);
            return GV ? Number(GV[0]) : 0
          }(VV),
          lV = kV === GV.length - 1;
        (lV || 1 === iV || 10 === iV || 100 === iV) && FV.push({
          label: VV,
          quantity: iV,
          isAll: lV
        })
      })), FV
    }
    let bK = null;

    function hK(VV, GV) {
      const FV = GV.trim().toLowerCase();
      if (!FV) return [];
      const kV = VV => {
          if (VV === FV) return 0;
          if (VV.startsWith(FV)) return 1;
          const GV = VV.indexOf(FV);
          return -1 === GV ? -1 : 2 + GV
        },
        iV = [];
      for (const KV of VV) {
        const VV = [kV(KV.lowerLabel), kV(KV.lowerName)].filter((VV => -1 !== VV));
        VV.length && iV.push({
          item: KV,
          rank: Math.min(...VV)
        })
      }
      if (iV.length > 0) return iV.sort(((VV, GV) => VV.rank - GV.rank)).map((VV => VV.item));
      const lV = [...FV],
        fV = VV => {
          let GV = 0;
          for (const FV of lV) {
            if (GV = VV.indexOf(FV, GV), -1 === GV) return !1;
            GV++
          }
          return !0
        };
      return VV.filter((VV => fV(VV.lowerLabel) || fV(VV.lowerName)))
    }

    function QK(VV, GV) {
      var FV;
      return null !== (FV = null === VV || void 0 === VV ? void 0 : VV[GV]) && void 0 !== FV ? FV : GV
    }

    function Vy(VV, GV) {
      const FV = VV.userInput;
      return void 0 !== GV && "dropdown" === (null === FV || void 0 === FV ? void 0 : FV.type) && FV.dropdownOptions.map(lK.i).includes(GV) ? GV : function(VV) {
        const GV = VV.userInput;
        if ("dropdown" !== (null === GV || void 0 === GV ? void 0 : GV.type) || 0 === GV.dropdownOptions.length) return null;
        const FV = GV.dropdownOptions.map(lK.i);
        return GV.initialValue && FV.includes(GV.initialValue) ? GV.initialValue : FV[FV.length - 1]
      }(VV)
    }

    function Gy(VV) {
      return void 0 === VV ? "" : JSON.stringify(VV)
    }
    const Fy = (0, kV.createContext)(null);

    function ky() {
      return (0, kV.useContext)(Fy)
    }
    var iy = FV(5570);
    const ly = (0, kV.memo)((function(VV) {
        let {
          name: GV,
          label: FV,
          onPick: kV
        } = VV;
        return (0, KF.jsxs)(mK, {
          className: "SmpCatalogueTile",
          title: FV,
          onClick: () => {
            kV(GV)
          },
          children: [(0, KF.jsx)(cK, {
            item: GV,
            size: "big"
          }), (0, KF.jsx)("span", {
            children: FV
          })]
        })
      })),
      fy = (0, kV.memo)((function(VV) {
        let {
          items: GV,
          query: FV,
          onPick: iV
        } = VV;
        const {
          t: lV
        } = (0, IV.D)(), [fV, KV] = (0, kV.useState)(new Set), yV = (0, kV.useMemo)((() => function(VV) {
          const GV = new Map;
          for (const FV of VV) {
            let VV = GV.get(FV.category);
            VV || (VV = [], GV.set(FV.category, VV)), VV.push(FV)
          }
          return [...vK, "other"].filter((VV => GV.has(VV))).map((VV => ({
            category: VV,
            items: GV.get(VV)
          })))
        }(GV)), [GV]), dV = (0, kV.useMemo)((() => hK(GV, FV).slice(0, 60)), [GV, FV]);
        return FV.trim() ? 0 === dV.length ? (0, KF.jsx)(CK, {
          title: lV("smpShop:noItemsFound", {
            query: FV.trim()
          }),
          children: lV("smpShop:tryShorterName")
        }) : (0, KF.jsx)(iy.e, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: xK,
          observerUpdateDeps: [FV],
          children: dV.map((VV => (0, KF.jsx)(ly, {
            name: VV.name,
            label: VV.label,
            onPick: iV
          }, VV.name)))
        }) : (0, KF.jsx)(KF.Fragment, {
          children: yV.map((VV => {
            let {
              category: GV,
              items: FV
            } = VV;
            const kV = fV.has(GV) || FV.length <= 48,
              yV = kV ? FV : FV.slice(0, 48);
            return (0, KF.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, KF.jsxs)("h4", {
                children: [lV("other" === GV ? "smpShop:otherItems" : `creativeInventory:${GV}`), !kV && (0, KF.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    KV(new Set([...fV, GV]))
                  },
                  children: lV("smpShop:showAll", {
                    count: FV.length
                  })
                })]
              }), (0, KF.jsx)(iy.e, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: xK,
                observerUpdateDeps: [kV],
                children: yV.map((VV => (0, KF.jsx)(ly, {
                  name: VV.name,
                  label: VV.label,
                  onPick: iV
                }, VV.name)))
              })]
            }, GV)
          }))
        })
      }));

    function Ky(VV, GV) {
      const {
        searched: FV,
        shown: iV,
        searchFor: lV,
        loading: fV
      } = function(VV, GV) {
        var FV;
        const iV = ky(),
          [lV, fV] = (0, kV.useState)(void 0),
          KV = (0, kV.useRef)(void 0),
          yV = (0, kV.useRef)(0),
          IV = (0, kV.useRef)(void 0),
          dV = null !== (FV = null === VV || void 0 === VV ? void 0 : VV.meta.item) && void 0 !== FV ? FV : null,
          XV = !!VV && iV.isPending(VV.key);
        (0, kV.useEffect)((() => {
          if (!VV || XV || !GV || void 0 === lV || lV === dV) return;
          const FV = lV === KV.current && iV.gaveUpAt(VV.key) > yV.current && IV.current !== lV;
          (lV !== KV.current || FV) && iV.act(VV.key, null !== lV && void 0 !== lV ? lV : "*", FV) && (FV && (IV.current = lV), KV.current = lV, yV.current = Date.now())
        }), [VV, XV, GV, lV, dV, iV]);
        const MV = (0, kV.useCallback)((VV => {
            KV.current = void 0, IV.current = void 0, fV(VV)
          }), []),
          LV = void 0 !== lV && lV !== dV && (XV || KV.current !== lV);
        return {
          searched: dV,
          shown: LV ? lV : dV,
          searchFor: MV,
          loading: LV || XV || null !== dV && !GV
        }
      }(VV, GV), KV = (0, kV.useMemo)((() => function() {
        var VV;
        let GV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          kV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const iV = `${(0,SK.i)()}\x1f${GV.join("\x1e")}\x1f${FV.join("\x1e")}\x1f${JSON.stringify(kV)}`;
        if ((null === (VV = bK) || void 0 === VV ? void 0 : VV.key) === iV) return bK.items;
        const lV = new Set(FV),
          fV = new Set,
          KV = [],
          yV = (VV, GV) => {
            var FV;
            if (!VV || fV.has(VV) || lV.has(VV)) return;
            fV.add(VV);
            const iV = null !== (FV = kV[VV]) && void 0 !== FV ? FV : VV;
            KV.push({
              name: VV,
              label: iV,
              lowerLabel: iV.toLowerCase(),
              lowerName: VV.toLowerCase(),
              category: GV
            })
          };
        for (const dV of (0, ZK.creativeItemIds)()) {
          var IV;
          (0, ZK.itemIsDisabled)(dV, !0, !0, !1) || (0, ZK.showOnlyInCreativeSearch)(dV) || yV((0, SK.f)(dV), null !== (IV = (0, ZK.creativeCategoryOf)(dV)) && void 0 !== IV ? IV : "other")
        }
        for (const dV of GV) yV(dV, "other");
        return bK = {
          key: iV,
          items: KV
        }, KV
      }(null === VV || void 0 === VV ? void 0 : VV.meta.extra, null === VV || void 0 === VV ? void 0 : VV.meta.excluded, null === VV || void 0 === VV ? void 0 : VV.meta.names)), [null === VV || void 0 === VV ? void 0 : VV.meta.extra, null === VV || void 0 === VV ? void 0 : VV.meta.excluded, null === VV || void 0 === VV ? void 0 : VV.meta.names]), [yV, IV] = (0, kV.useState)(""), [dV, XV] = (0, kV.useState)(0), [MV, LV] = (0, kV.useState)("recent"), jV = (0, kV.useCallback)((VV => {
        IV(""), XV((VV => VV + 1)), lV(VV)
      }), [lV]), RV = "browse" === MV || "" !== yV.trim();
      return {
        searched: FV,
        shown: iV,
        searchFor: lV,
        loading: fV,
        catalogue: KV,
        names: null === VV || void 0 === VV ? void 0 : VV.meta.names,
        query: yV,
        setQuery: IV,
        searchBoxKey: dV,
        pickItem: jV,
        setView: LV,
        browsing: RV
      }
    }

    function yy(VV) {
      let {
        browser: GV,
        children: FV
      } = VV;
      const {
        t: kV
      } = (0, IV.D)(), iV = ky();
      return (0, KF.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, KF.jsx)("div", {
          className: "SmpSearch",
          children: (0, KF.jsx)(kF.c, {
            className: "SmpSearchInput",
            placeholderText: kV("smpShop:searchPlaceholder"),
            defaultValue: GV.query,
            onValueChange: VV => {
              GV.setQuery(VV), GV.searched && VV.trim() && GV.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const VV = hK(GV.catalogue, GV.query)[0];
              VV ? GV.pickItem(VV.name) : GV.query.trim() && iV.notify(kV("smpShop:noItemsFound", {
                query: GV.query.trim()
              }))
            }
          }, GV.searchBoxKey)
        }), FV]
      })
    }

    function Iy(VV) {
      let {
        browser: GV,
        recentLabel: FV,
        children: kV
      } = VV;
      const {
        t: iV
      } = (0, IV.D)();
      return (0, KF.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, KF.jsx)(JK, {
          options: [{
            value: "recent",
            label: FV
          }, {
            value: "browse",
            label: iV("smpShop:browseItems")
          }],
          value: GV.browsing ? "browse" : "recent",
          onChange: GV.setView,
          ariaLabel: iV("smpShop:show")
        }), !GV.browsing && kV]
      })
    }

    function dy(VV) {
      let {
        item: GV,
        names: FV,
        summary: kV,
        onBack: iV,
        children: lV
      } = VV;
      const {
        t: fV
      } = (0, IV.D)();
      return (0, KF.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, KF.jsx)(VF.c, {
          className: "SmpBackButton",
          onClick: iV,
          children: fV("general:back")
        }), (0, KF.jsx)(cK, {
          item: GV,
          size: "big"
        }), (0, KF.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, KF.jsx)("b", {
            children: QK(FV, GV)
          }), kV && (0, KF.jsx)("small", {
            children: kV
          })]
        }), lV]
      })
    }

    function Xy(VV) {
      let {
        browser: GV,
        className: FV,
        action: kV,
        above: iV,
        list: lV,
        summary: fV,
        recentLabel: KV,
        listControls: yV,
        onBack: IV
      } = VV;
      return (0, KF.jsxs)("div", {
        className: dk()("SmpScreen", FV),
        children: [(0, KF.jsx)(yy, {
          browser: GV,
          children: kV
        }), GV.shown && (0, KF.jsx)(dy, {
          item: GV.shown,
          names: GV.names,
          summary: !GV.loading && fV,
          onBack: () => {
            null === IV || void 0 === IV || IV(), GV.searchFor(null)
          },
          children: yV
        }), iV, GV.shown ? lV : (0, KF.jsxs)(KF.Fragment, {
          children: [(0, KF.jsx)(Iy, {
            browser: GV,
            recentLabel: KV,
            children: yV
          }), GV.browsing ? (0, KF.jsx)(fy, {
            items: GV.catalogue,
            query: GV.query,
            onPick: GV.pickItem
          }) : lV]
        })]
      })
    }

    function My(VV, GV) {
      const FV = VV.map((VV => {
        let {
          meta: GV
        } = VV;
        return GV.pricePerItem
      }));
      return "min" === GV ? Math.min(...FV) : Math.max(...FV)
    }
    var Ly = FV(10336);
    const jy = (0, kV.memo)((function(VV) {
      var GV, FV, kV;
      const {
        t: iV
      } = (0, IV.D)(), lV = null === VV.seller, fV = VV.quantity * VV.pricePerItem;
      return (0, KF.jsxs)(BK, {
        className: VV.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, KF.jsx)(cK, {
          item: VV.item,
          amount: VV.quantity,
          size: VV.grid ? "big" : "normal",
          tier: null !== (GV = null === (FV = VV.enchant) || void 0 === FV ? void 0 : FV.tier) && void 0 !== GV ? GV : null
        }), (0, KF.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, KF.jsx)("b", {
            children: (0, KF.jsx)(RK.c, {
              text: null !== (kV = VV.title) && void 0 !== kV ? kV : `${VV.quantity}x ${VV.item}`
            })
          }), (0, KF.jsx)(pK, {
            enchant: VV.enchant
          }), (0, KF.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, KF.jsx)("span", {
              children: lV ? iV("smpShop:you") : (0, KF.jsx)(RK.c, {
                text: [{
                  entityName: VV.seller
                }]
              })
            }), (0, KF.jsx)("span", {
              children: iV("smpShop:timeLeft", {
                time: NK(VV.expiresAt)
              })
            })]
          })]
        }), (0, KF.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, KF.jsx)(aK, {
            amount: VV.pricePerItem
          }), (0, KF.jsx)("small", {
            children: iV("smpShop:each")
          })]
        }), (0, KF.jsx)(VF.d, {
          className: "SmpBuyButton",
          disabled: lV || !VV.canAfford && !VV.busy,
          loading: VV.busy,
          onClick: () => {
            VV.onBuy(VV.itemKey)
          },
          children: lV ? iV("smpShop:yours") : (0, KF.jsx)(aK, {
            amount: fV
          })
        })]
      })
    }));

    function Ry(VV) {
      let {
        view: GV,
        onChange: FV
      } = VV;
      const {
        t: kV
      } = (0, IV.D)();
      return (0, KF.jsx)(bl.c, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: kV("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, KF.jsx)(GF.e, {
            name: "list"
          }),
          ariaLabel: kV("smpShop:listView")
        }, {
          value: "grid",
          label: (0, KF.jsx)(GF.e, {
            name: "grid-2"
          }),
          ariaLabel: kV("smpShop:gridView")
        }],
        value: GV,
        onChange: FV
      })
    }

    function ey(VV) {
      let {
        entries: GV,
        view: FV
      } = VV;
      const {
        t: kV
      } = (0, IV.D)(), iV = ky(), lV = "grid" === FV;
      return (0, KF.jsxs)(KF.Fragment, {
        children: [!lV && (0, KF.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, KF.jsx)("span", {}), (0, KF.jsx)("span", {
            children: kV("smpShop:columnItem")
          }), (0, KF.jsx)("span", {
            children: kV("smpShop:columnPriceEach")
          }), (0, KF.jsx)("span", {
            children: kV("smpShop:columnTotal")
          })]
        }), (0, KF.jsx)(iy.e, {
          lazyLoadedClassName: lV ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: xK,
          observerUpdateDeps: [GV.length],
          children: GV.map((VV => {
            let {
              key: GV,
              item: FV,
              meta: kV
            } = VV;
            const fV = kV.quantity * kV.pricePerItem;
            return (0, KF.jsx)(jy, {
              itemKey: GV,
              item: kV.item,
              title: FV.customTitle,
              quantity: kV.quantity,
              pricePerItem: kV.pricePerItem,
              seller: kV.seller,
              expiresAt: kV.expiresAt,
              enchant: FV.enchant,
              busy: iV.isPending(GV) || null !== kV.seller && !1 === FV.canBuy,
              canAfford: iV.canAfford(FV, fV),
              grid: lV,
              onBuy: iV.act
            }, GV)
          }))
        }, FV)]
      })
    }
    const gy = [1, 10, 100],
      Yy = [1, 10, 100, 999];

    function wy(VV) {
      var GV, FV, iV, lV, fV, KV, yV, dV, XV, MV;
      const {
        t: LV
      } = (0, IV.D)(), jV = ky(), {
        creator: RV,
        mode: eV
      } = VV, [gV, YV] = (0, kV.useState)(null !== (GV = null === RV || void 0 === RV ? void 0 : RV.meta.item) && void 0 !== GV ? GV : null), [wV, oV] = (0, kV.useState)(1), [OV, tV] = (0, kV.useState)(0), [qV, AV] = (0, kV.useState)(""), [TV, cV] = (0, kV.useState)(0), pV = (0, kV.useRef)(gV), aV = (0, kV.useRef)(!1), [BV, mV] = (0, kV.useState)(!1), DV = null !== (FV = null === RV || void 0 === RV ? void 0 : RV.meta.item) && void 0 !== FV ? FV : null, CV = null !== (iV = null === RV || void 0 === RV ? void 0 : RV.meta.owned) && void 0 !== iV ? iV : 0;
      (0, kV.useEffect)((() => {
        VV.searching || null === DV || DV === pV.current || (pV.current = DV, aV.current = !1, YV(DV), tV(0), oV("list" === eV ? Math.max(1, CV) : 1))
      }), [DV, VV.searching]);
      const UV = !!RV && !!gV && RV.meta.item === gV,
        JV = UV ? RV.meta.owned : null !== (lV = null === (fV = VV.inventory) || void 0 === fV || null === (KV = fV.find((VV => VV.item === gV))) || void 0 === KV ? void 0 : KV.quantity) && void 0 !== lV ? lV : 0,
        EV = "list" === eV ? Math.max(1, JV) : 45954,
        uV = null !== (yV = VV.prices[0]) && void 0 !== yV ? yV : null,
        rV = VV.prices.length ? Math.round(VV.prices.reduce(((VV, GV) => VV + GV), 0) / VV.prices.length) : null,
        ZV = null === (dV = VV.inventory) || void 0 === dV || null === (XV = dV.find((VV => VV.item === gV))) || void 0 === XV ? void 0 : XV.sellPrice;
      (0, kV.useEffect)((() => {
        var VV;
        UV && (oV((VV => "list" === eV ? Math.min(Math.max(1, VV), Math.max(1, JV)) : VV)), aV.current || tV(null !== (VV = null !== uV && void 0 !== uV ? uV : rV) && void 0 !== VV ? VV : Math.max(1, null !== ZV && void 0 !== ZV ? ZV : 1)))
      }), [UV, JV, gV, uV, rV]);
      const WV = VV => {
          aV.current = !0, tV(VV)
        },
        vV = GV => {
          var FV, kV, iV;
          pV.current = GV, aV.current = !1, mV(!1), AV(""), cV((VV => VV + 1)), YV(GV), tV(0), oV("list" === eV && null !== (FV = null === (kV = VV.inventory) || void 0 === kV || null === (iV = kV.find((VV => VV.item === GV))) || void 0 === iV ? void 0 : iV.quantity) && void 0 !== FV ? FV : 1), (null === RV || void 0 === RV ? void 0 : RV.meta.item) !== GV && VV.onPickItem(GV)
        },
        SV = wV * OV,
        PV = "list" === eV && null !== RV && void 0 !== RV && RV.meta.fee ? function(VV, GV) {
          const FV = Math.max(0, GV - VV.taxFreeAllowance);
          return Math.ceil(Math.round(FV * VV.rate * 1e6) / 1e6)
        }(RV.meta.fee, SV) : 0,
        HV = !!RV && jV.isPending(RV.key),
        nV = UV && !VV.searching && wV >= 1 && OV >= 1 && ("order" === eV || JV >= wV) && !HV,
        xV = !!gV && !UV && !VV.searching && wV >= 1 && OV >= 1,
        sV = () => {
          nV ? jV.act(RV.key, `${wV}|${OV}`) : xV && (VV.onPickItem(gV), mV(!0))
        };
      (0, kV.useEffect)((() => {
        BV && UV && !VV.searching && (mV(!1), sV())
      }), [BV, UV, VV.searching]);
      const NV = !!gV && !UV && (VV.searching || BV),
        zV = gV ? QK(VV.names, gV) : "",
        bV = (0, kV.useMemo)((() => hK(VV.catalogue, qV).slice(0, 8)), [VV.catalogue, qV]),
        hV = ("list" === eV ? gy.filter((VV => VV < JV)) : Yy).map((VV => ({
          value: VV,
          label: String(VV)
        })));
      "list" === eV && JV > 0 && hV.push({
        value: JV,
        label: LV("smpShop:all", {
          count: JV
        })
      });
      const QV = [];
      return null !== uV && (uV > 1 && QV.push({
        value: uV - 1,
        label: LV("smpShop:undercut", {
          price: AK(uV - 1)
        })
      }), QV.push({
        value: uV,
        label: LV("smpShop:lowest", {
          price: AK(uV)
        })
      })), null !== rV && rV !== uV && QV.push({
        value: rV,
        label: LV("smpShop:average", {
          price: AK(rV)
        })
      }), (0, KF.jsxs)(Mk.e, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, KF.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, KF.jsx)("b", {
            children: LV("list" === eV ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, KF.jsx)(mK, {
            className: "SmpIconButton",
            "aria-label": LV("smpShop:close"),
            onClick: VV.onClose,
            children: (0, KF.jsx)(GF.e, {
              name: "xmark"
            })
          })]
        }), "list" === eV && (0, KF.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (MV = VV.inventory) && void 0 !== MV && MV.length ? VV.inventory.map((VV => {
            let {
              item: GV,
              quantity: FV
            } = VV;
            return (0, KF.jsx)(mK, {
              title: GV,
              className: dk()("SmpPickerSlot", {
                SmpPickerSlotOn: GV === gV
              }),
              onClick: () => {
                vV(GV)
              },
              children: (0, KF.jsx)(cK, {
                item: GV,
                amount: FV
              })
            }, GV)
          })) : (0, KF.jsx)("span", {
            className: "SmpMuted",
            children: LV("smpShop:nothingToList")
          })
        }), ("list" === eV || !gV) && (0, KF.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, KF.jsx)(kF.c, {
            className: "SmpSearchInput",
            placeholderText: LV("list" === eV ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: qV,
            onValueChange: AV,
            blurOnEnter: !0,
            onEnter: () => {
              bV[0] && vV(bV[0].name)
            }
          }, TV), bV.length > 0 && (0, KF.jsx)("div", {
            className: "SmpPicker",
            children: bV.map((VV => {
              let {
                name: GV
              } = VV;
              return (0, KF.jsx)(mK, {
                title: GV,
                className: dk()("SmpPickerSlot", {
                  SmpPickerSlotOn: GV === gV
                }),
                onClick: () => {
                  vV(GV)
                },
                children: (0, KF.jsx)(cK, {
                  item: GV
                })
              }, GV)
            }))
          })]
        }), gV && (0, KF.jsxs)(KF.Fragment, {
          children: [(0, KF.jsxs)("div", {
            className: "SmpPickedName",
            children: [zV, NV && (0, KF.jsx)(EK, {})]
          }), (0, KF.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, KF.jsxs)("div", {
              className: "SmpField",
              children: [(0, KF.jsxs)("span", {
                children: [LV("smpShop:quantity"), "list" === eV && UV && (0, KF.jsx)("small", {
                  children: LV("smpShop:youHave", {
                    count: JV
                  })
                })]
              }), (0, KF.jsx)(uK, {
                value: wV,
                onChange: oV,
                max: EV,
                label: LV("smpShop:quantity")
              }), (0, KF.jsx)(JK, {
                options: hV,
                value: wV,
                onChange: oV,
                ariaLabel: LV("smpShop:quantity")
              })]
            }), (0, KF.jsxs)("div", {
              className: "SmpField",
              children: [(0, KF.jsx)("span", {
                children: LV("smpShop:pricePerItem")
              }), (0, KF.jsx)(uK, {
                value: Math.max(1, OV),
                onChange: WV,
                max: 9999999,
                step: rK,
                label: LV("smpShop:pricePerItem")
              }), (0, KF.jsx)(JK, {
                options: QV,
                value: OV,
                onChange: WV,
                ariaLabel: LV("smpShop:pricePerItem")
              })]
            })]
          }), "list" === eV && (0, KF.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, KF.jsxs)("span", {
              children: [LV("smpShop:youGet"), " ", (0, KF.jsx)(aK, {
                amount: Math.max(0, SV - PV),
                exact: !0
              })]
            }), (0, KF.jsx)("small", {
              children: PV > 0 ? LV("smpShop:listingFee", {
                fee: PV.toLocaleString("en-US")
              }) : LV("smpShop:listingRules")
            })]
          }), (0, KF.jsx)(VF.l, {
            className: "SmpSubmit",
            disabled: !nV && !xV && !HV,
            loading: HV || NV || UV && VV.searching,
            onClick: sV,
            children: "list" === eV ? LV("smpShop:listButton", {
              count: wV,
              item: zV
            }) : (0, KF.jsxs)(KF.Fragment, {
              children: [LV("smpShop:orderButton", {
                count: wV,
                item: zV
              }), " ", OV >= 1 && (0, KF.jsx)(aK, {
                amount: SV
              })]
            })
          })]
        })]
      })
    }

    function oy() {
      var VV;
      const {
        t: GV
      } = (0, IV.D)(), FV = ky(), iV = null === (VV = FV.shopInfo[FV.categoryKey]) || void 0 === VV ? void 0 : VV.items, lV = nK(iV, "search"), fV = nK(iV, "creator"), KV = HK(iV, "enchantedCreator"), yV = HK(iV, "listing"), dV = nK(iV, "empty"), XV = Ky(lV, yV.length > 0 || null !== dV), {
        searched: MV,
        shown: LV,
        loading: jV
      } = XV, [RV, eV] = (0, kV.useState)(!1), [gV, YV] = function() {
        const [VV, GV] = (0, Ly.c)("smpMarketView", "list");
        return ["grid" === VV ? "grid" : "list", GV]
      }(), wV = "grid" === gV, oV = (0, kV.useMemo)((() => yV.filter((VV => {
        let {
          meta: GV
        } = VV;
        return null !== GV.seller && GV.item === MV
      })).map((VV => {
        let {
          meta: GV
        } = VV;
        return GV.pricePerItem
      })).sort(((VV, GV) => VV - GV))), [yV, MV]), OV = (0, kV.useMemo)((() => {
        const VV = new Set(XV.catalogue.map((VV => {
          let {
            name: GV
          } = VV;
          return GV
        })));
        return function(VV) {
          for (const GV in VV)
            if ("sell" === VV[GV].smp) return HK(VV[GV].items, "sell").filter((VV => {
              let {
                item: GV
              } = VV;
              return !GV.enchant
            })).map((VV => {
              let {
                meta: GV
              } = VV;
              return {
                item: GV.item,
                quantity: GV.quantity,
                sellPrice: GV.pricePerItem
              }
            }));
          return []
        }(FV.shopInfo).filter((GV => {
          let {
            item: FV
          } = GV;
          return VV.has(FV)
        }))
      }), [FV.shopInfo, XV.catalogue]);
      return (0, KF.jsx)(Xy, {
        browser: XV,
        className: "SmpMarketTab",
        recentLabel: GV("smpShop:recentlyListed"),
        action: (0, KF.jsx)(VF.l, {
          className: "SmpSellButton",
          onClick: () => {
            eV((VV => !VV))
          },
          children: GV("smpShop:sell")
        }),
        above: RV && (0, KF.jsxs)(KF.Fragment, {
          children: [(0, KF.jsx)(wy, {
            mode: "list",
            creator: fV,
            inventory: OV,
            catalogue: XV.catalogue,
            names: XV.names,
            searching: jV,
            prices: oV,
            onPickItem: XV.searchFor,
            onClose: () => {
              eV(!1)
            }
          }), KV.length > 0 && (0, KF.jsx)(Oy, {
            entries: KV
          })]
        }),
        listControls: (0, KF.jsx)(Ry, {
          view: gV,
          onChange: YV
        }),
        summary: LV && (yV.length > 0 ? GV(1 === yV.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: yV.length,
          price: AK(My(yV, "min"))
        }) : GV("smpShop:noOneSelling", {
          item: QK(XV.names, LV)
        })),
        list: jV ? (0, KF.jsx)(DK, {
          grid: wV
        }) : yV.length > 0 ? (0, KF.jsx)(ey, {
          entries: yV,
          view: gV
        }) : dV ? (0, KF.jsx)(UK, {
          entry: dV
        }) : (0, KF.jsx)(DK, {
          count: 3,
          grid: wV
        })
      })
    }

    function Oy(VV) {
      let {
        entries: GV
      } = VV;
      const {
        t: FV
      } = (0, IV.D)(), iV = ky(), [lV, fV] = (0, kV.useState)({});
      return (0, KF.jsx)("div", {
        className: "SmpList",
        children: GV.map((VV => {
          var GV, kV, KV;
          let {
            key: yV,
            item: IV,
            meta: dV
          } = VV;
          const XV = null !== (GV = lV[yV]) && void 0 !== GV ? GV : 1;
          return (0, KF.jsxs)(BK, {
            className: "SmpRow",
            children: [(0, KF.jsx)(cK, {
              item: dV.item,
              amount: dV.quantity,
              tier: null !== (kV = null === (KV = IV.enchant) || void 0 === KV ? void 0 : KV.tier) && void 0 !== kV ? kV : null
            }), (0, KF.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, KF.jsx)("b", {
                children: (0, KF.jsx)(RK.c, {
                  text: IV.customTitle
                })
              }), (0, KF.jsx)(pK, {
                enchant: IV.enchant
              })]
            }), (0, KF.jsx)(uK, {
              value: XV,
              onChange: VV => {
                fV({
                  ...lV,
                  [yV]: VV
                })
              },
              max: 9999999,
              step: rK,
              label: FV("smpShop:pricePerItem")
            }), (0, KF.jsxs)(VF.l, {
              loading: iV.isPending(yV),
              onClick: () => {
                iV.act(yV, String(XV))
              },
              children: [FV("smpShop:list"), " ", (0, KF.jsx)(aK, {
                amount: XV
              })]
            })]
          }, yV)
        }))
      })
    }
    const ty = (0, kV.memo)((function(VV) {
      let {
        itemKey: GV,
        item: FV,
        quantity: kV,
        pricePerItem: iV,
        tier: lV,
        selected: fV,
        onSelect: KV
      } = VV;
      return (0, KF.jsxs)(mK, {
        className: dk()("SmpInventorySlot", {
          SmpInventorySlotOn: fV
        }),
        title: FV,
        onClick: () => {
          KV(GV)
        },
        children: [(0, KF.jsx)(cK, {
          item: FV,
          amount: kV,
          tier: lV
        }), (0, KF.jsx)(aK, {
          amount: iV
        })]
      })
    }));

    function qy() {
      var VV;
      const {
        t: GV
      } = (0, IV.D)(), FV = ky(), iV = null === (VV = FV.shopInfo[FV.categoryKey]) || void 0 === VV ? void 0 : VV.items, lV = HK(iV, "sell"), fV = nK(iV, "empty"), [KV, yV] = (0, kV.useState)(null), [dV, XV] = (0, kV.useState)({}), MV = lV.find((VV => {
        let {
          key: GV
        } = VV;
        return GV === KV
      }));
      return 0 === lV.length ? (0, KF.jsx)("div", {
        className: "SmpScreen",
        children: (0, KF.jsx)(CK, {
          title: fV ? (0, KF.jsx)(RK.c, {
            text: fV.item.customTitle
          }) : GV("smpShop:nothingToSell"),
          children: fV && (0, KF.jsx)(RK.c, {
            text: fV.item.description
          })
        })
      }) : (0, KF.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, KF.jsx)("div", {
          className: "SmpInventoryGrid",
          children: lV.map((VV => {
            var GV, FV;
            let {
              key: kV,
              item: iV,
              meta: lV
            } = VV;
            return (0, KF.jsx)(ty, {
              itemKey: kV,
              item: lV.item,
              quantity: lV.quantity,
              pricePerItem: lV.pricePerItem,
              tier: null !== (GV = null === (FV = iV.enchant) || void 0 === FV ? void 0 : FV.tier) && void 0 !== GV ? GV : null,
              selected: kV === KV,
              onSelect: yV
            }, kV)
          }))
        }), (0, KF.jsx)(Mk.e, {
          level: 3,
          surface: "panel",
          className: dk()("SmpSellBar", {
            SmpSellBarIdle: !MV
          }),
          children: MV ? (0, KF.jsx)(Ay, {
            entry: MV,
            choice: Vy(MV.item, dV[MV.key]),
            onChoose: VV => {
              XV({
                ...dV,
                [MV.key]: VV
              })
            }
          }) : (0, KF.jsx)("span", {
            className: "SmpMuted",
            children: GV("smpShop:tapToSell")
          })
        })]
      })
    }

    function Ay(VV) {
      var GV, FV, kV, iV;
      let {
        entry: lV,
        choice: fV,
        onChoose: KV
      } = VV;
      const {
        t: yV
      } = (0, IV.D)(), dV = ky(), {
        key: XV,
        item: MV,
        meta: LV
      } = lV, jV = zK("dropdown" === (null === (GV = MV.userInput) || void 0 === GV ? void 0 : GV.type) ? MV.userInput.dropdownOptions : []), RV = null === fV ? 0 : -(0, lK.e)(MV, fV);
      return (0, KF.jsxs)(KF.Fragment, {
        children: [(0, KF.jsx)(cK, {
          item: LV.item,
          amount: LV.quantity,
          tier: null !== (FV = null === (kV = MV.enchant) || void 0 === kV ? void 0 : kV.tier) && void 0 !== FV ? FV : null
        }), (0, KF.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, KF.jsx)("b", {
            children: (0, KF.jsx)(RK.c, {
              text: null !== (iV = MV.customTitle) && void 0 !== iV ? iV : LV.item
            })
          }), (0, KF.jsx)(pK, {
            enchant: MV.enchant
          }), (0, KF.jsx)("small", {
            children: yV("smpShop:sellEach", {
              count: LV.quantity
            })
          })]
        }), (0, KF.jsx)(JK, {
          options: jV.map((VV => {
            let {
              label: GV,
              quantity: FV,
              isAll: kV
            } = VV;
            return {
              value: GV,
              label: kV ? yV("smpShop:all", {
                count: FV
              }) : String(FV)
            }
          })),
          value: fV,
          onChange: KV,
          ariaLabel: yV("smpShop:quantity")
        }), (0, KF.jsxs)(VF.l, {
          loading: dV.isPending(XV),
          disabled: null === fV,
          onClick: () => {
            dV.act(XV, fV)
          },
          children: [yV("smpShop:sellButton"), " ", (0, KF.jsx)(aK, {
            amount: RV
          })]
        })]
      })
    }
    var Ty = FV(3999),
      cy = FV(2841),
      py = FV(2718),
      ay = FV(3993);

    function By(VV) {
      let {
        count: GV
      } = VV;
      const {
        t: FV
      } = (0, IV.D)(), kV = (0, lV.e)().userContext.getPlayerRanks().includes(TF.e.rank), iV = (0, py.f)(), fV = kV ? Ty.o : Ty.g;
      return (0, KF.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [FV(GV > fV ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: GV,
          limit: fV
        }), !kV && iV && (0, KF.jsxs)(mK, {
          className: "SmpHyperLimit",
          onClick: () => {
            (0, ay.t)("smpListings", "hyperLimit:smpListings")
          },
          children: [(0, KF.jsx)(cy.c, {}), " ", FV("smpShop:hyperRankUpTo", {
            count: Ty.o
          })]
        })]
      })
    }

    function my() {
      var VV;
      const {
        t: GV
      } = (0, IV.D)(), FV = ky(), kV = null === (VV = FV.shopInfo[FV.categoryKey]) || void 0 === VV ? void 0 : VV.items, iV = HK(kV, "collect"), lV = HK(kV, "myListing"), fV = (VV, GV) => FV.isPending(VV) || !1 === GV.canBuy;
      return (0, KF.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, KF.jsx)("h3", {
          className: "SmpSectionTitle",
          children: GV("smpShop:readyToCollect")
        }), iV.length > 0 ? (0, KF.jsx)("div", {
          className: "SmpList",
          children: iV.map((VV => {
            var kV, iV;
            let {
              key: lV,
              item: KV,
              meta: yV
            } = VV;
            return (0, KF.jsxs)(BK, {
              className: "SmpRow",
              children: [(0, KF.jsx)(cK, {
                item: "sold" === yV.type ? "Gold Coin" : yV.item,
                amount: "sold" === yV.type ? 0 : yV.quantity,
                tier: null !== (kV = null === (iV = KV.enchant) || void 0 === iV ? void 0 : iV.tier) && void 0 !== kV ? kV : null
              }), (0, KF.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, KF.jsx)("b", {
                  children: (0, KF.jsx)(RK.c, {
                    text: KV.customTitle
                  })
                }), (0, KF.jsx)(pK, {
                  enchant: KV.enchant
                }), (0, KF.jsx)("small", {
                  children: (0, KF.jsx)(RK.c, {
                    text: KV.description
                  })
                })]
              }), (0, KF.jsx)(VF.h, {
                loading: fV(lV, KV),
                onClick: () => {
                  FV.act(lV)
                },
                children: GV("smpShop:collect")
              })]
            }, lV)
          }))
        }) : (0, KF.jsx)(CK, {
          title: GV("smpShop:nothingToCollect"),
          children: GV("smpShop:nothingToCollectHint")
        }), (0, KF.jsx)(By, {
          count: lV.length
        }), lV.length > 0 ? (0, KF.jsx)("div", {
          className: "SmpList",
          children: lV.map((VV => {
            var kV, iV;
            let {
              key: lV,
              item: KV,
              meta: yV
            } = VV;
            return (0, KF.jsxs)(BK, {
              className: "SmpRow",
              children: [(0, KF.jsx)(cK, {
                item: yV.item,
                amount: yV.quantity,
                tier: null !== (kV = null === (iV = KV.enchant) || void 0 === iV ? void 0 : iV.tier) && void 0 !== kV ? kV : null
              }), (0, KF.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, KF.jsx)("b", {
                  children: (0, KF.jsx)(RK.c, {
                    text: KV.customTitle
                  })
                }), (0, KF.jsx)(pK, {
                  enchant: KV.enchant
                }), (0, KF.jsx)("small", {
                  children: GV("smpShop:timeLeft", {
                    time: NK(yV.expiresAt)
                  })
                })]
              }), (0, KF.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, KF.jsx)(aK, {
                  amount: yV.pricePerItem
                }), (0, KF.jsx)("small", {
                  children: GV("smpShop:each")
                })]
              }), (0, KF.jsx)(VF.N, {
                loading: fV(lV, KV),
                onClick: () => {
                  FV.act(lV)
                },
                children: GV("smpShop:cancel")
              })]
            }, lV)
          }))
        }) : (0, KF.jsx)(CK, {
          title: GV("smpShop:noActiveListings"),
          children: GV("smpShop:noActiveListingsHint")
        })]
      })
    }

    function Dy(VV) {
      let {
        done: GV,
        of: FV
      } = VV;
      return (0, KF.jsx)("span", {
        className: "SmpProgress",
        children: (0, KF.jsx)("i", {
          style: {
            width: `${Math.min(100,GV/Math.max(1,FV)*100)}%`
          }
        })
      })
    }

    function Cy(VV) {
      var GV, FV, kV;
      let {
        entry: iV,
        choice: lV,
        onChoose: fV
      } = VV;
      const {
        t: KV
      } = (0, IV.D)(), yV = ky(), {
        key: dV,
        item: XV,
        meta: MV
      } = iV, LV = "dropdown" === (null === (GV = XV.userInput) || void 0 === GV ? void 0 : GV.type) ? XV.userInput.dropdownOptions : [], jV = !0 === MV.processing, RV = null !== MV.creator && (MV.owned > 0 || jV), eV = RV && MV.owned > 0 ? zK(LV) : [], gV = null === lV ? 0 : null !== (FV = null === (kV = eV.find((VV => VV.label === lV))) || void 0 === kV ? void 0 : kV.quantity) && void 0 !== FV ? FV : 0;
      return (0, KF.jsxs)(BK, {
        className: "SmpRow SmpOrderRow",
        children: [(0, KF.jsx)(cK, {
          item: MV.item
        }), (0, KF.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, KF.jsx)("b", {
            children: (0, KF.jsx)(RK.c, {
              text: XV.customTitle
            })
          }), (0, KF.jsxs)("small", {
            children: [(0, KF.jsx)(aK, {
              amount: MV.pricePerItem
            }), " ", KV("smpShop:each"), " \xb7", " ", null === MV.creator ? KV("smpShop:you") : (0, KF.jsx)(RK.c, {
              text: [{
                entityName: MV.creator
              }]
            })]
          }), (0, KF.jsx)(Dy, {
            done: MV.delivered,
            of: MV.wanted
          })]
        }), RV ? (0, KF.jsxs)(KF.Fragment, {
          children: [(0, KF.jsx)(JK, {
            options: eV.map((VV => {
              let {
                label: GV,
                quantity: FV,
                isAll: kV
              } = VV;
              return {
                value: GV,
                label: kV ? KV("smpShop:max", {
                  count: FV
                }) : String(FV)
              }
            })),
            value: lV,
            onChange: fV,
            ariaLabel: KV("smpShop:quantity")
          }), (0, KF.jsxs)(VF.l, {
            loading: yV.isPending(dV) || jV,
            disabled: null === lV,
            onClick: () => {
              yV.act(dV, lV)
            },
            children: [KV("smpShop:deliver"), " ", (0, KF.jsx)(aK, {
              amount: gV * MV.pricePerItem
            })]
          })]
        }) : (0, KF.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === MV.creator ? KV("smpShop:yourOrder") : KV("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function Uy() {
      var VV;
      const {
        t: GV
      } = (0, IV.D)(), FV = ky(), iV = null === (VV = FV.shopInfo[FV.categoryKey]) || void 0 === VV ? void 0 : VV.items, lV = nK(iV, "search"), fV = nK(iV, "creator"), KV = HK(iV, "order"), yV = nK(iV, "empty"), dV = Ky(lV, KV.length > 0 || null !== yV), [XV, MV] = (0, kV.useState)(!1), [LV, jV] = (0, kV.useState)({});
      return (0, KF.jsx)(Xy, {
        browser: dV,
        recentLabel: GV("smpShop:recentOrders"),
        action: (0, KF.jsx)(VF.l, {
          onClick: () => {
            MV((VV => !VV))
          },
          children: GV("smpShop:createOrder")
        }),
        above: XV && (0, KF.jsx)(wy, {
          mode: "order",
          creator: fV,
          catalogue: dV.catalogue,
          names: dV.names,
          searching: dV.loading,
          prices: [],
          onPickItem: dV.searchFor,
          onClose: () => {
            MV(!1)
          }
        }),
        onBack: () => {
          MV(!1)
        },
        summary: KV.length > 0 && GV(1 === KV.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: KV.length,
          price: AK(My(KV, "max"))
        }),
        list: dV.loading ? (0, KF.jsx)(DK, {}) : KV.length > 0 ? (0, KF.jsx)(iy.e, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: xK,
          observerUpdateDeps: [KV.length],
          children: KV.map((VV => (0, KF.jsx)(Cy, {
            entry: VV,
            choice: Vy(VV.item, LV[VV.key]),
            onChoose: GV => {
              jV({
                ...LV,
                [VV.key]: GV
              })
            }
          }, VV.key)))
        }) : yV ? (0, KF.jsx)(UK, {
          entry: yV
        }) : (0, KF.jsx)(DK, {
          count: 3
        })
      })
    }

    function Jy() {
      var VV;
      const {
        t: GV
      } = (0, IV.D)(), FV = ky(), kV = HK(null === (VV = FV.shopInfo[FV.categoryKey]) || void 0 === VV ? void 0 : VV.items, "myOrder");
      return 0 === kV.length ? (0, KF.jsx)("div", {
        className: "SmpScreen",
        children: (0, KF.jsx)(CK, {
          title: GV("smpShop:noOrders"),
          children: GV("smpShop:noOrdersHint")
        })
      }) : (0, KF.jsx)("div", {
        className: "SmpScreen",
        children: (0, KF.jsx)("div", {
          className: "SmpList",
          children: kV.map((VV => {
            let {
              key: kV,
              item: iV,
              meta: lV
            } = VV;
            const fV = FV.isPending(kV) || !1 === iV.canBuy;
            return (0, KF.jsxs)(BK, {
              className: "SmpRow",
              children: [(0, KF.jsx)(cK, {
                item: lV.item,
                amount: lV.collectable
              }), (0, KF.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, KF.jsx)("b", {
                  children: (0, KF.jsx)(RK.c, {
                    text: iV.customTitle
                  })
                }), (0, KF.jsxs)("small", {
                  children: [(0, KF.jsx)(aK, {
                    amount: lV.pricePerItem
                  }), " ", GV("smpShop:each"), lV.collectable > 0 && ` \xb7 ${GV("smpShop:readyCount",{count:lV.collectable})}`]
                }), (0, KF.jsx)(Dy, {
                  done: lV.delivered,
                  of: lV.wanted
                })]
              }), lV.collectable > 0 ? (0, KF.jsx)(VF.h, {
                loading: fV,
                onClick: () => {
                  FV.act(kV)
                },
                children: GV("smpShop:collectCount", {
                  count: lV.collectable
                })
              }) : (0, KF.jsx)(VF.N, {
                loading: fV,
                onClick: () => {
                  FV.act(kV)
                },
                children: GV("smpShop:cancel")
              })]
            }, kV)
          }))
        })
      })
    }
    const Ey = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      uy = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function ry(VV, GV) {
      let FV = !1;
      const kV = {};
      for (const iV in VV) GV(iV, VV[iV]) ? kV[iV] = VV[iV] : FV = !0;
      return FV ? kV : VV
    }

    function Zy(VV) {
      var GV, FV, iV, lV;
      const {
        show: fV,
        shopInfo: KV,
        selectedCategoryKey: yV
      } = VV, {
        t: dV
      } = (0, IV.D)(), XV = null !== yV && void 0 !== yV ? yV : "", MV = PK(KV, XV), LV = null === (GV = KV[XV]) || void 0 === GV ? void 0 : GV.items, jV = null !== MV, [RV, eV] = (0, kV.useState)({}), [gV, YV] = (0, kV.useState)([]), [wV, oV] = (0, kV.useState)(!1), [OV, tV] = (0, kV.useState)(null), [, qV] = (0, kV.useState)(0), AV = (0, kV.useRef)(0), TV = (0, kV.useRef)({}), cV = (0, kV.useRef)({
        items: LV,
        pending: RV,
        shopInfo: KV,
        active: jV,
        show: fV,
        canAfford: VV.canAfford,
        buy: VV.buy
      });
      cV.current = {
        items: LV,
        pending: RV,
        shopInfo: KV,
        active: jV,
        show: fV,
        canAfford: VV.canAfford,
        buy: VV.buy
      };
      const pV = (0, kV.useCallback)((VV => {
        AV.current++;
        const GV = AV.current;
        YV((FV => [{
          id: GV,
          text: VV
        }, ...FV].slice(0, 8))), tV(GV)
      }), []);
      (0, kV.useEffect)((() => {
        if (null === OV) return;
        const VV = setTimeout((() => {
          tV(null)
        }), tK.e);
        return () => {
          clearTimeout(VV)
        }
      }), [OV]), (0, kV.useEffect)((() => {
        const GV = VV.message;
        if (!GV) return;
        const {
          shopInfo: FV,
          active: kV,
          items: iV
        } = cV.current, lV = null !== GV.categoryKey ? null !== PK(FV, GV.categoryKey) : kV;
        (lV || kV) && pV(GV.text), lV && eV((VV => ry(VV, (VV => {
          var GV, FV;
          return !Ey.has(null === iV || void 0 === iV || null === (GV = iV[VV]) || void 0 === GV || null === (FV = GV.smp) || void 0 === FV ? void 0 : FV.kind)
        }))))
      }), [VV.message, pV]), (0, kV.useEffect)((() => {
        eV((VV => ry(VV, ((VV, GV) => Gy(null === LV || void 0 === LV ? void 0 : LV[VV]) === GV.snapshot))))
      }), [KV, LV]);
      const aV = Object.keys(RV).length > 0;
      (0, kV.useEffect)((() => {
        if (!aV) return;
        const VV = setInterval((() => {
          const {
            pending: VV,
            items: GV,
            show: FV
          } = cV.current;
          if (!FV) return;
          qV((VV => VV + 1));
          const kV = Date.now(),
            iV = Object.keys(VV).filter((FV => kV - VV[FV].at >= 12e3 && Gy(null === GV || void 0 === GV ? void 0 : GV[FV]) === VV[FV].snapshot));
          if (0 === iV.length) return;
          const lV = iV.some((FV => {
            var kV, iV;
            return "search" !== (null === GV || void 0 === GV || null === (kV = GV[FV]) || void 0 === kV || null === (iV = kV.smp) || void 0 === iV ? void 0 : iV.kind) || VV[FV].resend
          }));
          for (const fV of iV) TV.current[fV] = kV;
          eV((VV => ry(VV, (VV => !iV.includes(VV))))), lV && pV(dV("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(VV)
        }
      }), [aV]), (0, kV.useEffect)((() => {
        eV({})
      }), [XV]), (0, kV.useEffect)((() => {
        fV || oV(!1)
      }), [fV]);
      const BV = (0, kV.useCallback)((function(VV, GV) {
          let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: kV,
            pending: iV,
            canAfford: lV,
            buy: fV
          } = cV.current, KV = null === kV || void 0 === kV ? void 0 : kV[VV];
          if (!KV || VV in iV || !1 === KV.canBuy) return !1;
          if (!lV(KV, (0, lK.e)(KV, GV))) return !1;
          fV(VV, KV, GV);
          const yV = {
            snapshot: Gy(KV),
            at: Date.now(),
            resend: FV
          };
          return cV.current.pending = {
            ...cV.current.pending,
            [VV]: yV
          }, eV((GV => ({
            ...GV,
            [VV]: yV
          }))), !0
        }), []),
        mV = (0, kV.useMemo)((() => ({
          shopInfo: KV,
          categoryKey: XV,
          canAfford: VV.canAfford,
          isPending: VV => VV in RV,
          gaveUpAt: VV => {
            var GV;
            return null !== (GV = TV.current[VV]) && void 0 !== GV ? GV : 0
          },
          act: BV,
          notify: pV
        })), [KV, XV, VV.canAfford, RV, BV, pV]),
        DV = Math.min(...Object.values(RV).map((VV => VV.at))),
        CV = aV && Date.now() - DV > 1500,
        UV = gV.length > 1,
        JV = null !== (FV = null === (iV = KV[XV]) || void 0 === iV ? void 0 : iV.customTitle) && void 0 !== FV ? FV : XV,
        EV = null === (lV = KV[XV]) || void 0 === lV ? void 0 : lV.description;
      let uV = null;
      return "market" === MV ? uV = (0, KF.jsx)(oy, {}) : "sell" === MV ? uV = (0, KF.jsx)(qy, {}) : "collect" === MV ? uV = (0, KF.jsx)(my, {}) : "orders" === MV ? uV = (0, KF.jsx)(Uy, {}) : "myOrders" === MV && (uV = (0, KF.jsx)(Jy, {})), (0, KF.jsx)(Fy.Provider, {
        value: mV,
        children: (0, KF.jsx)("div", {
          className: "SmpShopHost",
          hidden: !jV,
          children: (0, KF.jsxs)("div", {
            className: "SmpShop",
            children: [(0, KF.jsx)("header", {
              className: "SmpHeader",
              children: (0, KF.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, KF.jsxs)("h2", {
                  children: [MV && (0, KF.jsx)(GF.e, {
                    name: uy[MV]
                  }), dV(JV)]
                }), EV && (0, KF.jsx)("p", {
                  children: (0, KF.jsx)(RK.c, {
                    text: EV
                  })
                })]
              })
            }), (0, KF.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: fV && uV
            }), (0, KF.jsxs)("button", {
              type: "button",
              className: dk()("SmpStatus", {
                SmpStatusWaiting: aV,
                SmpStatusFresh: !aV && null !== OV,
                SmpStatusHasHistory: UV
              }),
              "aria-live": "polite",
              "aria-expanded": UV ? wV : void 0,
              onClick: () => {
                UV && oV((VV => !VV))
              },
              children: [aV ? (0, KF.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, KF.jsx)(EK, {}), dV(CV ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : gV[0] ? (0, KF.jsx)("span", {
                className: "SmpStatusText",
                children: (0, KF.jsx)(RK.c, {
                  text: gV[0].text
                })
              }, gV[0].id) : (0, KF.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: dV("smpShop:ready")
              }), UV && (0, KF.jsx)("small", {
                children: dV("smpShop:recentMessages", {
                  count: gV.length
                })
              })]
            }), wV && UV && (0, KF.jsx)(Mk.e, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: gV.map((VV => (0, KF.jsx)("div", {
                children: (0, KF.jsx)(RK.c, {
                  text: VV.text
                })
              }, VV.id)))
            })]
          })
        })
      })
    }
    var Wy = FV(2674),
      vy = FV(9932);
    const Sy = "\x1floadout";

    function Py(VV) {
      const GV = [];
      for (const FV in VV) {
        const kV = VV[FV].loadout;
        kV && GV.push({
          categoryKey: FV,
          config: kV
        })
      }
      return GV.sort(((VV, GV) => Hy(VV.config) - Hy(GV.config)))
    }

    function Hy(VV) {
      return "gun" === VV.slot ? 0 : VV.tier
    }

    function ny(VV) {
      const GV = [];
      for (const FV of (0, tK.q)(VV)) VV[FV].loadout ? GV.includes(Sy) || GV.push(Sy) : GV.push(FV);
      return GV
    }

    function xy(VV, GV) {
      const FV = [];
      for (const kV in VV) {
        const iV = VV[kV].loadout;
        (null === iV || void 0 === iV ? void 0 : iV.kind) === GV && FV.push({
          key: kV,
          item: VV[kV],
          meta: iV
        })
      }
      return FV.sort(((VV, GV) => {
        const FV = Ny(VV.meta) - Ny(GV.meta);
        return 0 !== FV ? FV : VV.meta.free !== GV.meta.free ? VV.meta.free ? -1 : 1 : VV.key.localeCompare(GV.key)
      }))
    }
    const sy = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function Ny(VV) {
      return "gun" === VV.kind ? sy.indexOf(VV.gunClass) : 0
    }
    const zy = ["damage", "fireRate", "accuracy"];

    function by(VV, GV) {
      var FV, kV, iV;
      const lV = vy.d[VV];
      if (!lV) return null;
      const fV = {
        ...lV,
        ...GV
      };
      return {
        damage: fV.damage * (null !== (FV = fV.shotPelletCount) && void 0 !== FV ? FV : 1),
        fireRate: hy(fV.fireRate, null !== (kV = fV.burstCount) && void 0 !== kV ? kV : 1, null !== (iV = fV.burstDelay) && void 0 !== iV ? iV : 0),
        accuracy: -(fV.altInaccuracyStanding + fV.altInaccuracyFromShot),
        clipSize: fV.clipSize
      }
    }

    function hy(VV, GV, FV) {
      return 6e4 * GV / (6e4 / VV + (GV - 1) * FV)
    }

    function Qy(VV, GV, FV, kV) {
      if ("accuracy" !== VV) return FV <= 0 ? 1 : GV / FV;
      const iV = Math.sqrt(-kV) - Math.sqrt(-FV);
      return iV <= 0 ? 1 : 1 - (Math.sqrt(-GV) - Math.sqrt(-FV)) / iV * .94
    }

    function VI(VV) {
      let {
        iconName: GV
      } = VV;
      return dV.gameBridge.lookup("isItemName", GV) ? (0, KF.jsx)(IK.e, {
        itemName: GV,
        amount: 1
      }) : (0, KF.jsx)(GF.e, {
        name: GV,
        className: "2x"
      })
    }

    function GI(VV) {
      let {
        currency: GV,
        className: FV,
        iconRef: kV
      } = VV;
      return (0, KF.jsx)("span", {
        ref: kV,
        className: FV,
        style: {
          color: GV.iconColour
        },
        children: (0, KF.jsx)(VI, {
          iconName: GV.icon
        })
      })
    }
    const FI = {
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

    function kI(VV) {
      let {
        entry: GV,
        stats: FV,
        bars: kV,
        compared: iV,
        buy: lV,
        canAfford: fV,
        currency: KV
      } = VV;
      const {
        t: yV
      } = (0, IV.D)(), {
        meta: dV
      } = GV;
      return (0, KF.jsxs)("div", {
        className: dk()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: dV.equipped,
          LoadoutCardLocked: !dV.unlocked
        }),
        children: [!dV.unlocked && (0, KF.jsx)(GF.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, KF.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, KF.jsx)(IK.e, {
            itemName: dV.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, KF.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, KF.jsx)("b", {
            children: GV.key
          }), (0, KF.jsxs)("small", {
            children: [yV(FI[dV.gunClass]), FV && (0, KF.jsxs)(KF.Fragment, {
              children: [" \xb7 ", yV("loadoutShop:rounds", {
                count: FV.clipSize
              })]
            })]
          })]
        }), FV && kV && (0, KF.jsx)("div", {
          className: "LoadoutStats",
          children: zy.map((VV => {
            const GV = iV ? function(VV, GV) {
              const FV = Math.max(Math.abs(VV), Math.abs(GV), 1);
              return Math.abs(VV - GV) / FV < .05 ? null : VV > GV ? "better" : "worse"
            }(FV[VV], iV[VV]) : null;
            return (0, KF.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, KF.jsx)("span", {
                children: yV(`loadoutShop:${VV}`)
              }), (0, KF.jsx)("div", {
                className: "LoadoutBar",
                children: (0, KF.jsx)("i", {
                  className: dk()({
                    LoadoutBarBetter: "better" === GV,
                    LoadoutBarWorse: "worse" === GV
                  }),
                  style: {
                    width: 100 * kV[VV] + "%"
                  }
                })
              })]
            }, VV)
          }))
        }), (0, KF.jsx)(lI, {
          entry: GV,
          buy: lV,
          canAfford: fV,
          currency: KV
        })]
      })
    }

    function iI(VV) {
      let {
        entry: GV,
        buy: FV,
        canAfford: kV,
        currency: iV
      } = VV;
      const {
        meta: lV
      } = GV;
      return (0, KF.jsxs)("div", {
        className: dk()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: lV.equipped,
          LoadoutCardLocked: !lV.unlocked
        }),
        children: [!lV.unlocked && (0, KF.jsx)(GF.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, KF.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, KF.jsx)(GF.e, {
            name: lV.icon
          })
        }), (0, KF.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, KF.jsx)("b", {
            children: GV.key
          }), (0, KF.jsx)("small", {
            children: lV.description
          })]
        }), (0, KF.jsx)(lI, {
          entry: GV,
          buy: FV,
          canAfford: kV,
          currency: iV
        })]
      })
    }

    function lI(VV) {
      let {
        entry: GV,
        buy: FV,
        canAfford: kV,
        currency: iV
      } = VV;
      const {
        t: lV
      } = (0, IV.D)(), {
        meta: fV,
        item: KV
      } = GV, yV = () => {
        FV(GV.key, KV)
      };
      return (0, KF.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [fV.equipped && (0, KF.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, KF.jsx)(GF.e, {
            name: "check"
          }), lV("loadoutShop:equipped")]
        }), fV.unlocked && !fV.equipped && (0, KF.jsxs)(KF.Fragment, {
          children: [(0, KF.jsx)("span", {
            className: "LoadoutCardState",
            children: fV.free ? lV("loadoutShop:free") : lV("loadoutShop:owned")
          }), (0, KF.jsx)(VF.d, {
            className: "LoadoutCardButton",
            disabled: !kV,
            onClick: yV,
            children: lV("loadoutShop:equip")
          })]
        }), !fV.unlocked && (0, KF.jsxs)(KF.Fragment, {
          children: [(0, KF.jsxs)("span", {
            className: dk()("LoadoutPrice", {
              LoadoutPriceShort: !kV
            }),
            children: [iV && (0, KF.jsx)(GI, {
              currency: iV,
              className: "LoadoutPriceIcon"
            }), KV.cost]
          }), (0, KF.jsx)(VF.h, {
            className: "LoadoutCardButton",
            disabled: !kV,
            onClick: yV,
            children: lV("loadoutShop:unlock")
          })]
        })]
      })
    }

    function fI(VV) {
      let {
        shopInfo: GV,
        selectedCategoryKey: FV,
        selectCategory: iV,
        buy: lV,
        canAfford: fV,
        currencyAmounts: KV
      } = VV;
      const {
        t: yV
      } = (0, IV.D)(), dV = Py(GV), {
        loadout: XV,
        items: MV
      } = GV[FV], LV = VV => fV(VV, (0, lK.e)(VV, null)), jV = {
        buy: (VV, GV) => {
          LV(GV) && lV(VV, GV)
        },
        affordable: LV,
        currencyAmounts: KV
      };
      return (0, KF.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, KF.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, KF.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, KF.jsx)("h2", {
              children: yV("loadoutShop:title")
            }), (0, KF.jsx)("p", {
              children: yV("loadoutShop:subtitle")
            })]
          }), (0, KF.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: dV.map((VV => {
              var lV, fV;
              const {
                config: yV
              } = VV;
              return (0, KF.jsxs)(kV.Fragment, {
                children: ["perk" === yV.slot && (0, KF.jsx)(yI, {
                  points: yV.points,
                  reached: (null !== (lV = null === KV || void 0 === KV || null === (fV = KV[yV.pointsCurrency]) || void 0 === fV ? void 0 : fV.amount) && void 0 !== lV ? lV : 0) >= yV.points
                }), (0, KF.jsx)(II, {
                  slot: VV,
                  items: GV[VV.categoryKey].items,
                  selected: VV.categoryKey === FV,
                  onClick: () => {
                    iV(VV.categoryKey)
                  }
                })]
              }, VV.categoryKey)
            }))
          }), (0, KF.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            "data-pad-tab-panel": !0,
            children: ["gun" === (null === XV || void 0 === XV ? void 0 : XV.slot) && (0, KF.jsx)(XI, {
              items: MV,
              ...jV
            }), "perk" === (null === XV || void 0 === XV ? void 0 : XV.slot) && (0, KF.jsxs)(KF.Fragment, {
              children: [(0, KF.jsx)("p", {
                className: "LoadoutPickerNote",
                children: yV("loadoutShop:tierPicker", {
                  tier: XV.tier,
                  points: XV.points
                })
              }), (0, KF.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: xy(MV, "perk").map((VV => (0, KF.jsx)(iI, {
                  entry: VV,
                  buy: jV.buy,
                  canAfford: LV(VV.item),
                  currency: KI(KV, VV.item)
                }, VV.key)))
              })]
            })]
          })]
        })
      })
    }

    function KI(VV, GV) {
      return GV.currency ? null === VV || void 0 === VV ? void 0 : VV[GV.currency] : void 0
    }

    function yI(VV) {
      let {
        points: GV,
        reached: FV
      } = VV;
      const {
        t: kV
      } = (0, IV.D)();
      return (0, KF.jsxs)("div", {
        className: dk()("LoadoutStep", {
          LoadoutStepReached: FV
        }),
        title: kV("loadoutShop:pointsTooltip", {
          points: GV
        }),
        children: [(0, KF.jsx)(GF.e, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, KF.jsxs)("span", {
          children: [FV && (0, KF.jsx)(GF.e, {
            name: "check"
          }), kV("loadoutShop:points", {
            points: GV
          })]
        })]
      })
    }

    function II(VV) {
      let {
        slot: GV,
        items: FV,
        selected: kV,
        onClick: iV
      } = VV;
      const {
        t: lV
      } = (0, IV.D)(), {
        config: fV
      } = GV, KV = "gun" === fV.slot ? dI(xy(FV, "gun")) : dI(xy(FV, "perk")), yV = "gun" === fV.slot ? lV("loadoutShop:gun") : lV("loadoutShop:tier", {
        tier: fV.tier
      });
      return (0, KF.jsxs)("button", {
        type: "button",
        className: dk()("LoadoutSlot", {
          LoadoutSlotSelected: kV,
          LoadoutSlotEmpty: !KV
        }),
        "data-pad-tab": !0,
        "data-pad-selected": kV ? "true" : void 0,
        "aria-pressed": kV,
        onClick: iV,
        children: [(0, KF.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === KV || void 0 === KV ? void 0 : KV.meta.kind) && (0, KF.jsx)(IK.e, {
            itemName: KV.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === KV || void 0 === KV ? void 0 : KV.meta.kind) && (0, KF.jsx)(GF.e, {
            name: KV.meta.icon
          }), !KV && (0, KF.jsx)(GF.e, {
            name: "plus"
          })]
        }), (0, KF.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, KF.jsx)("small", {
            children: yV
          }), (0, KF.jsx)("b", {
            children: KV ? KV.key : lV("gun" === fV.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function dI(VV) {
      var GV;
      return null !== (GV = VV.find((VV => VV.meta.equipped))) && void 0 !== GV ? GV : null
    }

    function XI(VV) {
      let {
        items: GV,
        buy: FV,
        affordable: kV,
        currencyAmounts: iV
      } = VV;
      const {
        t: lV
      } = (0, IV.D)(), fV = xy(GV, "gun"), KV = dI(fV), yV = {};
      for (const {
          meta: IV
        }
        of fV) {
        const VV = Wy.b.get(`${IV.gun}GunStats`),
          GV = by(IV.gun, VV);
        GV && (yV[IV.gun] = GV)
      }
      const dV = function(VV) {
          const GV = {},
            FV = {};
          for (const iV of zy) {
            GV[iV] = -1 / 0, FV[iV] = 1 / 0;
            for (const kV in VV) GV[iV] = Math.max(GV[iV], VV[kV][iV]), FV[iV] = Math.min(FV[iV], VV[kV][iV])
          }
          const kV = {};
          for (const iV in VV) {
            kV[iV] = {};
            for (const lV of zy) kV[iV][lV] = Math.max(.06, Qy(lV, VV[iV][lV], GV[lV], FV[lV]))
          }
          return kV
        }(yV),
        XV = KV ? yV[KV.meta.gun] : void 0,
        [MV, LV] = lV("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, KF.jsxs)(KF.Fragment, {
        children: [KV && (0, KF.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [MV, (0, KF.jsx)("b", {
            className: "LoadoutGold",
            children: KV.key
          }), LV]
        }), (0, KF.jsx)("div", {
          className: "LoadoutGunGrid",
          children: fV.map((VV => (0, KF.jsx)(kI, {
            entry: VV,
            stats: yV[VV.meta.gun],
            bars: dV[VV.meta.gun],
            compared: VV.meta.equipped ? void 0 : XV,
            buy: FV,
            canAfford: kV(VV.item),
            currency: KI(iV, VV.item)
          }, VV.key)))
        })]
      })
    }
    var MI = FV(2423);
    const LI = (0, kV.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var jI = FV(6121),
      RI = FV(39278);

    function eI(VV, GV, FV) {
      const kV = VV.filter((VV => VV !== GV));
      return kV.splice(FV, 0, GV), kV
    }

    function gI(VV, GV) {
      return VV.length === GV.length && VV.every(((VV, FV) => VV === GV[FV]))
    }
    var YI = FV(39288);

    function wI(VV) {
      let {
        count: GV,
        max: FV,
        canReset: iV,
        onReset: lV,
        onDone: fV
      } = VV;
      const {
        t: KV
      } = (0, IV.D)(), [yV, dV] = (0, kV.useState)(!1);
      return (0, kV.useEffect)((() => {
        if (!yV) return;
        const VV = window.setTimeout((() => {
          dV(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(VV)
        }
      }), [yV]), (0, KF.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, KF.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: KV("bedwarsShop:editing")
        }), (0, KF.jsxs)(Mk.e, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: dk()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: GV >= FV
          }),
          title: KV("bedwarsShop:pinnedCount", {
            pinned: GV,
            max: FV
          }),
          children: [(0, KF.jsx)(GF.e, {
            name: "thumbs-up"
          }), GV, "/", FV]
        }), (0, KF.jsxs)(Mk.e, {
          level: 3,
          surface: "raised",
          interactive: iV,
          as: "button",
          type: "button",
          className: dk()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: yV
          }),
          disabled: !iV,
          "aria-label": KV("bedwarsShop:resetQuickBuy"),
          title: KV("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            yV ? (dV(!1), lV()) : dV(!0)
          },
          children: [(0, KF.jsx)(GF.e, {
            name: "rotate-left"
          }), yV && KV("bedwarsShop:resetConfirm")]
        }), (0, KF.jsxs)(Mk.e, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: fV,
          children: [(0, KF.jsx)(GF.e, {
            name: "check"
          }), KV("bedwarsShop:done")]
        })]
      })
    }
    var oI = FV(39297),
      OI = FV(1992);

    function tI(VV) {
      let {
        item: GV,
        state: FV,
        currency: kV
      } = VV;
      const {
        t: iV
      } = (0, IV.D)();
      if ((0, RI.D)(FV)) {
        var lV;
        const VV = null === (lV = GV.bedwars) || void 0 === lV ? void 0 : lV.tiers,
          kV = void 0 !== VV && VV.owned >= VV.total;
        return (0, KF.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, KF.jsx)(GF.e, {
            name: "done" === FV ? "check" : "xmark"
          }), kV && iV("bedwarsShop:max"), !kV && GV.buyButtonText && (0, KF.jsx)(RK.c, {
            text: GV.buyButtonText
          })]
        })
      }
      return (0, KF.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [kV && (0, KF.jsx)(GI, {
          currency: kV,
          className: "BedwarsTilePriceIcon"
        }), (0, KF.jsx)("b", {
          children: (0, lK.e)(GV, null)
        }), "short" === FV && (0, KF.jsx)(GF.e, {
          name: "lock"
        })]
      })
    }

    function qI(VV) {
      let {
        paid: GV,
        price: FV
      } = VV;
      return (0, KF.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, KF.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * GV / FV + "%"
          }
        }), (0, KF.jsxs)("b", {
          children: [GV, "/", FV]
        })]
      })
    }

    function AI(VV) {
      var GV;
      let {
        item: FV
      } = VV;
      return (0, KF.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, KF.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [FV.image && (0, KF.jsx)(XK, {
            item: FV
          }), (null !== (GV = FV.amount) && void 0 !== GV ? GV : 0) > 1 && (0, KF.jsx)("b", {
            className: "BedwarsTileAmount",
            children: FV.amount
          })]
        })
      })
    }

    function TI(VV) {
      var GV, FV, iV, lV, fV, KV;
      let {
        itemKey: yV,
        keyCode: dV,
        touch: XV,
        item: MV,
        state: LV,
        currency: jV,
        waiting: RV,
        actions: eV
      } = VV;
      const {
        t: gV
      } = (0, IV.D)(), YV = (0, kV.useRef)(null), wV = (0, kV.useRef)({
        itemKey: yV,
        state: LV,
        actions: eV
      });
      wV.current = {
        itemKey: yV,
        state: LV,
        actions: eV
      };
      const oV = (0, kV.useRef)(null),
        OV = (0, kV.useRef)(0),
        tV = (0, kV.useRef)(0),
        qV = (0, kV.useRef)(null),
        AV = (0, kV.useRef)(!1),
        TV = !0 === (null === (GV = MV.bedwars) || void 0 === GV ? void 0 : GV.stackable),
        cV = null === (FV = MV.bedwars) || void 0 === FV ? void 0 : FV.board,
        pV = () => {
          var VV, GV;
          window.clearTimeout(OV.current), window.clearInterval(tV.current), null === (VV = qV.current) || void 0 === VV || VV.abort(), qV.current = null, oV.current = null, null === (GV = YV.current) || void 0 === GV || GV.classList.remove("BedwarsTileHolding")
        };
      (0, kV.useEffect)((() => pV), []);
      const aV = (0, RI.D)(LV);
      return (0, KF.jsxs)(Mk.e, {
        as: "button",
        level: 3,
        interactive: !aV,
        ref: YV,
        type: "button",
        className: dk()("BedwarsTile", `BedwarsTile-${LV}`),
        "data-key-code": null !== dV && void 0 !== dV ? dV : void 0,
        "aria-disabled": aV || void 0,
        "data-pad-repeat": null !== (iV = (0, wK.d)(MV)) && void 0 !== iV ? iV : void 0,
        "data-pad-repeat-wait": RV || void 0,
        onPointerDown: VV => {
          if (VV.button > 0 || (0, YK.s)(VV.nativeEvent)) return;
          pV(), AV.current = !1, oV.current = {
            x: VV.clientX,
            y: VV.clientY
          };
          const GV = "mouse" !== VV.pointerType;
          OV.current = window.setTimeout((() => {
            (VV => {
              const GV = YV.current;
              if (!oV.current || !GV) return;
              const FV = TV && "buy" === wV.current.state;
              if ((FV || VV) && (AV.current = !0, VV && wV.current.actions.showTip(wV.current.itemKey, GV), FV && wV.current.actions.attempt(wV.current.itemKey, GV, !1))) {
                GV.classList.add("BedwarsTileHolding");
                const VV = new AbortController;
                window.addEventListener("pointerdown", pV, {
                  capture: !0,
                  signal: VV.signal
                }), window.addEventListener("blur", pV, {
                  signal: VV.signal
                }), document.addEventListener("visibilitychange", pV, {
                  signal: VV.signal
                }), qV.current = VV;
                let FV = 0;
                tV.current = window.setInterval((() => {
                  (++FV > 16 || !wV.current.actions.attempt(wV.current.itemKey, GV, !0)) && pV()
                }), 250)
              }
            })(GV)
          }), 380)
        },
        onPointerMove: VV => {
          const GV = oV.current;
          !GV || AV.current || (0, OI.e)(GV, VV) || window.clearTimeout(OV.current)
        },
        onPointerUp: pV,
        onPointerCancel: pV,
        onPointerLeave: VV => {
          pV(), "mouse" === VV.pointerType && eV.showTip(null, null)
        },
        onPointerEnter: VV => {
          "mouse" === VV.pointerType && YV.current && eV.showTip(yV, YV.current)
        },
        onContextMenu: VV => {
          VV.preventDefault()
        },
        onClick: VV => {
          const GV = AV.current && VV.detail > 0;
          VV.detail > 0 && (AV.current = !1), GV || YV.current && eV.attempt(yV, YV.current, !1)
        },
        children: [(dV || XV || MV.badge) && (0, KF.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [dV && (0, KF.jsx)(nl.e, {
            keyCode: dV,
            padHidesKey: !0
          }), XV && (0, KF.jsx)(Mk.e, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: VV => {
              VV.stopPropagation()
            },
            onClick: VV => {
              VV.stopPropagation(), eV.showTip(yV, YV.current)
            },
            children: (0, KF.jsx)(GF.e, {
              name: "circle-info"
            })
          }), MV.badge && (0, KF.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, KF.jsx)(RK.c, {
              text: MV.badge.text
            })
          })]
        }), (null === (lV = MV.bedwars) || void 0 === lV ? void 0 : lV.tiers) && (0, KF.jsx)(oI.d, {
          owned: MV.bedwars.tiers.owned,
          total: MV.bedwars.tiers.total
        }), (0, KF.jsx)(AI, {
          item: MV
        }), (0, KF.jsxs)("span", {
          className: "BedwarsTileName",
          children: [cV && gV(`bedwarsShop:${cV}`), !cV && (0, KF.jsx)(RK.c, {
            text: null !== (fV = MV.customTitle) && void 0 !== fV ? fV : yV
          })]
        }), cV && (0, KF.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, KF.jsx)(RK.c, {
            text: MV.description
          })
        }), (null === (KV = MV.bedwars) || void 0 === KV ? void 0 : KV.chipIn) && (0, KF.jsx)(qI, {
          paid: MV.bedwars.chipIn.paid,
          price: MV.bedwars.chipIn.price
        }), (0, KF.jsx)(tI, {
          item: MV,
          state: LV,
          currency: jV
        })]
      })
    }

    function cI(VV) {
      VV.animate([{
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

    function pI(VV) {
      var GV, FV;
      let {
        itemKey: kV,
        item: iV,
        className: lV,
        corner: fV,
        extra: KV,
        bar: yV,
        ...IV
      } = VV;
      return (0, KF.jsxs)(Mk.e, {
        as: "button",
        level: 3,
        type: "button",
        className: dk()("BedwarsTile", "BedwarsEditTile", lV),
        onContextMenu: VV => {
          VV.preventDefault()
        },
        ...IV,
        children: [(0, KF.jsx)("span", {
          className: "BedwarsTileCorner",
          children: fV
        }), KV, (null === (GV = iV.bedwars) || void 0 === GV ? void 0 : GV.tiers) && (0, KF.jsx)(oI.d, {
          owned: iV.bedwars.tiers.owned,
          total: iV.bedwars.tiers.total
        }), (0, KF.jsx)(AI, {
          item: iV
        }), (0, KF.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, KF.jsx)(RK.c, {
            text: null !== (FV = iV.customTitle) && void 0 !== FV ? FV : kV
          })
        }), yV]
      })
    }

    function aI(VV) {
      let {
        shopInfo: GV,
        categoryKey: FV,
        editable: iV,
        draft: lV,
        setDraft: fV,
        touch: KV,
        tileStateOf: yV,
        currencyOf: dV,
        keyCodes: XV
      } = VV;
      const {
        t: MV
      } = (0, IV.D)(), LV = iV.maxPins, [jV, RV] = (0, kV.useState)(null), eV = null !== jV && lV.includes(jV) ? jV : null, gV = function(VV) {
        const [GV, FV] = (0, kV.useState)(null), iV = (0, kV.useRef)(null), lV = (0, kV.useRef)(null), fV = (0, kV.useRef)(!1), KV = (0, kV.useRef)(VV);
        return KV.current = VV, (0, kV.useEffect)((() => () => {
          var VV;
          null === (VV = lV.current) || void 0 === VV || VV.abort()
        }), []), {
          dragging: GV,
          ghostRef: iV,
          onPointerDown: (VV, GV) => {
            var kV;
            if (fV.current = !1, GV.button > 0 || (0, YK.s)(GV.nativeEvent)) return;
            null === (kV = lV.current) || void 0 === kV || kV.abort();
            const yV = new AbortController;
            lV.current = yV;
            const IV = {
                x: GV.clientX,
                y: GV.clientY
              },
              dV = GV.pointerId;
            let XV = !1;
            window.addEventListener("pointermove", (GV => {
              if (GV.pointerId !== dV || !XV && (0, OI.e)(IV, GV)) return;
              XV || (XV = !0, FV({
                pin: VV,
                x: GV.clientX,
                y: GV.clientY
              }));
              const kV = iV.current;
              kV && (kV.style.left = `${GV.clientX}px`, kV.style.top = `${GV.clientY}px`), KV.current(VV, GV.clientX, GV.clientY)
            }), {
              signal: yV.signal
            });
            const MV = VV => {
              VV.pointerId === dV && (yV.abort(), XV && (fV.current = !0, FV(null)))
            };
            window.addEventListener("pointerup", MV, {
              signal: yV.signal
            }), window.addEventListener("pointercancel", MV, {
              signal: yV.signal
            })
          },
          endsDrag: () => {
            const VV = fV.current;
            return fV.current = !1, VV
          }
        }
      }(((VV, GV, FV) => {
        var kV;
        const iV = null === (kV = document.elementFromPoint(GV, FV)) || void 0 === kV ? void 0 : kV.closest("[data-qb-slot]"),
          KV = iV ? Math.min(Number(iV.dataset.qbSlot), lV.length - 1) : -1; - 1 !== KV && lV[KV] !== VV && fV(eI(lV, VV, KV))
      })), YV = GV[FV].items;
      if (FV !== iV.categoryKey) return (0, KF.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, RI.M)(YV).map((VV => {
          var GV;
          const FV = YV[VV],
            kV = null === (GV = FV.bedwars) || void 0 === GV ? void 0 : GV.pin,
            iV = void 0 !== kV && lV.includes(kV);
          return (0, KF.jsx)(pI, {
            itemKey: VV,
            item: FV,
            className: dk()({
              BedwarsEditTilePinned: iV,
              BedwarsEditTileOff: void 0 === kV || !iV && lV.length >= LV
            }),
            "aria-disabled": void 0 === kV || void 0,
            "aria-pressed": iV,
            corner: null,
            bar: (0, KF.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, KF.jsx)(GF.e, {
                name: iV ? "check" : "plus"
              }), MV(iV ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: VV => {
              const GV = void 0 === kV ? null : function(VV, GV, FV) {
                return VV.includes(GV) ? VV.filter((VV => VV !== GV)) : VV.length < FV ? [...VV, GV] : null
              }(lV, kV, LV);
              GV ? fV(GV) : cI(VV.currentTarget)
            }
          }, VV)
        }))
      });
      const wV = function(VV) {
          const GV = new Map;
          for (const {
              categoryKey: kV,
              tab: iV
            }
            of(0, RI.k)(VV)) {
            if (null === iV || "quickBuy" === iV) continue;
            const lV = VV[kV].items;
            for (const VV in lV) {
              var FV;
              const iV = null === (FV = lV[VV].bedwars) || void 0 === FV ? void 0 : FV.pin;
              void 0 === iV || GV.has(iV) || GV.set(iV, {
                categoryKey: kV,
                itemKey: VV
              })
            }
          }
          return GV
        }(GV),
        oV = lV.flatMap((VV => {
          const FV = wV.get(VV);
          return FV ? [{
            pin: VV,
            ...FV,
            item: GV[FV.categoryKey].items[FV.itemKey]
          }] : []
        })),
        OV = function(VV) {
          return (0, RI.M)(VV).filter((GV => {
            var FV;
            return void 0 === (null === (FV = VV[GV].bedwars) || void 0 === FV ? void 0 : FV.pin)
          }))
        }(YV),
        tV = Math.max(0, LV - oV.length),
        qV = gV.dragging && wV.get(gV.dragging.pin),
        AV = VV => {
          null !== eV && fV(eI(lV, eV, Math.min(VV, lV.length - 1))), RV(null)
        };
      return (0, KF.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [oV.map(((VV, GV) => {
          var FV, kV;
          let {
            pin: iV,
            itemKey: IV,
            item: LV
          } = VV;
          const jV = KV ? null : null !== (FV = XV[GV]) && void 0 !== FV ? FV : null;
          return (0, KF.jsx)(pI, {
            itemKey: IV,
            item: LV,
            className: dk()("BedwarsEditTileMovable", `BedwarsTile-${yV(LV)}`, {
              BedwarsEditTileSelected: eV === iV,
              BedwarsEditTileDragging: (null === (kV = gV.dragging) || void 0 === kV ? void 0 : kV.pin) === iV
            }),
            "data-qb-slot": GV,
            "data-pad-key": `quickBuy-${iV}`,
            "aria-pressed": eV === iV,
            corner: (0, KF.jsxs)(KF.Fragment, {
              children: [jV && (0, KF.jsx)(nl.e, {
                keyCode: jV,
                padHidesKey: !0
              }), KV && (0, KF.jsx)(GF.e, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, KF.jsx)(Mk.e, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "aria-label": MV("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: VV => {
                VV.stopPropagation()
              },
              onClick: VV => {
                VV.stopPropagation(), RV(null), fV(lV.filter((VV => VV !== iV)))
              },
              children: (0, KF.jsx)(GF.e, {
                name: "xmark"
              })
            }),
            bar: (0, KF.jsx)(tI, {
              item: LV,
              state: yV(LV),
              currency: dV(LV)
            }),
            onPointerDown: VV => {
              gV.onPointerDown(iV, VV)
            },
            onClick: () => {
              gV.endsDrag() || (null === eV || eV === iV ? RV(eV === iV ? null : iV) : AV(GV))
            }
          }, iV)
        })), OV.map(((VV, GV) => {
          var FV;
          const kV = YV[VV],
            iV = KV ? null : null !== (FV = XV[oV.length + GV]) && void 0 !== FV ? FV : null;
          return (0, KF.jsx)(pI, {
            itemKey: VV,
            item: kV,
            className: dk()("BedwarsEditTileLocked", `BedwarsTile-${yV(kV)}`),
            "data-qb-slot": oV.length + GV,
            title: MV("bedwarsShop:luckyLocked"),
            corner: (0, KF.jsxs)(KF.Fragment, {
              children: [iV && (0, KF.jsx)(nl.e, {
                keyCode: iV,
                padHidesKey: !0
              }), kV.badge && (0, KF.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, KF.jsx)(RK.c, {
                  text: kV.badge.text
                })
              })]
            }),
            extra: (0, KF.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, KF.jsx)(GF.e, {
                name: "lock"
              })
            }),
            bar: (0, KF.jsx)(tI, {
              item: kV,
              state: yV(kV),
              currency: dV(kV)
            }),
            onClick: VV => {
              null === eV ? cI(VV.currentTarget) : AV(lV.length - 1)
            }
          }, VV)
        })), Array.from({
          length: tV
        }, ((VV, GV) => (0, KF.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": oV.length + OV.length + GV,
          children: (0, KF.jsx)(GF.e, {
            name: "plus"
          })
        }, GV))), gV.dragging && qV && (0, KF.jsx)("span", {
          ref: gV.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: gV.dragging.x,
            top: gV.dragging.y
          },
          children: (0, KF.jsx)(XK, {
            item: GV[qV.categoryKey].items[qV.itemKey]
          })
        })]
      })
    }
    var BI = FV(2678);
    const mI = {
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
      DI = new Map([
        [BI.h, "shield-halved"],
        [BI.j, "gavel"],
        [BI.n, "hammer"]
      ]);

    function CI(VV) {
      let {
        tabs: GV,
        labels: FV,
        named: kV,
        selectedCategoryKey: iV,
        selectCategory: lV,
        traderDot: fV,
        disabled: KV,
        editKey: yV,
        manageLobby: dV
      } = VV;
      const {
        t: XV
      } = (0, IV.D)();
      return (0, KF.jsxs)("nav", {
        className: dk()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: kV
        }),
        "data-pad-tabs": "2",
        children: [GV.map(((VV, GV) => {
          var yV;
          const {
            categoryKey: IV,
            tab: dV
          } = VV, XV = IV === iV, MV = FV[GV], LV = KV(VV);
          return (0, KF.jsxs)(Mk.e, {
            level: 3,
            surface: "raised",
            interactive: !LV,
            as: "button",
            type: "button",
            className: dk()("BedwarsShopTab", {
              BedwarsShopTabSelected: XV
            }),
            "aria-label": kV ? void 0 : MV,
            title: kV ? void 0 : MV,
            "aria-pressed": XV,
            disabled: LV,
            "data-pad-tab": !0,
            "data-pad-selected": XV ? "true" : void 0,
            "data-pad-default-focus": XV && (0, wK.h)(IV) || void 0,
            onClick: () => {
              lV(IV)
            },
            children: [(0, KF.jsx)(GF.e, {
              name: null === dV ? null !== (yV = DI.get(IV)) && void 0 !== yV ? yV : "list" : mI[dV]
            }), kV && (0, KF.jsx)("span", {
              className: "BedwarsShopTabName",
              children: MV
            }), (0, RI.F)(dV) && !XV && fV && (0, KF.jsx)(LK.e, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, IV)
        })), yV && (0, KF.jsx)(Mk.e, {
          level: 3,
          surface: "raised",
          interactive: !yV.disabled,
          as: "button",
          type: "button",
          className: dk()("BedwarsShopTab", {
            BedwarsShopTabSelected: yV.editing
          }),
          "aria-label": XV(yV.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: XV(yV.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": yV.editing,
          disabled: yV.disabled,
          onClick: yV.toggle,
          children: (0, KF.jsx)(GF.e, {
            name: yV.editing ? "check" : "pen"
          })
        }), dV && (0, KF.jsx)(Mk.e, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": XV("lobbyManageEntry:manageLobby"),
          title: XV("lobbyManageEntry:manageLobby"),
          onClick: dV,
          "data-pad-destructive": !0,
          children: (0, KF.jsx)(GF.e, {
            name: "users-gear"
          })
        })]
      })
    }

    function UI(VV) {
      var GV;
      const FV = function(VV) {
          var GV;
          const FV = (0, RI.k)(VV).find((VV => {
              let {
                tab: GV
              } = VV;
              return "quickBuy" === GV
            })),
            kV = FV && (null === (GV = VV[FV.categoryKey].bedwars) || void 0 === GV ? void 0 : GV.quickBuy);
          return FV && kV ? {
            categoryKey: FV.categoryKey,
            ...kV
          } : null
        }(VV),
        [iV, lV] = (0, kV.useState)(null),
        fV = (0, kV.useRef)(iV);
      fV.current = iV;
      const KV = null === FV || void 0 === FV ? void 0 : FV.pins,
        yV = (0, kV.useRef)(KV);
      yV.current = KV;
      const [IV, XV] = (0, kV.useState)(null), MV = () => {
        var VV;
        const GV = fV.current;
        if (!GV) return null;
        const FV = null !== (VV = yV.current) && void 0 !== VV ? VV : GV.from;
        return gI(GV.pins, GV.from) || gI(GV.pins, FV) ? null : (dV.gameBridge.send("saveBedwarsQuickBuy", {
          pins: GV.pins
        }), FV)
      }, LV = () => {
        const VV = MV();
        VV && XV(VV), lV(null)
      }, jV = null !== FV;
      (0, kV.useEffect)((() => {
        !jV && fV.current && LV()
      }), [jV]), (0, kV.useEffect)((() => () => {
        MV()
      }), []);
      const RV = null !== IV && void 0 !== KV && gI(KV, IV);
      return IV && !RV && XV(null), {
        editable: FV,
        saving: RV,
        draft: null !== (GV = null === iV || void 0 === iV ? void 0 : iV.pins) && void 0 !== GV ? GV : null,
        setDraft: VV => {
          lV((GV => GV && {
            from: GV.from,
            pins: VV
          }))
        },
        start: () => {
          FV && lV({
            from: FV.pins,
            pins: [...FV.pins]
          })
        },
        finish: LV
      }
    }

    function JI(VV) {
      let {
        scrollerRef: GV
      } = VV;
      const FV = (0, kV.useRef)(null),
        iV = (0, kV.useRef)(null);
      (0, kV.useEffect)((() => {
        const VV = GV.current,
          kV = FV.current,
          lV = iV.current;
        if (!VV || !kV || !lV) return;
        const fV = () => {
          const GV = VV.clientHeight / Math.max(1, VV.scrollHeight);
          kV.classList.toggle("BedwarsShopScrollbarIdle", VV.scrollHeight - VV.clientHeight <= 1);
          const FV = Math.max(28, Math.round(kV.clientHeight * Math.min(1, GV))),
            iV = Math.max(1, VV.scrollHeight - VV.clientHeight);
          lV.style.height = `${FV}px`, lV.style.transform = `translateY(${Math.round((kV.clientHeight-FV)*VV.scrollTop/iV)}px)`
        };
        fV(), VV.addEventListener("scroll", fV, {
          passive: !0
        });
        const KV = new ResizeObserver(fV);
        return KV.observe(VV), VV.firstElementChild && KV.observe(VV.firstElementChild), () => {
          VV.removeEventListener("scroll", fV), KV.disconnect()
        }
      }), [GV]);
      return (0, KF.jsx)("div", {
        ref: FV,
        className: "BedwarsShopScrollbar",
        onPointerDown: VV => {
          const FV = GV.current,
            kV = iV.current;
          if (!FV || !kV || VV.target !== VV.currentTarget) return;
          const lV = VV.clientY < kV.getBoundingClientRect().top;
          FV.scrollBy({
            top: (lV ? -1 : 1) * FV.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, KF.jsx)(Mk.e, {
          level: 2,
          surface: "control",
          ref: iV,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: VV => {
            const kV = GV.current,
              lV = FV.current,
              fV = iV.current;
            if (!kV || !lV || !fV) return;
            VV.preventDefault(), VV.stopPropagation(), fV.setPointerCapture(VV.pointerId);
            const KV = VV.clientY,
              yV = kV.scrollTop,
              IV = (kV.scrollHeight - kV.clientHeight) / Math.max(1, lV.clientHeight - fV.offsetHeight),
              dV = VV => {
                kV.scrollTop = yV + (VV.clientY - KV) * IV
              },
              XV = () => {
                fV.removeEventListener("pointermove", dV), fV.removeEventListener("pointerup", XV), fV.removeEventListener("pointercancel", XV)
              };
            fV.addEventListener("pointermove", dV), fV.addEventListener("pointerup", XV), fV.addEventListener("pointercancel", XV)
          }
        })
      })
    }
    var EI = FV(9974),
      uI = FV(4725),
      rI = FV(39306);

    function ZI(VV) {
      let {
        currencyAmounts: GV,
        fx: FV,
        onFxEnd: kV
      } = VV;
      return (0, KF.jsx)("div", {
        className: "BedwarsShopWallet",
        children: GV && WI(Object.keys(GV)).map((VV => {
          const iV = GV[VV];
          return iV.hidden ? null : (0, KF.jsx)(vI, {
            currency: VV,
            info: iV,
            fx: FV.filter((GV => GV.currency === VV)),
            onFxEnd: kV
          }, VV)
        }))
      })
    }

    function WI(VV) {
      const GV = VV => {
        const GV = rI.d.indexOf(VV);
        return -1 === GV ? rI.d.length : GV
      };
      return [...VV].sort(((VV, FV) => GV(VV) - GV(FV)))
    }

    function vI(VV) {
      var GV;
      let {
        currency: FV,
        info: iV,
        fx: lV,
        onFxEnd: fV
      } = VV;
      const KV = (0, kV.useRef)(null),
        yV = (0, kV.useRef)(null);
      (0, uI.g)(FV, yV);
      const IV = (0, uI.h)(FV, iV.amount),
        dV = null === (GV = lV.findLast((VV => null === VV.amount))) || void 0 === GV ? void 0 : GV.id;
      return (0, kV.useEffect)((() => {
        var VV;
        void 0 !== dV && (null === (VV = KV.current) || void 0 === VV || VV.animate([{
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
      }), [dV]), (0, KF.jsxs)(Mk.e, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: KV,
        className: dk()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === IV
        }),
        title: FV,
        children: [(0, KF.jsx)(GI, {
          currency: iV,
          className: "BedwarsShopChipIcon",
          iconRef: yV
        }), (0, KF.jsx)("b", {
          children: (0, EI.b)(IV, 4)
        }), lV.map((VV => (0, KF.jsx)("i", {
          className: null === VV.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            fV(VV.id)
          },
          children: null !== VV.amount && `-${VV.amount}`
        }, VV.id)))]
      })
    }
    const SI = ".BedwarsShopWallet, .BedwarsQuickBuyEditBar";
    const PI = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDiv", "EverythingMenuBody"];
    let HI = !1;

    function nI() {
      return !HI
    }
    const xI = ["upgrades", "luckyUpgrades"],
      sI = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function NI(VV) {
      var GV, FV, iV;
      const {
        shopInfo: lV,
        selectedCategoryKey: fV,
        selectCategory: KV,
        canAfford: yV,
        currencyAmounts: dV,
        awaitingPurchase: XV,
        message: MV,
        renderCategoryRows: jV,
        manageLobby: RV
      } = VV, {
        t: eV
      } = (0, IV.D)(), {
        isTouchScreen: gV
      } = (0, LV.l)(["isTouchScreen"]), YV = !0 === (null === (GV = (0, YI.d)()) || void 0 === GV ? void 0 : GV.goldDot), wV = (0, kV.useContext)(LI), oV = (0, Pi.g)(RI.i), OV = (0, RI.e)(lV, oV), tV = (0, RI.H)(lV, OV), qV = (0, RI.W)(lV, OV, oV), AV = (0, kV.useRef)(null), TV = (0, kV.useRef)(null), cV = (0, kV.useRef)(null), pV = (0, kV.useRef)(0), [aV, BV] = (0, kV.useState)(null), [mV, DV] = (0, kV.useState)([]), [CV, UV] = (0, kV.useState)([]), JV = UI(lV), EV = JV.draft, uV = (0, RI.k)(lV), rV = (0, kV.useRef)(null), ZV = uV.map((VV => {
        var GV;
        let {
          categoryKey: FV,
          tab: kV
        } = VV;
        return eV(null === kV ? null !== (GV = lV[FV].customTitle) && void 0 !== GV ? GV : FV : `bedwarsShop:${kV}`)
      })), WV = [...ZV, RV && "manageLobby", JV.editable && "editQuickBuy", EV && "editing"].join(), vV = function(VV, GV) {
        const [FV, iV] = (0, kV.useState)(""), [lV, fV] = (0, kV.useState)("measureIcons"), KV = (0, kV.useRef)(0), [yV, IV] = (0, kV.useState)(""), dV = `${FV}|${GV}`, XV = (0, kV.useRef)(null);
        return (0, kV.useLayoutEffect)((() => {
          const GV = VV.current;
          if (!GV) return;
          const FV = new ResizeObserver((() => {
            var VV, FV;
            const kV = GV.querySelector(SI);
            iV(`${GV.offsetWidth}:${null!==(VV=null===kV||void 0===kV?void 0:kV.offsetWidth)&&void 0!==VV?VV:0}x${null!==(FV=null===kV||void 0===kV?void 0:kV.offsetHeight)&&void 0!==FV?FV:0}`)
          }));
          return FV.observe(GV), XV.current = FV, () => {
            FV.disconnect(), XV.current = null
          }
        }), [VV]), (0, kV.useLayoutEffect)((() => {
          var GV;
          const FV = XV.current,
            kV = null === (GV = VV.current) || void 0 === GV ? void 0 : GV.querySelector(SI);
          if (FV && kV) return FV.observe(kV), () => {
            FV.unobserve(kV)
          }
        }), [VV, GV]), (0, kV.useLayoutEffect)((() => {
          fV("measureIcons")
        }), [FV, GV]), (0, kV.useLayoutEffect)((() => {
          const GV = VV.current;
          if (GV && 0 !== GV.offsetWidth)
            if ("measureIcons" === lV) KV.current = GV.offsetHeight, fV("measureNames");
            else if ("measureNames" === lV) {
            IV(dV);
            const VV = GV.querySelector(".BedwarsShopTabs"),
              FV = GV.getBoundingClientRect().right - parseFloat(getComputedStyle(GV).paddingRight),
              kV = GV.scrollWidth > GV.clientWidth + 1 || null !== VV && VV.getBoundingClientRect().right > FV + 1;
            fV(GV.offsetHeight > KV.current || kV ? "icons" : "names")
          }
        }), [lV, FV, VV, dV]), {
          named: "names" === lV || "measureNames" === lV,
          settled: ("names" === lV || "icons" === lV) && yV === dV
        }
      }(rV, WV), SV = function(VV, GV, FV, iV, lV) {
        const [fV, KV] = (0, kV.useState)(""), [yV, IV] = (0, kV.useState)(!1);
        return (0, kV.useLayoutEffect)((() => {
          const GV = VV.current;
          if (!GV) return;
          const FV = new ResizeObserver((() => {
            KV(`${GV.offsetWidth}x${GV.offsetHeight}`)
          }));
          return FV.observe(GV), () => {
            FV.disconnect()
          }
        }), [VV]), (0, kV.useLayoutEffect)((() => {
          IV(!1)
        }), [fV, iV]), (0, kV.useLayoutEffect)((() => {
          const VV = GV.current,
            kV = FV.current;
          !yV && lV && VV && kV && VV.offsetHeight > 0 && kV.offsetHeight > VV.offsetHeight + 1 && IV(!0)
        }), [GV, FV, yV, lV, fV, iV]), yV
      }(AV, TV, cV, `${qV}|${WV}`, vV.settled), PV = null === (FV = uV.find((VV => VV.categoryKey === fV))) || void 0 === FV ? void 0 : FV.tab, HV = (0, RI.z)(null !== PV && void 0 !== PV ? PV : null), nV = lV[fV].items, xV = (0, RI.o)(nV), sV = (0, RI.M)(nV), NV = (0, RI.S)(lV, fV, oV), zV = VV => yV(VV, (0, lK.e)(VV, null)), bV = VV => VV.currency ? null === dV || void 0 === dV ? void 0 : dV[VV.currency] : void 0, hV = (0, kV.useRef)({
        props: VV,
        items: nV,
        selectedTab: PV
      });
      hV.current = {
        props: VV,
        items: nV,
        selectedTab: PV
      }, (0, kV.useEffect)((() => {
        var VV;
        null === (VV = TV.current) || void 0 === VV || VV.scrollTo({
          top: 0
        }), BV(null)
      }), [fV]), (0, jI.c)((VV => !gV && sI.includes(VV.code) && !VV.ctrlKey && !VV.altKey && !VV.metaKey && !(0, MI.isTypingInInput)()), (VV => {
        var GV, FV;
        (VV.stopPropagation(), VV.repeat) || (null === (GV = TV.current) || void 0 === GV || null === (FV = GV.querySelector(`.BedwarsTile[data-key-code="${VV.code}"]`)) || void 0 === FV || FV.click())
      }));
      const QV = VV => {
          DV((GV => [...GV, VV]))
        },
        VG = {
          attempt: (VV, GV, FV) => {
            const {
              props: kV,
              items: iV,
              selectedTab: lV
            } = hV.current, fV = iV[VV];
            if (!fV) return !1;
            if (FV && kV.awaitingPurchase) return !0;
            const KV = (0, lK.e)(fV, null),
              yV = (0, RI.Q)(fV, kV.canAfford(fV, KV));
            if ("buy" !== yV) return GV.animate([{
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
            }), "short" === yV && fV.currency && QV({
              id: pV.current++,
              currency: fV.currency,
              amount: null
            }), !1;
            kV.buy(VV, fV), GV.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), fV.currency && KV > 0 && QV({
              id: pV.current++,
              currency: fV.currency,
              amount: KV
            });
            const IV = GV.querySelector(".BedwarsTileArtBox");
            if (IV && lV && !xI.includes(lV)) {
              const VV = IV.getBoundingClientRect(),
                GV = {
                  id: pV.current++,
                  item: fV,
                  left: VV.left,
                  top: VV.top,
                  size: VV.width,
                  drop: window.innerHeight - VV.top
                };
              UV((VV => [...VV, GV]))
            }
            return !0
          },
          showTip: (VV, GV) => {
            if (null === VV || null === GV) return void BV(null);
            const FV = GV.getBoundingClientRect();
            BV({
              itemKey: VV,
              left: FV.left + FV.width / 2,
              top: FV.top,
              bottom: FV.bottom
            })
          }
        },
        GG = (VV, GV, FV) => {
          var kV;
          const iV = nV[GV];
          return (0, KF.jsx)(TI, {
            itemKey: GV,
            keyCode: null !== (kV = sI[FV]) && void 0 !== kV ? kV : null,
            touch: gV,
            item: iV,
            state: (0, RI.Q)(iV, zV(iV)),
            currency: bV(iV),
            waiting: XV,
            actions: VG
          }, VV)
        },
        FG = JV.editable,
        kG = FG && {
          editing: null !== EV,
          disabled: JV.saving,
          toggle: () => {
            null === EV ? JV.start() : JV.finish(), KV(FG.categoryKey)
          }
        },
        iG = aV ? nV[aV.itemKey] : void 0;
      ! function(VV, GV) {
        const FV = (0, kV.useRef)(VV);
        FV.current = VV, (0, kV.useEffect)((() => {
          const VV = () => {
            HI = FV.current, GV(null)
          };
          return window.addEventListener("pointerdown", VV, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", VV, {
              capture: !0
            }), HI = !1
          }
        }), [GV])
      }(void 0 !== iG, BV);
      const lG = {
        "--bwRows": tV,
        "--bwCols": OV.columns,
        "--bwTileMinW": `${OV.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, KF.jsxs)("div", {
        ref: AV,
        className: dk()("BedwarsShopHost", {
          BedwarsShopTouch: gV,
          BedwarsShopScrolls: SV,
          BedwarsShopFullTiles: OV.fullTiles
        }),
        style: lG,
        children: [(0, KF.jsxs)(Mk.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: dk()("BedwarsShop", {
            BedwarsShopEditing: EV
          }),
          children: [(0, KF.jsxs)("header", {
            ref: rV,
            className: "BedwarsShopHead",
            children: [(0, KF.jsx)(CI, {
              tabs: uV,
              labels: ZV,
              named: vV.named,
              selectedCategoryKey: fV,
              selectCategory: KV,
              traderDot: YV,
              disabled: VV => {
                let {
                  categoryKey: GV,
                  tab: FV
                } = VV;
                return null !== EV && ! function(VV, GV) {
                  return "quickBuy" === VV || Object.values(GV).some((VV => {
                    var GV;
                    return void 0 !== (null === (GV = VV.bedwars) || void 0 === GV ? void 0 : GV.pin)
                  }))
                }(FV, lV[GV].items)
              },
              editKey: kG,
              manageLobby: RV
            }), EV && FG && kG && (0, KF.jsx)(wI, {
              count: EV.length,
              max: FG.maxPins,
              canReset: !gI(EV, FG.defaults),
              onReset: () => {
                JV.setDraft([...FG.defaults])
              },
              onDone: kG.toggle
            }), !EV && (0, KF.jsx)(ZI, {
              currencyAmounts: dV,
              fx: mV,
              onFxEnd: VV => {
                DV((GV => GV.filter((GV => GV.id !== VV))))
              }
            }), (0, KF.jsx)("div", {
              ref: wV,
              className: "BedwarsShopClose"
            })]
          }), (0, KF.jsxs)(Mk.e, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            style: {
              "--bwWellH": qV
            },
            children: [(0, KF.jsx)("div", {
              ref: cV,
              className: "BedwarsShopRuler",
              "aria-hidden": !0
            }), (0, KF.jsx)("div", {
              ref: TV,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              "data-pad-tab-panel": !0,
              onScroll: () => {
                BV(null)
              },
              children: (0, KF.jsxs)("div", {
                className: dk()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, RI.t)(nV)
                }),
                children: [HV && (0, KF.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: jV()
                }), xV.length > 0 && (0, KF.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": xV.length
                  },
                  children: xV.map(((VV, GV) => {
                    let {
                      stat: FV,
                      itemKey: kV
                    } = VV;
                    return GG(FV, kV, GV)
                  }))
                }), EV && FG && !HV && (0, KF.jsx)(aI, {
                  shopInfo: lV,
                  categoryKey: fV,
                  editable: FG,
                  draft: EV,
                  setDraft: JV.setDraft,
                  touch: gV,
                  tileStateOf: VV => (0, RI.Q)(VV, zV(VV)),
                  currencyOf: bV,
                  keyCodes: sI
                }, fV), !EV && !HV && (0, KF.jsx)("div", {
                  className: dk()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== NV
                  }),
                  style: null === NV ? void 0 : {
                    "--bwGridRows": NV
                  },
                  children: sV.map(((VV, GV) => GG(VV, VV, xV.length + GV)))
                })]
              })
            }), (0, KF.jsx)(JI, {
              scrollerRef: TV
            })]
          }), MV]
        }), aV && iG && (0, KF.jsxs)(Mk.e, {
          level: 3,
          surface: "page",
          className: dk()("BedwarsShopTip", {
            BedwarsShopTipBelow: aV.top < 120
          }),
          style: {
            "--bwTipX": `${aV.left}px`,
            top: aV.top < 120 ? aV.bottom : aV.top
          },
          children: [(0, KF.jsx)("b", {
            children: (0, KF.jsx)(RK.c, {
              text: null !== (iV = iG.customTitle) && void 0 !== iV ? iV : aV.itemKey
            })
          }), (0, KF.jsx)(RK.c, {
            text: iG.description
          })]
        }), CV.map((VV => (0, KF.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: VV.left,
            top: VV.top,
            width: VV.size,
            height: VV.size,
            "--bwDrop": `${VV.drop}px`
          },
          onAnimationEnd: () => {
            UV((GV => GV.filter((GV => GV.id !== VV.id))))
          },
          children: VV.item.image && (0, KF.jsx)(XK, {
            item: VV.item
          })
        }, VV.id)))]
      })
    }

    function zI(VV) {
      let {
        currency: GV,
        info: FV,
        smaller: iV,
        show: lV
      } = VV;
      const fV = (0, kV.useRef)(null);
      (0, uI.g)(GV, fV, lV);
      const KV = (0, uI.h)(GV, FV.amount);
      return (0, KF.jsxs)("div", {
        className: dk()("ShopCurrencyDiv", {
          SmallText: iV
        }),
        children: [(0, KF.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, KF.jsx)("div", {
            ref: fV,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: FV.iconColour
            },
            children: (0, KF.jsx)(VI, {
              iconName: FV.icon
            })
          }), "\xa0", (0, EI.b)(KV, 6)]
        }), void 0 !== FV.subtext && FV.subtext.length > 0 && (0, KF.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, KF.jsx)(RK.c, {
            text: FV.subtext
          })
        })]
      })
    }
    class bI {
      constructor(VV) {
        this.info = VV
      }
      static fromShopInfo(VV) {
        const GV = {};
        for (const FV in VV) {
          const kV = !0 === VV[FV].redDot && !0 !== VV[FV].forceRemoveRedDot;
          GV[FV] = {
            redDot: kV,
            items: {}
          };
          for (const iV in VV[FV].items) {
            const kV = VV[FV].items[iV],
              lV = !0 === kV.redDot && !0 !== kV.forceRemoveRedDot;
            GV[FV].items[iV] = {
              redDot: lV
            }
          }
        }
        return new bI(GV)
      }
      anyCategoryHasRedDots() {
        for (const VV in this.info)
          if (this.categoryHasRedDot(VV)) return !0;
        return !1
      }
      doesCategoryExist(VV) {
        return !(0, YV.E)(this.info[VV])
      }
      categoryHasRedDot(VV) {
        return !0 === this.info[VV].redDot
      }
      updateCategoryRedDot(VV, GV) {
        this.info[VV].redDot = GV
      }
      doesItemExist(VV, GV) {
        return this.doesCategoryExist(VV) && !(0, YV.E)(this.info[VV].items[GV])
      }
      itemHasRedDot(VV, GV) {
        return !0 === this.info[VV].items[GV].redDot
      }
      updateItemRedDot(VV, GV, FV) {
        this.info[VV].items[GV].redDot = FV
      }
      shallowCopy() {
        return new bI(this.info)
      }
    }

    function hI(VV, GV) {
      return `${VV}\x1f${GV}`
    }

    function QI(VV, GV, FV) {
      const kV = bI.fromShopInfo(VV);
      for (const KV in VV) {
        var iV;
        if (FV.doesCategoryExist(KV)) {
          (null === (iV = GV[KV]) || void 0 === iV ? void 0 : iV.redDot) === VV[KV].redDot && kV.updateCategoryRedDot(KV, FV.categoryHasRedDot(KV));
          for (const iV in VV[KV].items) {
            var lV, fV;
            FV.doesItemExist(KV, iV) && ((null === (lV = GV[KV]) || void 0 === lV || null === (fV = lV.items[iV]) || void 0 === fV ? void 0 : fV.redDot) === VV[KV].items[iV].redDot && kV.updateItemRedDot(KV, iV, FV.itemHasRedDot(KV, iV)))
          }
        }
      }
      return kV
    }

    function Vd(VV, GV, FV, kV, iV) {
      if (null !== GV && !kV) return GV;
      if (null === FV || !VV[FV] || iV && !kV) {
        const GV = (0, RI.s)(VV);
        return GV.length > 0 ? GV[0] : null
      }
      return FV
    }

    function Gd(VV, GV, FV) {
      if ((0, YV.E)(VV) || 0 === Object.keys(VV).length) return {
        shopInfo: {},
        redDotInfo: bI.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: kV,
        autoSelectCategory: iV
      } = function(VV) {
        const GV = wV.siteUsedData[wV.siteUsed].adConfig.showRewardedAds,
          FV = {};
        let kV = null;
        for (const iV in VV) {
          const lV = VV[iV],
            fV = {};
          let KV = !1;
          for (const VV in lV.items) {
            const FV = lV.items[VV];
            (0, lK.n)(FV, GV) && (fV[VV] = FV, KV = !0)
          }
          KV && (FV[iV] = {
            ...lV,
            items: fV
          }, !0 === lV.autoSelectCategory && (kV = iV))
        }
        return {
          shopInfo: FV,
          autoSelectCategory: kV
        }
      }(VV);
      return {
        shopInfo: kV,
        redDotInfo: QI(kV, GV.shopInfo, GV.redDotInfo),
        selectedCategoryKey: Vd(kV, iV, GV.selectedCategoryKey, FV, (0, RI.v)(kV) && !(0, RI.v)(GV.shopInfo))
      }
    }

    function Fd(VV, GV, FV, kV, iV) {
      const lV = {},
        fV = (VV, GV, fV, KV) => {
          var yV, IV;
          const dV = hI(VV, GV),
            XV = null !== (yV = FV[dV]) && void 0 !== yV ? yV : FV[GV];
          if (null !== (IV = KV.userInput) && void 0 !== IV && IV.type) switch (KV.userInput.type) {
            case "dropdown": {
              var MV;
              const VV = !XV || !KV.userInput.dropdownOptions.some((VV => (0, lK.i)(VV) === XV)),
                GV = KV.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === fV || void 0 === fV || null === (MV = fV.userInput) || void 0 === MV ? void 0 : MV.type) || JSON.stringify(fV.userInput.dropdownOptions) !== JSON.stringify(KV.userInput.dropdownOptions)),
                FV = KV.userInput,
                kV = !(0, YV.E)(FV.initialValue) && FV.dropdownOptions.some((VV => (0, lK.i)(VV) === FV.initialValue));
              var LV;
              if (VV || GV)
                if (kV) lV[dV] = null !== (LV = KV.userInput.initialValue) && void 0 !== LV ? LV : null;
                else KV.userInput.dropdownOptions.length > 0 ? lV[dV] = (0, lK.i)(KV.userInput.dropdownOptions[0]) : lV[dV] = null;
              else lV[dV] = XV;
              return
            }
            case "text":
            case "number":
              var jV, RV, eV;
              if ((null === fV || void 0 === fV ? void 0 : fV.userInput) !== KV.userInput) lV[dV] = null !== (jV = null !== (RV = KV.userInput.initialValue) && void 0 !== RV ? RV : XV) && void 0 !== jV ? jV : "";
              else lV[dV] = null !== (eV = null !== XV && void 0 !== XV ? XV : KV.userInput.initialValue) && void 0 !== eV ? eV : "";
              return;
            case "color":
              var gV, wV, oV;
              if ((null === fV || void 0 === fV ? void 0 : fV.userInput) !== KV.userInput) lV[dV] = null !== (gV = null !== (wV = KV.userInput.initialValue) && void 0 !== wV ? wV : XV) && void 0 !== gV ? gV : "#000000";
              else lV[dV] = null !== (oV = null !== XV && void 0 !== XV ? XV : KV.userInput.initialValue) && void 0 !== oV ? oV : "#000000";
              return;
            case "player": {
              const VV = (0, lK.j)(kV, iV, KV.userInput);
              return void(XV && VV.includes(XV) ? lV[dV] = XV : lV[dV] = VV.length > 0 ? VV[0] : null)
            }
          }
        };
      for (const yV in VV)
        for (const FV in VV[yV].items) {
          var KV;
          const kV = VV[yV].items[FV];
          fV(yV, FV, null === (KV = GV[yV]) || void 0 === KV ? void 0 : KV.items[FV], kV)
        }
      return lV
    }
    var kd = FV(971);
    const ld = (0, kV.memo)((function(VV) {
      let {
        show: GV
      } = VV;
      const {
        t: FV
      } = (0, IV.D)(), iV = (0, fi.g)("players", Id), lV = (0, fi.g)("players", dd), fV = (0, oK.e)(), [yV, XV] = (0, kV.useState)({
        shopInfo: {},
        userInputsPerItem: {},
        redDotInfo: bI.fromShopInfo({}),
        currencyAmounts: {},
        selectedCategoryKey: null,
        onBoughtInfo: null,
        awaitingPurchase: !1
      }), MV = (0, kV.useRef)(""), LV = (0, kV.useRef)(null), RV = (0, kV.useRef)(0), YV = (0, kV.useRef)(void 0), wV = (0, kV.useRef)(null), oV = (0, kV.useRef)(yV), OV = (0, kV.useRef)(null), tV = (0, kV.useRef)(!1), qV = yV.redDotInfo.anyCategoryHasRedDots(), [AV, TV] = (0, kV.useState)(null), cV = (0, kV.useRef)(!1);
      let pV = !1,
        aV = 0,
        BV = 0;
      if (yV.currencyAmounts) {
        for (const VV in yV.currencyAmounts) {
          var mV;
          const GV = yV.currencyAmounts[VV];
          GV.hidden || (aV++, (null === (mV = GV.subtext) || void 0 === mV ? void 0 : mV.length) > 0 && BV++)
        }
        pV = aV + BV > 4
      }(0, kV.useEffect)((() => {
        Wi.i.wX("showShopIconRedDot", qV, !0)
      }), [qV]), (0, kV.useEffect)((() => {
        dV.gameBridge.send("setShopOpen", GV), GV || (clearTimeout(YV.current), XV((VV => VV.awaitingPurchase ? {
          ...VV,
          awaitingPurchase: !1
        } : VV)))
      }), [GV]), (0, kV.useEffect)((() => () => {
        dV.gameBridge.send("setShopOpen", !1), clearTimeout(YV.current)
      }), []), (0, kV.useEffect)((() => {
        var VV;
        oV.current = yV, (0, YI.b)((null !== (VV = OV.current) && void 0 !== VV ? VV : yV).shopInfo, yV.currencyAmounts)
      }), [yV]), (0, kV.useEffect)((() => {
        if (null === AV) return;
        return (0, YK.c)("pointerdown", (VV => {
          const GV = VV.target;
          null !== GV && void 0 !== GV && GV.closest(".ShopItem") || TV(null)
        }))
      }), [AV]);
      const DV = VV => {
          XV((GV => ({
            ...GV,
            ...VV
          })))
        },
        CV = VV => {
          var GV;
          clearTimeout(null === (GV = yV.onBoughtInfo) || void 0 === GV ? void 0 : GV.timeout);
          const FV = setTimeout((() => {
            DV({
              onBoughtInfo: null
            })
          }), tK.e);
          MV.current = VV, DV({
            onBoughtInfo: {
              text: VV,
              timeout: FV,
              categoryKey: LV.current
            }
          })
        },
        UV = VV => {
          const GV = Gd(VV, yV, !0);
          return (0 === Object.keys(GV.shopInfo).length || tV.current && !(0, RI.v)(GV.shopInfo)) && jV.f.closePage(gV.j.SHOP), {
            ...GV,
            userInputsPerItem: Fd(GV.shopInfo, yV.shopInfo, yV.userInputsPerItem, iV, lV)
          }
        },
        JV = () => {
          var VV;
          return null !== (VV = OV.current) && void 0 !== VV ? VV : yV
        },
        EV = VV => {
          const GV = JV(),
            FV = Gd(VV, GV, !1);
          OV.current = FV, rV(), (0, YI.b)(FV.shopInfo, oV.current.currencyAmounts);
          const kV = FV.redDotInfo.anyCategoryHasRedDots();
          kV !== GV.redDotInfo.anyCategoryHasRedDots() && Wi.i.wX("showShopIconRedDot", kV, !0)
        },
        uV = () => {
          const VV = OV.current;
          null !== VV && (OV.current = null, XV((GV => {
            const FV = Fd(VV.shopInfo, GV.shopInfo, GV.userInputsPerItem, iV, lV);
            return {
              ...GV,
              ...VV,
              userInputsPerItem: FV
            }
          })))
        },
        {
          schedulePremount: rV,
          itemsToDraw: ZV
        } = function(VV, GV) {
          const FV = (0, kV.useRef)(null),
            iV = (0, kV.useRef)(null),
            lV = (0, fi.g)("connectedGame", (VV => VV.gameNameWithVariation)),
            fV = (0, kV.useRef)(lV),
            KV = (0, kV.useRef)(0),
            [yV, IV] = (0, kV.useState)(null),
            dV = (0, kV.useRef)(null);
          var XV;
          fV.current !== lV && (fV.current = lV, KV.current++, FV.current = null, null === (XV = dV.current) || void 0 === XV || XV.call(dV), dV.current = null);
          const MV = yV === KV.current;
          return (0, kV.useEffect)((() => () => {
            var VV;
            null === (VV = dV.current) || void 0 === VV || VV.call(dV)
          }), []), (0, kV.useEffect)((() => {
            const GV = iV.current;
            if (VV || null === GV) return;
            (0, ii.c)(GV), document.activeElement instanceof HTMLElement && GV.contains(document.activeElement) && document.activeElement.blur();
            const FV = GV.closest(".ShopItemsWrapper");
            null !== FV && (FV.scrollTop = 0)
          }), [VV]), (0, kV.useLayoutEffect)((() => {
            MV && GV()
          }), [MV]), {
            schedulePremount: () => {
              if (MV || null !== dV.current || !(0, kd.c)()) return;
              const VV = KV.current;
              dV.current = (0, kd.d)((() => {
                IV(VV)
              }))
            },
            itemsToDraw: (GV, lV) => {
              if (null !== FV.current && (!GV || !VV)) return FV.current;
              if (!VV && (!GV || !MV)) return null;
              const fV = (0, kV.cloneElement)(lV(), {
                ref: iV
              });
              return FV.current = fV, fV
            }
          }
        }(GV, uV),
        WV = (VV, GV, FV) => {
          const kV = yV.selectedCategoryKey,
            iV = hI(kV, VV),
            lV = null !== FV && void 0 !== FV ? FV : yV.userInputsPerItem[iV],
            fV = {
              categoryKey: kV,
              itemKey: VV,
              userInput: lV
            };
          if (LV.current = kV, GV.isRewardedAd) {
            if (Date.now() - RV.current < 5e3) return;
            (0, Wk.rb)((() => {
              var FV, kV, lV;
              console.log("bought rewarded ad");
              const KV = OV.current,
                yV = (null !== KV && void 0 !== KV ? KV : oV.current).shopInfo,
                IV = fV.categoryKey ? null === (FV = yV[fV.categoryKey]) || void 0 === FV ? void 0 : FV.items[VV] : null;
              if (!IV || !IV.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (kV = GV.userInput) || void 0 === kV ? void 0 : kV.type) === (null === IV || void 0 === IV || null === (lV = IV.userInput) || void 0 === lV ? void 0 : lV.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: XV,
                userInputsPerItem: MV
              } = oV.current, LV = PV.current;
              fV.userInput = (null === KV ? MV : Fd(KV.shopInfo, XV, MV, LV.playerIds, LV.localPlayerId))[iV], dV.gameBridge.send("buyShopItem", fV), GV.onBoughtMessage && CV(GV.onBoughtMessage)
            })), RV.current = Date.now()
          } else {
            dV.gameBridge.send("buyShopItem", fV), DV({
              awaitingPurchase: !0
            }), clearTimeout(YV.current), YV.current = setTimeout((() => {
              wV.current = null, DV({
                awaitingPurchase: !1
              })
            }), 1e3);
            const VV = (0, lK.e)(GV, lV);
            if (wV.current = null, !isNaN(VV) && (0, tK.l)(yV.currencyAmounts, GV.currency)) {
              0 !== VV && (wV.current = {
                currency: GV.currency,
                amountBefore: yV.currencyAmounts[GV.currency].amount
              });
              const FV = {
                ...yV.currencyAmounts
              };
              FV[GV.currency].amount -= VV, DV({
                currencyAmounts: FV
              })
            }
            GV.onBoughtMessage && CV(GV.onBoughtMessage)
          }
        },
        vV = (VV, GV) => {
          if (null === GV || !VV.shopInfo[GV]) return VV;
          let FV = VV.redDotInfo;
          return FV.categoryHasRedDot(GV) && (FV.updateCategoryRedDot(GV, !1), FV = FV.shallowCopy()), {
            ...VV,
            selectedCategoryKey: GV,
            redDotInfo: FV
          }
        },
        SV = VV => {
          uV(), XV((GV => vV(GV, VV)))
        };
      (0, eV.d)(wK.k, (() => {
        uV(), XV((VV => {
          const GV = (0, wK.n)((0, RI.s)(VV.shopInfo), VV.selectedCategoryKey, (GV => (0, wK.i)(VV.shopInfo[GV].items)));
          return GV === VV.selectedCategoryKey ? VV : vV(VV, GV)
        }))
      })), (0, eV.d)("showShopFromServer", (VV => {
        let {
          toggle: FV,
          Dl: kV
        } = VV;
        const iV = 0 !== Object.keys(JV().shopInfo).length;
        kV && SV(kV), !iV || FV && GV ? jV.f.closePage(gV.j.SHOP) : jV.f.openPage(gV.j.SHOP)
      })), (0, eV.d)(tK.n, (VV => {
        SV(VV), jV.f.openPage(gV.j.SHOP)
      })), (0, eV.d)("closeShopOnDamaged", (() => {
        GV && jV.f.close()
      })), (0, eV.d)("overShopInfo", (VV => {
        CV(VV)
      })), (0, KV.h)("currencyAmounts", (VV => {
        var GV;
        const FV = wV.current;
        FV && (null === VV || void 0 === VV || null === (GV = VV[FV.currency]) || void 0 === GV ? void 0 : GV.amount) === FV.amountBefore ? DV({
          currencyAmounts: VV
        }) : (wV.current = null, DV({
          currencyAmounts: VV,
          awaitingPurchase: !1
        }))
      })), (0, KV.h)("shopInfo", (VV => {
        GV ? DV({
          ...UV(VV),
          awaitingPurchase: !1
        }) : EV(VV)
      })), (0, kV.useLayoutEffect)((() => {
        GV && (tV.current = (0, RI.v)(JV().shopInfo), uV())
      }), [GV]);
      const PV = (0, kV.useRef)({
        playerIds: iV,
        localPlayerId: lV
      });
      (0, kV.useEffect)((() => {
        PV.current.playerIds === iV && PV.current.localPlayerId === lV || (PV.current = {
          playerIds: iV,
          localPlayerId: lV
        }, GV ? XV((VV => {
          const GV = UV(VV.shopInfo);
          return {
            ...VV,
            ...GV
          }
        })) : EV(JV().shopInfo))
      }), [iV, lV]);
      const HV = yV.selectedCategoryKey,
        nV = (0, py.f)(),
        xV = (VV, GV) => (0, tK.h)(yV.currencyAmounts, VV, GV),
        sV = (VV, GV) => {
          var FV, kV, iV;
          const lV = hI(HV, VV),
            fV = yV.shopInfo[HV].items[VV],
            KV = nV ? fV : function(VV) {
              var GV, FV, kV, iV, lV;
              const fV = VV.ifHyperRankUnsold;
              if (!fV) return VV;
              return {
                ...VV,
                canBuy: null !== (GV = fV.canBuy) && void 0 !== GV ? GV : VV.canBuy,
                buyButtonText: null !== (FV = fV.buyButtonText) && void 0 !== FV ? FV : VV.buyButtonText,
                customTitle: null !== (kV = fV.customTitle) && void 0 !== kV ? kV : VV.customTitle,
                description: null !== (iV = fV.description) && void 0 !== iV ? iV : VV.description,
                hidden: null !== (lV = fV.hidden) && void 0 !== lV ? lV : VV.hidden
              }
            }(fV);
          if (KV.hidden) return null;
          const IV = yV.userInputsPerItem[lV],
            dV = (0, lK.e)(KV, IV),
            XV = xV(KV, dV),
            MV = KV.enchant,
            LV = MV ? (0, AF.lb)(null !== (FV = KV.customTitle) && void 0 !== FV ? FV : VV, {
              colour: AF.db[MV.tier]
            }) : null !== (kV = KV.customTitle) && void 0 !== kV ? kV : VV,
            jV = GV => {
              const FV = null !== GV && void 0 !== GV ? GV : IV,
                kV = void 0 !== GV ? (0, lK.e)(KV, GV) : dV;
              xV(KV, kV) && null !== FV && WV(VV, KV, GV);
              let iV = yV.redDotInfo;
              iV.itemHasRedDot(HV, VV) && (iV.updateItemRedDot(HV, VV, !1), iV = iV.shallowCopy()), DV({
                redDotInfo: iV
              })
            };
          return KV.hyperRankOffer && !KV.userInput ? (0, KF.jsx)(eK.b, {
            title: LV,
            buttonText: KV.buyButtonText,
            onClick: () => {
              jV()
            }
          }, lV) : (0, KF.jsxs)(Mk.e, {
            level: 3,
            size: "medium",
            interactive: !KV.userInput && XV,
            className: dk()("ShopItem", {
              ShopItemNoInput: !KV.userInput,
              ShopItemNoInputCanBuy: !KV.userInput && XV,
              ShopItemNoInputSelected: KV.isSelected,
              ShopItemEnchant: !!MV
            }),
            "data-pad-focusable": !KV.userInput || void 0,
            "data-pad-unavailable": !KV.userInput && !XV || void 0,
            "data-pad-repeat": null !== (iV = (0, wK.d)(KV)) && void 0 !== iV ? iV : void 0,
            "data-pad-repeat-wait": yV.awaitingPurchase || void 0,
            onClick: () => {
              if (MV && cV.current) {
                if (AV !== lV) return void TV(lV);
                TV(null)
              }
              KV.userInput || jV()
            },
            onPointerDown: VV => {
              MV && (cV.current = (0, KK.s)(VV))
            },
            onPointerEnter: VV => {
              MV && !(0, KK.s)(VV) && TV(lV)
            },
            onPointerLeave: VV => {
              MV && !(0, KK.s)(VV) && TV((VV => VV === lV ? null : VV))
            },
            style: {
              zIndex: Object.keys(yV.shopInfo[HV].items).length - GV
            },
            children: [yV.redDotInfo.itemHasRedDot(HV, VV) && (0, KF.jsx)(LK.e, {
              top: "-6px",
              right: "-6px"
            }), KV.badge && (0, KF.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, KF.jsx)("div", {
                className: dk()("ShopBadgeMain", KV.badge.type),
                children: (0, KF.jsx)(RK.c, {
                  text: KV.badge.text
                })
              })
            }), (0, KF.jsx)("div", {
              className: "ShopItemLeft",
              children: KV.image && (0, KF.jsx)(XK, {
                item: KV,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, KF.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, KF.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, KF.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, KF.jsx)(RK.c, {
                    text: LV
                  })
                }), (0, KF.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, KF.jsx)(RK.c, {
                    text: KV.description
                  })
                })]
              }), KV.userInput && (0, KF.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: VV => {
                  VV.stopPropagation()
                },
                children: [(0, KF.jsx)(Kd, {
                  item: KV,
                  currInput: IV,
                  updateInput: GV => {
                    ((VV, GV, FV) => {
                      const kV = hI(VV, GV),
                        iV = {
                          ...yV.userInputsPerItem
                        };
                      iV[kV] = FV, DV({
                        userInputsPerItem: iV
                      })
                    })(HV, VV, GV)
                  },
                  onSubmit: VV => {
                    jV(VV)
                  }
                }), ("dropdown" !== KV.userInput.type || !KV.userInput.autoSubmit) && (0, KF.jsx)(VF.d, {
                  className: "ItemCostButton",
                  disabled: !XV && null !== IV,
                  onClick: () => {
                    jV()
                  },
                  children: (0, KF.jsx)(fd, {
                    item: KV,
                    cost: dV,
                    currencyAmounts: yV.currencyAmounts
                  })
                })]
              })]
            }), !KV.userInput && (0, KF.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, KF.jsx)(fd, {
                item: KV,
                cost: dV,
                currencyAmounts: yV.currencyAmounts
              })
            }), MV && AV === lV && (0, KF.jsxs)(Mk.e, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, KF.jsx)(RK.c, {
                text: LV
              }), (0, KF.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, KF.jsx)(RK.c, {
                  text: (0, fK.e)("", MV.enchantments, MV.enchantmentData)
                })
              })]
            })]
          }, lV)
        },
        NV = function(VV) {
          for (const GV in VV)
            if (VV[GV].smp) return !0;
          return !1
        }(yV.shopInfo),
        zV = PK(yV.shopInfo, HV),
        bV = function(VV, GV) {
          var FV;
          return !!GV && !(null === (FV = VV[GV]) || void 0 === FV || !FV.loadout)
        }(yV.shopInfo, HV),
        hV = () => {
          (0, OK.c)({
            page: (0, OK.b)(),
            source: "shop"
          })
        },
        QV = (0, RI.v)(yV.shopInfo),
        VG = QV && GV,
        GG = () => {
          var VV;
          return (0, KF.jsxs)(KF.Fragment, {
            children: [(null === (VV = yV.shopInfo[HV]) || void 0 === VV ? void 0 : VV.description) && (0, KF.jsx)(Mk.e, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, KF.jsx)(RK.c, {
                text: yV.shopInfo[HV].description
              })
            }), ZV(null === OV.current, (() => {
              var VV;
              return (0, KF.jsx)("div", {
                className: "ShopItems",
                "data-pad-initial-area": !0,
                children: (0, tK.q)(null === (VV = yV.shopInfo[HV]) || void 0 === VV ? void 0 : VV.items).map(((VV, GV) => sV(VV, GV)))
              })
            }))]
          })
        },
        FG = (0, KF.jsx)("div", {
          className: dk()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== yV.onBoughtInfo
          }),
          children: (0, KF.jsx)(RK.c, {
            text: MV.current
          })
        });
      return (0, KF.jsxs)(kK.c, {
        className: dk()("Menu ShopBody", {
          ShopBodyBedwars: VG
        }),
        show: GV,
        children: [VG && yV.shopInfo[HV] && (0, KF.jsx)(NI, {
          shopInfo: yV.shopInfo,
          selectedCategoryKey: HV,
          selectCategory: SV,
          buy: WV,
          canAfford: xV,
          currencyAmounts: yV.currencyAmounts,
          awaitingPurchase: yV.awaitingPurchase,
          message: FG,
          renderCategoryRows: GG,
          manageLobby: fV ? hV : null
        }), 0 !== Object.keys(yV.shopInfo).length && !QV && (0, KF.jsxs)(KF.Fragment, {
          children: [(0, KF.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, KF.jsx)(jK.d, {
              items: ny(yV.shopInfo).map((VV => {
                var GV;
                return VV === Sy ? {
                  id: VV,
                  title: FV("loadoutShop:title"),
                  redDot: !1
                } : {
                  id: VV,
                  title: FV(null !== (GV = yV.shopInfo[VV].customTitle) && void 0 !== GV ? GV : VV),
                  redDot: yV.redDotInfo.categoryHasRedDot(VV)
                }
              })),
              link: fV ? {
                faIcon: "users-gear",
                title: FV("lobbyManageEntry:manageLobby"),
                onClick: hV
              } : void 0,
              selectedItemId: bV ? Sy : HV,
              onClick: VV => {
                VV !== Sy ? SV(VV) : bV || SV(Py(yV.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, wK.h)(HV)
            }), (0, KF.jsx)("div", {
              className: "MenuSideBarFooter",
              children: yV.currencyAmounts && Object.keys(yV.currencyAmounts).map((VV => {
                const FV = yV.currencyAmounts[VV];
                return FV.hidden ? null : (0, KF.jsx)(zI, {
                  currency: VV,
                  info: FV,
                  smaller: pV,
                  show: GV
                }, VV)
              }))
            })]
          }), (0, KF.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            "data-pad-tab-panel": !0,
            children: [NV && (0, KF.jsx)(Zy, {
              show: GV,
              shopInfo: yV.shopInfo,
              selectedCategoryKey: HV,
              buy: (VV, GV, FV) => {
                WV(VV, GV, FV)
              },
              canAfford: xV,
              message: yV.onBoughtInfo
            }), bV && GV && (0, KF.jsxs)(KF.Fragment, {
              children: [FG, (0, KF.jsx)(fI, {
                shopInfo: yV.shopInfo,
                selectedCategoryKey: HV,
                selectCategory: SV,
                buy: WV,
                canAfford: xV,
                currencyAmounts: yV.currencyAmounts
              })]
            }), null === zV && !bV && (0, KF.jsxs)(KF.Fragment, {
              children: [FG, (0, KF.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, KF.jsx)("div", {
                  className: "ShopItemsInner",
                  children: GG()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function fd(VV) {
      let {
        item: GV,
        cost: FV,
        currencyAmounts: kV
      } = VV;
      const iV = !isNaN(FV) && 0 !== FV && (0, tK.l)(kV, GV.currency);
      let lV = null;
      return GV.buyButtonText ? lV = GV.buyButtonText : iV ? (lV = FV, GV.sell && (lV = -1 * FV), lV = lV.toString()) : 0 === FV ? lV = "Free" : GV.isRewardedAd && (lV = "Watch ad"), (0, YV.E)(lV) || " " === lV ? null : (0, KF.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [iV && (0, KF.jsx)("div", {
          style: {
            color: kV[GV.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, KF.jsx)(VI, {
            iconName: kV[GV.currency].icon
          })
        }), (0, KF.jsx)("div", {
          className: "BuyItemCost",
          children: (0, KF.jsx)(RK.c, {
            text: lV
          })
        })]
      })
    }

    function Kd(VV) {
      let {
        item: GV,
        currInput: FV,
        updateInput: iV,
        onSubmit: lV
      } = VV;
      const {
        t: fV
      } = (0, IV.D)(), KV = (0, kV.useRef)(null);
      if ((0, kV.useEffect)((() => {
          const VV = KV.current;
          VV && VV.value !== FV && document.activeElement !== VV && (VV.value = null !== FV && void 0 !== FV ? FV : "")
        }), [FV]), !GV.userInput) return null;
      let dV = GV.userInput;
      if (yV.featureFlags.sanitizeShopInput && "text" === GV.userInput.type && (dV = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === dV.type || "number" === dV.type) {
        var XV, MV;
        console.assert(void 0 !== FV, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(GV)}`);
        const VV = "text" === dV.type && dV.wordCharsOnly;
        return (0, KF.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, KF.jsx)(kF.c, {
            className: "ShopItemUserInputText",
            placeholderText: fV(dV.placeholderText),
            defaultValue: FV,
            domRef: KV,
            onValueChange: (GV, FV) => {
              !0 === VV && (GV = (0, MG.ab)(GV)), KV.current.value = GV, iV(GV)
            },
            onEnter: lV,
            type: dV.type
          }, (null !== (XV = dV.initialValue) && void 0 !== XV ? XV : "") + (null !== (MV = dV.placeholderText) && void 0 !== MV ? MV : ""))
        })
      }
      if ("dropdown" === dV.type) {
        console.assert(void 0 !== FV, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(GV)}`);
        const VV = dV.autoSubmit;
        return (0, KF.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, KF.jsx)(ii.b, {
            revealOnOpen: !0,
            options: dV.dropdownOptions.map((VV => (0, lK.i)(VV))),
            value: FV,
            onChange: GV => {
              let {
                value: FV
              } = GV;
              iV(FV), VV && lV(FV)
            }
          })
        })
      }
      return "player" === dV.type ? (0, KF.jsx)(yd, {
        userInput: dV,
        currInput: FV,
        updateInput: iV
      }) : "color" === dV.type ? (0, KF.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, KF.jsx)("input", {
          type: "color",
          value: FV,
          onChange: VV => {
            iV(VV.target.value)
          }
        })
      }) : null
    }

    function yd(VV) {
      let {
        userInput: GV,
        currInput: FV,
        updateInput: kV
      } = VV;
      const iV = (0, fi.i)("players"),
        lV = (0, fi.i)("hiddenPlayerNames"),
        fV = (0, lK.j)(iV.ids, iV.localId, GV);
      return (0, KF.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, KF.jsx)(ii.b, {
          revealOnOpen: !0,
          options: fV.map((VV => {
            const {
              name: GV
            } = iV.byId[VV];
            return {
              value: VV,
              label: null === GV ? "" : (0, gK.g)(GV, lV)
            }
          })),
          value: FV,
          onChange: VV => {
            let {
              value: GV
            } = VV;
            kV(GV)
          }
        })
      })
    }

    function Id(VV) {
      let {
        ids: GV
      } = VV;
      return GV
    }

    function dd(VV) {
      let {
        localId: GV
      } = VV;
      return GV
    }
    var Xd = FV(39313),
      Md = FV(39069);
    const Ld = (0, kV.lazy)((() => Promise.resolve().then((() => FV(7277))).then((VV => VV.inGameUiLoaded().then((() => ({
        default: VV.Lobbyleaderboard
      }))))))),
      jd = (0, kV.lazy)((() => FV.e(324).then((() => FV(44582))).then((VV => ({
        default: VV.LobbyManageView
      })))));

    function Rd(VV) {
      let {
        show: GV
      } = VV;
      return GV ? (0, KF.jsx)(ed, {}) : null
    }

    function ed() {
      const {
        t: VV
      } = (0, IV.D)(), GV = (0, oK.e)(), FV = (0, KV.l)("lobbyTeamColumns"), [iV, lV] = (0, kV.useState)(FV ? "teams" : "lobby"), fV = [{
        value: "lobby",
        icon: "trophy",
        label: VV(FV ? "lobbyManage:allStats" : "general:lobby")
      }];
      return FV && fV.unshift({
        value: "teams",
        icon: "user-group",
        label: VV("lobbyManage:teams")
      }), (0, KF.jsxs)(kV.Suspense, {
        fallback: (0, KF.jsx)("div", {
          className: "LobbyLeaderboardLoading",
          children: (0, KF.jsx)(FF.c, {})
        }),
        children: [GV && (0, KF.jsx)(jd, {
          leaderboard: (0, KF.jsx)(Ld, {})
        }), !GV && (0, KF.jsxs)(QG.c, {
          bleed: !0,
          children: [(0, KF.jsx)(Md.d, {
            tabs: fV,
            value: iV,
            ariaLabel: VV("general:lobby"),
            onChange: lV
          }), (0, KF.jsxs)("div", {
            className: "LobbyLeaderboardPage",
            "data-pad-tab-panel": !0,
            children: [(0, KF.jsx)(Xd.c, {}), (0, KF.jsx)(Ld, {
              fillsPage: !0,
              teamColumns: "teams" === iV ? FV : null
            })]
          })]
        })]
      })
    }
    var gd = FV(1690),
      Yd = FV(4503);
    const wd = (0, Yd.d)() ? {
      Label: (0, kV.lazy)((() => Promise.all([FV.e(313), FV.e(307), FV.e(311), FV.e(315), FV.e(348), FV.e(349)]).then((() => FV(44549))).then((VV => ({
        default: VV.AchievementsTabLabel
      }))))),
      Shown: (0, kV.lazy)((() => Promise.all([FV.e(313), FV.e(307), FV.e(311), FV.e(315), FV.e(348), FV.e(349)]).then((() => FV(44549))).then((VV => ({
        default: VV.AchievementsTabShown
      })))))
    } : null;
    const od = wd && {
      Label: function(VV) {
        let {
          nameClassName: GV,
          short: FV
        } = VV;
        const {
          Label: iV
        } = wd;
        return (0, KF.jsx)(kV.Suspense, {
          fallback: null,
          children: (0, KF.jsx)(iV, {
            nameClassName: GV,
            short: FV
          })
        })
      },
      Shown: function(VV) {
        let {
          children: GV
        } = VV;
        const {
          Shown: FV
        } = wd;
        return (0, KF.jsx)(kV.Suspense, {
          fallback: GV,
          children: (0, KF.jsx)(FV, {
            children: GV
          })
        })
      }
    };
    var Od = FV(6108),
      td = FV(39081),
      qd = FV(448),
      Ad = FV(4562),
      Td = FV(4544),
      cd = FV(5705),
      pd = FV(4254),
      Bd = FV(7231),
      md = FV(1199),
      Dd = FV(39322);
    const Cd = {
      radius: 50,
      min: 36,
      max: 70
    };

    function Ud() {
      const {
        userContext: VV
      } = (0, lV.e)(), GV = (0, kV.useRef)(null), FV = (0, cd.d)("pauseMenu"), iV = (0, md.f)("(max-aspect-ratio: 2/3)"), [fV, KV] = (0, kV.useState)(!1), yV = (0, Bd.b)(), IV = (0, kV.useMemo)((() => {
        var GV;
        return {
          name: VV === fG.NULL_USER_CONTEXT ? "" : VV.getPlayerName(),
          ranks: VV.getPlayerRanks(),
          nameColour: null !== (GV = VV.getPlayerCosmetics().nameColour) && void 0 !== GV ? GV : qd.e
        }
      }), [VV]), dV = VV.getPlayerCosmetics(), XV = JSON.stringify(dV);
      (0, kV.useEffect)((() => {
        var VV;
        null !== (VV = GV.current) && void 0 !== VV && VV.isReady() && GV.current.setAllCosmetics(dV)
      }), [XV]);
      const MV = (0, KF.jsx)("div", {
        className: "PauseMenuCharacterFallback",
        children: (0, KF.jsx)(pd.d, {
          cosmetics: dV
        })
      });
      if (FV || fV) return (0, KF.jsx)("div", {
        className: "PauseMenuCharacter",
        children: MV
      });
      const LV = iV ? void 0 : Cd;
      return yV ? (0, KF.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, KF.jsx)(Td.b, {
          ref: GV,
          owner: "pauseMenu",
          nametag: IV,
          zoom: LV,
          loadingOutfit: dV,
          still: !(0, Dd.w)(dV),
          onReady: () => {
            GV.current.setAllCosmetics(dV)
          },
          onSetupFailed: () => {
            KV(!0)
          }
        })
      }) : (0, KF.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, KF.jsx)(nf.c, {
          zoom: LV,
          outfit: (0, Ad.r)(dV, void 0)
        })
      })
    }
    var Jd = FV(1439),
      Ed = FV(4056),
      ud = FV(1448);

    function rd() {
      const {
        t: VV
      } = (0, IV.D)();
      return (0, wV.isDiscordClient)() ? (0, KF.jsx)(VF.N, {
        onClick: () => {
          (0, Wk.s)()
        },
        children: (0, KF.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, KF.jsx)(GF.e, {
            name: "right-from-bracket"
          }), VV("settingsMenu:exitGame")]
        })
      }) : null
    }

    function Zd() {
      const {
        t: VV
      } = (0, IV.D)(), {
        userContext: GV,
        isUserContextUpdating: FV
      } = (0, lV.e)(), kV = (0, oF.i)({
        enabled: !FV && !GV.isLoggedIn()
      });
      return null === kV || 0 === kV.length ? null : (0, KF.jsx)(VF.d, {
        padKey: "pauseMenu-login",
        touchPressOn: "pointerup",
        onClick: () => {
          jV.f.openAccountSettings()
        },
        children: (0, KF.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, KF.jsx)(GF.e, {
            name: "triangle-exclamation"
          }), VV("auth:login")]
        })
      })
    }

    function Wd() {
      const {
        t: VV
      } = (0, IV.D)(), {
        userContext: GV,
        isUserContextUpdating: FV
      } = (0, lV.e)();
      if ((0, wF.o)(), FV) return null;
      const {
        onPointerDownCapture: kV,
        onClick: iV
      } = (0, wF.h)(GV, {
        holdsPress: !1
      });
      return (0, KF.jsx)(VF.d, {
        padKey: "pauseMenu-profile",
        onPointerDown: kV,
        touchPressOn: "pointerup",
        onClick: iV,
        children: (0, KF.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, KF.jsx)(GF.e, {
            name: "user"
          }), (0, KF.jsx)("span", {
            className: "PauseMenuIconName",
            children: VV("general:profile")
          })]
        })
      })
    }

    function vd() {
      const {
        userContext: VV
      } = (0, lV.e)(), GV = VV.getPlayerCosmetics().profileEffect, FV = GV ? Ed.g[GV] : void 0;
      return (0, KF.jsxs)("div", {
        className: "PauseMenuHubBackdrop",
        "aria-hidden": "true",
        children: [FV && (0, KF.jsx)(FV, {
          simple: !0
        }), (0, ud.e)().motion && (0, KF.jsx)(Jd.e, {
          className: "PauseMenuHubSnowfall"
        })]
      })
    }
    var Sd = FV(4341),
      Pd = FV(39335);

    function Hd(VV) {
      let {
        canInvite: GV
      } = VV;
      const {
        t: FV
      } = (0, IV.D)(), {
        shownLobbyName: kV
      } = (0, fi.i)("connectedGame"), iV = (0, Pd.d)();
      return (0, KF.jsxs)("div", {
        className: "PauseMenuHeaderRow",
        children: [(0, KF.jsx)(nd, {
          gameTitle: iV,
          lobbyName: kV
        }), GV && (0, KF.jsxs)(VF.W, {
          className: "PauseMenuHeaderInvite",
          showPress: !0,
          touchPressOn: "pointerup",
          padKey: "pauseMenu-invite",
          onClick: Sd.j,
          children: [(0, KF.jsx)(GF.e, {
            name: "user-plus"
          }), FV("general:invite")]
        })]
      })
    }

    function nd(VV) {
      let {
        gameTitle: GV,
        lobbyName: FV
      } = VV;
      const iV = (0, kV.useRef)(null),
        [lV, fV] = (0, kV.useState)("closed"),
        [KV, yV] = (0, kV.useState)(!1);
      (0, kV.useLayoutEffect)((() => {
        const VV = iV.current,
          GV = new ResizeObserver((() => {
            const GV = Array.from(VV.children).some((VV => VV.scrollWidth > VV.clientWidth));
            yV(GV), GV || fV("closed")
          }));
        return GV.observe(VV), () => {
          GV.disconnect()
        }
      }), [GV, FV]);
      const IV = "closed" !== lV && KV;
      return (0, KF.jsxs)("div", {
        className: dk()("PauseMenuGameNames", {
          Expandable: KV
        }),
        ...KV ? (0, VF.ib)() : {},
        "aria-expanded": KV ? "open" === lV : void 0,
        onClick: KV ? () => {
          fV("open" === lV ? "closing" : "open")
        } : void 0,
        children: [(0, KF.jsxs)("div", {
          ref: iV,
          className: "PauseMenuHeaderSubtitle",
          "aria-hidden": "open" === lV || void 0,
          children: [(0, KF.jsxs)("div", {
            className: "PauseMenuHeaderGame",
            children: [null === GV && (0, KF.jsx)(FF.c, {}), GV]
          }), FV && (0, KF.jsxs)(KF.Fragment, {
            children: [(0, KF.jsx)("div", {
              className: "PauseMenuHeaderSpacer"
            }), (0, KF.jsx)("div", {
              className: "PauseMenuHeaderLobby",
              children: FV
            })]
          })]
        }), IV && (0, KF.jsxs)("div", {
          className: dk()("PauseMenuGameNamesFull", {
            Closing: "closing" === lV
          }),
          onAnimationEnd: () => {
            "closing" === lV && fV("closed")
          },
          children: [(0, KF.jsxs)("div", {
            children: [null === GV && (0, KF.jsx)(FF.c, {}), GV]
          }), FV && (0, KF.jsx)("div", {
            className: "PauseMenuGameNamesFullLobby",
            children: FV
          })]
        })]
      })
    }

    function xd() {
      return (0, KF.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }

    function sd() {
      const VV = (0, bF.K)(),
        {
          view: GV
        } = (0, ti.t)();
      return {
        shown: (0, ti.o)(GV),
        badge: null !== VV && void 0 !== VV ? VV : "ready" === (null === GV || void 0 === GV ? void 0 : GV.kind) ? "dot" : null
      }
    }

    function Nd(VV) {
      let {
        badge: GV
      } = VV;
      return (0, KF.jsxs)(KF.Fragment, {
        children: ["new" === GV && (0, KF.jsx)(xd, {}), "dot" === GV && (0, KF.jsx)("span", {
          className: "StoreMenuDot"
        })]
      })
    }
    var zd = FV(4293),
      bd = FV(4358),
      hd = FV(4576),
      Qd = FV(7711);

    function VX(VV) {
      let {
        icon: GV,
        name: FV,
        shortName: kV = FV,
        padKey: iV,
        className: lV,
        analyticsClick: fV,
        onClick: KV,
        badges: yV,
        children: IV
      } = VV;
      return (0, KF.jsx)(VF.W, {
        className: dk()("PauseMenuIconButton", lV),
        title: FV,
        analyticsClick: fV,
        showPress: !0,
        touchPressOn: "pointerup",
        padKey: iV,
        onClick: KV,
        children: (0, KF.jsxs)("span", {
          className: "PauseMenuIconFace",
          children: [(0, KF.jsx)(GF.e, {
            name: GV
          }), kV && (0, KF.jsx)("span", {
            className: "PauseMenuIconName",
            children: (0, KF.jsx)("span", {
              children: kV
            })
          }), IV, yV && (0, KF.jsx)("span", {
            className: "PauseMenuIconBadges",
            children: yV
          })]
        })
      })
    }

    function GX(VV) {
      let {
        labelled: GV,
        open: FV,
        children: iV
      } = VV;
      const lV = (0, kV.useRef)(null);
      return (0, kV.useLayoutEffect)((() => {
        if (GV || !FV) return;
        const VV = lV.current;
        let kV = 1;
        const iV = new ResizeObserver((() => {
            const GV = VV.querySelectorAll(".PauseMenuIconButton");
            if (0 === GV.length || 0 === VV.clientWidth) return;
            const FV = getComputedStyle(GV[0]),
              iV = parseFloat(FV.fontSize),
              lV = parseFloat(FV.paddingLeft) + parseFloat(FV.paddingRight),
              fV = parseFloat(getComputedStyle(GV[0].querySelector(".PauseMenuIconFace")).columnGap),
              KV = [];
            for (const VV of GV) {
              const GV = VV.querySelector(".PauseMenuIconName");
              if (!GV) continue;
              const FV = VV.querySelector(".PauseMenuIconFace").firstElementChild.getBoundingClientRect().width;
              KV.push({
                box: GV,
                width: GV.firstElementChild.getBoundingClientRect().width / kV,
                room: VV.clientWidth - lV - FV - fV - 1
              })
            }
            let yV = Math.max(Math.min(1, Qd.e.minText / iV), Math.min(1, ...KV.map((VV => VV.room / VV.width))));
            const IV = (0, hd.e)() ? 1 : 4 / 3,
              dV = KV.every((VV => VV.room / VV.width * IV >= yV));
            VV.dataset.iconWords = dV ? "shown" : "none", dV || (yV = 1), Math.abs(yV - kV) > .001 && (kV = yV, VV.style.setProperty("--pauseMenuIconWordScale", String(kV)));
            for (const VV of KV) {
              const GV = VV.width * kV - VV.room,
                FV = dV && GV > .5;
              VV.box.toggleAttribute("data-scrolls", FV), FV && VV.box.style.setProperty("--pauseMenuIconWordShift", `${GV}px`)
            }
          })),
          fV = () => {
            iV.disconnect(), iV.observe(VV);
            for (const GV of VV.querySelectorAll(".PauseMenuIconFace > :first-child")) iV.observe(GV)
          };
        fV();
        const KV = new MutationObserver(fV);
        return KV.observe(VV, {
          childList: !0,
          characterData: !0,
          subtree: !0
        }), document.fonts.addEventListener("loadingdone", fV), () => {
          iV.disconnect(), KV.disconnect(), document.fonts.removeEventListener("loadingdone", fV), delete VV.dataset.iconWords, VV.style.removeProperty("--pauseMenuIconWordScale")
        }
      }), [GV, FV]), (0, KF.jsx)("div", {
        ref: lV,
        className: dk()("PauseMenuIconRow", {
          PauseMenuIconRowLabelled: GV
        }),
        children: iV
      })
    }

    function FX(VV) {
      let {
        action: GV
      } = VV;
      const {
        isTouchScreen: FV
      } = (0, LV.l)(["isTouchScreen"]), kV = (0, qV.x)();
      return FV && !kV ? null : (0, KF.jsx)(nl.e, {
        className: "PauseMenuKey",
        noaAction: GV,
        padHidesKey: !0
      })
    }

    function kX(VV) {
      let {
        page: GV,
        icon: FV,
        Button: kV = VF.d,
        className: iV,
        title: lV,
        analyticsClick: fV,
        padDefaultFocus: KV,
        children: yV
      } = VV;
      return (0, KF.jsx)(kV, {
        className: iV,
        title: lV,
        analyticsClick: fV,
        padDefaultFocus: KV,
        padKey: `pauseMenu-${GV}`,
        touchPressOn: "pointerup",
        onClick: () => {
          jV.f.openPage(GV)
        },
        children: (0, KF.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, KF.jsx)(GF.e, {
            name: FV
          }), yV]
        })
      })
    }

    function iX(VV) {
      let {
        page: GV,
        labelled: FV = !1,
        ...kV
      } = VV;
      return FV ? (0, KF.jsxs)(kX, {
        page: GV,
        icon: kV.icon,
        className: kV.className,
        title: kV.name,
        analyticsClick: kV.analyticsClick,
        children: [kV.name && (0, KF.jsx)("span", {
          className: "PauseMenuIconName",
          children: kV.name
        }), kV.children, kV.badges]
      }) : (0, KF.jsx)(VX, {
        ...kV,
        padKey: `pauseMenu-${GV}`,
        onClick: () => {
          jV.f.openPage(GV)
        }
      })
    }

    function lX() {
      const {
        t: VV
      } = (0, IV.D)(), GV = sd();
      return GV.shown ? (0, KF.jsxs)(kX, {
        page: gV.j.COSMETIC_SHOP,
        icon: "store",
        Button: VF.E,
        children: [VV("store:title"), (0, KF.jsx)(Nd, {
          badge: GV.badge
        })]
      }) : null
    }

    function fX(VV) {
      let {
        inGame: GV
      } = VV;
      const {
        t: FV
      } = (0, IV.D)();
      return (0, bf.e)() ? (0, KF.jsx)(iX, {
        page: gV.j.SEASON_PASS,
        icon: "ticket-perforated",
        name: FV("seasonPass:title"),
        shortName: FV("seasonPass:titleShort"),
        className: dk()({
          PauseMenuChristmasButton: !GV && (0, ud.e)().theme
        }),
        labelled: !GV
      }) : null
    }

    function KX() {
      const VV = (0, zd.q)().length > 0;
      return (0, KF.jsx)(Hd, {
        canInvite: VV
      })
    }

    function yX(VV) {
      let {
        inGame: GV,
        keyBadge: FV
      } = VV;
      const {
        t: kV
      } = (0, IV.D)(), iV = !!(0, KV.l)("canCustomiseChar");
      return GV && !iV ? null : (0, KF.jsxs)(kX, {
        page: gV.j.CUSTOMISATION,
        icon: "shirt",
        children: [kV("general:customize"), FV && (0, KF.jsx)(FX, {
          action: "OpenCharacterCustomization"
        })]
      })
    }

    function IX() {
      const {
        t: VV
      } = (0, IV.D)();
      return (0, bd.d)() ? (0, KF.jsx)(VX, {
        icon: zd.k.icon,
        name: VV("general:lobby"),
        padKey: `pauseMenu-${gV.j.LOBBY_LEADERBOARD}`,
        onClick: zd.k.open
      }) : null
    }

    function dX() {
      const {
        t: VV
      } = (0, IV.D)(), GV = (0, zd.s)();
      return null === GV ? null : (0, KF.jsx)(VX, {
        icon: zd.n.icon,
        name: VV("general:tasksAndLeaderboards"),
        shortName: VV("tasks" === GV ? "general:tasks" : "general:leaderboardShort"),
        padKey: "pauseMenu-tasks",
        onClick: zd.n.open
      })
    }

    function XX() {
      const {
        t: VV
      } = (0, IV.D)(), GV = (0, zd.o)();
      return GV ? (0, KF.jsx)(VX, {
        icon: GV.icon,
        name: VV("general:codeEditor"),
        padKey: "pauseMenu-codeEditor",
        onClick: GV.open
      }) : null
    }
    var MX = FV(4621),
      LX = FV(39343);

    function jX(VV) {
      let {
        show: GV,
        open: FV
      } = VV;
      const {
        t: kV
      } = (0, IV.D)(), {
        gameState: iV
      } = (0, LV.l)(["gameState"]), lV = "inGame" === iV, fV = od && (0, KF.jsx)(iX, {
        page: gV.C,
        icon: "trophy",
        labelled: !lV,
        children: (0, KF.jsx)(od.Label, {
          nameClassName: "PauseMenuIconName",
          short: lV
        })
      }), KV = FV && fV && od && (0, KF.jsx)(od.Shown, {
        children: fV
      });
      return (0, KF.jsxs)("div", {
        className: dk()("PauseMenuScroll", {
          PauseMenuHub: !lV
        }),
        style: GV ? void 0 : {
          display: "none"
        },
        children: [!lV && (0, KF.jsx)(vd, {}), (0, KF.jsxs)("div", {
          className: "PauseMenu",
          children: [(0, KF.jsxs)("div", {
            className: "PauseMenuMain",
            children: [(0, KF.jsxs)("div", {
              className: "PauseMenuHeader",
              children: [(0, KF.jsxs)("div", {
                className: "PauseMenuHeaderLogo",
                children: [(0, KF.jsx)(FF.c, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), lV && FV && (0, KF.jsx)(KX, {})]
            }), lV && (0, KF.jsx)(VF.h, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: () => {
                jV.f.close(), (0, gd.u)(gd.c), Wi.i.wX(Od.i)
              },
              children: (0, KF.jsxs)("span", {
                className: "PauseMenuButtonLabel",
                children: [(0, KF.jsx)(GF.e, {
                  name: "play"
                }), kV("general:resume")]
              })
            }), FV && (0, KF.jsx)(lX, {}), (0, KF.jsxs)(kX, {
              page: gV.j.SETTINGS,
              icon: "gear",
              className: "PauseMenuSettings",
              padDefaultFocus: !lV,
              children: [kV("general:settings"), FV && (0, KF.jsx)(FX, {
                action: "OpenSettingsPage"
              })]
            }), lV && (0, KF.jsx)(td.b, {
              className: "PauseMenuLeave",
              labelClassName: "PauseMenuButtonLabel"
            }), !lV && (0, KF.jsx)(Zd, {}), !lV && (0, KF.jsx)(rd, {}), (0, KF.jsxs)(GX, {
              labelled: !lV,
              open: FV,
              children: [!lV && KV, lV && yV.featureFlags.useSocialFeatures && (0, KF.jsx)(iX, {
                page: gV.j.SOCIAL,
                icon: "user-group",
                name: kV("socialBar:social"),
                analyticsClick: {
                  id: "social.open_menu",
                  value: "menu_tab"
                },
                badges: FV && (0, KF.jsx)(MX.d, {})
              }), FV && (0, KF.jsx)(fX, {
                inGame: lV
              }), lV && KV, !lV && (0, KF.jsx)(Wd, {}), (0, KF.jsx)(IX, {}), lV && (0, KF.jsx)(dX, {}), lV && (0, KF.jsx)(XX, {})]
            })]
          }), (0, KF.jsxs)("div", {
            className: "PauseMenuPlayer",
            children: [GV && (0, KF.jsx)(Ud, {}), (0, KF.jsx)(yX, {
              inGame: lV,
              keyBadge: FV
            })]
          })]
        })]
      })
    }
    const RX = (0, kV.memo)((function(VV) {
      let {
        open: GV,
        show: FV
      } = VV;
      return (0, LX.d)(GV, {
        idleOnly: !0
      }) ? (0, KF.jsx)(jX, {
        show: FV,
        open: GV
      }) : null
    }));
    FV(4750);
    var eX = FV(5036),
      gX = FV(2091),
      YX = FV(4198),
      wX = FV(4776),
      oX = FV(1981),
      OX = FV(4942),
      tX = FV(4784),
      qX = FV(5093),
      AX = FV(3329),
      TX = FV(5307),
      cX = FV(3326),
      pX = FV(3143),
      aX = FV(7286),
      BX = FV(4808);
    const mX = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];

    function DX(VV, GV) {
      const [iV] = (0, kV.useState)(pX.i), [lV, fV] = (0, kV.useState)(!1);
      iV && GV && !lV && fV(!0),
        function(VV) {
          const GV = (0, qV.x)(),
            iV = VV && !GV;
          (0, kV.useEffect)((() => {
            if (!iV) return;
            let VV = null,
              GV = null,
              kV = null;
            const lV = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, BX.getBillingClient)().purchaseUnderWay,
              fV = () => {
                var FV;
                null === (FV = kV) || void 0 === FV || FV(), kV = null, null !== VV && (clearTimeout(VV), VV = null), null !== GV && (clearTimeout(GV), GV = null)
              },
              KV = () => {
                (0, aX.l)(!1), (0, aX.j)(!1), fV(), VV = setTimeout((() => {
                  VV = null, kV = (0, kd.d)((() => {
                    kV = null, lV() ? KV() : ((0, aX.l)(!0), GV = setTimeout((() => {
                      GV = null, kV = (0, kd.d)((() => {
                        kV = null, lV() ? KV() : (0, aX.j)(!0)
                      }))
                    }), 3e3), Promise.resolve().then((() => FV(7277))).then((VV => {
                      VV.startBackgroundGameSetup()
                    }), (VV => {
                      console.warn("Background game setup: its chunk failed to load", VV)
                    })))
                  }))
                }), 2e3)
              };
            for (const FV of mX) window.addEventListener(FV, KV, {
              capture: !0,
              passive: !0
            });
            return KV(), () => {
              for (const VV of mX) window.removeEventListener(VV, KV, {
                capture: !0
              });
              fV(), (0, aX.l)(!1), (0, aX.j)(!1)
            }
          }), [iV])
        }(iV && lV && VV)
    }
    var CX = FV(3258),
      UX = FV(5273),
      JX = FV(5280),
      EX = FV(5295),
      uX = FV(5299);

    function rX(VV) {
      let {
        giftRecipient: GV,
        selfName: FV,
        inputRef: kV,
        pickerRef: iV
      } = VV;
      const {
        t: lV
      } = (0, IV.D)(), fV = (0, uX.f)(), {
        suggestions: KV,
        loaded: yV
      } = (0, uX.g)({
        selfName: FV,
        max: fV ? void 0 : 0
      }), {
        query: dV,
        via: XV,
        recipient: MV,
        recipientCosmetics: LV
      } = GV, jV = dV.trim().toLowerCase(), RV = "search" !== XV && jV ? KV.find((VV => VV.name.toLowerCase() === jV)) : void 0, eV = "" !== jV && !RV, {
        showPicker: gV,
        showChooseFriendLink: YV,
        typeNameInstead: wV,
        chooseFriendInstead: oV
      } = (0, uX.c)({
        pickerOn: fV,
        suggestions: KV,
        loaded: yV,
        typedName: eV,
        friendChosen: void 0 !== RV,
        inputRef: kV
      }), OV = (0, KF.jsx)(JX.b, {
        className: "CosmeticShopGiftRecipientInput",
        placeholderText: lV("socialBar:enterPlayerName"),
        giftRecipient: GV,
        inputRef: kV,
        text: dV
      });
      return fV ? gV ? (0, KF.jsx)(EX.e, {
        className: "CosmeticShopGiftPicker",
        handleRef: iV,
        suggestions: KV,
        loaded: yV,
        chosenName: null !== (tV = null === RV || void 0 === RV ? void 0 : RV.name) && void 0 !== tV ? tV : null,
        chosenCosmetics: RV ? LV : null,
        pending: void 0 !== RV && "pending" === MV.status,
        onChoose: VV => {
          "gift" !== (0, AX.r)(dV) && (0, JV.reportAnalyticsClick)({
            id: "store.mode",
            value: "gift"
          }), GV.choose(VV.name, VV.kind)
        },
        onTypeNameInstead: wV
      }) : (0, KF.jsxs)("div", {
        className: "CosmeticShopGiftNameColumn",
        children: [OV, YV && (0, KF.jsx)(EX.d, {
          onClick: () => {
            oV(), eV && GV.clear()
          }
        })]
      }) : OV;
      var tV
    }
    var ZX = FV(5250),
      WX = FV(5038),
      vX = FV(2102),
      SX = FV(6605),
      PX = FV(6070),
      HX = FV(5697);

    function nX(VV) {
      let {
        wearer: GV
      } = VV;
      return (0, KF.jsx)(HX.d, {
        className: "HyperRankShowcase",
        wearer: GV,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var xX = FV(5226),
      sX = FV(3270);
    const NX = FV.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function zX() {
      (0, sX.m)(NX, {
        lowPriority: !1
      })
    }

    function bX() {
      const {
        t: VV
      } = (0, IV.D)(), [GV, FV] = (0, kV.useState)("starting"), iV = (0, kV.useRef)(null), lV = (0, vk.d)(), fV = (0, kV.useRef)(null), KV = (0, kV.useCallback)((() => {
        const VV = iV.current;
        null !== VV.error && VV.load();
        const GV = VV.play();
        fV.current = GV, GV.catch((VV => {
          (0, SX.d)("Failed to play Super Rank video", VV), lV.current && fV.current === GV && FV("failed")
        }))
      }), [lV]);
      return (0, kV.useEffect)((() => {
        const VV = iV.current;
        let GV;

        function FV() {
          clearTimeout(GV), GV = setTimeout(KV, 3e3)
        }
        return KV(), VV.addEventListener("ended", FV), () => {
          clearTimeout(GV), VV.removeEventListener("ended", FV)
        }
      }), [KV]), (0, KF.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, KF.jsx)("video", {
          ref: iV,
          src: `${lG.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: NX,
          muted: !0,
          playsInline: !0,
          controls: "playing" === GV,
          onPlaying: () => {
            FV("playing")
          },
          onError: () => {
            FV("failed")
          }
        }), ("failed" === GV || "loading" === GV) && (0, KF.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, KF.jsx)(VF.d, {
            ariaLabel: VV("general:play"),
            loading: "loading" === GV,
            onClick: () => {
              FV("loading"), KV()
            },
            touchPressOn: "pointerup",
            children: (0, KF.jsx)(GF.e, {
              name: "play"
            })
          })
        })]
      })
    }

    function hX(VV) {
      let {
        tierId: GV,
        wearer: FV,
        onBack: kV,
        cta: iV,
        recipient: lV,
        afterCta: fV
      } = VV;
      const {
        t: KV
      } = (0, IV.D)(), yV = "hyper" === (0, cF.l)(GV).look;
      return (0, KF.jsxs)("div", {
        className: dk()("StoreSuperRankDetail", {
          StoreHyperRankDetail: yV
        }),
        children: [(0, KF.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, KF.jsx)(VF.c, {
            className: "StoreDetailBackButton",
            onClick: kV,
            padBack: !0,
            showPress: !0,
            children: KV("general:back")
          }), (0, KF.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, KF.jsx)(cF.g, {
              tierId: GV
            })
          }), lV]
        }), (0, KF.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [yV && (0, KF.jsx)(nX, {
            wearer: FV
          }), !yV && (0, KF.jsx)(bX, {}), (0, KF.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [yV && (0, KF.jsx)(xX.b, {}), !yV && (0, KF.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, KF.jsx)(PX.c, {
                tierId: GV
              })
            }), (0, KF.jsxs)("div", {
              className: "StoreTileActions",
              children: [iV, fV]
            })]
          })]
        })]
      })
    }
    const QX = (0, kV.createContext)(!1);
    var VM = FV(5048);

    function GM() {
      const {
        t: VV
      } = (0, IV.D)();
      return (0, KF.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, KF.jsxs)("li", {
          children: [(0, KF.jsx)(GF.e, {
            name: "check"
          }), (0, KF.jsx)(ZX.h, {
            text: VV("store:colourfulNames")
          })]
        }), (0, KF.jsxs)("li", {
          children: [(0, KF.jsx)(GF.e, {
            name: "check"
          }), VV("store:perkCapes")]
        }), (0, KF.jsxs)("li", {
          children: [(0, KF.jsx)(GF.e, {
            name: "check"
          }), VV("store:perkNoAdverts")]
        }), (0, KF.jsxs)("li", {
          children: [(0, KF.jsx)(GF.e, {
            name: "check"
          }), VV("store:perkFriends", {
            count: (0, BF.b)(["super"])
          })]
        })]
      })
    }

    function FM(VV, GV) {
      return 1 === GV ? VV("store:oneDayLeft") : VV("store:daysLeft", {
        days: GV
      })
    }

    function kM(VV) {
      let {
        daysLeft: GV,
        totalDays: FV,
        urgent: kV
      } = VV;
      const {
        t: iV
      } = (0, IV.D)(), lV = FV > 0 ? Math.min(1, Math.max(.03, GV / FV)) : 1;
      return (0, KF.jsxs)("div", {
        className: dk()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: kV
        }),
        children: [(0, KF.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: FM(iV, GV)
        }), (0, KF.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, KF.jsx)("i", {
            style: {
              width: 100 * lV + "%"
            }
          })
        })]
      })
    }

    function iM(VV) {
      var GV;
      let {
        state: FV,
        urgent: iV,
        daysLeft: lV,
        totalDays: fV,
        recipientHasSuperRank: KV,
        busy: yV,
        highlight: dV,
        onOpen: XV,
        onAct: MV,
        onNeedRecipient: LV,
        wearer: jV,
        live: RV,
        portrait: eV,
        half: gV = !1
      } = VV;
      const {
        t: YV
      } = (0, IV.D)(), wV = Date.now(), oV = (0, cF.q)(wV), OV = "hyper" === oV.look, tV = OV ? void 0 : zX, qV = (0, ZX.m)(FV), AV = (0, cF.t)(wV), {
        days: TV
      } = AV.product, cV = YV("store:recipientHasSuperRank", {
        giftDays: TV
      }), pV = null === (GV = fk("subscribed" === FV)) || void 0 === GV ? void 0 : GV.text, aV = OV && !qV && "subscribed" !== FV && "pending" !== FV && (0, QF.subscriptionsSold)(), [BV, mV] = (0, kV.useState)(!0), [DV, CV] = (0, kV.useState)(!1), UV = (0, kV.useContext)(QX), JV = (0, kV.useRef)(null);
      return (0, VM.d)(JV), (0, KF.jsx)(Mk.e, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: dk()("StoreTile StoreSuperRankTile", {
          StoreTileGift: qV,
          BoxLiftByOffset: qV,
          StoreSuperRankTileUrgent: "recharge" === FV && iV,
          StoreSuperRankTileWithChip: KV,
          StoreSuperRankTileGiftReady: "gift" === FV,
          StoreHyperRankTile: OV,
          StoreHyperRankTileHalf: gV,
          StoreHyperRankTileWeekly: aV && DV
        }),
        ...(0, ZX.l)(YV(oV.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: tV,
        onFocus: tV,
        onClick: XV,
        children: (0, KF.jsxs)("div", {
          className: "StoreTileClip",
          children: [OV && (0, KF.jsx)(HX.d, {
            className: "StoreHyperRankTileStage",
            wearer: jV,
            active: RV && !UV,
            turnable: !0
          }), !OV && (0, KF.jsx)("div", {
            className: "StoreSuperRankArt",
            style: {
              backgroundImage: `url(${oV.artUrl})`
            }
          }), qV && (0, KF.jsx)("div", {
            className: "StoreGiftRibbon"
          }), (0, KF.jsxs)("div", {
            className: "StoreTileContent",
            children: [KV && (0, KF.jsx)("span", {
              className: "StoreChip StoreChipGift",
              title: cV,
              children: cV
            }), (0, KF.jsx)("div", {
              ref: JV,
              className: "StoreTileTitle StoreSuperRankTitle",
              children: (0, KF.jsx)(cF.g, {
                tierId: (0, pF.i)(wV).id
              })
            }), qV && (0, KF.jsx)("div", {
              className: "StoreTilePitch",
              children: YV("store:giftPitch", {
                days: TV
              })
            }), "recharge" === FV && (0, KF.jsx)(kM, {
              daysLeft: lV,
              totalDays: fV,
              urgent: iV
            }), pV && (0, KF.jsx)("div", {
              className: "StoreSuperRankMeterArea",
              children: (0, KF.jsx)("span", {
                className: "StoreSuperRankDaysLeft",
                children: pV
              })
            }), OV && (0, KF.jsx)(xX.d, {
              portrait: eV,
              summary: gV
            }), !OV && (0, KF.jsx)(GM, {}), (0, KF.jsxs)("div", {
              className: "StoreTileActions",
              children: [aV && (0, KF.jsx)(yk.e, {
                onOfferedChange: mV,
                onWeeklyShownChange: CV
              }), (0, vX.f)(AV.product.tierId, wV) && (0, KF.jsx)(ZX.j, {
                state: FV,
                item: "superRank",
                price: AV.price,
                busy: yV,
                highlight: dV,
                quiet: aV && BV,
                onAct: MV,
                onNeedRecipient: LV
              }), "needsRecipient" === FV && (0, KF.jsx)("span", {
                className: "StoreTileNote StoreTileNoteGift",
                children: YV("store:pickRecipientFirst")
              }), "recharge" === FV && iV && (0, KF.jsx)("span", {
                className: "StoreTileNote StoreSuperRankEnding",
                children: 1 === lV ? YV("store:endsInOneDay") : YV("store:endsInDays", {
                  days: lV
                })
              })]
            })]
          })]
        })
      })
    }
    var lM = FV(2084),
      fM = FV(1425),
      KM = FV(5167),
      yM = FV(1990),
      IM = FV(2099),
      dM = FV(39350);

    function XM(VV) {
      let {
        character: GV,
        drawn: FV,
        onDrawn: iV
      } = VV;
      const lV = (0, kV.useRef)(null);
      if ((0, kV.useContext)(QX)) return null;
      const fV = (0, dM.d)(GV);
      return (0, KF.jsx)("div", {
        className: dk()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: FV
        }),
        children: (0, KF.jsx)(Td.b, {
          ref: lV,
          framing: "store",
          turntableFromYaw: FV ? fV.yaw : null,
          loadingCover: FV,
          onReady: () => {
            var VV, FV;
            null === (VV = lV.current) || void 0 === VV || VV.setOrbit(fV), null === (FV = lV.current) || void 0 === FV || FV.setAllCosmetics(IM.b[GV].cosmetics)
          },
          onDrawn: iV
        })
      })
    }
    var MM = FV(5020),
      LM = FV(5023),
      jM = FV(5190);
    const RM = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      eM = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function gM(VV) {
      var GV;
      let {
        tile: FV,
        seasonPass: iV,
        canGoLive: lV,
        live: fV,
        busy: KV,
        highlight: yV,
        onLiveStart: dV,
        onLiveEnd: XV,
        onOpen: MV,
        onAct: LV,
        onNeedRecipient: jV
      } = VV;
      const {
        t: RV
      } = (0, IV.D)(), {
        pack: eV,
        state: gV
      } = FV, YV = gX.b[eV], wV = (0, gX.c)(eV), oV = (0, CX.k)(eV), OV = OX.k[oV], tV = eM.has(oV), {
        tier: qV
      } = YV, AV = (0, LM.g)(eV), TV = "legendary" === qV || "mythic" === qV || "ultra" === qV, cV = (0, kV.useRef)(null);
      (0, yM.d)(cV, "epic" === qV || TV || tV);
      const [pV, aV] = (0, kV.useState)(!1);
      return !fV && pV && aV(!1), (0, KF.jsx)(Mk.e, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: cV,
        className: dk()("StoreCharacterCard", RM[qV], {
          StoreCharacterCardOwned: "owned" === gV || "recipientOwns" === gV,
          StoreCharacterCardGift: (0, ZX.m)(gV),
          BoxLiftByOffset: (0, ZX.m)(gV),
          StoreCharacterCardItem: void 0 === wV
        }),
        onPointerMove: VV => {
          "mouse" !== VV.pointerType || 0 === VV.movementX && 0 === VV.movementY || !lV || fV || void 0 === wV || dV()
        },
        onPointerLeave: XV,
        children: (0, KF.jsxs)("div", {
          className: "StoreCharacterCardClip",
          children: [(0, KF.jsx)("div", {
            className: "StoreCharacterBackdrop",
            children: OV && (0, KF.jsx)(OV, {
              simple: !0
            })
          }), TV && (0, KF.jsx)("div", {
            className: "StoreCharacterRays"
          }), (0, KF.jsxs)(eF.LinkPreserveSearch, {
            className: "StoreCharacterLink",
            to: (0, lM.d)({
              kind: "pack",
              pack: eV
            }, Date.now()),
            "data-store-item": eV,
            onClick: VV => {
              (0, fM.b)(VV) && (VV.preventDefault(), MV())
            },
            children: [(0, KF.jsxs)("div", {
              className: "StoreCharacterStage",
              children: [(0, KF.jsx)("div", {
                className: "StoreCharacterHalo"
              }), (0, KF.jsx)("div", {
                className: dk()("StoreCharacterFigure", {
                  StoreCharacterFigureCovered: pV
                }),
                style: {
                  backgroundImage: `url(${(0,CX.v)(eV)})`
                }
              }), fV && void 0 !== wV && (0, KF.jsx)(XM, {
                character: wV,
                drawn: pV,
                onDrawn: () => {
                  aV(!0)
                }
              })]
            }), (0, KF.jsx)("div", {
              className: "StoreCharacterName",
              children: null !== (GV = YV.displayName) && void 0 !== GV ? GV : eV
            }), (0, KF.jsxs)("div", {
              className: "StoreCharacterTierLine",
              children: [(0, KF.jsx)(MM.c, {
                tier: qV
              }), AV.length > 0 && (0, KF.jsx)("span", {
                className: dk()("StoreCharacterAnimatedWords", {
                  StoreCharacterAnimatedWordsOwnLine: AV.length > 1
                }),
                children: AV.map((VV => {
                  let {
                    icon: GV,
                    label: FV
                  } = VV;
                  return (0, KF.jsxs)("span", {
                    className: "StoreTierLabel StoreCharacterAnimated",
                    children: [(0, KF.jsx)(GF.e, {
                      name: GV,
                      className: "StoreCharacterAnimatedIcon"
                    }), FV]
                  }, GV)
                }))
              }), null !== iV && (0, KM.P)(iV, eV) && (0, KF.jsx)("span", {
                className: "StoreTierLabel StoreCharacterInSeasonPass",
                children: RV("store:inBlockPass", {
                  emoji: iV.emoji
                })
              })]
            })]
          }), (0, KF.jsx)("div", {
            className: "StoreCharacterScrim"
          }), tV && (0, KF.jsx)("span", {
            className: "StoreCharacterNew",
            children: (0, KF.jsx)(xd, {})
          }), (0, KF.jsx)(LM.d, {
            labels: AV,
            iconOnly: !0,
            className: dk()({
              PackAnimationBadgesBelowOwned: "owned" === gV
            })
          }), "owned" === gV && (0, KF.jsx)("span", {
            className: "StoreCharacterOwned",
            title: RV("general:owned"),
            "aria-label": RV("general:owned"),
            children: (0, KF.jsx)(GF.e, {
              name: "check"
            })
          }), (0, KF.jsx)("div", {
            className: "StoreCharacterPlate",
            children: (0, KF.jsx)(ZX.j, {
              state: gV,
              item: eV,
              price: (0, YX.i)(eV),
              busy: KV,
              highlight: yV,
              onAct: LV,
              onNeedRecipient: jV
            })
          })]
        })
      })
    }

    function YM(VV) {
      let {
        tiles: GV,
        busy: FV,
        highlightItem: iV,
        onOpen: lV,
        onAct: fV,
        onNeedRecipient: KV,
        livePack: yV,
        setLivePack: IV
      } = VV;
      const [dV] = (0, kV.useState)(pX.i), XV = (0, jM.d)();
      return (0, KF.jsx)("div", {
        className: "StoreCharacterGrid",
        children: GV.map((VV => (0, KF.jsx)(gM, {
          tile: VV,
          seasonPass: XV,
          canGoLive: !dV,
          live: yV === VV.pack,
          busy: FV,
          highlight: iV === VV.pack,
          onLiveStart: () => {
            IV(VV.pack)
          },
          onLiveEnd: () => {
            IV((GV => GV === VV.pack ? null : GV))
          },
          onOpen: () => {
            lV(VV.pack)
          },
          onAct: () => {
            fV(VV.pack)
          },
          onNeedRecipient: KV
        }, VV.pack)))
      })
    }
    const wM = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      oM = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();
    var OM = FV(838);
    const tM = new URLSearchParams(window.location.search).has("storeFeatured"),
      qM = tM || "featured" === OM.e.store_featured_v1;
    var AM = FV(39356),
      TM = FV(10115),
      cM = FV(10126),
      pM = FV(10108),
      aM = FV(4263);
    const BM = [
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

    function mM(VV) {
      let {
        count: GV,
        lit: FV = GV
      } = VV;
      const kV = BM[Math.min(GV, 10) - 1];
      let iV = 0;
      return (0, KF.jsx)("div", {
        className: "MemberCoreCluster",
        style: {
          "--clusterRows": kV.length,
          "--clusterWidest": Math.max(...kV)
        },
        "aria-hidden": !0,
        children: kV.map(((VV, GV) => (0, KF.jsx)("div", {
          className: "MemberCoreClusterRow",
          children: Array.from({
            length: VV
          }, (() => {
            const VV = iV++;
            return (0, KF.jsx)("img", {
              className: dk()("MemberCoreClusterCore", {
                MemberCoreClusterCoreDim: VV >= FV
              }),
              style: {
                "--coreIndex": VV
              },
              src: aM.d,
              alt: "",
              draggable: !1
            }, VV)
          }))
        }, GV)))
      })
    }

    function DM() {
      return (0, KF.jsx)("div", {
        className: "StoreMemberCoresBurst",
        style: {
          "--burstDuration": "1200ms"
        },
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((VV, GV) => (0, KF.jsx)("span", {
          className: "StoreMemberCoresShard",
          style: {
            "--shardAngle": 45 * GV + 22.5 + "deg"
          }
        }, GV)))
      })
    }
    var CM = FV(10091);

    function UM(VV) {
      let {
        cluster: GV,
        burstFrom: FV = null,
        children: kV
      } = VV;
      return (0, KF.jsxs)("div", {
        className: "StoreMemberCoresArt",
        children: [(0, KF.jsxs)("div", {
          className: "StoreMemberCoresStage",
          children: [(0, KF.jsx)("div", {
            className: "StoreMemberCoresRays"
          }), null !== FV && performance.now() - FV < 1200 && (0, KF.jsx)(DM, {}, FV), (0, KF.jsx)("div", {
            className: "StoreMemberCoresSparks",
            "aria-hidden": !0,
            children: Array.from({
              length: 8
            }, ((VV, GV) => (0, KF.jsx)("span", {
              className: "StoreMemberCoresSpark"
            }, GV)))
          }), GV]
        }), (0, KF.jsx)("div", {
          className: "StoreMemberCoresCaption",
          children: kV
        })]
      })
    }

    function JM(VV, GV) {
      return FV => {
        let {
          game: kV,
          fewestCores: iV
        } = FV;
        return iV <= VV && !GV.some((VV => {
          let {
            schematicId: GV
          } = VV;
          return GV === kV.schematicId
        }))
      }
    }

    function EM(VV) {
      let {
        games: GV,
        joinable: FV
      } = VV;
      const {
        t: kV
      } = (0, IV.D)();
      return 0 === GV.length ? null : (0, KF.jsxs)("div", {
        className: "StoreMemberCoresGames",
        children: [(0, KF.jsx)("div", {
          className: "StoreMemberCoresGamesTitle",
          children: kV("memberCores:storeGames")
        }), (0, KF.jsx)(CM.b, {
          games: GV,
          layout: "card",
          joinable: FV,
          analyticsValue: "game",
          onClick: jV.d
        })]
      })
    }

    function uM(VV) {
      var GV, FV;
      let {
        offer: {
          games: iV,
          levels: lV
        },
        active: fV,
        waiting: KV,
        onSubscribed: yV,
        onNoneSold: dV
      } = VV;
      const {
        t: XV
      } = (0, IV.D)(), {
        plans: MV,
        loadFailed: LV,
        retry: jV,
        purchaseUnderWay: RV,
        subscribeHeld: eV,
        notice: gV,
        subscribePlan: YV
      } = (0, tk.e)(LF.c), [wV, oV] = (0, kV.useState)(null), OV = 0 === (null === MV || void 0 === MV ? void 0 : MV.length) && null === gV;
      (0, kV.useEffect)((() => {
        OV && dV()
      }), [OV, dV]);
      const tV = null !== (GV = null === (FV = (0, TM.l)(MV, wV)) || void 0 === FV ? void 0 : FV.cores) && void 0 !== GV ? GV : lV[0];
      return (0, KF.jsxs)(KF.Fragment, {
        children: [(0, KF.jsx)(UM, {
          cluster: (0, KF.jsx)(mM, {
            count: tV
          }, tV),
          children: (0, nF.G)(tV)
        }), (0, KF.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [LV && (0, KF.jsx)(TM.h, {
            retry: jV
          }), !LV && (0, KF.jsx)(TM.d, {
            plans: KV ? null : MV,
            loadingLevels: lV,
            Rj: {
              cores: wV,
              set: oV
            },
            actionLabel: VV => XV("payments:subscribe", {
              price: VV
            }),
            busy: RV,
            paymentPending: eV,
            notice: gV,
            analyticsClick: {
              id: "store.buy",
              value: "memberCores_card"
            },
            onChoose: VV => {
              YV(VV, "memberCores").then((VV => {
                "completed" === (null === VV || void 0 === VV ? void 0 : VV.kind) && yV()
              }))
            }
          })]
        }), (0, KF.jsx)(EM, {
          games: iV,
          joinable: JM(tV, fV)
        })]
      })
    }

    function rM(VV) {
      var GV, FV, iV;
      let {
        games: lV,
        mine: fV,
        subscription: KV,
        awaitingCores: yV,
        arrivedAt: dV,
        canJoin: XV
      } = VV;
      const {
        t: MV
      } = (0, IV.D)(), LV = (0, tk.k)(KV), [RV, eV] = (0, kV.useState)(null), gV = null !== (GV = null === fV || void 0 === fV ? void 0 : fV.ownedCores) && void 0 !== GV ? GV : 0, YV = null !== (FV = null === fV || void 0 === fV ? void 0 : fV.freeCores) && void 0 !== FV ? FV : 0, wV = gV > 0 && null !== RV && RV > gV && null !== LV && void 0 !== LV && LV.levels.includes(RV) ? RV : null, oV = null === wV ? 0 : wV - gV, OV = null !== (iV = null === fV || void 0 === fV ? void 0 : fV.active) && void 0 !== iV ? iV : [], tV = (0, KF.jsx)(EM, {
        games: lV,
        joinable: JM(YV + oV, OV)
      }, "games");
      return (0, KF.jsxs)(KF.Fragment, {
        children: [(0, KF.jsxs)(UM, {
          burstFrom: dV,
          cluster: (0, KF.jsx)(mM, {
            count: null !== wV && void 0 !== wV ? wV : Math.max(gV, 1),
            lit: YV + oV
          }, `${gV}/${YV}/${wV}`),
          children: [null !== wV && (0, nF.G)(wV), null === wV && null !== fV && gV > 0 && (0, KF.jsx)(pM.e, {
            mine: fV,
            amountClassName: "StoreMemberCoresFree"
          }), 0 === gV && yV && MV("creatorPurchase:awaitingCores")]
        }), XV && tV, (0, KF.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [null !== LV && (0, KF.jsx)(cM.d, {
            upgrading: LV,
            quiet: XV,
            Rj: {
              cores: RV,
              set: eV
            }
          }), (0, KF.jsx)(VF.e, {
            className: "StoreMemberCoresMine",
            to: Ak.e,
            analyticsClick: {
              id: "store.member_cores",
              value: "mine"
            },
            onClick: jV.d,
            children: MV("memberCores:title")
          })]
        }), !XV && tV]
      })
    }
    const ZM = (0, kV.memo)((function(VV) {
      var GV, FV, iV, fV;
      let {
        offer: KV,
        onNoneSold: yV
      } = VV;
      const {
        t: dV
      } = (0, IV.D)(), XV = (0, kV.useRef)(null);
      (0, yM.d)(XV);
      const {
        data: MV,
        failed: LV
      } = (0, wk.j)(), jV = function(VV) {
        const [GV, FV] = (0, kV.useState)(null), iV = (0, kV.useRef)(null);
        return (0, kV.useEffect)((() => {
          null === VV ? FV(null) : null !== iV.current && VV > iV.current && FV(performance.now()), iV.current = VV
        }), [VV]), GV
      }(null === MV ? null : MV.ownedCores), RV = (0, xF.h)(Ok.i, !0), {
        userContext: eV
      } = (0, lV.e)(), gV = (0, kV.useRef)(eV.whamm);
      gV.current = eV.whamm;
      const [YV, wV] = (0, kV.useState)(void 0), oV = YV === eV.whamm;
      (0, AM.d)({
        waiting: oV,
        store: wk.b,
        data: MV,
        arrived: VV => {
          var GV;
          return (null !== (GV = null === VV || void 0 === VV ? void 0 : VV.ownedCores) && void 0 !== GV ? GV : 0) > 0
        },
        onArrived: () => {
          wV(void 0)
        },
        onGaveUp: () => {
          wV(void 0)
        }
      });
      const OV = (null !== (GV = null === MV || void 0 === MV ? void 0 : MV.ownedCores) && void 0 !== GV ? GV : 0) > 0 || null !== RV.subscription || oV,
        tV = KV.games.some(JM(null !== (FV = null === MV || void 0 === MV ? void 0 : MV.freeCores) && void 0 !== FV ? FV : 0, null !== (iV = null === MV || void 0 === MV ? void 0 : MV.active) && void 0 !== iV ? iV : []));
      return (0, KF.jsxs)(Mk.e, {
        ref: XV,
        level: 3,
        size: "medium",
        surface: "content",
        className: dk()("StoreTile StoreMemberCoresTile", {
          StoreMemberCoresJoinFirst: tV
        }),
        "data-store-item": "memberCores",
        children: [(0, KF.jsxs)("ol", {
          className: "StoreMemberCoresSteps",
          children: [(0, KF.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, KF.jsx)(GF.e, {
              name: "gamepad"
            }), dV("memberCores:stepJoin")]
          }), (0, KF.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, KF.jsx)(GF.e, {
              name: "star"
            }), dV("memberCores:stepPerks")]
          })]
        }), !OV && (0, KF.jsx)(uM, {
          offer: KV,
          active: null !== (fV = null === MV || void 0 === MV ? void 0 : MV.active) && void 0 !== fV ? fV : [],
          waiting: !RV.loaded && !RV.loadFailed || null === MV && !LV,
          onSubscribed: () => {
            wV(gV.current), RV.reload()
          },
          onNoneSold: yV
        }), OV && (0, KF.jsx)(rM, {
          games: KV.games,
          mine: MV,
          subscription: RV,
          awaitingCores: oV,
          arrivedAt: jV,
          canJoin: tV
        })]
      })
    }));
    var WM = FV(39359),
      vM = FV(4236),
      SM = FV(39362),
      PM = FV(4211),
      HM = FV(4224);

    function nM() {
      (0, HM.i)(), Uk()
    }

    function xM() {
      const {
        t: VV
      } = (0, IV.D)();
      return (0, KF.jsxs)(Mk.e, {
        level: 3,
        className: "GiftCardStoreTile",
        children: [(0, KF.jsxs)("div", {
          className: "GiftCardStoreTileCard",
          "aria-hidden": !0,
          children: [(0, KF.jsx)("img", {
            className: "GiftCardStoreTileCardArt",
            src: SM.f,
            alt: "",
            draggable: !1
          }), (0, KF.jsx)(GF.e, {
            name: "gift",
            className: "GiftCardStoreTileBow"
          })]
        }), (0, KF.jsx)("div", {
          className: "GiftCardStoreTileText",
          children: VV("giftCard:subline")
        }), (0, KF.jsxs)("div", {
          className: "GiftCardStoreTileButtons",
          children: [(0, KF.jsxs)(VF.h, {
            className: "GiftCardStoreTileBuy",
            onClick: PM.c,
            ariaLabel: VV("giftCard:storeTileBuyLabel"),
            children: [VV("general:buy"), " ", (0, KF.jsx)(GF.e, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, KF.jsx)(VF.W, {
            className: "GiftCardStoreTileRedeem",
            onClick: nM,
            children: VV("giftCardRedeem:redeem")
          })]
        })]
      })
    }
    var sM = FV(3266);

    function NM() {
      const {
        t: VV
      } = (0, IV.D)(), GV = (0, pk.h)(), [FV, iV] = (0, kV.useState)(!1), lV = (0, kV.useCallback)((() => {
        iV(!0)
      }), []);
      return null === GV || FV ? null : (0, KF.jsxs)(KF.Fragment, {
        children: [(0, KF.jsx)(WM.e, {
          title: VV("memberCores:planName")
        }), (0, KF.jsx)(ZM, {
          offer: GV,
          onNoneSold: lV
        })]
      })
    }

    function zM(VV) {
      let {
        mountAtOnce: GV,
        children: FV
      } = VV;
      const iV = (0, kV.useRef)(null),
        [lV, fV] = (0, kV.useState)(GV),
        KV = (0, Bd.b)();
      return (0, kV.useLayoutEffect)((() => {
        const VV = iV.current;
        VV && VV.getBoundingClientRect().top < VV.parentElement.getBoundingClientRect().bottom && fV(!0)
      }), []), lV || KV ? (0, KF.jsx)(KF.Fragment, {
        children: FV
      }) : (0, KF.jsx)("div", {
        ref: iV
      })
    }

    function bM(VV) {
      const [GV, FV] = (0, kV.useState)(null), [iV, lV] = (0, kV.useState)(VV.hidden);
      iV !== VV.hidden && (lV(VV.hidden), VV.hidden || FV(null));
      const fV = (0, Bd.b)(),
        KV = (0, kV.useRef)(!1);
      return (fV || VV.mountAtOnce || VV.hidden) && (KV.current = !0), KV.current ? (0, KF.jsx)(QX.Provider, {
        value: VV.hidden,
        children: (0, KF.jsx)(GL, {
          ...VV,
          livePack: GV,
          setLivePack: FV
        })
      }) : (0, KF.jsx)(QM, {
        layout: VV.layout,
        portrait: VV.portrait,
        bundlesShown: null === VV.bundleGift || !(0, yV.isMobileApp)(),
        dailyDrop: !!VV.dailyDropTile,
        dealBanner: VV.dealBanner ? VV.dealPackCount : 0
      })
    }

    function hM(VV) {
      let {
        count: GV,
        className: FV
      } = VV;
      return (0, KF.jsx)(KF.Fragment, {
        children: Array.from({
          length: GV
        }, ((VV, GV) => (0, KF.jsx)("div", {
          className: dk()("StoreSkeletonBlock", FV)
        }, GV)))
      })
    }

    function QM(VV) {
      let {
        layout: GV,
        portrait: FV,
        bundlesShown: kV,
        dailyDrop: iV,
        dealBanner: lV
      } = VV;
      const {
        t: fV
      } = (0, IV.D)(), {
        packTiles: KV,
        featuredTiles: yV,
        otherCharacterTiles: dV,
        featuredBand: XV,
        rankHalf: MV
      } = VL(GV, FV), LV = kV ? (0, sM.b)().length : 0, jV = null !== GV.superRank && (0, KF.jsx)("div", {
        className: dk()("StoreSkeletonBlock StoreSkeletonRank", {
          StoreSkeletonHyperRank: "hyper" === (0, cF.q)(Date.now()).look,
          StoreSkeletonRankHalf: MV
        })
      }), RV = (0, KF.jsx)(hM, {
        count: lV > 0 ? 1 : 0,
        className: dk()("StoreSkeletonDeal", {
          StoreSkeletonDealTwo: lV > 1
        })
      }), eV = (0, KF.jsx)(hM, {
        count: LV,
        className: "StoreSkeletonBundle"
      });
      return (0, KF.jsxs)(KF.Fragment, {
        children: [(LV > 0 || iV || lV > 0) && (0, KF.jsxs)("div", {
          className: "PremiumCurrencyBundles StoreSuperGems",
          "aria-busy": "true",
          children: [!iV && RV, (LV > 0 || iV) && (0, KF.jsxs)("div", {
            className: dk()("PremiumCurrencyBundleGrid", {
              PremiumCurrencyBundleGridTileOnly: 0 === LV
            }),
            children: [iV && (0, KF.jsx)(hM, {
              count: 1,
              className: "StoreSkeletonBundle"
            }), iV && lV > 0 && (0, KF.jsx)("div", {
              className: "PremiumCurrencyBundleGridAfterTile",
              children: RV
            }), LV > 0 && (0, KF.jsx)("div", {
              className: "PremiumCurrencyBundleGridBundles",
              children: eV
            })]
          })]
        }), jV && !MV && (0, KF.jsxs)(KF.Fragment, {
          children: [(0, KF.jsx)(WM.e, {
            title: fV("store:rank")
          }), jV]
        }), XV && (0, KF.jsxs)(KF.Fragment, {
          children: [(0, KF.jsx)(WM.e, {
            title: fV("store:featured")
          }), (0, KF.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, KF.jsxs)("div", {
              className: dk()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: MV
              }),
              style: {
                "--featuredCount": yV.length
              },
              children: [MV && jV, (0, KF.jsx)("div", {
                className: "StoreCharacterGrid",
                children: (0, KF.jsx)(hM, {
                  count: yV.length,
                  className: "StoreSkeletonCard"
                })
              })]
            })
          })]
        }), KV.length > 0 && (0, KF.jsxs)(KF.Fragment, {
          children: [(0, KF.jsx)(WM.e, {
            title: fV("store:bundles")
          }), (0, KF.jsx)("div", {
            className: "StorePackGrid",
            children: (0, KF.jsx)(hM, {
              count: KV.length,
              className: "StoreSkeletonCard"
            })
          })]
        }), (0, KF.jsx)(WM.e, {
          title: fV("store:characters")
        }), (0, KF.jsx)("div", {
          className: "StoreCharacterGrid",
          children: (0, KF.jsx)(hM, {
            count: dV.length,
            className: "StoreSkeletonCard"
          })
        })]
      })
    }

    function VL(VV, GV) {
      const FV = VV.packs.filter((VV => void 0 === (0, gX.c)(VV.pack) && !(0, gX.g)(VV.pack))),
        kV = VV.packs.filter((VV => void 0 !== (0, gX.c)(VV.pack))),
        iV = VV.packs.filter((VV => (0, gX.g)(VV.pack))),
        {
          featured: lV,
          rest: fV
        } = qM ? function(VV, GV) {
          const FV = new Map(VV.map((VV => [VV.pack, VV]))),
            kV = VV => VV.flatMap((VV => {
              const GV = FV.get(VV);
              return GV ? [GV] : []
            })),
            iV = kV(wM),
            lV = GV ? iV.slice(0, iV.length - iV.length % 2) : iV,
            fV = new Set([...wM, ...oM]),
            KV = VV.filter((VV => !fV.has(VV.pack)));
          return {
            featured: lV,
            rest: [...iV.slice(lV.length), ...kV(oM), ...KV]
          }
        }(kV, GV) : {
          featured: [],
          rest: kV
        },
        KV = lV.length > 0;
      return {
        packTiles: FV,
        itemTiles: iV,
        featuredTiles: lV,
        otherCharacterTiles: fV,
        featuredBand: KV,
        rankHalf: KV && null !== VV.superRank && "hyper" === (0, cF.q)(Date.now()).look
      }
    }
    const GL = (0, kV.memo)(FL, ((VV, GV) => GV.hidden));

    function FL(VV) {
      let {
        layout: GV,
        livePack: FV,
        setLivePack: iV,
        mountAtOnce: lV,
        bundleGift: fV,
        superRankTotalDays: KV,
        busy: yV,
        highlightItem: dV,
        onOpen: XV,
        onAct: MV,
        onNeedRecipient: LV,
        dailyDropTile: jV,
        dealBanner: RV,
        rankWearer: eV,
        portrait: gV,
        memberCoresShown: YV
      } = VV;
      const {
        t: wV
      } = (0, IV.D)(), oV = (0, vM.m)(), {
        packTiles: OV,
        itemTiles: tV,
        featuredTiles: qV,
        otherCharacterTiles: AV,
        featuredBand: TV,
        rankHalf: cV
      } = VL(GV, gV);
      (0, kV.useEffect)((() => {
        !tM && (0, OM.k)("store_featured_v1") && (0, OM.m)("store_featured_v1")
      }), []);
      const pV = null === FV,
        aV = null !== GV.superRank && (0, KF.jsx)(iM, {
          state: GV.superRank.state,
          urgent: GV.superRank.urgent,
          daysLeft: GV.superRankDaysLeft,
          totalDays: KV,
          recipientHasSuperRank: GV.recipientHasSuperRank,
          wearer: eV,
          live: pV,
          portrait: gV,
          half: cV,
          busy: yV,
          highlight: "superRank" === dV,
          onOpen: () => {
            XV("superRank")
          },
          onAct: () => {
            MV("superRank")
          },
          onNeedRecipient: LV
        });
      return (0, KF.jsxs)(KF.Fragment, {
        children: [(0, KF.jsx)(WX.d, {
          className: "StoreSuperGems",
          gift: fV,
          highlightSku: dV,
          leadingTile: jV,
          afterLeadingTile: RV
        }), aV && !cV && (0, KF.jsxs)(KF.Fragment, {
          children: [(0, KF.jsx)(WM.e, {
            title: wV("store:rank")
          }), aV]
        }), TV && (0, KF.jsxs)(KF.Fragment, {
          children: [(0, KF.jsx)(WM.e, {
            title: wV("store:featured")
          }), (0, KF.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, KF.jsxs)("div", {
              className: dk()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: cV
              }),
              style: {
                "--featuredCount": qV.length
              },
              children: [cV && aV, (0, KF.jsx)(YM, {
                tiles: qV,
                busy: yV,
                highlightItem: dV,
                onOpen: XV,
                onAct: MV,
                onNeedRecipient: LV,
                livePack: FV,
                setLivePack: iV
              })]
            })
          })]
        }), (0, KF.jsxs)(zM, {
          mountAtOnce: lV,
          children: [OV.length > 0 && (0, KF.jsxs)(KF.Fragment, {
            children: [(0, KF.jsx)(WM.e, {
              title: wV("store:bundles")
            }), (0, KF.jsx)("div", {
              className: "StorePackGrid",
              children: OV.map((VV => (0, KF.jsx)(ZX.e, {
                pack: VV.pack,
                state: VV.state,
                busy: yV,
                onOpen: () => {
                  XV(VV.pack)
                },
                onAct: () => {
                  MV(VV.pack)
                },
                onNeedRecipient: LV
              }, VV.pack)))
            })]
          }), (0, KF.jsxs)(zM, {
            mountAtOnce: lV,
            children: [(0, KF.jsx)(WM.e, {
              title: wV("store:characters")
            }), (0, KF.jsx)(YM, {
              tiles: AV,
              busy: yV,
              highlightItem: dV,
              onOpen: XV,
              onAct: MV,
              onNeedRecipient: LV,
              livePack: FV,
              setLivePack: iV
            }), tV.length > 0 && (0, KF.jsxs)(KF.Fragment, {
              children: [(0, KF.jsx)(WM.e, {
                title: wV("store:premiumItems")
              }), (0, KF.jsx)(YM, {
                tiles: tV,
                busy: yV,
                highlightItem: dV,
                onOpen: XV,
                onAct: MV,
                onNeedRecipient: LV,
                livePack: FV,
                setLivePack: iV
              })]
            }), oV && (0, KF.jsxs)(KF.Fragment, {
              children: [(0, KF.jsx)(WM.e, {
                title: wV("giftCard:storeTileTitle")
              }), (0, KF.jsx)(xM, {})]
            }), YV && (0, KF.jsx)(NM, {})]
          })]
        })]
      })
    }
    var kL = FV(38892),
      iL = FV(4220);

    function lL(VV) {
      let {
        giftName: GV,
        onChooseRecipient: FV
      } = VV;
      const {
        t: kV
      } = (0, IV.D)();
      return GV ? (0, KF.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: kV("store:giftFor", {
          name: GV
        }),
        children: [AX.c, " ", kV("store:giftFor", {
          name: GV
        })]
      }) : (0, KF.jsxs)("div", {
        ...(0, VF.ib)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: FV,
        children: [AX.c, " ", kV("store:chooseRecipient")]
      })
    }

    function fL(VV) {
      return (0, pF.d)(Date.now()) ? (0, KF.jsx)(yL, {
        ...VV
      }) : (0, KF.jsx)(KL, {
        ...VV
      })
    }

    function KL(VV) {
      let {
        state: GV,
        wearer: FV,
        mode: kV,
        giftName: iV,
        busy: lV,
        highlight: fV,
        purchaseError: KV,
        onBack: yV,
        onChooseRecipient: dV,
        onAct: XV
      } = VV;
      const {
        t: MV
      } = (0, IV.D)(), LV = fk("gift" !== kV);
      return (0, KF.jsx)(hX, {
        tierId: TF.s.id,
        wearer: FV,
        onBack: yV,
        recipient: "gift" === kV && (0, KF.jsx)(lL, {
          giftName: iV,
          onChooseRecipient: dV
        }),
        cta: (0, KF.jsx)(ZX.j, {
          state: GV,
          item: "superRank",
          price: (0, cF.t)(Date.now()).price,
          busy: lV,
          highlight: fV,
          onAct: XV,
          onNeedRecipient: dV
        }),
        afterCta: (0, KF.jsxs)(KF.Fragment, {
          children: [LV && (0, KF.jsx)("span", {
            className: "StoreTileNote",
            children: LV.text
          }), (null === LV || void 0 === LV ? void 0 : LV.manageUrl) && (0, KF.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: LV.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: VV => {
              (0, iL.g)(VV, LV.manageUrl)
            },
            children: MV("payments:manageSubscription")
          }), KV && (0, KF.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: MV(KV)
          })]
        })
      })
    }

    function yL(VV) {
      let {
        state: GV,
        daysLeft: FV,
        wearer: iV,
        mode: lV,
        giftName: fV,
        busy: KV,
        highlight: yV,
        purchaseError: dV,
        onBack: XV,
        onChooseRecipient: MV,
        onAct: LV
      } = VV;
      const {
        t: jV
      } = (0, IV.D)(), RV = Date.now(), eV = "gift" !== lV, gV = eV && "subscribed" === GV, YV = eV && !gV && "pending" !== GV && (0, QF.subscriptionsSold)(), [wV, oV] = (0, kV.useState)(!0);
      return (0, KF.jsx)(hX, {
        tierId: TF.e.id,
        wearer: iV,
        onBack: XV,
        recipient: !eV && (0, KF.jsx)(lL, {
          giftName: fV,
          onChooseRecipient: MV
        }),
        cta: (0, KF.jsxs)(KF.Fragment, {
          children: ["recharge" === GV && FV > 0 && (0, KF.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: FM(jV, FV)
          }), YV && (0, KF.jsx)(yk.e, {
            onOfferedChange: oV,
            prefetch: !0
          }), eV && (0, KF.jsx)(NF, {}), !gV && (0, vX.f)(TF.e.id, RV) && (0, KF.jsx)(ZX.j, {
            state: GV,
            item: "superRank",
            price: (0, cF.t)(RV).price,
            busy: KV,
            highlight: yV,
            quiet: YV && wV,
            onAct: LV,
            onNeedRecipient: MV
          })]
        }),
        afterCta: dV && (0, KF.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: jV(dV)
        })
      })
    }
    var IL = FV(4962);
    var dL = FV(4668);

    function XL(VV) {
      let {
        state: GV,
        view: FV,
        claiming: iV,
        onOpen: lV
      } = VV;
      const {
        t: fV
      } = (0, IV.D)(), KV = (0, kV.useRef)(null), yV = "ready" === FV.kind;
      return (0, yM.d)(KV, yV), (0, KF.jsxs)(Mk.e, {
        level: 3,
        ref: KV,
        className: dk()("DailyDropTile", {
          DailyDropTileReady: yV
        }),
        children: [yV && (0, KF.jsx)(LK.e, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, KF.jsx)("div", {
          className: "DailyDropTileTitle",
          children: fV("dailyDrop:name")
        }), (0, KF.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, KF.jsx)(dL.c, {
            className: "DailyDropTileBlock"
          }), (0, KF.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, KF.jsx)("span", {
              children: fV("dailyDrop:basicItems")
            }), " ", (0, KF.jsx)("span", {
              children: fV("dailyDrop:collected", {
                count: GV.collected.length,
                total: GV.total
              })
            })]
          })]
        }), "ready" === FV.kind && (0, KF.jsx)(VF.h, {
          className: "DailyDropTileOpen",
          onClick: lV,
          loading: iV,
          children: fV("dailyDrop:open")
        }), "waiting" === FV.kind && (0, KF.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: fV("dailyDrop:nextIn", {
            count: FV.hours
          })
        })]
      })
    }
    var ML = FV(3315);
    const LL = Math.PI / 180;

    function jL(VV) {
      return VV / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function RL(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const kV = (VV / (2 * Math.PI / FV) % FV + FV) % FV;
      let iV = null,
        lV = 1 / 0;
      for (let fV = 0; fV < FV; fV++) {
        if (!GV[fV]) continue;
        const VV = Math.abs(fV - kV),
          KV = Math.min(VV, FV - VV);
        KV < lV && (iV = fV, lV = KV)
      }
      return iV
    }

    function eL(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const kV = RL(VV, GV, FV);
      if (null === kV) return VV;
      const iV = jL(kV, FV) - VV;
      return VV + iV - 2 * Math.PI * Math.round(iV / (2 * Math.PI))
    }
    const gL = 32;

    function YL(VV) {
      if (0 === VV.width || 0 === VV.height) return !0;
      const GV = document.createElement("canvas");
      GV.width = gL, GV.height = gL;
      const FV = GV.getContext("2d", {
        willReadFrequently: !0
      });
      if (!FV) return !0;
      FV.drawImage(VV, 0, 0, gL, gL);
      const {
        data: kV
      } = FV.getImageData(0, 0, gL, gL);
      for (let iV = 3; iV < kV.length; iV += 4)
        if (kV[iV] > 0) return !1;
      return !0
    }

    function wL(VV) {
      VV.width = 0, VV.height = 0
    }

    function oL() {
      return "hidden" === document.visibilityState
    }
    async function OL(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (oL() ? new Promise((VV => {
          const GV = () => {
            oL() || (document.removeEventListener("visibilitychange", GV), VV())
          };
          document.addEventListener("visibilitychange", GV)
        })) : Promise.resolve());
        const FV = Math.min(GV(), 1e3);
        if (FV <= 0) return null;
        const kV = await VV.captureFrame(FV);
        if (null !== kV || !oL()) return null !== kV && YL(kV) ? (wL(kV), null) : kV
      }
    }
    async function tL(VV, GV) {
      const FV = performance.now();
      let kV = 0,
        iV = oL() ? FV : null;
      const lV = () => {
          oL() ? iV ??= performance.now() : null !== iV && (kV += performance.now() - iV, iV = null)
        },
        fV = () => {
          const VV = performance.now();
          return 3e3 - (VV - FV - kV - (null === iV ? 0 : VV - iV))
        };
      document.addEventListener("visibilitychange", lV);
      try {
        let FV = await OL(VV);
        for (; null === FV && GV() && fV() > 0;) FV = await OL(VV, fV);
        return FV
      } finally {
        document.removeEventListener("visibilitychange", lV)
      }
    }

    function qL(VV) {
      let {
        cosmetics: GV
      } = VV;
      return (0, KF.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, KF.jsx)(pd.d, {
          cosmetics: GV
        })
      })
    }

    function AL(VV) {
      let {
        worn: GV,
        Ii: FV,
        di: iV,
        prompting: lV,
        className: fV
      } = VV;
      const {
        t: KV
      } = (0, IV.D)(), yV = (0, kV.useRef)(null), [dV, XV] = (0, kV.useState)(null), [MV, LV] = (0, kV.useState)(!1), jV = (0, kV.useMemo)((() => ({
        ...GV,
        [FV]: iV
      })), [GV, FV, iV]), RV = (0, kV.useRef)([]), eV = (0, kV.useRef)(null), gV = (0, kV.useRef)(0), YV = (0, kV.useRef)(null), wV = (0, kV.useRef)(!0), oV = (0, kV.useCallback)((() => {
        const VV = eV.current,
          GV = RV.current,
          FV = RL(gV.current, GV),
          kV = null === FV ? null : GV[FV],
          iV = null === VV || void 0 === VV ? void 0 : VV.getContext("2d");
        VV && kV && iV && (VV.width === kV.width && VV.height === kV.height || (VV.width = kV.width, VV.height = kV.height), iV.clearRect(0, 0, VV.width, VV.height), iV.drawImage(kV, 0, 0))
      }), []);
      async function OV(VV, GV) {
        const FV = performance.now(),
          kV = () => yV.current === VV;
        let iV = 0;
        for (const lV of function() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const GV = [],
              FV = new Set;
            for (let kV = VV / 2; kV >= 1 && Number.isInteger(kV); kV /= 2)
              for (let iV = 0; iV < VV; iV += kV) FV.has(iV) || (FV.add(iV), GV.push(iV));
            for (let kV = 0; kV < VV; kV++) FV.has(kV) || GV.push(kV);
            return GV
          }()) {
          if (!kV()) break;
          VV.turnCamera(jL(lV));
          const FV = 0 === lV ? await tL(GV, kV) : await OL(GV);
          if (!kV()) {
            null !== FV && wL(FV);
            break
          }
          if (null !== FV) RV.current[lV] = FV, iV++, 0 === lV && XV("stills");
          else if (0 === lV) break
        }
        iV > 0 && console.info(`Lucky Skin Block's Before: ${iV} stills in ${Math.round(performance.now()-FV)} ms`)
      }

      function tV(VV) {
        var GV, FV;
        (null === (GV = YV.current) || void 0 === GV ? void 0 : GV.pointerId) === VV.pointerId && (YV.current = null, wV.current || (gV.current = eL(gV.current, RV.current), oV(), null === (FV = yV.current) || void 0 === FV || FV.turnCamera(gV.current)))
      }(0, kV.useEffect)((() => {
        "stills" === dV && oV()
      }), [dV, oV]), (0, kV.useEffect)((() => () => {
        for (const VV of RV.current) VV && wL(VV);
        RV.current = []
      }), []);
      const qV = lV,
        AV = qV ? {
          onPointerDown: VV => {
            null === YV.current && (VV.currentTarget.setPointerCapture(VV.pointerId), YV.current = {
              pointerId: VV.pointerId,
              startX: VV.clientX,
              startTurn: gV.current
            })
          },
          onPointerMove: VV => {
            const GV = YV.current;
            var FV;
            null !== GV && GV.pointerId === VV.pointerId && (gV.current = GV.startTurn - (VV.clientX - GV.startX) * LL, oV(), wV.current || null === (FV = yV.current) || void 0 === FV || FV.turnCamera(gV.current))
          },
          onPointerUp: tV,
          onPointerCancel: tV
        } : {};
      return (0, KF.jsxs)("div", {
        className: dk()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: qV
        }, fV),
        children: [(0, KF.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, KF.jsxs)(Mk.e, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...AV,
            children: ["stills" === dV && (0, KF.jsx)("canvas", {
              ref: eV,
              className: "DailyDropRevealBeforeStill"
            }), "head" === dV && (0, KF.jsx)(qL, {
              cosmetics: GV
            }), null === dV && (0, KF.jsx)(nf.f, {
              outfit: GV
            })]
          }), (0, KF.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: KV("dailyDrop:before")
          })]
        }), (0, KF.jsx)(GF.e, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, KF.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, KF.jsxs)(Mk.e, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, KF.jsx)("div", {
              className: dk()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: MV
              }),
              children: (0, KF.jsx)(Td.b, {
                ref: yV,
                loadingCover: !1,
                onReady: () => {
                  var VV, FV;
                  null === (VV = yV.current) || void 0 === VV || VV.resetCamera(), null === (FV = yV.current) || void 0 === FV || FV.setAllCosmetics(GV)
                },
                onDrawn: () => {
                  requestAnimationFrame((() => {
                    !async function() {
                      const VV = yV.current;
                      if (!VV) return;
                      const GV = VV.getDevTools();
                      try {
                        GV && await OV(VV, GV)
                      } catch (lV) {
                        console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", lV)
                      } finally {
                        wV.current = !1
                      }
                      if (yV.current !== VV) return;
                      RV.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, ti.q)("daily_drop.before_head", "no_front_still"), XV("head")), null === YV.current && (gV.current = eL(gV.current, RV.current)), VV.turnCamera(gV.current), oV(), VV.updateCosmetic(FV, iV);
                      const kV = new Promise((VV => {
                        setTimeout(VV, 1e4)
                      }));
                      await Promise.race([VV.ensureReadyForCapture(FV), kV]).catch((VV => {
                        console.error("Failed to draw the Lucky Skin Block's piece on the character preview", VV)
                      })), yV.current === VV && LV(!0)
                    }()
                  }))
                }
              })
            }), !MV && (0, KF.jsx)(nf.f, {
              outfit: jV
            }), (0, KF.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...AV
            })]
          }), (0, KF.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: KV("dailyDrop:after")
          })]
        })]
      })
    }
    const TL = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      cL = {
        opening: 900,
        shrinking: 700
      };

    function pL(VV) {
      let {
        drop: GV,
        onClose: FV
      } = VV;
      const {
        t: iV
      } = (0, IV.D)(), {
        userContext: fV
      } = (0, lV.e)(), {
        state: KV,
        view: yV
      } = (0, ti.t)(), [dV, XV] = (0, kV.useState)("closed"), [MV] = (0, kV.useState)((() => ({
        ...fV.getPlayerCosmetics()
      }))), [RV] = (0, kV.useState)((() => (0, ti.j)(GV, MV))), [eV, YV] = (0, kV.useState)(!1), [wV, oV] = (0, kV.useState)(!1), [OV] = (0, kV.useState)((() => null === KV ? Promise.resolve(null) : ci(KV))), [tV, qV] = (0, kV.useState)(null), TV = (0, vk.d)(), {
        gameState: cV
      } = (0, LV.l)(["gameState"]);
      async function pV() {
        const VV = await OV;
        TV.current && (null === VV ? (FV(), async function(VV) {
          let GV = null;
          try {
            const FV = await Ti();
            null === VV || VV.remindersOn || null !== AV.j.getItem(FV) || (GV = FV)
          } catch (kV) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", kV)
          }
          if (null === GV) return void await (0, qi.m)("dailyDrop");
          const FV = GV;
          await (0, qi.m)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              AV.j.setItem(FV, !0), Bi(null)
            }
          })
        }(KV)) : ((0, qi.f)(), qV(VV), XV("remind")))
      }

      function aV(VV) {
        null !== tV && function(VV, GV) {
          AV.j.setItem(VV.askedKey, !0), (0, wi.m)(), (0, ti.q)("daily_drop.remind", GV ? "yes" : "no"), GV && Bi(VV.requester)
        }(tV, VV), FV()
      }(0, kV.useEffect)((() => {
        (0, ti.q)("daily_drop.reveal_step", dV)
      }), [dV]), (0, kV.useEffect)((() => {
        const VV = cL[dV];
        if (void 0 === VV) return;
        const GV = setTimeout((() => {
          XV(TL[dV])
        }), VV);
        return () => {
          clearTimeout(GV)
        }
      }), [dV]);
      const BV = iV(`dailyDrop:kind_${RV.Ii}`),
        mV = KV && iV("dailyDrop:collected", {
          count: KV.collected.length,
          total: KV.total
        }),
        DV = "revealed" === dV || "shrinking" === dV,
        CV = "equip" !== dV && "remind" !== dV;
      return (0, KF.jsx)(FK.d, {
        className: "DailyDropRevealScreen",
        close: "remind" === dV ? () => {
          aV(!1)
        } : FV,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, KF.jsxs)(Mk.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: dk()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === dV,
            DailyDropRevealShrinking: "shrinking" === dV,
            DailyDropRevealFiguresShown: "shrinking" === dV || "equip" === dV || "remind" === dV
          }),
          children: [(0, KF.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, KF.jsx)(AL, {
              className: "DailyDropRevealStageFigures",
              worn: MV,
              Ii: RV.Ii,
              di: RV.di,
              prompting: !CV
            }), ("closed" === dV || "opening" === dV) && (0, KF.jsx)(dL.c, {
              className: "DailyDropRevealBlock",
              open: "opening" === dV
            }), DV && (0, KF.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, KF.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,ML.f)(RV.Ii,RV.di).previewTex}.png`,
                alt: BV,
                draggable: !1
              })
            })]
          }), CV && (0, KF.jsxs)(KF.Fragment, {
            children: [(0, KF.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, KF.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: DV ? BV : iV("dailyDrop:name")
              }), "closed" === dV && (0, KF.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: iV("dailyDrop:tapToOpen")
              }), "revealed" === dV && (0, KF.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: iV("dailyDrop:tapToContinue")
              })]
            }), (0, KF.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": iV("closed" === dV ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                XV(TL[dV])
              }
            })]
          }), "equip" === dV && (0, KF.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, KF.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: BV
            }), (0, KF.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: iV("dailyDrop:equipQuestion")
            }), (0, KF.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, KF.jsx)(VF.d, {
                className: "DailyDropRevealButton",
                disabled: eV,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, ti.q)("daily_drop.not_now", GV), pV()
                },
                children: iV("dailyDrop:notNow")
              }), (0, KF.jsx)(VF.d, {
                className: "DailyDropRevealButton",
                loading: eV,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, ti.q)("daily_drop.equip", GV), YV(!0), oV(!1);
                    try {
                      await (0, ti.h)(fV, RV.Ii, RV.di)
                    } catch (VV) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", VV), YV(!1), void oV(!0)
                    }
                    await pV()
                  }()
                },
                children: iV("dailyDrop:equip")
              })]
            }), wV && (0, KF.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: iV("dailyDrop:equipFailed")
            }), !(0, LV.f)(cV) && (0, KF.jsxs)(mk.c, {
              disabled: eV,
              onClick: () => {
                var VV;
                (0, ti.q)("daily_drop.customise", GV), VV = RV.Ii, (0, zf.e)(), Wi.i.wX(Qf, VV), jV.f.openPage(gV.j.CUSTOMISATION), FV()
              },
              children: [iV("dailyDrop:customise"), " ", (0, KF.jsx)(GF.e, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), mV && (0, KF.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [mV, "waiting" === (null === yV || void 0 === yV ? void 0 : yV.kind) && ` \xb7 ${iV("dailyDrop:nextInInline",{count:yV.hours})}`]
            })]
          }), "remind" === dV && (0, KF.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, KF.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: iV("dailyDrop:remindTitle")
            }), (0, KF.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: iV("dailyDrop:remindSubtitle")
            }), (0, KF.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, KF.jsx)(VF.d, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  aV(!1)
                },
                children: iV("dailyDrop:remindNo")
              }), (0, KF.jsx)(VF.h, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  aV(!0)
                },
                children: iV("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function aL() {
      return (0, ZF.c)(DG.db, null !== jG.appBridge.appHello && null === (0, QF.appHelloStore)())
    }

    function BL() {
      const {
        t: VV
      } = (0, IV.D)();
      return aL() ? (0, KF.jsx)("div", {
        className: "StoreAppUpdateLine SmallTextLight",
        children: VV("dailyDrop:updateAppToBuy")
      }) : null
    }

    function mL(VV, GV) {
      const {
        t: FV
      } = (0, IV.D)(), iV = function(VV, GV) {
        const {
          state: FV,
          view: iV
        } = (0, ti.t)(), [lV, fV] = (0, kV.useState)(!1), [KV, yV] = (0, kV.useState)(!1), [IV, dV] = (0, kV.useState)(null), XV = (0, kV.useRef)(null), MV = (0, kV.useRef)(!1), LV = GV && "ready" === (null === iV || void 0 === iV ? void 0 : iV.kind);
        (0, kV.useEffect)((() => {
          VV ? LV && !MV.current && (MV.current = !0, (0, ti.q)("daily_drop.shown", "tile")) : MV.current = !1
        }), [VV, LV]), (0, kV.useEffect)((() => {
          VV || (wV(), yV(!1))
        }), [VV]);
        const RV = VV && null === IV && !(0, ti.o)(iV);
        (0, kV.useEffect)((() => {
          RV && jV.f.openPage(gV.j.CUSTOMISATION)
        }), [RV]);
        const eV = (0, kV.useRef)(!1),
          YV = (0, kV.useRef)(VV);

        function wV() {
          null !== XV.current && (XV.current = null, dV(null))
        }
        return YV.current = VV, {
          state: FV,
          view: iV,
          claiming: lV,
          claimFailed: KV,
          reveal: IV,
          open: async function() {
            if (!eV.current) {
              eV.current = !0, fV(!0), yV(!1);
              try {
                const {
                  state: VV,
                  drop: GV
                } = await (0, ti.e)();
                if (null === VV || null === GV) return;
                if (!YV.current) return;
                (0, ti.q)("daily_drop.open", GV), XV.current = {
                  state: VV,
                  drop: GV
                }, dV(XV.current)
              } catch (VV) {
                console.error("Failed to claim the Lucky Skin Block", VV), YV.current && yV(!0)
              } finally {
                eV.current = !1, fV(!1)
              }
            }
          },
          closeReveal: wV
        }
      }(VV, GV);
      return {
        shown: (0, ti.o)(iV.view) || null !== iV.reveal,
        tile: iV.state && iV.view && (0, KF.jsx)(XL, {
          state: iV.state,
          view: iV.view,
          claiming: iV.claiming,
          onOpen: iV.open
        }),
        claimFailed: iV.claimFailed && (0, KF.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: FV("dailyDrop:claimFailed")
        }),
        reveal: iV.reveal && (0, KF.jsx)(pL, {
          drop: iV.reveal.drop,
          onClose: iV.closeReveal
        })
      }
    }

    function DL(VV) {
      let {
        show: GV
      } = VV;
      const FV = mL(GV, GV);
      return (0, bF.G)(GV && FV.shown, (0, bF.I)(), (VV => {
        (0, ti.q)("daily_drop.store_only_open", VV)
      })), GV && FV.shown ? (0, KF.jsx)(QG.c, {
        className: "Store",
        children: (0, KF.jsxs)("div", {
          className: "StoreScroller StoreDailyDropOnly",
          children: [FV.claimFailed, FV.tile && (0, KF.jsxs)("div", {
            className: "StoreDailyDropOnlyTile",
            children: [FV.tile, (0, KF.jsx)(BL, {})]
          }), FV.reveal]
        })
      }) : null
    }
    var CL = FV(2152),
      UL = FV(5482),
      JL = FV(6816),
      EL = FV(1683);

    function uL(VV) {
      let {
        close: GV
      } = VV;
      const {
        t: FV
      } = (0, IV.D)(), [iV, lV] = (0, kV.useState)(!1), fV = (KV = window.location.origin, yV = FV("giftCard:heading"), {
        link: `${KV}${CL.g}`,
        text: yV
      });
      var KV, yV;
      return (0, KF.jsxs)("div", {
        className: "GiftCardExitPrompt",
        children: [(0, KF.jsx)(EL.d, {
          children: FV("giftCardExitPrompt:title")
        }), (0, KF.jsx)("div", {
          className: "GiftCardExitPromptText",
          children: FV("giftCardExitPrompt:text")
        }), (0, KF.jsxs)("div", {
          className: "GiftCardExitPromptActions",
          children: [(0, KF.jsxs)(VF.h, {
            className: "GiftCardExitPromptView",
            padDefaultFocus: !0,
            onClick: () => {
              (0, PM.c)(), GV()
            },
            children: [FV("giftCardExitPrompt:view"), " ", (0, KF.jsx)(GF.e, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, KF.jsx)(UL.b, {
            getLink: () => fV.link,
            shareText: fV.text,
            label: VV => VV ? (0, KF.jsxs)(KF.Fragment, {
              children: [(0, KF.jsx)(GF.e, {
                name: "up-from-bracket"
              }), " ", FV("giftCardExitPrompt:share")]
            }) : (0, KF.jsxs)(KF.Fragment, {
              children: [(0, KF.jsx)(GF.e, {
                name: "copy"
              }), " ", FV("giftCardExitPrompt:copyLink")]
            })
          })]
        }), (0, KF.jsxs)("label", {
          className: "GiftCardExitPromptNever SmallTextLight",
          children: [(0, KF.jsx)(JL.e, {
            checked: iV,
            onChange: VV => {
              var GV;
              GV = VV.target.checked, lV(GV), (0, HM.l)(GV)
            }
          }), FV("giftCardExitPrompt:neverAgain")]
        }), (0, KF.jsx)(VF.N, {
          className: "GiftCardExitPromptCancel",
          onClick: GV,
          children: FV("general:cancel")
        })]
      })
    }

    function rL(VV) {
      const GV = (0, vM.m)(),
        FV = (0, kV.useRef)(null);
      (0, kV.useEffect)((() => {
        if (VV) return void(FV.current = (0, HM.e)());
        const kV = FV.current;
        if (null === kV) return;
        FV.current = null;
        const iV = () => {
            var VV, GV;
            return "pause" === (null !== (VV = null === (GV = (0, RV.Q)(LV.e.get("menuStack"))) || void 0 === GV ? void 0 : GV.kind) && void 0 !== VV ? VV : "pause")
          },
          lV = () => (0, LV.f)(LV.e.get("gameState")),
          fV = (0, HM.p)(Date.now());
        (0, HM.b)({
          giftCardsInStore: GV,
          menuClosed: iV(),
          inGame: lV(),
          idleVisit: (0, HM.r)(kV) && "giftCardRedeem" !== (0, bF.g)(),
          ...(0, HM.j)(),
          today: fV
        }) && function(VV) {
          if (!(0, lM.g)(window.location.pathname)) return void VV();
          let GV = 0;
          const FV = () => {
            GV++, (0, lM.g)(window.location.pathname) && GV < 60 ? requestAnimationFrame(FV) : ((0, lM.g)(window.location.pathname) && console.warn("Store: its URL stayed after it closed"), requestAnimationFrame(VV))
          };
          requestAnimationFrame(FV)
        }((() => {
          iV() && !lV() && (0, HM.j)().lastShownDay !== fV && ((0, HM.n)(fV), DF.NotificationProvider.showCustomPopup({
            body: VV => (0, KF.jsx)(uL, {
              close: VV
            }),
            disableExitButton: !0,
            unlockPointerKey: "GiftCardExitPrompt"
          }))
        }))
      }), [VV])
    }
    var ZL = FV(4683),
      WL = FV(5068),
      vL = FV(39410),
      SL = FV(39422);

    function PL(VV) {
      let {
        view: GV,
        highlight: FV,
        scrollSignal: iV,
        onScrolledIntoView: lV
      } = VV;
      const {
        t: fV
      } = (0, IV.D)(), {
        purchaseUnderWay: KV,
        notice: yV,
        needsLogin: dV,
        buyPack: XV
      } = (0, SL.f)("banner");
      (0, ZL.V)(GV.arm, "banner");
      const MV = (0, kV.useRef)(null);
      return (0, kV.useEffect)((() => {
        var VV;
        iV > 0 && (null === (VV = MV.current) || void 0 === VV || VV.scrollIntoView({
          block: "nearest"
        }), lV())
      }), [iV]), (0, KF.jsxs)(Mk.e, {
        level: 3,
        size: "medium",
        ref: MV,
        className: "NewPlayerDealBanner",
        children: [(0, KF.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, KF.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: fV("newPlayerDeal:title")
          }), (0, KF.jsx)(vL.e, {
            endsAt: GV.endsAt
          })]
        }), (0, KF.jsx)(vL.h, {
          view: GV,
          needsLogin: dV,
          busy: KV,
          highlight: FV,
          onBuy: VV => {
            XV(GV, VV)
          }
        }), (0, KF.jsx)(WL.b, {
          notice: yV,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
    FV(39415);
    var HL = FV(4685);

    function nL(VV) {
      let {
        wallet: GV,
        close: FV
      } = VV;
      const {
        t: kV
      } = (0, IV.D)();
      return (0, KF.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, KF.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, KF.jsx)("span", {
            children: kV("newPlayerDeal:giftable")
          }), (0, KF.jsx)(ck.j, {
            amount: (0, CF.getGiftableBalance)(GV)
          }), (0, KF.jsx)("span", {
            children: kV("newPlayerDeal:ungiftable")
          }), (0, KF.jsx)(ck.j, {
            amount: GV.ungiftable
          })]
        }), (0, KF.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: kV("newPlayerDeal:ungiftableWhy")
        }), (0, KF.jsx)(VF.h, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: FV,
          children: kV("general:ok")
        })]
      })
    }

    function xL(VV) {
      DF.NotificationProvider.showCustomPopup({
        body: GV => (0, KF.jsx)(nL, {
          wallet: VV,
          close: GV
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const sL = {
        kind: "board"
      },
      NL = {
        display: "none"
      };
    let zL = !1;
    (0, bF.w)(kL.prefetchStoreOffers);
    const bL = (0, kV.memo)((function(VV) {
      var GV, FV;
      let {
        show: iV
      } = VV;
      const {
        t: fV
      } = (0, IV.D)(), {
        userContext: KV
      } = (0, lV.e)(), yV = (0, QF.usePurchasesAllowed)(), dV = KV !== fG.NULL_USER_CONTEXT, XV = (0, TX.j)(KV, iV), [MV, RV] = (0, eX.d)(), {
        pageTabs: eV
      } = (0, kV.useContext)(hG.h), {
        page: gV,
        urlMode: YV,
        goTo: wV
      } = (0, cX.f)(), oV = function(VV) {
        return "superRank" === VV.kind ? "superRank" : "pack" === VV.kind ? VV.pack : null
      }(gV), {
        gameState: OV
      } = (0, LV.l)(["gameState"]), tV = (0, jV.h)(), qV = "landingPage" === OV;
      DX(iV && tV && qV, "pack" === gV.kind), (0, PF.d)(iV), rL(iV);
      const AV = (0, vM.m)();
      (0, kV.useEffect)((() => {
        tV && (0, kL.prefetchStoreOffers)(qV)
      }), [tV, qV]), (0, kV.useEffect)((() => {
        tV && !iV && qV && (0, CX.y)()
      }), [tV, iV, qV]);
      const [TV, cV] = (0, kV.useState)(0), pV = (0, kV.useRef)(0), [aV, BV] = (0, kV.useState)(null), [mV, DV] = (0, kV.useState)(null), [CV, UV] = (0, kV.useState)(null), [EV, uV] = (0, kV.useState)(null), [rV, ZV] = (0, kV.useState)(0), WV = (0, kV.useRef)(null), vV = (0, kV.useRef)(null), [SV, PV] = (0, kV.useState)(!1), HV = (0, kV.useRef)(null), nV = (0, kV.useRef)(null), xV = (0, kV.useRef)(null), sV = (0, kV.useRef)(null), NV = (0, kV.useRef)(!1), zV = (0, bF.I)(), bV = (0, kV.useRef)(0);

      function hV() {
        cV((VV => VV + 1))
      }(0, kV.useEffect)((() => {
        if (iV) {
          if (zL = !0, (0, bF.l)(), zV && zV.seq !== bV.current) {
            var VV;
            bV.current = zV.seq, "loginResume" !== zV.source && (0, bF.C)();
            const GV = (0, bF.d)(zV);
            YV || wV(GV), uV(null !== (VV = zV.highlight) && void 0 !== VV ? VV : null);
            const FV = "newPlayerDeal" === zV.source || "loginResume" === zV.source && void 0 !== zV.highlight && (0, ZL.e)(KV).includes(zV.highlight);
            ZV((VV => FV ? VV + 1 : 0)), DV(null), "gift" === zV.mode && zV.giftRecipientName ? XV.choose(zV.giftRecipientName, "prefilled") : XV.clear(), "gift" !== zV.mode || zV.giftRecipientName || hV()
          }
        } else ZV(0)
      }), [iV, zV]), (0, bF.G)(iV, zV, (VV => {
        (0, JV.reportAnalyticsClick)({
          id: "store.open",
          value: VV
        })
      }));
      const QV = (0, ZL.U)(),
        VG = null !== EV && null === QV && null === (0, ZL.h)((0, ZL.b)(KV)) && (0, ZL.e)(KV).includes(EV);
      (0, kV.useEffect)((() => {
        if (!EV) return;
        const VV = setTimeout((() => {
          uV(null)
        }), VG ? 15e3 : 4e3);
        return () => {
          clearTimeout(VV)
        }
      }), [EV, VG]), (0, kV.useLayoutEffect)((() => {
        if (!iV) return xV.current = null, void(sV.current = null);
        var VV, GV;
        if (oV) return xV.current = oV, void(null === (VV = vV.current) || void 0 === VV || null === (GV = VV.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === GV || GV.focus());
        const FV = WV.current;
        if (FV && xV.current) {
          const VV = sV.current;
          null !== VV && (FV.scrollTop = VV);
          const GV = FV.querySelector(`[data-store-item="${xV.current}"]`);
          if (GV) {
            const kV = GV.getBoundingClientRect(),
              iV = FV.getBoundingClientRect();
            GV.focus({
              preventScroll: null !== VV && kV.bottom > iV.top && kV.top < iV.bottom
            })
          }
          xV.current = null
        }
      }), [oV, iV]), (0, kV.useEffect)((() => {
        DV(null)
      }), [XV.query, oV]), (0, kV.useEffect)((() => {
        if (!CV) return;
        const VV = setTimeout((() => {
          UV(null)
        }), 8e3);
        return () => {
          clearTimeout(VV)
        }
      }), [CV]);
      const GG = KV.superRankInfo,
        FG = KV.getOwnedCosmeticPacks(),
        kG = (0, AX.r)(XV.query),
        iG = (0, AX.g)({
          mode: kG,
          playerKnown: dV,
          superRankInfo: GG,
          soldTierId: (0, cF.t)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: FG,
          packs: gX.k,
          recipient: XV.recipient
        }),
        lG = KV.isLoggedIn();
      (0, kV.useEffect)((() => {
        if (!lG || !iV) return;
        const VV = (0, ZL.e)(KV),
          GV = (0, bF.C)((GV => !0 !== GV.newPlayerDeal && !VV.includes(GV.item))),
          FV = GV && (0, AX.o)(GV, gX.k);
        GV && FV && ((0, JV.reportAnalyticsClick)({
          id: "store.login_resume",
          value: GV.item
        }), (0, bF.p)(FV))
      }), [lG, iV]);
      const KG = iV && "gift" === kG,
        yG = (0, kV.useRef)(KG);
      yG.current = KG;
      const IG = "none" !== XV.recipient.status,
        dG = (0, kV.useRef)(!1);
      (0, kV.useEffect)((() => {
        KG ? IG && !dG.current && (dG.current = !0, async function(VV) {
          var GV;
          if ("gift" === (null === (GV = (0, HL.i)()) || void 0 === GV ? void 0 : GV.show)) return void xL(HL.b);
          const FV = await (0, CF.getPremiumCurrencyWallet)();
          null !== FV && FV.ungiftable > 0 && VV() && xL(FV)
        }((() => yG.current))) : dG.current = !1
      }), [KG, IG]);
      const XG = (0, AX.v)({
        superRankDaysLeft: iG.superRankDaysLeft,
        openedThisSession: zL || iV,
        seenNewItems: (0, bF.i)()
      });
      (0, kV.useEffect)((() => {
        (0, bF.z)(XG)
      }), [XG]);
      const MG = "self" === kG,
        LG = mL(iV, iV && MG && "board" === gV.kind);
      if (!iV || !yV) return SV && PV(!1), null;
      const jG = RV > MV,
        RG = jG && MV <= 700,
        eG = !RG && RV <= 420,
        gG = "gift" === kG ? (0, AX.k)(XV.recipient) : null,
        YG = null !== aV,
        wG = "gift" === kG ? {
          name: gG,
          cosmetics: XV.recipientCosmetics,
          gift: !0
        } : {
          name: dV && KV.getPlayerName() || null,
          cosmetics: KV.getPlayerCosmetics(),
          gift: !1
        };

      function oG(VV, GV) {
        (0, JV.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${GV?"gift":"self"}:${VV}`
        }), GV && (XV.recordGift(GV.name, VV), OG(GV))
      }

      function OG(VV) {
        (0, TX.f)({
          name: VV.name,
          cosmetics: VV.cosmetics
        }), wV(sL), UV((GV => {
          var FV;
          return {
            name: VV.name,
            seq: (null !== (FV = null === GV || void 0 === GV ? void 0 : GV.seq) && void 0 !== FV ? FV : 0) + 1
          }
        }))
      }
      async function tG(VV) {
        var GV, FV;
        if (NV.current) return;
        DV(null), uV(null);
        const kV = "gift" === kG ? {
          name: (0, AX.k)(XV.recipient),
          cosmetics: XV.recipientCosmetics
        } : null;
        if (kV && !kV.name) return void hV();
        const iV = "superRank" === VV ? (0, cF.t)(Date.now()).id : (0, YX.e)(VV),
          lV = (0, bF.g)();
        NV.current = !0;
        const fV = await (0, tX.g)(iV, null !== (GV = null === kV || void 0 === kV ? void 0 : kV.name) && void 0 !== GV ? GV : null, LF.f, lV);
        if (NV.current = !1, !fV) return;
        BV(VV);
        const KV = await CF.premiumCurrencyWalletStore.purchase(iV, null !== (FV = null === kV || void 0 === kV ? void 0 : kV.name) && void 0 !== FV ? FV : null, fV, lV);
        if (BV(null), KV) return KV === wX.d.rankTierNotSold && (0, PF.b)(iV), void DV(KV);
        oG(VV, kV), kV ? (0, qX.k)(fV) : (0, IL.b)(iV)
      }
      const qG = dk()("Store", {
        StoreGift: "gift" === kG,
        StorePortrait: RG,
        StoreCompact: eG
      });
      let AG = null;
      if ("pack" === gV.kind) {
        const VV = gV.pack,
          GV = iG.packs.find((GV => GV.pack === VV)),
          FV = "error" === XV.recipient.status ? XV.recipient.error : null,
          kV = null !== mV && void 0 !== mV ? mV : FV;
        AG = (0, KF.jsx)(QG.c, {
          ref: vV,
          className: "CosmeticShopContainer",
          clearFoot: !0,
          children: (0, KF.jsx)(OX.e, {
            pack: VV,
            onBack: () => {
              wV(sL)
            },
            onPurchased: () => {
              oG(VV, null)
            },
            giftCta: GV && (0, KF.jsx)(ZX.j, {
              state: "gift" === kG ? GV.state : "needsRecipient",
              item: VV,
              price: (TG = VV, "superRank" === TG ? (0, cF.t)(Date.now()).price : (0, YX.i)(TG)),
              busy: YG,
              onAct: () => {
                tG(VV)
              },
              onNeedRecipient: () => {
                HV.current ? HV.current.focus() : nV.current ? nV.current.open() : (wV(sL), hV())
              },
              highlight: EV === VV
            }),
            giftNote: kV && fV(kV),
            recipientInput: (0, KF.jsx)(rX, {
              giftRecipient: XV,
              selfName: dV ? KV.getPlayerName() : "",
              inputRef: HV,
              pickerRef: nV
            }),
            onBuyForYourself: XV.clear,
            ownedPacks: FG,
            startAsGift: "gift" === kG,
            highlightCta: EV === VV
          }, VV)
        })
      }
      var TG;
      "superRank" === gV.kind && null !== iG.superRank && (AG = (0, KF.jsx)(QG.c, {
        ref: vV,
        className: dk()(qG, "StoreDetailView"),
        clearFoot: !0,
        children: (0, KF.jsx)(fL, {
          state: iG.superRank.state,
          daysLeft: iG.superRankDaysLeft,
          wearer: wG,
          mode: kG,
          giftName: gG,
          busy: YG,
          highlight: "superRank" === EV,
          purchaseError: mV,
          onBack: () => {
            wV(sL)
          },
          onChooseRecipient: () => {
            wV(sL), hV()
          },
          onAct: () => {
            tG("superRank")
          }
        })
      }));
      const cG = null === AG;
      if (cG && !SV && PV(!0), !cG && !SV) return AG;
      const pG = (0, KF.jsx)(UX.b, {
        selfName: dV ? KV.getPlayerName() : "",
        giftRecipient: XV,
        suggestionsVersion: null !== (GV = null === CV || void 0 === CV ? void 0 : CV.seq) && void 0 !== GV ? GV : 0,
        pulseSignal: cG ? TV : 0,
        focusedSignalRef: pV,
        disabled: YG || !dV,
        self: AV ? "menu" : "radio",
        onAskForName: hV
      });
      return (0, KF.jsxs)(KF.Fragment, {
        children: [AG, (0, KF.jsx)(QG.c, {
          className: qG,
          style: cG ? void 0 : NL,
          children: (0, KF.jsxs)("div", {
            ref: WV,
            className: "StoreScroller",
            onScroll: VV => {
              cG && (sV.current = VV.currentTarget.scrollTop)
            },
            children: [(jG || eV) && pG, !jG && !eV && cG && (0, KF.jsx)(hG.e, {
              children: (0, KF.jsx)("div", {
                className: dk()("StoreBarControls", {
                  StoreCompact: eG
                }),
                children: pG
              })
            }), CV && (0, KF.jsxs)(Mk.e, {
              level: 3,
              className: "StoreNotice StoreNoticeGiftSent",
              onClick: () => {
                UV(null)
              },
              children: [(0, KF.jsx)(oX.c, {
                showSignal: CV.seq
              }), AX.c, " ", fV("store:giftSent", {
                name: CV.name
              })]
            }, CV.seq), !CV && mV && (0, KF.jsx)("div", {
              className: "StoreNotice StoreNoticeError",
              children: fV(mV)
            }), MG && LG.claimFailed, (0, KF.jsx)(bM, {
              layout: iG,
              hidden: !cG,
              mountAtOnce: null !== xV.current,
              bundleGift: "gift" === kG ? {
                recipientName: gG,
                lookingUp: "pending" === XV.recipient.status,
                busy: YG,
                onNeedRecipient: hV,
                onSent: VV => {
                  (0, JV.reportAnalyticsClick)({
                    id: "store.purchase_done",
                    value: "gift:superGems"
                  }), OG({
                    name: VV,
                    cosmetics: XV.recipientCosmetics
                  })
                }
              } : null,
              superRankTotalDays: (0, AX.y)(GG),
              busy: YG,
              highlightItem: EV,
              onOpen: function(VV) {
                (0, JV.reportAnalyticsClick)({
                  id: "store.item_open",
                  value: VV
                }), wV((0, bF.e)(VV))
              },
              onAct: tG,
              onNeedRecipient: hV,
              dailyDropTile: MG && LG.tile,
              rankWearer: wG,
              portrait: RG,
              memberCoresShown: "self" === kG && qV,
              dealPackCount: null !== (FV = null === QV || void 0 === QV ? void 0 : QV.packs.length) && void 0 !== FV ? FV : 0,
              dealBanner: "self" === kG && null !== QV && (0, KF.jsx)(PL, {
                view: QV,
                highlight: EV,
                scrollSignal: rV,
                onScrolledIntoView: () => {
                  ZV(0)
                }
              })
            }), LG.reveal]
          })
        })]
      })
    }));
    var hL = FV(12767),
      QL = FV(5748),
      Vj = FV(3126),
      Gj = FV(5e3),
      Fj = FV(1878),
      kj = FV(5422),
      ij = FV(5675),
      lj = FV(5574);

    function fj(VV) {
      let {
        children: GV
      } = VV;
      const {
        t: FV
      } = (0, IV.D)();
      return (0, KF.jsxs)(ij.c, {
        className: "SocialMenuBox SocialMenuParty",
        children: [(0, KF.jsx)(lj.g, {
          label: (0, KF.jsxs)(KF.Fragment, {
            children: [(0, KF.jsx)(GF.e, {
              name: "user-group"
            }), " ", FV("socialBar:party")]
          })
        }), (0, KF.jsx)(kj.b, {}), GV]
      })
    }
    var Kj = FV(5564),
      yj = FV(5431),
      Ij = FV(5593),
      dj = FV(5668),
      Xj = FV(5617),
      Mj = FV(5457),
      Lj = FV(4245),
      jj = FV(3078),
      Rj = FV(3165),
      ej = FV(2703),
      gj = FV(5552),
      Yj = FV(5544),
      wj = FV(3230),
      oj = FV(1315);

    function Oj(VV) {
      Fk.c.removeFriendFromState(VV)
    }

    function tj(VV) {
      let {
        friends: GV,
        loading: FV,
        followsLeader: kV,
        showHiddenLocationWarning: iV
      } = VV;
      const {
        t: fV
      } = (0, IV.D)(), {
        userContext: KV
      } = (0, lV.e)();
      return (0, KF.jsxs)(ij.c, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [(0, KF.jsx)(lj.g, {
          label: (0, KF.jsxs)(KF.Fragment, {
            children: [(0, KF.jsx)(GF.e, {
              name: ej.e
            }), " ", fV("socialBar:friends")]
          }),
          meta: (0, KF.jsxs)(KF.Fragment, {
            children: [(0, KF.jsx)(lj.d, {
              count: GV.length
            }), GV.length >= (0, BF.b)(KV.getPlayerRanks()) && (0, KF.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: fV("socialBar:limitReached")
            })]
          })
        }), iV && (0, KF.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, KF.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, KF.jsx)(GF.e, {
              name: "info-circle"
            })
          }), (0, KF.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: fV("socialBar:locationIsHidden")
          })]
        }), FV && (0, KF.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, KF.jsx)(FF.c, {})
        }), !FV && 0 === GV.length && (0, KF.jsx)(dj.b, {
          icon: "user-plus",
          children: fV("socialBar:noFriends")
        }), !FV && GV.length > 0 && (0, KF.jsx)("div", {
          className: "PlayerRows",
          children: (0, KF.jsx)(iy.e, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [GV],
            observerRoot: "SocialMenu",
            rootMargin: "300% 0px 300% 0px",
            settleScrolls: !0,
            widenAfterPaint: !0,
            children: GV.map(((VV, FV) => (0, KF.jsx)(yj.g, {
              playerSocialPreview: VV,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: Oj,
              zIndex: GV.length - FV,
              children: (0, KF.jsx)(yj.d, {
                friend: VV,
                followsLeader: kV,
                analyticsSurface: "social_menu"
              })
            }, `${VV.name}_${VV.isError}`)))
          })
        })]
      })
    }
    var qj = FV(5530);

    function Aj(VV) {
      let {
        show: GV
      } = VV;
      return GV ? (0, KF.jsx)(Tj, {}) : null
    }

    function Tj() {
      const {
        t: VV
      } = (0, IV.D)(), {
        followsLeader: GV,
        partyInformation: FV
      } = (0, Vj.k)(), {
        loading: iV,
        friends: lV,
        requests: fV,
        invites: KV,
        sameNetwork: yV
      } = (0, Fk.j)(), {
        hideSocialLocationFrom: dV
      } = (0, LV.l)(["hideSocialLocationFrom"]), XV = oj.k && (0, BF.k)(dV), [MV, jV] = (0, kV.useState)(wj.j);
      (0, kV.useEffect)((() => {
        (0, wj.d)()
      }), []);
      const RV = (0, Gj.d)(),
        eV = fV.map((VV => VV.name)),
        {
          state: gV,
          recentRequesters: YV
        } = (0, Mj.g)(),
        wV = new Map([...("loaded" === gV.status ? gV.recentPlayers : []).map((VV => [VV.preview.name, VV])), ...YV.map((VV => [VV.name, VV]))]);
      return (0, KF.jsx)(QG.c, {
        children: (0, KF.jsx)("div", {
          className: "SocialMenu",
          ref: RV,
          children: (0, KF.jsxs)("div", {
            className: "SocialMenuColumns",
            children: [(0, KF.jsxs)("div", {
              className: "SocialMenuSide",
              children: [(0, KF.jsx)(fj, {
                children: !(0, qj.c)() && (0, KF.jsx)(Kj.e, {
                  title: VV("socialBar:inviteFriendsToParty"),
                  players: (0, Kj.i)(lV, FV),
                  areFriends: !0,
                  surface: "party_box",
                  shownBeforeMore: 3
                })
              }), (0, KF.jsxs)(ij.c, {
                className: "SocialMenuBox SocialMenuAddFriend",
                children: [(0, KF.jsx)(lj.g, {
                  label: (0, KF.jsxs)(KF.Fragment, {
                    children: [(0, KF.jsx)(GF.e, {
                      name: "user-plus"
                    }), " ", VV("socialBar:addFriend")]
                  })
                }), (0, KF.jsx)(Yj.c, {
                  analyticsValue: "social_menu"
                }), (0, KF.jsx)(gj.c, {
                  surface: "social_menu",
                  prefetchOnMount: !0
                })]
              }), KV.length > 0 && (0, KF.jsxs)(ij.c, {
                className: "SocialMenuBox SocialMenuInvites",
                children: [(0, KF.jsx)(lj.g, {
                  label: (0, KF.jsxs)(KF.Fragment, {
                    children: [(0, KF.jsx)(GF.e, {
                      name: "bell"
                    }), " ", VV("socialBar:invites")]
                  }),
                  meta: (0, KF.jsx)(lj.d, {
                    count: KV.length
                  })
                }), KV.map((GV => (0, KF.jsxs)("div", {
                  className: "SocialMenuInvite",
                  children: [(0, KF.jsx)("div", {
                    className: "SocialMenuInviteIcon",
                    children: (0, KF.jsx)(Lj.d, {
                      invite: GV
                    })
                  }), (0, KF.jsx)("div", {
                    className: "SocialMenuInviteText",
                    children: (0, KF.jsx)(Lj.e, {
                      invite: GV
                    })
                  }), (0, KF.jsx)(VF.h, {
                    className: "SocialMenuInviteJoin SmallTextLight",
                    onClick: () => {
                      (0, jj.e)(GV)
                    },
                    analyticsClick: (0, jj.h)(GV, !0, "social_menu"),
                    children: "playRequest" === GV.destination.kind ? VV("general:accept") : VV("general:join")
                  }), (0, KF.jsx)(Fj.i, {
                    tooltipInner: (0, KF.jsx)(KF.Fragment, {
                      children: VV("general:decline")
                    }),
                    delayShow: 0,
                    children: (0, KF.jsx)(VF.e, {
                      className: "SocialMenuInviteDecline",
                      padDefaultFocus: "invite" === (null === MV || void 0 === MV ? void 0 : MV.kind) && MV.inviteId === GV.id,
                      onClick: () => {
                        Fk.c.declineInvite(GV.id)
                      },
                      analyticsClick: (0, jj.h)(GV, !1, "social_menu"),
                      children: (0, KF.jsx)(GF.e, {
                        name: "xmark"
                      })
                    })
                  })]
                }, GV.id)))]
              }), (0, KF.jsxs)(ij.c, {
                className: "SocialMenuBox SocialMenuRequests",
                children: [(0, KF.jsx)(lj.g, {
                  label: (0, KF.jsxs)(KF.Fragment, {
                    children: [(0, KF.jsx)(GF.e, {
                      name: ej.h
                    }), " ", VV("socialBar:requests")]
                  }),
                  meta: (0, KF.jsxs)(KF.Fragment, {
                    children: [(0, KF.jsx)(lj.d, {
                      count: fV.length
                    }), fV.length === BF.n && (0, KF.jsx)("span", {
                      className: "SocialSectionTitleLimit",
                      children: VV("socialBar:limitReached")
                    })]
                  })
                }), iV && (0, KF.jsx)("div", {
                  className: "SocialMenuLoading",
                  children: (0, KF.jsx)(FF.c, {})
                }), !iV && 0 === fV.length && (0, KF.jsx)(dj.b, {
                  icon: "user-check",
                  children: VV("socialBar:noFriendRequests")
                }), !iV && fV.length > 0 && (0, KF.jsx)("div", {
                  className: "PlayerRows",
                  children: (0, KF.jsx)(iy.e, {
                    lazyLoadedClassName: "SocialMenuRequestsLazy",
                    observerRoot: "PlayerRows",
                    observerUpdateDeps: [fV],
                    children: fV.map(((GV, FV) => {
                      const kV = wV.get(GV.name);
                      return (0, KF.jsxs)(yj.g, {
                        playerSocialPreview: GV,
                        zIndex: fV.length - FV,
                        padDefaultFocus: (0, wj.g)(MV, GV.name, FV),
                        status: kV && (0, KF.jsx)(Xj.b, {
                          gameNameWithVariation: kV.gameNameWithVariation,
                          isPrivateLobby: kV.isPrivateLobby
                        }),
                        children: [(0, KF.jsx)(Fj.i, {
                          tooltipInner: (0, KF.jsx)(KF.Fragment, {
                            children: VV("general:accept")
                          }),
                          delayShow: 0,
                          children: (0, KF.jsx)(VF.d, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              jV((0, wj.f)(eV, FV)), (0, Rj.f)(GV.name, !0, {
                                source: "social_menu",
                                announceFriend: !1
                              })
                            },
                            analyticsClick: {
                              id: "social.accept_friend_request",
                              value: "social_menu"
                            },
                            children: (0, KF.jsx)(GF.e, {
                              name: "check"
                            })
                          })
                        }), (0, KF.jsx)(Fj.i, {
                          tooltipInner: (0, KF.jsx)(KF.Fragment, {
                            children: VV("general:decline")
                          }),
                          delayShow: 0,
                          children: (0, KF.jsx)(VF.e, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              jV((0, wj.f)(eV, FV)), (0, Rj.f)(GV.name, !1, {
                                source: "social_menu"
                              })
                            },
                            analyticsClick: {
                              id: "social.decline_friend_request",
                              value: "social_menu"
                            },
                            children: (0, KF.jsx)(GF.e, {
                              name: "xmark"
                            })
                          })
                        })]
                      }, `${GV.name}_${GV.isError}`)
                    }))
                  })
                })]
              }), (0, KF.jsx)(Xj.h, {}), oj.k && !iV && yV.length > 0 && (0, KF.jsxs)(ij.c, {
                className: "SocialMenuBox SocialMenuSameNetwork",
                children: [(0, KF.jsx)(lj.g, {
                  label: (0, KF.jsxs)(KF.Fragment, {
                    children: [(0, KF.jsx)(GF.e, {
                      name: "wifi"
                    }), " ", VV("socialBar:sameNetwork")]
                  }),
                  meta: (0, KF.jsx)(lj.d, {
                    count: yV.length
                  })
                }), (0, KF.jsx)(Ij.e, {
                  players: yV,
                  friends: lV,
                  followsLeader: GV
                })]
              })]
            }), (0, KF.jsx)("div", {
              className: "SocialMenuSide",
              children: (0, KF.jsx)(tj, {
                friends: lV,
                loading: iV,
                followsLeader: GV,
                showHiddenLocationWarning: XV
              })
            })]
          })
        })
      })
    }
    var cj = FV(5215),
      pj = FV(3235),
      aj = FV(5368),
      Bj = FV(2110);
    let mj = null,
      Dj = 0;
    var Cj = FV(39427),
      Uj = FV(1227),
      Jj = FV(5171);

    function Ej(VV) {
      let {
        count: GV,
        claiming: FV
      } = VV;
      const {
        t: kV
      } = (0, IV.D)();
      return 0 === GV ? null : (0, KF.jsx)(VF.h, {
        className: "SeasonPassClaimAllButton",
        loading: FV,
        onClick: () => {
          bf.b.claimAll().catch((VV => {
            console.error("Failed to claim all season pass rewards", VV)
          }))
        },
        children: kV("seasonPass:claimAll", {
          count: GV
        })
      })
    }

    function uj(VV) {
      let {
        view: GV,
        claiming: FV
      } = VV;
      const {
        t: kV
      } = (0, IV.D)(), {
        userContext: iV
      } = (0, lV.e)(), {
        config: fV,
        state: KV,
        tier: yV,
        xpIntoTier: dV,
        xpForNextTier: XV,
        placeholder: MV
      } = GV, LV = Date.now(), jV = (0, aj.s)(GV, LV), RV = yV >= fV.tierCount, eV = !MV && jV && !RV && XV > 0, gV = XV > 0 && !RV ? Math.min(100, dV / XV * 100) : 100, YV = (0, aj.h)(GV, LV);
      return (0, KF.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, KF.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, KF.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, KF.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: kV("seasonPass:titleSeason", {
                season: (0, KM.L)(kV, KV.seasonId)
              })
            }), (0, KF.jsx)(Fj.e, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, KF.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, KF.jsx)("li", {
                  children: kV("seasonPass:infoEarnXp", {
                    xp: Cj.d
                  })
                }), (0, KF.jsx)("li", {
                  children: kV("seasonPass:infoTiers", {
                    xp: fV.xpPerTier,
                    tiers: fV.tierCount
                  })
                }), (0, KF.jsx)("li", {
                  children: kV("seasonPass:infoTracks")
                }), (0, KF.jsx)("li", {
                  children: kV("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, KF.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, KF.jsx)(GF.e, {
              name: "hourglass"
            }), " ", jV ? kV("seasonPass:endsIn", {
              time: (0, Jj.c)((GV.endsAtMs - LV) / 6e4)
            }) : (0, KM.b)(GV.claimEndsAtMs, kV, LV)]
          })]
        }), (0, KF.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, KF.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, KF.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: kV("seasonPass:tier"),
              "aria-label": MV ? void 0 : `${kV("seasonPass:tier")} ${yV}`,
              children: !MV && yV
            }), (0, KF.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": MV ? void 0 : Math.round(gV),
              "aria-busy": MV,
              children: [(0, KF.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${gV}%`
                }
              }), (0, KF.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!MV && RV && kV("seasonPass:passComplete"), eV && kV("seasonPass:xpProgress", {
                  xp: dV,
                  xpForNextTier: XV
                })]
              })]
            }), eV && (0, KF.jsxs)(KF.Fragment, {
              children: [(0, KF.jsx)(GF.e, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, KF.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: yV + 1
              })]
            })]
          }), (0, KF.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [jV && !RV && YV && (0, KF.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, KF.jsx)(GF.e, {
                name: "angles-up"
              }), " ", kV("seasonPass:xpBoostActive", {
                multiplier: YV.multiplier,
                time: (0, Jj.c)(Math.ceil((YV.endsAtMs - LV) / 6e4))
              })]
            }), jV && !RV && !YV && (0, KF.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: kV("seasonPass:playToEarn")
            }), iV.type === Uj.d.ANONYMOUS && (0, KF.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: kV("seasonPass:logInToKeep")
            })]
          })]
        }), (0, KF.jsx)(Ej, {
          count: GV.claimable.length,
          claiming: FV
        })]
      })
    }
    var rj = FV(5232),
      Zj = FV(5064),
      Wj = FV(39434),
      vj = FV(39447),
      Sj = FV(39442);

    function Pj(VV) {
      let {
        view: GV
      } = VV;
      const {
        t: FV,
        selectedLanguage: iV
      } = (0, IV.D)(), {
        config: lV,
        state: fV
      } = GV, KV = lV.tierCount, yV = (0, aj.s)(GV) ? (0, cj.h)(lV, fV.xp, KV) : null, [dV, XV] = (0, kV.useState)(null), MV = (0, kV.useRef)(!0);
      if ((0, kV.useEffect)((() => (MV.current = !0, () => {
          MV.current = !1
        })), []), null === yV && null === dV) return null;
      return (0, KF.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, KF.jsx)(Fj.i, {
          tooltipInner: (0, KF.jsx)("div", {
            className: "CircleInfoTooltip",
            children: FV(fV.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, KF.jsx)(VF.h, {
            loading: null !== dV,
            onClick: () => {
              null !== yV && null === dV && (async VV => {
                const GV = (0, cj.e)(lV, {
                  tier: KV,
                  track: fV.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, Sj.c)(FV, iV.code, GV, KV, VV)) return;
                XV(VV);
                const kV = await (0, Sj.d)(KV, VV);
                MV.current && XV(null), null !== kV && Ai.i.showMessage({
                  translationKey: kV
                })
              })(yV)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${KV}:${yV}`
            },
            children: (0, KF.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [FV("seasonPass:unlockAll"), (0, KF.jsx)("span", {
                children: "\xb7"
              }), (0, KF.jsx)(ck.j, {
                amount: null !== yV && void 0 !== yV ? yV : dV
              })]
            })
          })
        })
      })
    }
    var Hj = FV(39455),
      nj = FV(39077),
      xj = FV(7204);
    const sj = {
      display: "none"
    };

    function Nj(VV) {
      const [GV, FV] = (0, kV.useState)({
        show: VV,
        key: 0,
        hiddenKeys: []
      });
      GV.show !== VV && FV(VV ? {
        ...GV,
        show: VV
      } : {
        show: VV,
        key: GV.key + 1,
        hiddenKeys: [...GV.hiddenKeys, GV.key]
      });
      const iV = GV.hiddenKeys.length > 0;
      return (0, kV.useEffect)((() => {
        if (iV) return (0, kd.d)((() => {
          FV((VV => ({
            ...VV,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: 2e3
        })
      }), [iV]), VV ? {
        keys: [...GV.hiddenKeys, GV.key],
        shownKey: GV.key
      } : {
        keys: GV.hiddenKeys,
        shownKey: null
      }
    }
    const zj = {
        left: 1,
        right: 1
      },
      bj = {
        left: 0,
        right: 0
      };

    function hj(VV) {
      var GV, FV;
      let {
        view: iV,
        claimingKeys: fV,
        hyperWaitingCount: KV,
        onClaim: yV,
        hidden: dV = !1
      } = VV;
      const {
        t: XV
      } = (0, IV.D)(), MV = (0, kV.useRef)(null), LV = (0, kV.useRef)(null);
      (0, yM.d)(LV);
      const {
        config: jV,
        tier: RV,
        xpIntoTier: eV,
        xpForNextTier: gV,
        state: YV
      } = iV, wV = (0, lV.e)().userContext.getOwnedCosmeticPacks(), oV = (0, aj.s)(iV), OV = (0, vj.i)(YV.hasHyperRank, oV), tV = (0, kV.useRef)(!1);
      (0, kV.useLayoutEffect)((() => {
        iV.placeholder || (tV.current = !1)
      }), [iV.placeholder]);
      const qV = null !== (GV = null === (FV = iV.claimable[0]) || void 0 === FV ? void 0 : FV.tier) && void 0 !== GV ? GV : Math.min(RV + 1, jV.tierCount),
        {
          drawn: AV,
          allDrawn: TV,
          show: cV,
          showAll: pV
        } = (0, xj.f)(jV.tierCount, Qj, dV),
        aV = (0, kV.useRef)(null);
      (0, kV.useLayoutEffect)((() => {
        const VV = MV.current;
        if (!tV.current) {
          const GV = VV.querySelector(`[data-tier="${qV}"]`).getBoundingClientRect(),
            FV = VV.getBoundingClientRect();
          VV.scrollLeft += GV.left - FV.left - .3 * VV.clientWidth, VV.scrollTop += GV.top - FV.top - .3 * VV.clientHeight, aV.current = {
            left: VV.scrollLeft,
            top: VV.scrollTop
          }
        }
        TV || cV((0, xj.d)(VV, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [qV, iV.placeholder]), (0, kV.useLayoutEffect)((() => {
        if (TV) return;
        const VV = MV.current;
        return (0, xj.e)(VV, (() => {
          cV((0, xj.d)(VV, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [TV, cV]), (0, nj.b)(MV, {
        onWheel: () => {
          tV.current = !0
        }
      });
      const BV = gV > 0 ? eV / gV : 1;
      return (0, KF.jsxs)("div", {
        className: dk()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !YV.hasHyperRank
        }),
        style: dV ? sj : void 0,
        children: [(0, KF.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, KF.jsxs)("div", {
            className: dk()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !YV.hasHyperRank || OV
            }),
            ref: LV,
            children: [(0, KF.jsx)(Zj.e, {
              track: "hyper",
              name: XV("seasonPass:hyperTrack"),
              locked: !YV.hasHyperRank
            }), (0, KF.jsx)(vj.b, {
              waitingCount: KV,
              hasHyperRank: YV.hasHyperRank,
              accruing: oV
            })]
          }), (0, KF.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, KF.jsx)(Zj.e, {
              track: "free",
              name: XV("seasonPass:freeTrack")
            })
          })]
        }), (0, KF.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: MV,
          onPointerDown: () => {
            tV.current = !0
          },
          onScroll: VV => {
            const GV = aV.current,
              {
                scrollLeft: FV,
                scrollTop: kV
              } = VV.currentTarget;
            TV || (null === GV || void 0 === GV ? void 0 : GV.left) === FV && GV.top === kV || pV()
          },
          children: (0, KF.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [jV.tiers.map((VV => {
              const GV = VV.tier,
                FV = function(VV, GV, FV) {
                  if (VV <= GV) return "reached";
                  return FV && VV === GV + 1 ? "earning" : "locked"
                }(GV, RV, oV),
                kV = "earning" === FV,
                lV = GV === jV.tierCount,
                KV = function(VV, GV, FV, kV, iV) {
                  const lV = Math.max(0, Math.min(1, iV));
                  if (VV < GV) return zj;
                  const fV = kV && GV < FV;
                  return VV === GV ? fV ? {
                    left: 1,
                    right: Math.min(1, 2 * lV)
                  } : zj : fV && VV === GV + 1 ? {
                    left: 0 === GV ? lV : Math.max(0, 2 * lV - 1),
                    right: 0
                  } : bj
                }(GV, RV, jV.tierCount, oV, BV);
              return (0, KF.jsx)(VR, {
                tierRewards: VV,
                final: lV,
                drawTiles: lV || GV >= AV.from && GV <= AV.to,
                nodeState: FV,
                roadFillLeft: KV.left,
                roadFillRight: KV.right,
                progress: kV ? BV : 0,
                freeState: iV.tileState({
                  tier: GV,
                  track: "free"
                }),
                hyperState: iV.tileState({
                  tier: GV,
                  track: "hyper"
                }),
                freeClaiming: fV.has((0, aj.w)({
                  tier: GV,
                  track: "free"
                })),
                hyperClaiming: fV.has((0, aj.w)({
                  tier: GV,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, KM.j)(jV, {
                  tier: GV,
                  track: "free"
                }, wV),
                hyperOwnedSuperGems: (0, KM.j)(jV, {
                  tier: GV,
                  track: "hyper"
                }, wV),
                hasHyperRank: YV.hasHyperRank,
                onClaim: yV
              }, GV)
            })), !iV.placeholder && (0, KF.jsx)(Pj, {
              view: iV
            })]
          })
        })]
      })
    }
    const Qj = 2;
    const VR = (0, kV.memo)((function(VV) {
      let {
        tierRewards: GV,
        final: FV,
        drawTiles: kV,
        nodeState: iV,
        roadFillLeft: lV,
        roadFillRight: fV,
        progress: KV,
        freeState: yV,
        hyperState: IV,
        freeClaiming: dV,
        hyperClaiming: XV,
        freeOwnedSuperGems: MV,
        hyperOwnedSuperGems: LV,
        hasHyperRank: jV,
        onClaim: RV
      } = VV;
      const {
        tier: eV
      } = GV;
      return (0, KF.jsxs)("div", {
        className: dk()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: FV
        }),
        "data-tier": eV,
        children: [(0, KF.jsx)(kR, {
          tier: eV,
          track: "hyper",
          reward: kV ? GV.hyper : null,
          tileState: IV,
          claiming: XV,
          ownedSuperGems: LV,
          hyperMark: FR(jV, IV),
          final: FV,
          onClaim: RV
        }), (0, KF.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, KF.jsx)(GR, {
            side: "left",
            fill: lV
          }), (0, KF.jsx)(GR, {
            side: "right",
            fill: fV
          }), (0, KF.jsx)(Hj.c, {
            tier: eV,
            state: iV,
            progress: KV
          })]
        }), (0, KF.jsx)(kR, {
          tier: eV,
          track: "free",
          reward: kV ? GV.free : null,
          tileState: yV,
          claiming: dV,
          ownedSuperGems: MV,
          hyperMark: null,
          final: FV,
          onClaim: RV
        })]
      })
    }));

    function GR(VV) {
      let {
        side: GV,
        fill: FV
      } = VV;
      return (0, KF.jsx)("span", {
        className: dk()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === GV,
          SeasonPassTrackRoadRight: "right" === GV,
          SeasonPassTrackRoadFilled: FV >= 1
        }),
        children: FV > 0 && FV < 1 && (0, KF.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": FV
          }
        })
      })
    }

    function FR(VV, GV) {
      return VV ? null : "claimed" === GV ? "bolt" : "padlock"
    }

    function kR(VV) {
      let {
        tier: GV,
        track: FV,
        reward: kV,
        tileState: iV,
        claiming: lV,
        ownedSuperGems: fV,
        hyperMark: KV,
        final: yV,
        onClaim: dV
      } = VV;
      const {
        t: XV
      } = (0, IV.D)();
      return kV ? (0, KF.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${FV}`,
        children: (0, KF.jsx)(rj.h, {
          reward: kV,
          tileState: iV,
          track: FV,
          size: "large",
          onClaim: () => {
            dV({
              tier: GV,
              track: FV
            })
          },
          claiming: lV,
          hyperMark: KV,
          ownedSuperGems: fV,
          onPreview: () => {
            (0, Wj.m)(kV, {
              tier: GV,
              track: FV
            })
          },
          children: yV && (0, KF.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: XV("seasonPass:finalReward")
          })
        })
      }) : (0, KF.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${FV}`
      })
    }
    var iR = FV(5385),
      lR = (FV(39460), FV(7168)),
      fR = FV(5029);

    function KR(VV, GV) {
      return null === VV ? {
        name: GV("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : yR(VV)
    }

    function yR(VV) {
      var GV;
      return {
        name: null !== (GV = gX.b[VV].displayName) && void 0 !== GV ? GV : VV,
        previewUrl: (0, fR.d)(VV)
      }
    }

    function IR(VV) {
      let {
        className: GV,
        onBeforeOpen: FV
      } = VV;
      const {
        t: kV
      } = (0, IV.D)();
      return (0, QF.usePurchasesAllowed)() ? (0, KF.jsxs)(VF.h, {
        className: GV,
        onClick: () => {
          null === FV || void 0 === FV || FV(), (0, bF.p)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, KF.jsx)(GF.e, {
          name: "gift"
        }), " ", kV("store:sendGift")]
      }) : null
    }

    function dR(VV, GV, FV) {
      let kV = null;
      return null !== FV && (kV = FV.unlocked[GV] ? 0 : VV.superGems - FV.superGems), {
        pack: VV.pack,
        earnedBy: (0, KF.jsx)(ck.j, {
          amount: VV.superGems
        }),
        toGo: kV
      }
    }

    function XR(VV, GV) {
      (0, Wj.i)((0, KF.jsx)(MR, {
        prize: VV,
        accruing: GV
      }))
    }

    function MR(VV) {
      let {
        prize: {
          pack: GV,
          earnedBy: FV,
          toGo: iV,
          topPlaces: lV
        },
        accruing: fV
      } = VV;
      const {
        t: KV
      } = (0, IV.D)(), yV = KR(GV, KV), dV = (0, kV.useMemo)((() => null === GV ? null : (0, KM.k)(GV)), [GV]), XV = function(VV, GV, FV) {
        if (null === GV) return null;
        if (0 === GV) return VV("seasonPass:giftingUnlocked");
        return FV ? VV("seasonPass:giftingPreviewLocked", {
          superGems: GV.toLocaleString()
        }) : VV("seasonPass:seasonOver")
      }(KV, iV, fV);
      return (0, KF.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, KF.jsx)(EL.d, {
          children: yV.name
        }), (0, KF.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, KF.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: FV
          }), (0, KF.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, KF.jsx)(GF.e, {
              name: "gift"
            }), KV("seasonPass:giftingTab")]
          })]
        }), (0, KF.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== dV && (0, KF.jsx)(Wj.b, {
            outfit: dV
          }), null === dV && (0, KF.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, KF.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== yV.previewUrl && (0, KF.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: yV.previewUrl,
                alt: "",
                draggable: !1
              }), null === yV.previewUrl && (0, KF.jsx)(GF.e, {
                name: "crown"
              })]
            })
          })]
        }), null === GV && (0, KF.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: KV("seasonPass:giftingUltraCharacterText")
        }), null !== GV && void 0 !== lV && (0, KF.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, KF.jsx)(MM.c, {
            tier: gX.b[GV].tier
          }), KV("seasonPass:giftingTopPrizeText", {
            places: lV
          })]
        }), null !== XV && (0, KF.jsxs)("div", {
          className: dk()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === iV
          }),
          children: [(0, KF.jsx)(GF.e, {
            name: 0 === iV ? "check" : "lock"
          }), XV]
        }), 0 !== iV && fV && (0, KF.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, KF.jsx)(IR, {
            onBeforeOpen: Wj.f
          })
        })]
      })
    }
    var LR = FV(5356);

    function jR(VV) {
      let {
        config: GV,
        own: FV,
        accruing: kV
      } = VV;
      const {
        t: iV
      } = (0, IV.D)(), lV = (0, QF.usePurchasesAllowed)(), fV = (0, LR.g)(kV && lV);
      return (0, KF.jsxs)(Mk.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, KF.jsxs)("div", {
          children: [(0, KF.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, KF.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: iV("seasonPass:giftingExplainerTitle")
            }), (0, KF.jsx)(Fj.e, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, KF.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, KF.jsx)("li", {
                  children: iV("seasonPass:giftingUltraCharacterText")
                }), (0, KF.jsx)("li", {
                  children: iV("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, KF.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: iV("seasonPass:giftingExplainerText")
          })]
        }), (0, KF.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [GV.tiers.map(((VV, GV) => (0, KF.jsx)(RR, {
            prize: dR(VV, GV, FV),
            accruing: kV
          }, VV.pack))), (0, KF.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), GV.topPacks.map(((VV, GV) => {
            let {
              pack: lV,
              places: fV
            } = VV;
            return (0, KF.jsx)(RR, {
              prize: {
                pack: lV,
                earnedBy: iV("seasonPass:giftingTopPlaces", {
                  places: fV
                }),
                toGo: null !== FV && void 0 !== FV && FV.topPacksOwned[GV] ? 0 : null,
                topPlaces: fV
              },
              accruing: kV
            }, lV)
          })), (0, KF.jsx)(RR, {
            prize: {
              pack: null,
              earnedBy: iV("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: kV
          })]
        }), kV && (0, KF.jsx)(IR, {
          className: "SeasonGiftingExplainerCta"
        }), fV && (0, KF.jsx)(LR.e, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function RR(VV) {
      let {
        prize: GV,
        accruing: FV
      } = VV;
      const {
        t: kV
      } = (0, IV.D)(), iV = KR(GV.pack, kV);
      return (0, KF.jsxs)("button", {
        type: "button",
        className: dk()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === GV.pack
        }),
        onClick: () => {
          XR(GV, FV)
        },
        children: [(0, KF.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== iV.previewUrl && (0, KF.jsx)("img", {
            src: iV.previewUrl,
            alt: "",
            draggable: !1
          }), null === iV.previewUrl && (0, KF.jsx)(GF.e, {
            name: "crown"
          })]
        }), (0, KF.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: iV.name
        }), (0, KF.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: GV.earnedBy
        })]
      })
    }
    FV(39469);
    var eR = FV(7175),
      gR = FV(5208),
      YR = FV(4969);

    function wR(VV) {
      var GV, FV;
      let {
        leaderboard: kV,
        config: iV,
        accruing: fV
      } = VV;
      const {
        t: KV
      } = (0, IV.D)(), yV = (0, lR.g)(kV), dV = (0, fR.d)((0, eR.e)(iV).pack), {
        userContext: XV
      } = (0, lV.e)(), MV = (0, eR.h)(iV.tiers, kV.own.superGems, XV.playerHasRank("developer"), !0 === kV.totalsForAll) ? kV.own.superGems : null, LV = iV.tiers.length, jV = void 0 !== kV.around && kV.around.length > 0 ? kV.around : null, RV = null !== jV && jV[0].rank > (null !== (GV = null === (FV = kV.entries.at(-1)) || void 0 === FV ? void 0 : FV.rank) && void 0 !== GV ? GV : 0) + 1;
      return (0, KF.jsxs)(Mk.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, KF.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: KV("seasonPass:giftingLeaderboard")
        }), 0 === kV.entries.length && (0, KF.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: KV("seasonPass:giftingEmpty")
        }), kV.entries.length > 0 && (0, KF.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: kV.entries.map((VV => (0, KF.jsx)(oR, {
            entry: VV,
            totalsForAll: !0 === kV.totalsForAll,
            config: iV,
            accruing: fV,
            topPackUrl: dV,
            lastTier: LV
          }, VV.player.name)))
        }), null !== jV && (0, KF.jsxs)("div", {
          className: dk()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === kV.totalsForAll
          }),
          children: [RV && (0, KF.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, KF.jsx)(GF.e, {
              name: "ellipsis"
            })
          }), (0, KF.jsx)("ol", {
            className: dk()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !RV
            }),
            role: "list",
            children: jV.map((VV => (0, KF.jsx)(oR, {
              entry: VV,
              totalsForAll: !0 === kV.totalsForAll,
              config: iV,
              accruing: fV,
              topPackUrl: dV,
              lastTier: LV
            }, VV.player.name)))
          })]
        }), null === jV && null !== yV && (0, KF.jsxs)("div", {
          className: dk()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === kV.totalsForAll
          }),
          children: ["number" === typeof yV && (0, KF.jsxs)(KF.Fragment, {
            children: [(0, KF.jsx)("span", {
              className: "SeasonGiftingRank",
              children: yV.toLocaleString()
            }), (0, KF.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: KV("seasonPass:giftingYou")
            })]
          }), "unnumbered" === yV && (0, KF.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: KV("seasonPass:giftingYou")
          }), "unranked" === yV && (0, KF.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: KV("seasonPass:giftingNotRanked", {
              places: gR.c.toLocaleString()
            })
          }), (0, KF.jsx)(qR, {
            superGems: MV,
            lastTier: LV
          })]
        })]
      })
    }

    function oR(VV) {
      let {
        entry: GV,
        totalsForAll: FV,
        config: kV,
        accruing: iV,
        topPackUrl: lV,
        lastTier: fV
      } = VV;
      const {
        t: KV
      } = (0, IV.D)();
      return (0, KF.jsxs)("li", {
        className: dk()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: GV.isOwn,
          SeasonGiftingRowTop: null !== GV.topPlace
        }),
        children: [(0, KF.jsx)("span", {
          className: "SeasonGiftingRank",
          children: GV.rank.toLocaleString()
        }), (0, KF.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, KF.jsx)(YR.f, {
            playerSocialPreview: {
              ...GV.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), FV && (0, KF.jsx)(tR, {
          topPlace: GV.topPlace,
          config: kV,
          accruing: iV
        }), !FV && (0, KF.jsxs)(KF.Fragment, {
          children: [1 === GV.topPlace && (0, KF.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: KV("seasonPass:giftingWinsCharacter"),
            "aria-label": KV("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, KF.jsx)(GF.e, {
              name: "crown"
            })
          }), null !== GV.topPlace && null !== lV && (0, KF.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: lV,
            alt: KV("seasonPass:giftingWinsCape"),
            title: KV("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, KF.jsx)(qR, {
          superGems: GV.superGems,
          lastTier: fV
        })]
      })
    }
    const OR = {
      seasonGifting1GiftBot: "robot"
    };

    function tR(VV) {
      let {
        topPlace: GV,
        config: FV,
        accruing: kV
      } = VV;
      const {
        t: iV
      } = (0, IV.D)(), fV = (0, lV.e)().userContext.getOwnedCosmeticPacks();
      if (null === GV) return null;
      const KV = [];
      1 === GV && KV.push({
        key: "ultra",
        name: iV("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: iV("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const yV = [...FV.topPacks].sort(((VV, GV) => VV.places - GV.places));
      for (const {
          pack: lV,
          places: IV
        }
        of yV)
        if (GV <= IV) {
          var dV;
          const VV = yR(lV);
          KV.push({
            key: lV,
            name: VV.name,
            previewUrl: VV.previewUrl,
            icon: null !== (dV = OR[lV]) && void 0 !== dV ? dV : null,
            prize: {
              pack: lV,
              earnedBy: iV("seasonPass:giftingTopPlaces", {
                places: IV
              }),
              toGo: fV.includes(lV) ? 0 : null,
              topPlaces: IV
            }
          })
        } return (0, KF.jsx)(KF.Fragment, {
        children: KV.map((VV => {
          let {
            key: GV,
            name: FV,
            previewUrl: iV,
            icon: lV,
            prize: fV
          } = VV;
          return (0, KF.jsxs)("button", {
            type: "button",
            className: dk()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === lV
            }),
            title: FV,
            "aria-label": FV,
            onClick: () => {
              XR(fV, kV)
            },
            children: [null !== lV && (0, KF.jsx)(GF.e, {
              name: lV
            }), null === lV && null !== iV && (0, KF.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: iV,
              alt: "",
              draggable: !1
            })]
          }, GV)
        }))
      })
    }

    function qR(VV) {
      let {
        superGems: GV,
        lastTier: FV
      } = VV;
      const {
        t: kV
      } = (0, IV.D)();
      return null === GV ? (0, KF.jsx)(Fj.e, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: kV("seasonPass:giftingTotalsHidden", {
          tier: FV
        })
      }) : (0, KF.jsx)(ck.j, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: GV
      })
    }

    function AR(VV) {
      var GV, FV;
      let {
        config: iV,
        own: lV,
        accruing: fV
      } = VV;
      const {
        t: KV
      } = (0, IV.D)(), yV = null !== (GV = null === lV || void 0 === lV ? void 0 : lV.superGems) && void 0 !== GV ? GV : 0, dV = null !== (FV = null === lV || void 0 === lV ? void 0 : lV.unlocked) && void 0 !== FV ? FV : [], XV = iV.tiers[iV.tiers.length - 1], MV = null !== lV && dV.every(Boolean), LV = Math.min((0, eR.c)(iV.tiers, yV), iV.tiers.length - 1);
      return (0, KF.jsxs)(Mk.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, KF.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, KF.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: KV("seasonPass:giftingYourGifts")
          }), MV && fV && (0, KF.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: KV("seasonPass:giftingAllUnlocked")
          }), !fV && (0, KF.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: KV("seasonPass:seasonOver")
          })]
        }), null !== lV && (0, KF.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": KV("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": XV.superGems,
          "aria-valuenow": Math.min(yV, XV.superGems),
          "aria-valuetext": KV("seasonPass:giftingTotalA11y", {
            superGems: yV.toLocaleString()
          })
        }), (0, KF.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: iV.tiers.map(((VV, GV) => {
            const FV = yR(VV.pack),
              IV = (0, lR.e)(iV.tiers, GV, yV);
            return (0, KF.jsxs)(kV.Fragment, {
              children: [(0, KF.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, KF.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * IV + "%"
                  }
                }), null !== lV && GV === LV && (0, KF.jsx)(Mk.e, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": IV
                  },
                  children: (0, KF.jsx)(ck.j, {
                    amount: yV
                  })
                })]
              }), (0, KF.jsxs)("button", {
                type: "button",
                className: dk()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: dV[GV]
                }),
                onClick: () => {
                  XR(dR(VV, GV, lV), fV)
                },
                children: [(0, KF.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, KF.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: KV("seasonPass:previewTier", {
                      tier: GV + 1
                    })
                  }), null !== FV.previewUrl && (0, KF.jsx)("img", {
                    src: FV.previewUrl,
                    alt: "",
                    draggable: !1
                  }), dV[GV] && (0, KF.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: KV("seasonPass:giftingUnlocked"),
                    children: (0, KF.jsx)(GF.e, {
                      name: "check"
                    })
                  })]
                }), (0, KF.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: FV.name
                }), (0, KF.jsx)(ck.j, {
                  className: "SeasonGiftingRoadAmount",
                  amount: VV.superGems
                })]
              })]
            }, VV.pack)
          }))
        })]
      })
    }

    function TR(VV) {
      let {
        message: GV,
        onRetry: FV
      } = VV;
      const {
        t: kV
      } = (0, IV.D)();
      return (0, KF.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, KF.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: GV
        }), (0, KF.jsx)(VF.d, {
          className: "SeasonPassScreenRetry",
          onClick: FV,
          children: kV("seasonPass:retry")
        })]
      })
    }
    var cR = FV(7178);

    function pR(VV) {
      let {
        seasonId: GV,
        config: FV,
        accruing: kV
      } = VV;
      const {
        t: iV
      } = (0, IV.D)(), {
        state: fV,
        retry: KV
      } = (0, cR.c)(GV, !0), yV = (0, lV.e)().userContext.getOwnedCosmeticPacks(), dV = "loaded" === fV.status ? {
        superGems: fV.leaderboard.own.superGems,
        unlocked: (0, lR.i)(FV.tiers, fV.leaderboard.own.superGems, yV),
        topPacksOwned: FV.topPacks.map((VV => {
          let {
            pack: GV
          } = VV;
          return yV.includes(GV)
        }))
      } : null;
      return (0, KF.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, KF.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === fV.status && (0, KF.jsxs)(KF.Fragment, {
            children: [(0, KF.jsx)(AR, {
              config: FV,
              own: null,
              accruing: kV
            }), (0, KF.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, KF.jsx)(FF.c, {})
            })]
          }), "error" === fV.status && (0, KF.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, KF.jsx)(TR, {
              message: iV("seasonPass:errorLoadGifting"),
              onRetry: KV
            })
          }), "loaded" === fV.status && null !== dV && (0, KF.jsxs)(KF.Fragment, {
            children: [(0, KF.jsx)(AR, {
              config: FV,
              own: dV,
              accruing: kV
            }), (0, KF.jsx)(wR, {
              leaderboard: fV.leaderboard,
              config: FV,
              accruing: kV
            })]
          })]
        }), (0, KF.jsx)(jR, {
          config: FV,
          own: dV,
          accruing: kV
        })]
      })
    }
    var aR = FV(10465);

    function BR(VV) {
      let {
        show: GV
      } = VV;
      const {
        keys: FV,
        shownKey: kV
      } = Nj(GV);
      return (0, KF.jsx)(KF.Fragment, {
        children: FV.map((VV => (0, KF.jsx)(mR, {
          show: VV === kV
        }, VV)))
      })
    }

    function mR(VV) {
      let {
        show: GV
      } = VV;
      const {
        t: FV
      } = (0, IV.D)(), iV = (0, bf.d)();
      (0, kV.useEffect)((() => GV ? Wj.f : void 0), [GV]);
      const [fV, KV] = (0, pj.f)(GV, (VV => {
        (0, JV.reportAnalyticsClick)({
          id: "season_pass.open",
          value: VV
        })
      })), {
        userContext: yV
      } = (0, lV.e)(), dV = "loaded" === iV.status ? iV.view : "noSeason" === iV.status ? null : function(VV) {
        var GV;
        let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const kV = (0, jM.u)(FV),
          iV = (0, Bj.i)(kV);
        if (null === iV) return null;
        if ((null === (GV = mj) || void 0 === GV ? void 0 : GV.config) !== iV || mj.state.hasHyperRank !== VV || Dj !== (0, jM.e)()) {
          Dj = (0, jM.e)();
          const GV = {
            seasonId: iV.seasonId,
            seasonNumber: iV.seasonNumber,
            xp: 0,
            endsInMs: iV.endsAtMs - kV,
            claimEndsInMs: iV.endsAtMs + iV.claimGraceMs - kV,
            hasHyperRank: VV,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          mj = {
            ...(0, aj.f)(iV, GV, FV),
            claimable: [],
            placeholder: !0
          }
        }
        return mj
      }(yV.getPlayerRanks().includes("hyper"));
      return (0, KF.jsxs)(QG.c, {
        className: "SeasonPassScreen",
        style: GV ? void 0 : sj,
        bleed: !0,
        children: [null === dV && "loading" === iV.status && (0, KF.jsx)(FF.c, {}), null === dV && "error" === iV.status && (0, KF.jsx)(DR, {}), "noSeason" === iV.status && (0, KF.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, KF.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, KM.f)(FV)
          })
        }), null !== dV && (0, KF.jsx)(UR, {
          show: GV,
          view: dV,
          claimingKeys: "loaded" === iV.status ? iV.claimingKeys : CR,
          loadFailed: "error" === iV.status,
          tab: fV,
          onTabChange: KV
        })]
      })
    }

    function DR() {
      const {
        t: VV
      } = (0, IV.D)();
      return (0, KF.jsx)(TR, {
        message: VV("seasonPass:errorLoad"),
        onRetry: () => {
          bf.b.retry()
        }
      })
    }
    const CR = new Set;

    function UR(VV) {
      let {
        show: GV,
        view: FV,
        claimingKeys: iV,
        loadFailed: lV,
        tab: fV,
        onTabChange: KV
      } = VV;
      const {
        t: yV
      } = (0, IV.D)(), dV = FV.config.gifting, XV = null !== dV && "gifting" === fV, MV = FV.config.tiers.filter((VV => "needsHyper" === FV.tileState({
        tier: VV.tier,
        track: "hyper"
      }))).length, LV = iV.size > 0, jV = (0, iR.A)(), RV = (0, kV.useRef)({
        view: FV,
        itemsEnabled: jV
      });
      RV.current = {
        view: FV,
        itemsEnabled: jV
      };
      const eV = (0, kV.useCallback)((VV => {
          const {
            view: GV,
            itemsEnabled: FV
          } = RV.current, kV = (0, cj.e)(GV.config, VV);
          null !== kV && (0, aj.v)(kV, GV, FV) ? (0, Wj.m)(kV, VV) : function(VV) {
            bf.b.claim(VV).catch((VV => {
              console.error("Failed to claim season pass reward", VV)
            }))
          }(VV)
        }), []),
        {
          body: gV,
          pageTabs: YV
        } = (0, kV.useContext)(hG.h);
      (0, aR.e)(gV, GV && null !== dV && YV, (VV => {
        KV(1 === VV ? "gifting" : "pass")
      }));
      const {
        keys: wV,
        shownKey: oV
      } = Nj(!XV && !lV);
      return (0, KF.jsxs)("div", {
        className: dk()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: XV,
          SeasonPassScreenPlaceholder: FV.placeholder
        }),
        children: [(0, KF.jsx)(uj, {
          view: FV,
          claiming: LV
        }), GV && null !== dV && !YV && (0, KF.jsx)(Md.d, {
          tabs: [{
            value: "pass",
            icon: "ticket-perforated",
            label: yV("seasonPass:passTab")
          }, {
            value: "gifting",
            icon: "gift",
            label: yV("seasonPass:giftingTab")
          }],
          value: fV,
          ariaLabel: yV("seasonPass:title"),
          onChange: KV,
          swipeable: !0
        }), XV && (0, KF.jsx)(pR, {
          seasonId: FV.state.seasonId,
          config: dV,
          accruing: (0, aj.s)(FV)
        }, FV.state.seasonId), !XV && lV && (0, KF.jsx)(DR, {}), wV.map((VV => {
          const lV = !GV || VV !== oV;
          return (0, KF.jsxs)(kV.Fragment, {
            children: [(0, KF.jsx)(hj, {
              view: FV,
              claimingKeys: iV,
              hyperWaitingCount: MV,
              onClaim: eV,
              hidden: lV
            }), (0, KF.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: lV ? sj : void 0,
              children: [(0, KF.jsx)(Ej, {
                count: FV.claimable.length,
                claiming: LV
              }), (0, KF.jsx)(vj.b, {
                waitingCount: MV,
                hasHyperRank: FV.state.hasHyperRank,
                accruing: (0, aj.s)(FV)
              })]
            })]
          }, VV)
        }))]
      })
    }
    var JR = FV(4709);

    function ER() {
      return (0, KF.jsx)(JR.d, {
        source: "menuWallet",
        className: "MenuBarWallet"
      })
    }
    var uR = FV(1661);

    function rR(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return FV => (0, KF.jsxs)(KF.Fragment, {
        children: [(0, KF.jsx)("span", {
          className: FV,
          children: VV
        }), GV]
      })
    }

    function ZR(VV) {
      return (0, RV.q)((0, RV.F)(VV))
    }

    function WR() {
      const {
        t: VV
      } = (0, IV.D)(), {
        gameState: GV
      } = (0, LV.l)(["gameState"]), FV = (0, bf.e)(), kV = sd(), iV = !!(0, KV.l)("canCustomiseChar"), lV = (0, bd.d)(), fV = "inGame" === GV, dV = VV => () => {
        jV.f.openPage(VV)
      }, XV = [{
        key: ZR(gV.j.SETTINGS),
        page: gV.j.SETTINGS,
        seasonPassTab: null,
        icon: "gear",
        title: VV("general:settings"),
        name: rR(VV("general:settings")),
        open: dV(gV.j.SETTINGS),
        Shown: null
      }];
      if (fV && !iV || XV.push({
          key: ZR(gV.j.CUSTOMISATION),
          page: gV.j.CUSTOMISATION,
          seasonPassTab: null,
          icon: "shirt",
          title: VV("general:customize"),
          name: rR(VV("general:customize")),
          open: dV(gV.j.CUSTOMISATION),
          Shown: null
        }), yV.featureFlags.useSocialFeatures && XV.push({
          key: ZR(gV.j.SOCIAL),
          page: gV.j.SOCIAL,
          seasonPassTab: null,
          icon: "user-group",
          title: VV("socialBar:social"),
          name: rR(VV("socialBar:social"), (0, KF.jsx)(MX.d, {})),
          open: () => {
            (0, JV.reportAnalyticsClick)({
              id: "social.open_menu",
              value: "menu_tab"
            }), jV.f.openPage(gV.j.SOCIAL)
          },
          Shown: null
        }), FV) {
        const GV = null !== FV.gifting;
        XV.push({
          key: ZR(gV.j.SEASON_PASS),
          page: gV.j.SEASON_PASS,
          seasonPassTab: GV ? "pass" : null,
          icon: "ticket-perforated",
          title: VV("seasonPass:title"),
          name: rR(VV("seasonPass:title")),
          open: () => {
            (0, pj.b)("menuTab")
          },
          Shown: null
        }), GV && XV.push({
          key: `${ZR(gV.j.SEASON_PASS)}_gifting`,
          page: gV.j.SEASON_PASS,
          seasonPassTab: "gifting",
          icon: "gift",
          title: VV("seasonPass:giftingTab"),
          name: rR(VV("seasonPass:giftingTab")),
          open: () => {
            (0, pj.b)("menuTab", "gifting")
          },
          Shown: null
        })
      }
      if (od) {
        const {
          Label: VV,
          Shown: GV
        } = od;
        XV.push({
          key: ZR(gV.C),
          page: gV.C,
          seasonPassTab: null,
          icon: "trophy",
          title: null,
          name: GV => (0, KF.jsx)(VV, {
            nameClassName: GV
          }),
          open: dV(gV.C),
          Shown: GV
        })
      }
      return kV.shown && XV.push({
        key: ZR(gV.j.COSMETIC_SHOP),
        page: gV.j.COSMETIC_SHOP,
        seasonPassTab: null,
        icon: "store",
        title: VV("store:title"),
        name: rR(VV("store:title"), (0, KF.jsx)(Nd, {
          badge: kV.badge
        })),
        open: dV(gV.j.COSMETIC_SHOP),
        Shown: null
      }), lV && XV.push({
        key: ZR(gV.j.LOBBY_LEADERBOARD),
        page: gV.j.LOBBY_LEADERBOARD,
        seasonPassTab: null,
        icon: zd.k.icon,
        title: VV("general:lobby"),
        name: rR(VV("general:lobby")),
        open: zd.k.open,
        Shown: null
      }), XV
    }

    function vR(VV) {
      let {
        entry: GV,
        children: FV
      } = VV;
      const {
        Shown: kV
      } = GV;
      return null === kV ? (0, KF.jsx)(KF.Fragment, {
        children: FV
      }) : (0, KF.jsx)(kV, {
        children: FV
      })
    }

    function SR(VV, GV, FV) {
      return VV.page === GV && (null === VV.seasonPassTab || VV.seasonPassTab === FV)
    }
    var PR = FV(1463);
    const HR = ["full", "named", "compact", "icons"];

    function nR(VV) {
      var GV;
      let {
        entry: FV,
        open: kV,
        joined: iV,
        inGame: lV
      } = VV;
      const fV = {
          ...lV ? {
            role: "button"
          } : (0, VF.ib)({
            focusOnClick: !1
          }),
          ...uR.h
        },
        KV = (0, OI.i)((VV => {
          (0, VF.cb)(VV.currentTarget), kV || FV.open()
        }), "pointerup");
      return (0, KF.jsxs)("div", {
        ...fV,
        ...(0, JV.getAnalyticsClickAttributes)({
          id: "menu.page_tab",
          value: FV.key
        }, kV),
        onPointerDown: VV => {
          fV.onPointerDown(VV), KV.onPointerDown(VV)
        },
        onPointerUp: VV => {
          fV.onPointerUp(VV), KV.onPointerUp(VV)
        },
        onClick: KV.onClick,
        title: null !== (GV = FV.title) && void 0 !== GV ? GV : void 0,
        "aria-current": kV ? "page" : void 0,
        "data-pad-tab": !0,
        "data-pad-selected": kV ? "true" : void 0,
        className: dk()("MenuPageTab", {
          MenuPageTabOpen: kV,
          MenuPageTabJoined: iV
        }),
        children: [(0, KF.jsx)(GF.e, {
          name: FV.icon,
          fixedWidth: !0
        }), FV.name("MenuPageTabName")]
      })
    }

    function xR(VV) {
      let {
        page: GV
      } = VV;
      const {
        t: FV
      } = (0, IV.D)(), {
        gameState: iV
      } = (0, LV.l)(["gameState"]), lV = WR(), fV = (0, pj.h)(), [KV, yV] = (0, kV.useState)(null), [dV, XV] = (0, kV.useState)(null);
      ! function(VV, GV) {
        (0, kV.useLayoutEffect)((() => {
          if (!VV || !GV) return;
          const FV = VV.parentElement,
            kV = () => GV.offsetWidth <= VV.clientWidth + 1,
            iV = new ResizeObserver((() => {
              var VV;
              if ((0, PR.v)(window.innerWidth, window.innerHeight)) return void(FV.dataset.pageTabs = "dropdown");
              let GV = HR.indexOf(null !== (VV = FV.dataset.pageTabs) && void 0 !== VV ? VV : "");
              if (-1 === GV && (GV = void 0 === FV.dataset.pageTabs ? 0 : HR.length - 1, FV.dataset.pageTabs = HR[GV]), kV()) {
                for (; GV > 0; GV--)
                  if (FV.dataset.pageTabs = HR[GV - 1], !kV()) return void(FV.dataset.pageTabs = HR[GV])
              } else {
                for (GV++; GV < HR.length; GV++)
                  if (FV.dataset.pageTabs = HR[GV], kV()) return;
                FV.dataset.pageTabs = "dropdown"
              }
            }));
          iV.observe(FV), iV.observe(VV), iV.observe(GV);
          for (const GV of FV.children)
            if (GV !== VV) {
              iV.observe(GV);
              for (const VV of GV.children) iV.observe(VV)
            } return () => {
            iV.disconnect(), delete FV.dataset.pageTabs
          }
        }), [VV, GV])
      }(KV, dV);
      const MV = "inGame" === iV;
      return (0, KF.jsx)("div", {
        ref: yV,
        className: "MenuPageTabs",
        children: (0, KF.jsx)("div", {
          ref: XV,
          className: "MenuPageTabsRow",
          role: "group",
          "aria-label": FV("settingsMenu:menuPages"),
          "data-pad-tabs": "1",
          children: lV.map(((VV, FV) => (0, KF.jsx)(vR, {
            entry: VV,
            children: (0, KF.jsx)(nR, {
              entry: VV,
              open: SR(VV, GV, fV),
              joined: FV > 0 && lV[FV - 1].page === VV.page,
              inGame: MV
            })
          }, VV.key)))
        })
      })
    }
    var sR = FV(2208);

    function NR(VV) {
      let {
        entryKey: GV,
        onCount: FV
      } = VV;
      return (0, kV.useEffect)((() => (FV(GV, 1), () => {
        FV(GV, -1)
      })), [GV, FV]), null
    }

    function zR(VV) {
      let {
        entry: GV,
        onTouchPick: FV
      } = VV;
      const kV = (0, OI.i)((() => {
        FV(GV)
      }), "pointerup");
      return (0, KF.jsxs)("div", {
        ...uR.h,
        onPointerDown: VV => {
          uR.h.onPointerDown(VV), kV.onPointerDown(VV)
        },
        onPointerUp: VV => {
          uR.h.onPointerUp(VV), kV.onPointerUp(VV)
        },
        className: "MenuPageTabsDropdownRow",
        children: [(0, KF.jsx)(GF.e, {
          name: GV.icon,
          fixedWidth: !0
        }), GV.name("MenuPageTabsDropdownRowName")]
      })
    }

    function bR(VV) {
      var GV, FV;
      let {
        page: iV
      } = VV;
      const {
        t: lV
      } = (0, IV.D)(), {
        gameState: fV
      } = (0, LV.l)(["gameState"]), KV = WR(), yV = (0, pj.h)(), dV = (0, kV.useRef)(null), [XV, MV] = (0, kV.useState)((() => new Map)), jV = (0, kV.useCallback)(((VV, GV) => {
        MV((FV => {
          var kV;
          return new Map(FV).set(VV, (null !== (kV = FV.get(VV)) && void 0 !== kV ? kV : 0) + GV)
        }))
      }), []);
      (0, kV.useEffect)((() => {
        const VV = dV.current;
        return (0, sR.d)((() => (0, sR.p)() && (0, ii.c)(VV)))
      }), []), (0, kV.useEffect)((() => {
        const VV = dV.current,
          GV = new ResizeObserver((GV => {
            let [FV] = GV;
            0 === FV.contentRect.height && (0, ii.c)(VV)
          }));
        return GV.observe(VV), () => {
          GV.disconnect()
        }
      }), []);
      const RV = KV.filter((VV => null !== VV.Shown)),
        eV = KV.filter((VV => {
          var GV;
          return null === VV.Shown || (null !== (GV = XV.get(VV.key)) && void 0 !== GV ? GV : 0) > 0
        })),
        gV = KV.find((VV => SR(VV, iV, yV))),
        YV = VV => {
          VV !== gV && ((0, JV.reportAnalyticsClick)({
            id: "menu.page_tab",
            value: VV.key
          }), VV.open())
        },
        wV = VV => {
          (0, ii.c)(dV.current), YV(VV)
        };
      return (0, KF.jsxs)("div", {
        ref: dV,
        className: "MenuPageTabsDropdown",
        onPointerDownCapture: VV => {
          (0, VF.cb)(VV.currentTarget)
        },
        children: [RV.map((VV => (0, KF.jsx)(vR, {
          entry: VV,
          children: (0, KF.jsx)(NR, {
            entryKey: VV.key,
            onCount: jV
          })
        }, VV.key))), (0, KF.jsx)(ii.b, {
          options: eV.map((VV => ({
            value: VV.key,
            label: (0, KF.jsx)(zR, {
              entry: VV,
              onTouchPick: wV
            })
          }))),
          value: null !== (GV = null === gV || void 0 === gV ? void 0 : gV.key) && void 0 !== GV ? GV : "",
          label: (0, KF.jsxs)(KF.Fragment, {
            children: [(0, KF.jsx)(GF.e, {
              name: null !== (FV = null === gV || void 0 === gV ? void 0 : gV.icon) && void 0 !== FV ? FV : "layer-group",
              fixedWidth: !0
            }), (0, KF.jsxs)("span", {
              className: "MenuPageTabsDropdownCurrent",
              children: [null === gV || void 0 === gV ? void 0 : gV.name("MenuPageTabsDropdownName"), void 0 === gV && (0, KF.jsx)("span", {
                className: "MenuPageTabsDropdownName",
                children: lV("settingsMenu:menuPages")
              })]
            })]
          }),
          keyboard: "inGame" !== fV,
          controlClassName: "MenuPageTabsDropdownControl",
          menuClassName: "MenuPageTabsDropdownMenu",
          onChange: VV => {
            const GV = eV.find((GV => GV.key === VV.value));
            YV(GV)
          }
        })]
      })
    }
    var hR = FV(39474),
      QR = FV(4170),
      Ve = FV(39478),
      Ge = FV(39486),
      Fe = FV(5936),
      ke = FV(39492),
      ie = FV(1434);
    const le = (0, kV.lazy)((() => Promise.all([FV.e(149), FV.e(264), FV.e(265)]).then((() => FV(42485))).then((VV => ({
      default: VV.CodeEditor
    })))));

    function fe() {
      jV.f.openPage(gV.j.WORLD_CODE)
    }

    function Ke() {
      null === jV.f.topDialog() ? jV.f.close() : jV.f.closePage(gV.j.WORLD_CODE)
    }
    const ye = (0, kV.memo)((function(VV) {
        let {
          show: GV
        } = VV;
        const {
          gameState: FV
        } = (0, LV.l)(["gameState"]);
        return "inGame" === FV && (0, KF.jsx)(kV.Suspense, {
          fallback: null,
          children: (0, KF.jsx)(le, {
            show: GV,
            onOpen: fe,
            onClose: Ke,
            isLobbyCode: !0
          })
        })
      })),
      Ie = (0, Yd.d)() ? (0, kV.lazy)((() => Promise.all([FV.e(313), FV.e(307), FV.e(311), FV.e(315), FV.e(348), FV.e(349)]).then((() => FV(44549))))) : null,
      de = (0, kV.memo)((function() {
        const {
          t: VV
        } = (0, IV.D)(), {
          gameState: GV,
          crosshairGameView: FV,
          everythingMenuOverLoadingScreen: fV,
          worldPanelHud: KV
        } = (0, LV.l)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), dV = (0, hR.c)("legacyNavigationBar"), XV = (0, jV.k)(), MV = (0, ie.d)(XV), eV = (0, RV.B)(MV), YV = (0, RV.o)(MV), oV = (0, RV.n)(XV), OV = (0, RV.i)(XV), tV = "inGame" === GV, {
          userContext: qV
        } = (0, lV.e)(), AV = (0, QF.usePurchasesAllowed)(), [TV, cV] = (0, kV.useState)(null), pV = (0, kV.useRef)(null), aV = (0, RV.l)(XV, gV.j.CUSTOMISATION);
        (0, kV.useEffect)((() => {
          aV && (0, JV.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, QR.g)()
          })
        }), [aV]), (0, kV.useEffect)((() => {
          !OV && LV.e.get("everythingMenuOverLoadingScreen") && LV.e.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [OV]);
        const BV = eV === gV.j.SHOP,
          mV = (0, kV.useRef)(null),
          DV = (0, kV.useCallback)((() => null !== mV.current && (0, hL.f)(mV.current)), []);
        (0, kV.useEffect)((() => jV.f.registerStepBack(DV)), [DV]);
        const CV = OV && !FV && null === (0, RV.N)(XV),
          UV = !(0, yV.isMobileApp)() && (0, Fe.h)() && (0, iK.c)(qV.getPlayerRanks()),
          EV = UV && CV && eV !== gV.j.COSMETIC_SHOP && eV !== gV.j.WORLD_CODE,
          uV = !tV,
          rV = CV && uV;
        let ZV = uV || eV === gV.C ? "1" : "0.85";
        null !== KV && (ZV = "0"), (0, kV.useLayoutEffect)((() => {
          if (rV) return LV.e.set({
            menuCoversPage: !0
          }), () => {
            LV.e.set({
              menuCoversPage: !1
            })
          }
        }), [rV]), (0, Ge.b)("EverythingMenuShown", CV), (0, Ge.b)("EverythingMenuCoversPage", rV);
        const WV = (0, kV.useRef)(null),
          vV = CV && tV;
        (0, Ve.f)(WV, vV && YV, ".PauseMenuLeave", "leave"), (0, Ve.f)(WV, vV, ".EverythingMenuBody", "menu");
        const SV = null !== eV && !BV,
          PV = SV && eV !== gV.j.WORLD_CODE && dV,
          [HV, nV] = (0, kV.useState)(null),
          [xV, sV] = (0, kV.useState)(null),
          NV = (0, kV.useMemo)((() => ({
            page: HV,
            tabs: xV,
            body: mV,
            pageTabs: PV
          })), [HV, xV, PV]),
          [zV, bV] = (0, kV.useState)(0),
          hV = zV > 0;
        (0, Ve.f)(WV, vV && SV, hV ? ".MenuPageLeaveOnTabs" : ".MenuPageLeaveInBar", "pageLeave");
        const QV = (0, KF.jsx)("div", {
            className: "EverythingMenuBarTabs",
            ref: sV
          }),
          VG = (0, KF.jsx)("div", {
            className: dk()("EverythingMenuCloseButtonClickZone", {
              EverythingMenuCloseButtonInSlot: null !== TV,
              EverythingMenuCloseButtonInBar: SV
            }),
            onClick: () => {
              jV.f.closeTop()
            },
            children: (0, KF.jsx)(VF.g, {
              className: "EverythingMenuCloseButton",
              padBack: null === TV
            })
          });
        return (0, KF.jsx)(GK.b, {
          showing: OV,
          globallyUniqueKey: gd.c,
          alwaysMountChildren: !0,
          keepsMovement: BV,
          doGameplayStartStopOnShow: tV && eV !== gV.j.WORLD_CODE,
          children: (0, KF.jsx)(kK.c, {
            className: dk()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: fV,
              EverythingMenuWorldTouchControl: "touchControls" === KV
            }),
            show: CV,
            children: (0, KF.jsx)(FK.d, {
              close: () => {
                jV.f.back()
              },
              escDoesExit: eV !== gV.j.WORLD_CODE,
              togglePointerLock: !1,
              closeClassnameList: null !== TV ? PI : void 0,
              closeOnPressBackground: nI,
              children: (0, KF.jsxs)("div", {
                className: dk()("EverythingMenu", {
                  EverythingMenuWithBar: SV && !hV,
                  EverythingMenuWithAd: EV
                }),
                ref: WV,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": ZV
                },
                children: [(null !== eV && !SV || YV && !tV) && null === TV && VG, null !== eV && null !== TV && (0, iV.createPortal)(VG, TV), (0, KF.jsx)("div", {
                  ref: mV,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  "data-pad-tab-panel": !0,
                  children: (0, KF.jsx)(hG.h.Provider, {
                    value: NV,
                    children: (0, KF.jsxs)(hG.c.Provider, {
                      value: bV,
                      children: [(oV || tV) && (0, KF.jsx)(RX, {
                        open: oV,
                        show: YV
                      }), (0, KF.jsx)(Hf, {
                        show: eV === gV.j.SETTINGS
                      }), (0, KF.jsx)(VK, {
                        show: eV === gV.j.CUSTOMISATION
                      }), (0, KF.jsx)(LI.Provider, {
                        value: cV,
                        children: (0, KF.jsx)(kV.Suspense, {
                          fallback: null,
                          children: (0, KF.jsx)(ld, {
                            show: BV
                          })
                        })
                      }), (0, KF.jsx)(Rd, {
                        show: eV === gV.j.LOBBY_LEADERBOARD
                      }), AV && (0, KF.jsx)(bL, {
                        show: eV === gV.j.COSMETIC_SHOP
                      }), !AV && (0, KF.jsx)(DL, {
                        show: eV === gV.j.COSMETIC_SHOP
                      }), (0, KF.jsx)(Aj, {
                        show: eV === gV.j.SOCIAL
                      }), (0, KF.jsx)(BR, {
                        show: eV === gV.j.SEASON_PASS
                      }), (0, KF.jsx)(ye, {
                        show: eV === gV.j.WORLD_CODE
                      }), Ie && eV === gV.C && (0, KF.jsx)(kV.Suspense, {
                        fallback: null,
                        children: (0, KF.jsx)(Ie, {})
                      })]
                    })
                  })
                }), SV && (0, KF.jsxs)("div", {
                  className: dk()("EverythingMenuBar", {
                    EverythingMenuBarCornerOnly: hV,
                    EverythingMenuBarWithPageTabs: PV
                  }),
                  "data-taps-while-playing": "touchControls" === KV ? "" : void 0,
                  children: [(0, KF.jsxs)("div", {
                    className: "EverythingMenuBarStart",
                    children: [!hV && (0, KF.jsx)(td.d, {
                      place: "bar"
                    }), PV && (0, KF.jsx)(bR, {
                      page: eV
                    }), PV && QV, (0, KF.jsx)("div", {
                      className: "EverythingMenuBarPage",
                      ref: nV
                    })]
                  }), !PV && QV, PV && (0, KF.jsx)(xR, {
                    page: eV
                  }), (0, KF.jsxs)("div", {
                    className: "EverythingMenuBarControls",
                    children: [!tV && (0, wV.isDiscordClient)() && (0, KF.jsx)(VF.N, {
                      className: "EverythingMenuDiscordExit",
                      onClick: () => {
                        (0, Wk.s)()
                      },
                      children: VV("settingsMenu:exitGame")
                    }), AV && (0, KF.jsx)(ER, {}), null === TV && VG]
                  })]
                }), (0, KF.jsx)(kV.Suspense, {
                  fallback: null,
                  children: (0, KF.jsx)(ke.b, {})
                }), UV && (0, KF.jsx)(kK.c, {
                  ref: pV,
                  className: dk()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: BV
                  }),
                  show: EV,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, KF.jsx)(QL.d, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: pV
                    },
                    showing: EV,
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
  39362: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => IV,
      f: () => dV
    });
    const kV = FV.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      iV = FV.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      lV = FV.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      fV = FV.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      KV = FV.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      yV = new Map([
        [2100, kV],
        [5250, lV],
        [11e3, fV],
        [22e3, KV]
      ]);

    function IV(VV) {
      return yV.get(VV)
    }
    const dV = iV
  },
  39410: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => RV,
      h: () => gV
    });
    FV(39415);
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(1565),
      KV = FV(1649),
      yV = FV(1979),
      IV = FV(4703),
      dV = FV(1897),
      XV = FV(4260),
      MV = FV(5038),
      LV = FV(3258),
      jV = FV(1444);

    function RV(VV) {
      let {
        endsAt: GV,
        className: FV,
        children: kV
      } = VV;
      return (0, jV.jsxs)(KV.e, {
        level: 2,
        as: "span",
        className: lV()("NewPlayerDealClock", FV),
        children: [(0, jV.jsx)(dV.e, {
          name: "hourglass"
        }), (0, jV.jsx)(IV.e, {
          toTime: GV
        }), kV]
      })
    }

    function eV(VV) {
      let {
        offered: GV,
        needsLogin: FV,
        busy: kV,
        highlight: iV,
        lit: IV,
        onBuy: dV
      } = VV;
      const {
        t: RV
      } = (0, fV.D)(), {
        pack: eV
      } = GV, gV = (0, MV.g)(GV.package), YV = RV("newPlayerDeal:split", {
        usual: eV.usualGems.toLocaleString(),
        bonus: (eV.gems - eV.usualGems).toLocaleString()
      });
      return (0, jV.jsxs)(KV.e, {
        level: 2,
        className: lV()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: iV
        }),
        children: [(0, jV.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [IV && (0, jV.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, jV.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, jV.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, jV.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, jV.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, jV.jsx)("img", {
            src: LV.c[GV.tier],
            alt: "",
            draggable: !1
          }), (0, jV.jsx)(KV.e, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: RV("newPlayerDeal:tag")
          })]
        }), (0, jV.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, jV.jsx)(XV.j, {
            className: "NewPlayerDealPackAmount",
            amount: eV.gems
          }), IV && (0, jV.jsx)(KV.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: YV
          }), !IV && (0, jV.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: YV
          })]
        }), (0, jV.jsx)(yV.h, {
          className: "NewPlayerDealBuy",
          loading: kV,
          onClick: dV,
          ariaLabel: RV("newPlayerDeal:buyLabel", {
            amount: eV.gems.toLocaleString(),
            price: gV
          }),
          children: RV(FV ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: gV
          })
        })]
      })
    }

    function gV(VV) {
      let {
        view: GV,
        needsLogin: FV,
        busy: iV,
        highlight: yV,
        lit: IV = !1,
        limitBelow: dV = !0,
        onBuy: XV
      } = VV;
      const {
        t: MV
      } = (0, fV.D)();
      return (0, jV.jsxs)("div", {
        className: lV()("NewPlayerDealPacks", GV.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [GV.packs.map(((VV, GV) => (0, jV.jsxs)(kV.Fragment, {
          children: [GV > 0 && (0, jV.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, jV.jsx)("i", {})
          }), (0, jV.jsx)(eV, {
            offered: VV,
            needsLogin: FV,
            busy: iV,
            highlight: yV === VV.pack.packageId,
            lit: IV,
            onBuy: () => {
              XV(VV)
            }
          })]
        }, VV.pack.packageId))), dV && (0, jV.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, jV.jsx)(KV.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: MV("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39422: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => pV,
      f: () => BV,
      g: () => cV
    });
    FV(39415);
    var kV = FV(4776),
      iV = FV(1996),
      lV = FV(4764),
      fV = FV(4841),
      KV = FV(4907),
      yV = FV(4896),
      IV = FV(4808),
      dV = FV(1565),
      XV = FV(1863),
      MV = FV(1472),
      LV = FV(1979),
      jV = FV(1897),
      RV = FV(4260),
      eV = FV(4713),
      gV = FV(4847),
      YV = FV(4683),
      wV = FV(4685),
      oV = FV(4692),
      OV = FV(1444);
    const tV = new KV.c(IV.getBillingClient, IV.addPurchaseRecordListener);

    function qV(VV, GV) {
      return (null === VV || !(0, YV.r)(VV)) && ((0, iV.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${GV.pack.packageId}`
      }), null !== VV && (0, YV.w)(VV), (0, gV.w)() || pV(GV.pack.gems), !0)
    }
    const AV = "newPlayerDeal";

    function TV(VV, GV) {
      const FV = VV.packs[GV];
      return void 0 === FV ? null : {
        pkg: FV.package,
        hostInput: (0, yV.b)(AV, null)
      }
    }

    function cV(VV, GV) {
      const FV = null === (0, wV.i)() && !GV;
      (0, yV.k)(FV ? TV(VV, 0) : null), (0, yV.k)(FV ? TV(VV, 1) : null)
    }

    function pV(VV) {
      XV.NotificationProvider.showCustomPopup({
        body: GV => (0, OV.jsx)(aV, {
          gems: VV,
          close: GV
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function aV(VV) {
      let {
        gems: GV,
        close: FV
      } = VV;
      const {
        t: kV
      } = (0, dV.D)();
      return (0, OV.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, OV.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, OV.jsx)(jV.e, {
            name: "circle-check"
          }), (0, OV.jsx)(RV.j, {
            amount: GV
          }), (0, OV.jsx)("span", {
            children: kV("newPlayerDeal:added")
          })]
        }), (0, OV.jsx)(LV.h, {
          className: "NewPlayerDealAddedOk",
          onClick: FV,
          children: kV("general:ok")
        })]
      })
    }

    function BV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: FV
      } = (0, MV.e)(), iV = (VV, FV) => {
        GV(), (0, lV.c)(VV, FV, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: KV,
        notice: yV,
        buy: dV
      } = (0, fV.b)(iV), XV = (0, IV.usePageBillingEligible)(FV), LV = (0, wV.i)(), jV = null === LV ? !XV : LV.guest && !FV.isLoggedIn();
      return {
        purchaseUnderWay: KV,
        notice: yV,
        needsLogin: jV,
        buyPack: function(GV, lV) {
          (0, YV.G)("new_player_deal.buy", (0, oV.c)(GV.arm, VV, lV.pack.packageId)), null === LV ? dV(function(VV) {
            return {
              sku: VV.pack.packageId,
              tier: VV.tier,
              amount: VV.pack.gems,
              bonusPercent: 0,
              package: VV.package
            }
          }(lV), null, AV, {
            followPending: !1
          }).then((VV => {
            ! function(VV, GV, FV) {
              const iV = (0, YV.b)(GV);
              switch (VV.kind) {
                case "completed":
                  qV(iV, FV);
                  break;
                case "pending":
                case "blocked":
                  tV.followForPage(VV.intentId, (() => {
                    eV.premiumCurrencyWalletStore.refresh(), qV(iV, FV)
                  }));
                  break;
                case "unknownPackage":
                  (0, YV.P)(GV, null);
                  break;
                case "failed":
                  VV.errorKey === kV.d.newPlayerDealUnavailable && (0, YV.P)(GV, null)
              }
            }(VV, FV, lV)
          })) : jV ? iV(lV.pack.packageId, null) : qV((0, YV.b)(FV), lV) && (0, gV.w)() && (0, gV.F)({
            amount: lV.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: lV.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39492: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => tV,
      c: () => AV,
      e: () => qV
    });
    var kV = FV(76),
      iV = FV(481),
      lV = FV(4304),
      fV = FV(1649),
      KV = FV(1979),
      yV = FV(1897),
      IV = FV(1565),
      dV = FV(21),
      XV = FV(1428),
      MV = FV(39499),
      LV = FV(10200),
      jV = FV(39504);
    const RV = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function eV(VV, GV) {
      const FV = 0 === VV.kills ? null : GV(1 === VV.kills && VV.finalKill ? "postMatch:potgFinalKill" : RV[Math.min(VV.kills, RV.length - 1)]);
      if (0 === VV.beds) return null !== FV && void 0 !== FV ? FV : "";
      if (null === FV) return 1 === VV.beds ? GV("postMatch:potgBedBreak") : GV("postMatch:potgBedBreaks", {
        count: String(VV.beds)
      });
      const kV = 1 === VV.beds ? GV("postMatch:potgBedBreakJoined") : GV("postMatch:potgBedBreaks", {
        count: String(VV.beds)
      });
      return GV("postMatch:potgKillsAndBeds", {
        kills: FV,
        beds: kV
      })
    }
    var gV = FV(39508),
      YV = FV(1444);
    let wV = null;
    const oV = new Set;

    function OV() {
      const VV = qV(),
        GV = function() {
          const [VV, GV] = (0, kV.useState)(wV);
          return (0, kV.useEffect)((() => {
            const VV = () => {
              GV(wV)
            };
            return oV.add(VV), VV(), () => {
              oV.delete(VV)
            }
          }), []), VV
        }(),
        FV = (0, gV.j)(),
        iV = (0, MV.c)(),
        {
          isUiHidden: lV
        } = (0, dV.l)(["isUiHidden"]);
      return null === VV || GV === VV.key || FV || iV || lV ? null : VV
    }

    function tV() {
      const VV = OV(),
        GV = function() {
          const {
            isTouchScreen: VV,
            menuStack: GV
          } = (0, dV.l)(["isTouchScreen", "menuStack"]);
          return !VV && (0, XV.i)(GV) && !(0, XV.l)(GV, iV.j.SHOP) && !(0, XV.l)(GV, iV.j.WORLD_CODE)
        }(),
        {
          crosshairGameView: FV
        } = (0, dV.l)(["crosshairGameView"]);
      return null === VV || !GV || FV ? null : (0, YV.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, YV.jsx)(AV, {
          offer: VV,
          close: () => {
            ! function(VV) {
              wV = VV;
              for (const GV of oV) GV()
            }(VV.key)
          }
        })
      })
    }

    function qV() {
      const VV = (0, lV.l)("matchReplay");
      return null !== VV && (0, LV.e)(VV.key) ? null : VV
    }

    function AV(VV) {
      let {
        offer: GV,
        close: FV
      } = VV;
      const {
        t: kV
      } = (0, IV.D)();
      return (0, YV.jsxs)(fV.e, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== GV.play && (0, YV.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, YV.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: kV("postMatch:playOfTheGame", {
              name: GV.play.name
            })
          }), (0, YV.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: eV(GV.play, kV)
          })]
        }), (0, YV.jsxs)(KV.e, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var VV, FV;
            (0, LV.i)(GV.key, null !== (VV = null === (FV = GV.play) || void 0 === FV ? void 0 : FV.playerEntityId) && void 0 !== VV ? VV : null).catch(jV.f)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, YV.jsx)(yV.e, {
            name: "play"
          }), " ", null !== GV.play ? kV("postMatch:watch") : kV("postMatch:watchMatch")]
        }), void 0 !== FV && (0, YV.jsx)(KV.g, {
          className: "MatchReplayCardClose",
          onClick: FV,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  38935: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => LV
    });
    var kV = FV(76),
      iV = FV(1634),
      lV = FV(1565),
      fV = FV(116),
      KV = FV(38937),
      yV = FV(1472),
      IV = FV(1979),
      dV = FV(2351),
      XV = FV(1897),
      MV = FV(1444);

    function LV(VV) {
      var GV;
      let {
        onRenamed: FV,
        passEscape: LV = !1,
        autoFocus: jV = !1
      } = VV;
      const {
        t: RV
      } = (0, lV.D)(), {
        userContext: eV
      } = (0, yV.e)(), [gV, YV] = (0, kV.useState)(null !== (GV = eV.getPlayerName()) && void 0 !== GV ? GV : ""), [wV, oV] = (0, kV.useState)(null), [OV, tV] = (0, kV.useState)(!1), qV = (0, kV.useRef)(null), AV = (0, kV.useRef)(FV);
      AV.current = FV;
      const TV = (0, kV.useRef)(!0);

      function cV(VV) {
        VV !== gV && ((0, iV.s)(VV) ? (VV = (0, iV.u)(VV), oV(RV("homePage:nameCharacters"))) : oV(null), qV.current && (qV.current.value = VV), YV(VV))
      }
      return (0, kV.useEffect)((() => (TV.current = !0, () => {
        TV.current = !1
      })), []), (0, kV.useEffect)((() => {
        var VV;
        YV(null !== (VV = eV.getPlayerName()) && void 0 !== VV ? VV : "")
      }), [eV]), (0, kV.useEffect)((() => {
        const VV = qV.current;
        jV && VV && (VV.focus(), VV.setSelectionRange(VV.value.length, VV.value.length))
      }), []), (0, MV.jsxs)(MV.Fragment, {
        children: [(0, MV.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, MV.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [fV.featureFlags.canChangeName && (0, MV.jsx)(dV.c, {
              className: "EnterName",
              placeholderText: RV("homePage:enterName"),
              maxLength: iV.k,
              defaultValue: gV,
              onValueChange: VV => {
                cV(VV)
              },
              forcedText: OV || !fV.featureFlags.canChangeName ? gV : null,
              blurOnEnter: !0,
              passEscape: LV,
              domRef: qV
            }), (0, MV.jsx)(IV.d, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                cV((0, iV.g)())
              },
              children: (0, MV.jsx)(XV.e, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !fV.featureFlags.canChangeName && (0, MV.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, iV.d)(gV, !fV.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, MV.jsx)(IV.d, {
            className: "ChooseNameButton",
            disabled: OV || gV === eV.getPlayerName(),
            onClick: () => {
              gV.length < iV.o ? oV(RV("homePage:changeNameMinLengthError", {
                length: iV.o
              })) : gV.length > iV.k ? oV(RV("homePage:changeNameMaxLengthError", {
                length: iV.k
              })) : (tV(!0), oV(null), (0, KV.g)(eV, gV).then((VV => {
                var GV;
                "changed" === VV.outcome && (null === (GV = AV.current) || void 0 === GV || GV.call(AV, VV.name));
                TV.current && (tV(!1), "taken" === VV.outcome ? oV(RV("homePage:nameTaken")) : "refused" === VV.outcome ? oV(VV.message) : "failed" === VV.outcome && oV(RV((0, KV.e)(VV.failure))))
              })))
            },
            children: RV("general:choose")
          })]
        }), wV && (0, MV.jsx)("div", {
          className: "ChooseAccNameError",
          children: wV
        })]
      })
    }
  },
  39262: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => MV
    });
    var kV = FV(1649),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(1996),
      KV = FV(1992),
      yV = FV(2841),
      IV = FV(2605),
      dV = FV(1444);

    function XV(VV) {
      return Array.isArray(VV) ? VV.map((VV => "object" === typeof VV && "style" in VV && VV.style ? {
        ...VV,
        style: {
          ...VV.style,
          colour: void 0,
          color: void 0
        }
      } : VV)) : VV
    }

    function MV(VV) {
      var GV, FV;
      let {
        title: iV,
        buttonText: MV,
        onClick: LV,
        analyticsClick: jV,
        touchPressOn: RV,
        compact: eV = !1
      } = VV;
      return (0, dV.jsxs)(kV.e, {
        level: 2,
        className: lV()("ShopHyperOffer", {
          Compact: eV
        }),
        "data-pad-focusable": !0,
        ...(0, fV.getAnalyticsClickAttributes)(jV),
        ...RV ? (0, KV.i)(LV, RV) : {
          onClick: LV
        },
        children: [(0, dV.jsx)(yV.c, {
          className: "ShopHyperOfferLogo"
        }), (0, dV.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, dV.jsx)(IV.c, {
            text: null !== (GV = XV(iV)) && void 0 !== GV ? GV : ""
          })
        }), !eV && void 0 !== MV && (0, dV.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, dV.jsx)(IV.c, {
            text: null !== (FV = XV(MV)) && void 0 !== FV ? FV : ""
          })
        })]
      })
    }
  },
  38948: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => XV,
      d: () => dV
    });
    var kV = FV(1565),
      iV = FV(116),
      lV = FV(7270),
      fV = FV(1472),
      KV = FV(1979),
      yV = FV(1897),
      IV = FV(1444);

    function dV(VV) {
      return iV.featureFlags.useLogin && (null !== VV.loggedInInfo || VV.isLoggedIn())
    }

    function XV(VV) {
      let {
        className: GV
      } = VV;
      const {
        t: FV
      } = (0, kV.D)(), {
        userContext: iV
      } = (0, fV.e)();
      return dV(iV) ? (0, IV.jsxs)(KV.N, {
        onClick: () => {
          (0, lV.i)(iV.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: iV.type
        },
        className: GV,
        children: [(0, IV.jsx)(yV.e, {
          name: "right-from-bracket"
        }), FV("auth:signOut")]
      }) : null
    }
  },
  38950: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => gV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(7134),
      fV = FV(1565),
      KV = FV(1897),
      yV = FV(1979),
      IV = FV(2019),
      dV = FV(1863),
      XV = FV(4480),
      MV = FV(1649),
      LV = FV(1444);
    const jV = {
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

    function RV(VV) {
      let {
        platform: GV
      } = VV;
      const FV = "youtube" === GV;
      return (0, LV.jsxs)("span", {
        className: iV()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: FV
        }),
        children: [FV && (0, LV.jsx)(XV.c, {
          variant: "white"
        }), !FV && (0, LV.jsx)(KV.e, {
          name: jV[GV].icon,
          kit: "brands"
        })]
      })
    }

    function eV(VV) {
      let {
        platform: GV,
        link: FV,
        editable: kV,
        userContext: iV,
        onLinksUpdated: XV
      } = VV;
      const {
        t: eV
      } = (0, fV.D)(), gV = jV[GV];
      if (!FV && !kV) return null;

      function YV() {
        var VV;
        if (!iV || !XV) return;
        dV.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: gV.name
            }
          },
          prefixText: lV.n[GV],
          placeholderText: "playBloxd",
          initialValue: null !== (VV = null === FV || void 0 === FV ? void 0 : FV.handle) && void 0 !== VV ? VV : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: FV ? "general:remove" : void 0
        }).getResult().then((async VV => {
          if ("notificationTornDown" !== VV && null !== VV) try {
            "submit" === VV.type ? await IV.e.setSocialLink(iV, GV, VV.value) : await IV.e.clearSocialLink(iV, GV), XV()
          } catch (FV) {
            console.error("Failed to update social link", FV), dV.NotificationProvider.showAlertPopup({
              title: FV.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (FV) {
        const VV = `@${FV.handle}`;
        return (0, LV.jsxs)(MV.e, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": gV.color
          },
          href: FV.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, LV.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, LV.jsx)(RV, {
              platform: GV
            }), (0, LV.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, LV.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: VV
              })
            })]
          }), kV && (0, LV.jsx)(MV.e, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, yV.ib)({
              stopPropagation: !0
            }),
            onClick: VV => {
              VV.stopPropagation(), VV.preventDefault(), YV()
            },
            children: (0, LV.jsx)(KV.e, {
              name: "pen-to-square"
            })
          }), !kV && (0, LV.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, LV.jsx)(KV.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, LV.jsxs)(MV.e, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": gV.color
        },
        ...(0, yV.ib)(),
        onClick: () => {
          YV()
        },
        children: [(0, LV.jsx)(RV, {
          platform: GV
        }), (0, LV.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, LV.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: gV.name
          }), (0, LV.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: eV("homePage:profileSocialLinkAdd")
          })]
        }), (0, LV.jsx)(MV.e, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, LV.jsx)(KV.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function gV(VV) {
      let {
        socialLinks: GV,
        editable: FV = !1,
        userContext: kV,
        onLinksUpdated: iV
      } = VV;
      if (!FV && 0 === GV.length) return null;
      const fV = new Map(GV.map((VV => [VV.platform, VV]))),
        KV = FV ? lV.l : GV.map((VV => VV.platform));
      return (0, LV.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, LV.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: KV.map((VV => (0, LV.jsx)(eV, {
            platform: VV,
            link: fV.get(VV),
            editable: FV,
            userContext: kV,
            onLinksUpdated: iV
          }, VV)))
        })
      })
    }
  },
  39359: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV
    });
    var kV = FV(1444);

    function iV(VV) {
      let {
        title: GV
      } = VV;
      return (0, kV.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, kV.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: GV
        })
      })
    }
  },
  38892: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      prefetchStoreOffers: () => KV
    });
    var kV = FV(21),
      iV = FV(4801),
      lV = FV(2444),
      fV = FV(10102);

    function KV(VV) {
      let GV = !1;
      (0, lV.d)((() => {
        (0, iV.l)();
        (GV || void 0 === VV ? "landingPage" === kV.e.get("gameState") : VV) && (0, fV.d)()
      })), GV = !0
    }
  },
  39297: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(1444);

    function fV(VV) {
      let {
        owned: GV,
        total: FV
      } = VV;
      return FV <= 1 ? null : (0, lV.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: FV
        }, ((VV, FV) => (0, lV.jsx)("span", {
          className: iV()("TierPip", {
            Filled: FV < GV
          })
        }, FV)))
      })
    }
  },
  39244: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => XV,
      i: () => RV,
      l: () => eV
    });
    var kV = FV(76),
      iV = FV(481),
      lV = FV(21),
      fV = FV(1428),
      KV = FV(4634),
      yV = FV(4642),
      IV = FV(27);
    let dV = null;

    function XV() {
      dV = null
    }

    function MV(VV) {
      const GV = VV.getOwnedCosmeticPacks(),
        FV = (0, yV.d)(VV.dailyDrop, GV);
      return (VV, kV) => (0, KV.y)(VV, kV, GV) || (0, yV.e)(FV, VV, kV)
    }

    function LV(VV, GV) {
      const FV = {};
      for (const kV of Object.keys(VV)) {
        const iV = VV[kV];
        void 0 !== iV && GV(kV, iV) && (FV[kV] = iV)
      }
      return FV
    }

    function jV(VV, GV) {
      return null === dV || (0, fV.B)(VV) !== iV.j.CUSTOMISATION || dV.account !== GV ? null : dV
    }

    function RV(VV) {
      (0, kV.useEffect)((() => {
        XV()
      }), []);
      const [GV] = (0, kV.useState)((() => {
        const GV = jV(lV.e.get("menuStack"), VV.whamm);
        if (null === GV) return null;
        const FV = function(VV, GV, FV, kV, iV) {
          const lV = {},
            fV = {};
          let KV = !1,
            yV = !1;
          for (const dV of Object.keys(VV)) {
            const IV = VV[dV];
            if (void 0 === IV || FV[dV] !== kV[dV]) continue;
            const XV = iV(dV, IV);
            GV[dV] !== IV || XV ? (lV[dV] = IV, fV[dV] = XV, KV ||= XV) : yV = !0
          }
          if (!KV) return {};
          if (!yV) return lV;
          const IV = {};
          for (const dV of Object.keys(lV)) fV[dV] && (IV[dV] = lV[dV]);
          return IV
        }(GV.triedOn, GV.lockedThen, GV.worn, VV.getPlayerCosmetics(), MV(VV));
        return {
          ...GV,
          triedOn: FV
        }
      }));
      return GV
    }

    function eV(VV, GV, FV) {
      const KV = (0, kV.useRef)({
        userContext: VV,
        state: GV,
        scrollTop: FV
      });
      KV.current = {
        userContext: VV,
        state: GV,
        scrollTop: FV
      }, (0, kV.useEffect)((() => () => {
        const VV = KV.current;
        ! function(VV, GV) {
          const FV = (0, fV.l)(VV, iV.j.CUSTOMISATION) && (0, fV.B)(VV) !== iV.j.CUSTOMISATION;
          dV = FV ? GV : null
        }(lV.e.get("menuStack"), function(VV, GV, FV, kV) {
          return {
            ...GV,
            account: VV.whamm,
            scrollTop: FV,
            worn: {
              ...VV.getPlayerCosmetics()
            },
            lockedThen: LV(GV.triedOn, kV)
          }
        }(VV.userContext, VV.state, VV.scrollTop(), MV(VV.userContext)))
      }), [])
    }
    IV.i.subscribe("appManagerUpdated|menuStack", (VV => {
      ! function(VV) {
        null === dV || (0, fV.l)(VV, iV.j.CUSTOMISATION) || (dV = null)
      }(VV)
    }))
  },
  39330: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => IV,
      g: () => yV,
      h: () => KV
    });
    var kV = FV(162);
    const iV = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let lV = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      fV = iV;
    new Map, new Map, new Map;

    function KV(VV) {
      var GV;
      return null !== (GV = (0, kV.d)(lV, VV)) && void 0 !== GV ? GV : null
    }

    function yV(VV) {
      var GV;
      return null !== (GV = (0, kV.d)(fV, VV)) && void 0 !== GV ? GV : null
    }

    function IV(VV, GV) {
      const FV = VV[GV];
      return void 0 === FV || null === ("pet" === GV ? KV(FV) : yV(FV)) ? null : FV
    }
  },
  39241: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV,
      f: () => fV,
      j: () => yV,
      n: () => IV,
      p: () => KV
    });
    var kV = FV(116),
      iV = FV(2435);
    const lV = ".bloxdreplay",
      fV = "application/octet-stream";

    function KV() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${lV}`
    }

    function yV() {
      return !(0, kV.isMobileApp)()
    }

    function IV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KV();
      return (0, iV.c)(new Blob([VV], {
        type: fV
      }), GV), GV
    }
  },
  10221: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV,
      g: () => lV
    });
    var kV = FV(10210);
    let iV = {
      open: async () => {
        throw new Error(kV.b.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function lV(VV) {
      iV = VV
    }

    function fV() {
      return iV
    }
  },
  10210: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV,
      e: () => IV,
      g: () => dV,
      h: () => yV
    });
    var kV = FV(27);
    const iV = 1500,
      lV = 1e3,
      fV = {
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
      KV = new Set(Object.values(fV).filter((VV => "Error" === VV.type)).map((VV => VV.text)));

    function yV(VV) {
      return VV instanceof Error && KV.has(VV.message) ? VV.message : void 0
    }

    function IV(VV) {
      kV.i.wX("hideBottomMessage", VV.text)
    }

    function dV(VV) {
      var GV;
      const FV = null !== (GV = VV.timeoutMs) && void 0 !== GV ? GV : "Error" === VV.type ? iV : lV;
      kV.i.wX("showBottomMessage", {
        message: VV.text,
        timeoutLength: FV,
        type: VV.type
      })
    }
  },
  39198: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => lV,
      f: () => iV
    });
    var kV = FV(21);

    function iV(VV, GV) {
      return VV && !GV
    }

    function lV() {
      return iV(kV.e.get("isTouchScreen"), kV.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  39313: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => kV
    });
    const kV = (0, FV(1920).j)((VV => VV.PadLobbyShortcuts))
  },
  39306: (VV, GV, FV) => {
    FV.d(GV, {
      B: () => LV,
      C: () => MV,
      E: () => yV,
      F: () => dV,
      H: () => YV,
      d: () => lV,
      e: () => iV,
      f: () => KV,
      i: () => XV,
      m: () => IV,
      q: () => fV,
      r: () => RV,
      u: () => eV,
      y: () => wV
    });
    var kV = FV(169);
    const iV = "bedwarsHud:",
      lV = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function fV(VV) {
      if ("" !== VV) return {
        "--team": (0, kV.I)(VV),
        "--teamText": (0, kV.M)(VV)
      }
    }

    function KV(VV) {
      return `${(0,kV.E)(VV)} Bed`
    }

    function yV(VV) {
      const GV = /^_?(\w+) Bed$/.exec(VV);
      return GV ? (0, kV.w)(GV[1]) : null
    }

    function IV(VV, GV) {
      return VV(`${iV}team_${GV}`)
    }

    function dV(VV, GV) {
      return [...VV.filter((VV => {
        let [FV] = VV;
        return FV === GV
      })), ...VV.filter((VV => {
        let [FV] = VV;
        return FV !== GV
      }))]
    }

    function XV(VV, GV) {
      return VV(`${iV}phase_${GV}`)
    }

    function MV(VV) {
      switch (VV) {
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

    function LV(VV) {
      return "slowerRespawns" === VV ? "hourglass" : "shield-halved"
    }
    const jV = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function RV(VV, GV, FV) {
      return jV.has(GV) ? VV(`${iV}upgrade_${GV}`, {
        level: (0, kV.A)(FV)
      }) : VV("alarm" === GV && FV >= 2 ? `${iV}upgrade_recallAlarm` : `${iV}upgrade_${GV}`)
    }

    function eV(VV) {
      return VV.chest ? null : lV.map((GV => {
        let FV = 0;
        for (const iV of VV.player) {
          var kV;
          if ((null === iV || void 0 === iV ? void 0 : iV.name) === GV) FV += null !== (kV = iV.amount) && void 0 !== kV ? kV : 1
        }
        return FV
      })).join(",")
    }

    function gV(VV) {
      return VV.split(",").map(Number)
    }

    function YV(VV, GV) {
      const FV = null === GV ? void 0 : gV(GV);
      return Object.fromEntries(lV.map(((GV, kV) => {
        var iV;
        const lV = VV[GV],
          fV = null !== (iV = null === lV || void 0 === lV ? void 0 : lV.amount) && void 0 !== iV ? iV : 0,
          KV = null === lV || void 0 === lV ? void 0 : lV.inventoryAmount;
        return [GV, FV && void 0 !== KV ? Math.max(0, fV + FV[kV] - KV) : fV]
      })))
    }

    function wV(VV, GV) {
      const FV = gV(GV);
      return lV.every(((GV, kV) => {
        var iV;
        return (null === (iV = VV[GV]) || void 0 === iV ? void 0 : iV.inventoryAmount) === FV[kV]
      }))
    }
  },
  8120: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV.l,
      f: () => iV,
      h: () => kV.q
    });
    var kV = FV(8124);
    const iV = [!1, !0].flatMap((VV => ["terrain", "liquid", "model", "sky"].map((GV => ({
      strict: VV,
      program: GV
    })))))
  },
  10419: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV,
      i: () => lV
    });
    var kV = FV(36);
    const iV = "shaderPack";
    async function lV() {
      var VV;
      let GV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (VV = await kV.g.getItem(iV, GV)) && void 0 !== VV ? VV : null
    }
  },
  38937: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => YV,
      e: () => IV,
      g: () => RV,
      j: () => jV
    });
    var kV = FV(453),
      iV = FV(1634),
      lV = FV(1572),
      fV = FV(1475),
      KV = FV(2421);
    const yV = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function IV(VV) {
      return yV[VV]
    }

    function dV(VV) {
      return (0, KV.e)(VV) ? "outdated" : VV instanceof kV.e ? 429 === VV.httpCode ? "busy" : "server" : "offline"
    }

    function XV(VV, GV, FV) {
      return (0, fV.postJsonWithMetricsCookiesAndJsonResponse)(`${lV.clientSideServerUrls.indexUrl}${GV}`, FV, {
        retries: 3
      }, VV.getMetricsCookies()).catch((VV => (console.error("Bad response from the server when trying to change name:", GV, VV), {
        outcome: "failed",
        failure: dV(VV)
      })))
    }

    function MV(VV) {
      return "outcome" in VV && "failed" === VV.outcome
    }

    function LV(VV) {
      return console.error("Error when trying to get with new name from DB", VV), {
        outcome: "refused",
        message: VV
      }
    }
    async function jV(VV) {
      const GV = await XV(VV, "/index/name/random", {});
      return MV(GV) ? GV : "err" in GV ? LV(GV.err) : (VV.setPlayerName(GV.name), {
        outcome: "changed",
        name: GV.name
      })
    }
    async function RV(VV, GV) {
      const FV = await XV(VV, "/index/name/update", {
        name: GV
      });
      return MV(FV) ? FV : "err" in FV ? LV(FV.err) : FV.nameExists ? {
        outcome: "taken"
      } : (VV.setPlayerName(GV), {
        outcome: "changed",
        name: GV
      })
    }

    function eV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const kV = 1 === GV ? 1 : 10 ** (GV - 1),
        lV = String(kV + Math.floor(FV() * (10 ** GV - kV)));
      return `${VV.slice(0,iV.k-GV)}${lV}`
    }
    const gV = [1, 2, 3, 4];
    async function YV(VV, GV) {
      const FV = await RV(VV, GV);
      if ("taken" !== FV.outcome) return FV;
      for (const kV of gV) {
        const FV = eV(GV, kV),
          iV = await RV(VV, FV);
        if ("taken" !== iV.outcome) return iV
      }
      return {
        outcome: "taken"
      }
    }
  },
  39184: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => KV,
      e: () => lV,
      f: () => fV
    });
    var kV = FV(39046);
    let iV = null;

    function lV(VV) {
      iV = null === VV ? null : {
        ...VV
      }
    }

    function fV(VV) {
      return null === iV ? VV : {
        horizontal: Math.min(VV.horizontal, iV.horizontal),
        vertical: Math.min(VV.vertical, iV.vertical)
      }
    }

    function KV(VV) {
      const [GV, FV] = (0, kV.c)(VV);
      return null === iV ? [GV, FV] : [Math.max(VV[0], Math.min(GV, iV.horizontal)), Math.max(VV[1], Math.min(FV, iV.vertical))]
    }
  },
  39182: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => KV,
      e: () => yV
    });
    var kV = FV(21);
    const iV = 24,
      lV = "farNametags",
      fV = 1e5;

    function KV() {
      var VV;
      return null === (VV = kV.e.get("showDistantNametags")) || void 0 === VV || VV
    }

    function yV() {
      var VV;
      return null !== (VV = function() {
        const VV = new URLSearchParams(window.location.search).get(lV),
          GV = null === VV || "" === VV ? NaN : Number(VV);
        return Number.isFinite(GV) && GV >= 0 ? Math.min(GV, fV) : null
      }()) && void 0 !== VV ? VV : KV() ? 0 : iV
    }
  },
  39189: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => IV,
      e: () => MV,
      f: () => XV
    });
    var kV = FV(989),
      iV = FV(5926),
      lV = FV(116),
      fV = FV(825),
      KV = FV(1072);
    const yV = new Set;

    function IV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yV;
      if (KV.h) return;
      const GV = (0, lV.pageOperatingSystem)();
      if ("android" !== GV && "windows" !== GV) return;
      if ("windows" === GV) {
        if ((0, KV.e)("webgl_default")) return;
        return VV => "qualcomm" === (0, lV.normaliseGpuVendor)((0, fV.b)(VV).vendor)
      }
      const FV = (0, kV.s)();
      return null !== FV && VV.has(FV) ? VV => (0, kV.r)((0, fV.b)(VV).vendor, FV) : "compat" === (0, iV.e)() ? function(VV) {
        if (null !== VV && iV.b.has(VV)) return;
        return GV => {
          const {
            vendor: FV,
            architecture: KV
          } = (0, fV.b)(GV);
          return null !== VV ? function(VV, GV) {
            return (0, kV.r)(VV, GV) || (0, kV.k)(VV, "") === GV
          }(FV, VV) : !dV.has((0, lV.normaliseGpuVendor)(FV)) && !iV.b.has((0, kV.k)(FV, KV))
        }
      }(FV) : void 0
    }
    const dV = new Set(["arm", "powervr"]);

    function XV(VV, GV) {
      return "override" === VV ? () => !0 : GV()
    }
    async function MV() {
      try {
        const VV = IV(),
          GV = navigator.gpu;
        if (void 0 === VV || void 0 === GV) return !1;
        const FV = await (0, fV.o)(GV, {
          seed: !1,
          compatibility: VV
        });
        return "string" !== typeof FV && FV.compatibility && !(0, fV.i)(FV.adapter)
      } catch (VV) {
        return console.error("WebGPU compatibility-mode adapter request failed.", VV), !1
      }
    }
  },
  9784: (VV, GV, FV) => {
    function kV(VV) {
      let GV = lV[VV];
      const FV = VV.split(" ");
      if (FV.splice(FV.length - 2, 2), FV.length > 0) {
        const VV = FV.join(" "),
          kV = iV[VV];
        kV && (GV = kV)
      }
      return GV
    }
    FV.d(GV, {
      b: () => lV,
      d: () => kV
    });
    const iV = {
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
      lV = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  9951: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV
    });
    const kV = {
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
  9974: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV,
      f: () => fV
    });
    const kV = [{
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

    function iV(VV) {
      let GV, FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof VV) {
        if (!Number.isFinite(VV)) return "0";
        if (Math.abs(VV) < 100) {
          const GV = VV < 0 ? "-" : "",
            FV = Math.abs(VV);
          return FV >= 10 ? `${GV}${FV.toFixed(1).replace(/\.0$/,"")}` : `${GV}${FV.toFixed(2).replace(/\.?0+$/,"")}`
        }
        GV = BigInt(Math.floor(VV))
      } else GV = VV;
      const iV = GV < 0n ? -GV : GV,
        lV = GV < 0n ? "-" : "",
        fV = iV.toString();
      if (fV.length <= FV) return `${lV}${fV}`;
      const KV = 3 * Math.floor((fV.length - 1) / 3);
      if (KV < 3) return `${lV}${fV}`;
      if (KV > 3 * kV.length) {
        const VV = fV[0],
          GV = fV.slice(1, 3).replace(/0+$/, "");
        return `${lV}${GV?`${VV}.${GV}`:VV}e${fV.length-1}`
      }
      const {
        threshold: yV,
        suffix: IV
      } = kV[kV.length - KV / 3], dV = iV / yV, XV = Number(1000n * (iV % yV) / yV), MV = Number(dV) + XV / 1e3;
      let LV;
      return LV = MV >= 100 ? Math.floor(MV).toString() : MV >= 10 ? MV.toFixed(1).replace(/\.0$/, "") : MV.toFixed(2).replace(/\.?0+$/, ""), `${lV}${LV}${IV}`
    }
    const lV = kV.map((VV => {
      let {
        threshold: GV,
        suffix: FV
      } = VV;
      return {
        threshold: Number(GV),
        suffix: FV
      }
    })).filter((VV => {
      let {
        threshold: GV
      } = VV;
      return Number.isFinite(GV)
    }));

    function fV(VV) {
      const GV = Math.abs(VV),
        FV = VV < 0 ? "-" : "";
      for (const {
          threshold: kV,
          suffix: iV
        }
        of lV)
        if (GV >= kV) {
          const VV = GV / kV;
          if (VV >= 1e3) return `${FV}${GV.toExponential(2).replace("e+","e")}`;
          let lV;
          return lV = VV >= 100 ? Math.floor(VV).toString() : VV >= 10 ? VV.toFixed(1).replace(/\.0$/, "") : VV.toFixed(2).replace(/\.?0+$/, ""), `${FV}${lV}${iV}`
        } return `${FV}${GV}`
    }
  },
  39046: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => iV
    });
    var kV = FV(948);

    function iV(VV) {
      return [Math.max(kV.h.maxChunkHorizAddDistance, VV[0]), Math.max(kV.h.maxChunkVertAddDistance, VV[1])]
    }
  },
  9775: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => eV,
      g: () => gV,
      i: () => jV,
      m: () => XV,
      p: () => MV
    });
    var kV = FV(9778),
      iV = FV(9791),
      lV = FV(9784),
      fV = FV(162);
    const KV = new Set(["Air", "Unloaded", "temp"]),
      yV = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      IV = new Set(kV.f);

    function dV(VV) {
      var GV;
      return !KV.has(VV) && !yV.test(VV) && (null === (GV = (0, fV.d)(iV.m, VV)) || void 0 === GV ? void 0 : GV.name) === VV
    }

    function XV(VV) {
      return IV.has(VV)
    }

    function MV(VV) {
      return dV(VV) || XV(VV)
    }
    const LV = ["SuperGem", "MemberCore"];

    function jV(VV) {
      return LV.includes(VV)
    }
    let RV = null;

    function eV() {
      return null === RV && (iV.i.finish(), RV = Object.keys(iV.m).filter(dV).sort(((VV, GV) => Number(void 0 === iV.m[VV].type) - Number(void 0 === iV.m[GV].type)))), RV
    }

    function gV(VV) {
      var GV, FV;
      return ("GrayscaleArmour" === (null === (GV = (0, fV.d)(iV.m, VV)) || void 0 === GV ? void 0 : GV.type) || Object.hasOwn(lV.b, VV)) && null !== (FV = (0, lV.d)(VV)) && void 0 !== FV ? FV : null
    }
  },
  39253: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => XV,
      e: () => fV,
      g: () => IV,
      h: () => yV
    });
    var kV = FV(169);
    const iV = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      lV = {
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

    function fV(VV) {
      var GV;
      return null !== (GV = lV[VV]) && void 0 !== GV ? GV : {
        translationKey: ""
      }
    }
    const KV = {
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

    function yV(VV) {
      return iV.includes(VV)
    }

    function IV(VV) {
      var GV;
      return !0 === (null === VV || void 0 === VV || null === (GV = VV.customAttributes) || void 0 === GV ? void 0 : GV.cannotEnchant)
    }

    function dV(VV) {
      const GV = Math.sin(VV / 80),
        FV = VV => {
          if (VV <= 0) return 0;
          if (VV > 1) return 1;
          let GV = 0;
          const FV = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let kV = 0; kV < FV.length; kV++) {
            GV += (kV % 2 === 0 ? 1 : -1) * FV[kV] * Math.pow(VV, 2 + kV) / (2 + kV)
          }
          return 72 * GV
        },
        kV = .3 - .78 * GV,
        iV = .5 - .78 * GV,
        lV = .6 - .7 * GV,
        fV = .8 - .6 * GV;
      let KV = FV(kV),
        yV = FV(iV) - KV,
        IV = FV(lV) - yV - KV,
        dV = FV(fV) - IV - yV - KV;
      kV < .041 && (yV /= 1 - KV, IV /= 1 - KV, dV /= 1 - KV, KV = 0), iV < .041 && (KV /= 1 - yV, IV /= 1 - yV, dV /= 1 - yV, yV = 0), lV < .041 && (KV /= 1 - IV, yV /= 1 - IV, dV /= 1 - IV, IV = 0), fV < .041 && (KV /= 1 - dV, yV /= 1 - dV, IV /= 1 - dV, dV = 0);
      return {
        commonProb: KV,
        uncommonProb: yV,
        rareProb: IV,
        epicProb: dV,
        legendaryProb: 1 - (dV + IV + yV + KV)
      }
    }

    function XV(VV, GV) {
      const {
        min: FV,
        max: iV
      } = KV[VV][GV], lV = kV.b.sampleUniformIntDistribution(FV, iV, "includeMax");
      return {
        ...dV(lV),
        level: lV
      }
    }
  },
  9778: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV,
      f: () => iV
    });
    const kV = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      iV = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  9924: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV,
      e: () => lV
    });
    var kV = FV(9845);
    const iV = "Air",
      lV = Object.freeze(new kV.g(iV, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  39427: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV
    });
    const kV = 10
  },
  39055: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV,
      h: () => iV,
      l: () => KV,
      m: () => lV,
      n: () => fV
    });
    const kV = 4194304,
      iV = 16777216,
      lV = 25,
      fV = 4096,
      KV = 8192
  },
  39050: (VV, GV, FV) => {
    FV.d(GV, {
      C: () => XV,
      d: () => lV,
      g: () => yV,
      k: () => iV,
      o: () => KV,
      s: () => fV,
      w: () => dV,
      y: () => IV
    });
    var kV = FV(39055);
    const iV = "/v1/part",
      lV = "/v1/finish",
      fV = "/v1/release",
      KV = "/v1/relay",
      yV = kV.e,
      IV = 6e4,
      dV = 15e3;

    function XV(VV) {
      return Math.ceil(VV / 16384 * 1e3)
    }
  },
  39415: () => {},
  8124: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      h: () => fV,
      l: () => kV,
      o: () => RV,
      p: () => XV,
      q: () => iV,
      t: () => lV,
      u: () => IV,
      v: () => dV,
      y: () => MV
    });
    const kV = 5;

    function iV(VV) {
      return VV === kV
    }

    function lV(VV) {
      return [...VV.features]
    }
    const fV = 262144,
      KV = 256,
      yV = 256;

    function IV(VV) {
      if ("object" !== typeof VV || null === VV || Array.isArray(VV)) return "The pack has no files.";
      const GV = [];
      for (const [FV, kV] of Object.entries(VV)) {
        if ("string" !== typeof kV) return `${FV} isn't text.`;
        GV.push({
          path: FV,
          source: kV
        })
      }
      return GV.sort(((VV, GV) => XV(VV.path, GV.path))),
        function(VV) {
          if (0 === VV.length) return "The pack has no .wgsl files.";
          if (VV.length > KV) return `The pack has more than ${KV} .wgsl files.`;
          const GV = new Set;
          for (const {
              path: FV
            }
            of VV) {
            const VV = LV(FV);
            if (null !== VV) return VV;
            if (GV.has(FV)) return `The pack has two files at ${FV}.`;
            GV.add(FV)
          }
          return MV(VV) > fV ? `The pack's .wgsl files are over ${fV/1024} KB in total.` : null
        }(GV) ?? GV
    }

    function dV(VV) {
      const GV = {};
      for (const FV of VV) GV[FV.path] = FV.source;
      return GV
    }

    function XV(VV, GV) {
      return VV < GV ? -1 : VV > GV ? 1 : 0
    }

    function MV(VV) {
      const GV = new TextEncoder;
      let FV = 0;
      for (const {
          source: kV
        }
        of VV) FV += GV.encode(kV).byteLength;
      return FV
    }

    function LV(VV) {
      if (!VV.toLowerCase().endsWith(".wgsl")) return `${VV} isn't a .wgsl file.`;
      if (VV.length > yV) return `A file path is over ${yV} characters.`;
      if (VV.includes("\\") || /[\u0000-\u001f]/.test(VV)) return `${VV} isn't a valid file path.`;
      return VV.split("/").some((VV => "" === VV || "." === VV || ".." === VV)) ? `${VV} isn't a valid file path.` : null
    }
    const jV = /^(.*)\[rot\[([1-4])$/;

    function RV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const kV = new Map;
      GV.forEach(((VV, GV) => {
        let {
          numAnimStates: FV,
          animStartIdx: iV
        } = VV;
        for (let lV = 1; lV < FV; lV++) kV.set(iV + lV - 1, GV)
      }));
      const iV = Object.entries(VV),
        lV = new Map;
      for (const [RV, eV] of iV) {
        const VV = jV.exec(RV);
        "1" === VV?.[2] && lV.set(VV[1], eV + 1)
      }
      const fV = VV => {
          const GV = jV.exec(VV);
          return GV && lV.has(GV[1]) ? {
            root: GV[1],
            rotation: Number(GV[2]) - 1
          } : null
        },
        KV = new Set(iV.map((VV => {
          let [GV] = VV;
          return fV(GV)?.root ?? GV
        }))),
        yV = (VV, FV) => {
          const kV = VV.replace(/_?0$/, "");
          return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
        },
        IV = new Map;
      for (const [jV, RV] of iV) IV.set(RV, yV(fV(jV)?.root ?? jV, RV));
      const dV = iV.reduce(((VV, GV) => {
          let [, FV] = GV;
          return Math.max(VV, FV + 1)
        }), 0),
        XV = Array.from({
          length: dV
        }, ((VV, GV) => ({
          id: GV + 1,
          rotation: 0
        }))),
        MV = new Map,
        LV = new Map;
      for (const [jV, RV] of iV) {
        const VV = fV(jV),
          GV = kV.get(RV);
        if (void 0 !== GV) {
          const FV = IV.get(GV);
          LV.set(jV, {
            name: jV,
            texture: FV,
            kind: "frame"
          }), VV && !LV.has(VV.root) && LV.set(VV.root, {
            name: VV.root,
            texture: FV,
            kind: "frame"
          });
          continue
        }
        const FV = IV.get(RV),
          iV = VV?.root ?? jV;
        if (FV !== iV && LV.set(iV, {
            name: iV,
            texture: FV,
            kind: "frame"
          }), VV) {
          const GV = lV.get(VV.root);
          XV[RV] = {
            id: GV,
            rotation: VV.rotation
          }, MV.set(FV, GV), LV.set(jV, {
            name: jV,
            texture: FV,
            kind: "rotation"
          })
        } else MV.set(FV, RV + 1)
      }
      for (const jV of MV.keys()) LV.delete(jV);
      for (const [jV, RV] of FV) {
        const VV = MV.get(RV);
        void 0 === VV || MV.has(jV) || (MV.set(jV, VV), LV.delete(jV))
      }
      return {
        named: [...MV].sort(((VV, GV) => {
          let [FV] = VV, [kV] = GV;
          return FV < kV ? -1 : FV > kV ? 1 : 0
        })).map((VV => {
          let [GV, FV] = VV;
          return {
            name: GV,
            id: FV
          }
        })),
        aliases: [...LV.values()],
        layers: XV
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);