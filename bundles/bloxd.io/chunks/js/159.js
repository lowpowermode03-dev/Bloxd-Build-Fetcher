export const id = 159;
export const ids = [159, 293];
export const modules = {
  39278: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI
    });
    var AI = eI(73);
    const XI = 2e3,
      aI = 10;

    function KI(II) {
      let {
        waiting: LI,
        store: eI,
        data: KI,
        arrived: SI,
        onArrived: fI,
        onGaveUp: GI
      } = II;
      const uI = (0, AI.useRef)({
        arrived: SI,
        onArrived: fI,
        onGaveUp: GI
      });
      uI.current = {
        arrived: SI,
        onArrived: fI,
        onGaveUp: GI
      }, (0, AI.useEffect)((() => {
        LI && uI.current.arrived(KI) && uI.current.onArrived()
      }), [LI, KI]), (0, AI.useEffect)((() => {
        if (!LI) return;
        let II, AI = !1,
          KI = 0;
        const SI = () => {
            II = setTimeout((() => {
              fI()
            }), XI)
          },
          fI = async () => {
            KI++, await eI.refresh(), AI || uI.current.arrived(eI.getState().data) || (KI >= aI ? uI.current.onGaveUp() : SI())
          };
        return SI(), () => {
          AI = !0, clearTimeout(II)
        }
      }), [LI, eI])
    }
  },
  38967: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      EverythingMenu: () => aJ
    });
    var AI = eI(73),
      XI = eI(97),
      aI = eI(1367),
      KI = eI(1158),
      SI = eI(4126),
      fI = eI(121),
      GI = eI(1438),
      uI = eI(2532),
      yI = eI(6770),
      TI = eI(1792),
      HI = eI(26),
      vI = eI(1315),
      cI = eI(1326),
      JI = eI(1840),
      BI = eI(435),
      hI = eI(725),
      pI = eI(813),
      zI = eI(38975),
      dI = eI(2487),
      CI = eI(5030),
      wI = eI(1784),
      mI = eI(42),
      UI = eI(6643);
    const sI = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function WI(II) {
      return sI.has(II) ? uI.gameBridge.lookup("YC", null) : null
    }

    function FI(II) {
      if (!(0, hI.G)(HI.e.get("clientEscMenuOptions")[II])) return HI.e.get("clientEscMenuOptions")[II];
      const LI = WI(II);
      return null !== LI ? LI[sI.get(II)] : mI.g.getItem(II)
    }

    function lI(II, LI, eI) {
      return null !== eI && II >= LI && eI > II
    }

    function nI(II) {
      let LI, eI = null;
      const AI = {
        own(AI) {
          const XI = function(II, LI) {
            if ((0, hI.G)(mI.g.getItem(II))) return null;
            const eI = "vertical" === sI.get(II) ? 1 : 0;
            return (0, dI.b)((0, yI.g)()[eI], LI[eI], (0, zI.b)(LI)[eI])
          }(II, AI);
          return void 0 !== LI && XI === LI || (eI = XI), eI
        },
        toSave(II, eI, XI) {
          const aI = AI.own(XI);
          return LI = lI(II, eI, aI) ? aI : II, LI
        }
      };
      return AI
    }

    function DI(II, LI, eI) {
      return AI => {
        const XI = LI.own(eI);
        return lI(AI, II, XI) ? `\u2066${`${XI}\xa0\u2192\xa0${AI}`}\u2069` : String(AI)
      }
    }

    function OI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LI;
      if ("useTouchControls" === II) return void(0, UI.d)(LI);
      II in HI.e.get("clientEscMenuOptions") && HI.e.setClientEscMenuOptions({
        [II]: LI
      });
      const AI = WI(II);
      null !== AI && uI.gameBridge.send("setChunkAddDistance", {
        ...AI,
        [sI.get(II)]: LI
      }), mI.g.setItem(II, eI)
    }
    var MI = eI(894),
      NI = eI(1887);
    const ZI = /party\s*voice/i;
    let jI = !1;

    function QI(II) {
      return Object.keys(II).some((II => II.startsWith("__reactFiber$")))
    }
    const iI = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";

    function VI(II) {
      var LI;
      return (null !== (LI = II.textContent) && void 0 !== LI ? LI : "").replace(/\s+/g, " ").trim()
    }

    function EI(II) {
      for (const LI of function(II) {
          const LI = new Set;
          for (const eI of II.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) LI.add(eI);
          for (const eI of [II, ...II.querySelectorAll(iI)])
            for (const II of eI.children) LI.add(II);
          return [...LI]
        }(II))
        if (!QI(LI) || !LI.matches(iI) && ZI.test(VI(LI))) return LI;
      return null
    }

    function xI(II) {
      return II.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const YI = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function rI(II) {
      const LI = document.createTreeWalker(II, NodeFilter.SHOW_TEXT, {
        acceptNode: II => {
          var LI, eI;
          return YI.has(null !== (LI = null === (eI = II.parentElement) || void 0 === eI ? void 0 : eI.tagName.toUpperCase()) && void 0 !== LI ? LI : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let aI = LI.nextNode(); null !== aI; aI = LI.nextNode()) {
        var eI;
        const II = (null !== (eI = aI.textContent) && void 0 !== eI ? eI : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== II) {
          var AI, XI;
          return (null !== (AI = null === (XI = II.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === XI ? void 0 : XI[0]) && void 0 !== AI ? AI : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function RI(II, LI) {
      const eI = xI(LI).slice(0, 40) || "blank";
      return `${(xI(II.toLowerCase())||"none").slice(0,Math.max(23,MI.lb-1-eI.length))}:${eI}`.slice(0, MI.lb)
    }
    const qI = ["bug", "feedback"],
      tI = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      gI = ["idea", "balance", "like", "dislike", "other"],
      PI = {
        bug: tI,
        feedback: gI
      },
      bI = ["minor", "moderate", "urgent"];
    const kI = ["image/png", "image/jpeg", "image/webp"],
      oI = [...kI, "video/mp4", "video/webm"];
    const IL = {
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
    var eL = eI(38984),
      AL = eI(707),
      XL = eI(1464),
      aL = eI(1451),
      KL = eI(1374);
    const SL = 1024 * Number.parseInt("32KB", 10),
      fL = ["recentErrors", "deviceLines"];

    function GL(II) {
      var LI;
      return (new TextEncoder).encode(null !== (LI = JSON.stringify(II)) && void 0 !== LI ? LI : "").length
    }

    function uL(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var II, LI;
          const eI = null !== (II = null === (LI = KL.userContextManager.peekCurrentUserContext()) || void 0 === LI ? void 0 : LI.getMetricsCookies()) && void 0 !== II ? II : null;
          return SL - (null === eI ? 4096 : GL(eI) + 512)
        }(),
        eI = II;
      for (const AI of fL) {
        if (GL(eI) <= LI) break;
        const II = {
          ...eI.context
        };
        delete II[AI], eI = {
          ...eI,
          context: II
        }
      }
      return eI
    }
    var yL = eI(728),
      TL = eI(424),
      HL = eI(1893),
      vL = eI(2225),
      cL = eI(7138),
      JL = eI(2383),
      BL = eI(1713),
      hL = eI(1204),
      pL = eI(1493),
      zL = eI(2286),
      dL = eI(1187),
      CL = eI(1719),
      wL = eI(1828);

    function mL(II, LI) {
      const eI = 10 ** LI;
      return Math.round(II * eI) / eI
    }

    function UL(II, LI) {
      return `${mL(II,1)}x${mL(LI,1)}`
    }

    function sL(II, LI, eI, AI) {
      return `${UL(II,LI)}+${mL(eI,1)}+${mL(AI,1)}`
    }

    function WL() {
      var II, LI;
      const eI = [`inner ${UL(window.innerWidth,window.innerHeight)}`, `screen ${UL(window.screen.width,window.screen.height)}`],
        AI = window.visualViewport;
      AI && eI.push(`visual ${sL(AI.width,AI.height,AI.offsetLeft,AI.offsetTop)}@${mL(AI.scale,2)}`), eI.push(`dpr ${mL(window.devicePixelRatio,2)}`, "fullscreen " + ((0, wL.u)() ? "yes" : "no"));
      const XI = null === (II = window.screen.orientation) || void 0 === II ? void 0 : II.type;
      XI && eI.push(`orientation ${XI}`);
      const aI = null !== (LI = document.getElementById("wasm-game-canvas")) && void 0 !== LI ? LI : document.getElementById("noa-canvas");
      if (aI) {
        const II = aI.getBoundingClientRect(),
          LI = "hidden" === getComputedStyle(aI).visibility ? " hidden" : "";
        eI.push(`canvas ${sL(II.width,II.height,II.left,II.top)}${LI}`)
      } else eI.push("canvas none");
      return eI.join(" ")
    }
    let FL = null;
    var lL = eI(2355);
    async function nL(II) {
      const LI = IL,
        AI = (0, hL.f)(),
        XI = {
          build: "" === AI ? String(yL.b) : `${yL.b}+${AI}`,
          client: JL.p.client,
          site: pI.siteUsed,
          userAgent: navigator.userAgent.slice(0, LI.userAgentLength),
          language: pL.i.get().getCurrentLanguageCode()
        },
        aI = (0, dL.peekVisitSessionId)();
      null !== aI && (XI.visitSessionId = aI);
      const KI = (0, HL.c)().route.slice(0, LI.routeLength);
      "" !== KI && (XI.route = KI), XI.viewport = function() {
        var II;
        return null !== (II = FL) && void 0 !== II ? II : WL()
      }().slice(0, LI.stringLength);
      const SI = (0, cL.i)();
      null !== SI && (XI.replayRecordingId = SI);
      const fI = vL.appBridge.appHello;
      if (fI) {
        XI.app = {
          platform: fI.platform
        };
        const II = [fI.appVersion, "" === fI.build ? "" : `(${fI.build})`].filter(Boolean).join(" ");
        "" !== II && (XI.app.version = II.slice(0, LI.stringLength))
      }
      const GI = (0, CL.n)();
      null !== GI.renderBackend && (XI.renderBackend = GI.renderBackend.slice(0, LI.stringLength));
      const uI = (0, BL.d)();
      if (null !== uI.gameNameWithVariation) {
        XI.game = uI.gameNameWithVariation, null !== uI.lobbyName && (XI.lobby = (0, TL.v)(uI.lobbyName) ? String(uI.lobbyName) : "private");
        const II = function(II) {
          if (null !== II) try {
            return new URL(II).host || void 0
          } catch {
            return
          }
        }(uI.websocketUrl);
        void 0 !== II && (XI.serverId = II.slice(0, LI.stringLength)), null !== GI.fps && (XI.fps = Math.round(10 * GI.fps) / 10), null !== GI.pingMs && (XI.pingMs = Math.round(GI.pingMs))
      } else void 0 !== II && "" !== II && (XI.game = II.slice(0, LI.stringLength));
      const yI = function() {
        const II = IL.recentErrorFieldLength;
        return (0, lL.k)().slice(-IL.recentErrors).map((LI => {
          let {
            atMs: eI,
            kind: AI,
            code: XI,
            message: aI,
            fingerprint: KI
          } = LI;
          const SI = {
            atMs: Math.round(eI),
            kind: AI.slice(0, II),
            code: XI.slice(0, II),
            message: aI
          };
          return null !== KI && (SI.fingerprint = KI), SI
        }))
      }();
      yI.length > 0 && (XI.recentErrors = yI);
      const TI = await async function() {
        let II;
        return await (0, zL.c)((async () => {
          const LI = await eI.e(38).then((() => eI(10224)));
          await (0, zL.c)(LI.clientHintsRead, 300), II = LI.debugDeviceLines().slice(0, IL.deviceLines).map((II => II.slice(0, IL.deviceLineLength)))
        })().catch((II => {
          console.warn("The player report's device lines didn't load", II)
        })), 1500), II
      }();
      return void 0 !== TI && (XI.deviceLines = TI), XI
    }
    var DL = eI(1698),
      OL = eI(1665);
    let ML = null,
      NL = null,
      ZL = !1,
      jL = null,
      QL = 0;
    const iL = new Set;

    function VL() {
      var II;
      return !0 === (null !== (II = ML) && void 0 !== II ? II : NL) && !ZL
    }

    function EL() {
      for (const LI of [...iL]) try {
        LI()
      } catch (II) {
        console.warn("A player report listener threw", II)
      }
    }

    function xL() {
      return null !== jL || null !== ML || performance.now() < QL || (jL = (0, OL.j)(DL.S).catch((II => (console.warn("The player reports flag couldn't be read", II), null))).then((II => {
        jL = null;
        const LI = VL();
        var eI;
        null === II || II.my ? (QL = performance.now() + 6e4, NL = null !== (eI = null === II || void 0 === II ? void 0 : II.on) && void 0 !== eI ? eI : null) : ML = II.on, VL() !== LI && EL()
      }))), VL()
    }

    function YL(II) {
      const {
        maxAttachments: LI,
        contentTypes: eI
      } = function(II) {
        return II ? {
          maxAttachments: 2,
          contentTypes: kI
        } : {
          maxAttachments: 5,
          contentTypes: oI
        }
      }(II);
      return {
        maxFiles: LI,
        contentTypes: eI,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function rL() {
      return YL(function() {
        var II;
        const LI = null === (II = KL.userContextManager.peekCurrentUserContext()) || void 0 === II ? void 0 : II.signedInAccountId();
        return void 0 === LI || null === LI
      }())
    }

    function RL(II, LI) {
      let {
        kind: eI,
        category: AI,
        severity: XI,
        text: aI,
        files: KI
      } = II;
      if (!(eI in PI)) return "invalid";
      if (!PI[eI].includes(AI)) return "badCategory";
      if (! function(II, LI) {
          return void 0 === LI || null === LI ? "bug" !== II : bI.includes(LI)
        }(eI, XI)) return "badSeverity";
      if (aI.length < LI.minTextLength) return "textTooShort";
      if (aI.length > LI.maxTextLength) return "textTooLong";
      if (KI.length > LI.maxFiles) return "tooManyAttachments";
      for (const SI of KI) {
        if (!LI.contentTypes.includes(SI.type)) return "attachmentTypeNotAllowed";
        if (SI.size < 1) return "invalid";
        if (SI.size > LI.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function qL(II, LI) {
      const eI = new Set,
        AI = new Set;
      return await Promise.all(II.map((async II => {
        const XI = LI[II.index];
        void 0 === XI || AI.has(II.index) || (AI.add(II.index), await async function(II, LI) {
          try {
            const eI = await fetch(II.uploadUrl, {
                method: "PUT",
                headers: II.headers,
                body: LI,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, XL.t)(eL.w + (0, eL.x)(LI.size))
              }),
              AI = eI.ok || 412 === eI.status;
            return AI || console.warn(`A player report attachment's upload was answered ${eI.status}`), AI
          } catch (eI) {
            return console.warn("A player report attachment didn't upload", eI instanceof Error ? eI.name : ""), !1
          }
        }(II, XI) && eI.add(II.index))
      }))), LI.flatMap(((II, LI) => eI.has(LI) ? [] : [LI]))
    }

    function tL(II) {
      if (!(II instanceof AL.d)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === II.httpCode) {
        const LI = II.responseBody,
          eI = function(II) {
            return "string" === typeof II && LL.includes(II)
          }(null === LI || void 0 === LI ? void 0 : LI.reason) ? LI.reason : "invalid";
        return "disabled" === eI ? (function() {
          const II = VL();
          ZL = !0, II && EL()
        }(), {
          ok: !1,
          reason: eI
        }) : "rateLimited" === eI ? {
          ok: !1,
          reason: eI
        } : {
          ok: !1,
          reason: "refused",
          refusal: eI
        }
      }
      return 429 === II.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === II.httpCode || 400 === II.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function gL(II) {
      return (0, KL.postJsonWithMetricsCookiesAndJsonResponse)(`${aL.clientSideServerUrls.indexUrl}/index/player-report/submit`, II, {
        retries: 0
      })
    }
    async function PL(II) {
      try {
        if (!1 === ML || ZL) return {
          ok: !1,
          reason: "disabled"
        };
        const eI = {
            ...II,
            text: II.text.trim(),
            files: [...II.files]
          },
          AI = RL(eI, rL());
        if (null !== AI) return {
          ok: !1,
          reason: "refused",
          refusal: AI
        };
        const XI = eI.files.map((II => ({
            contentType: II.type,
            byteLength: II.size
          }))),
          aI = await nL(eI.game).catch((II => (console.warn("A player report's context couldn't be read", II), {}))),
          KI = {
            kind: eI.kind,
            category: eI.category,
            text: eI.text,
            attachments: XI,
            context: aI
          };
        let SI;
        void 0 !== eI.severity && (KI.severity = eI.severity);
        try {
          SI = await async function(II) {
            const LI = uL(II);
            try {
              return await gL(LI)
            } catch (eI) {
              const AI = uL(II, 0);
              if (!(eI instanceof AL.d) || 413 !== eI.httpCode || JSON.stringify(AI) === JSON.stringify(LI)) throw eI;
              return await gL(AI)
            }
          }(KI)
        } catch (LI) {
          return tL(LI)
        }
        const fI = !0 === SI.attachmentsRefused,
          GI = fI ? [] : await qL(Array.isArray(SI.uploads) ? SI.uploads : [], eI.files);
        return {
          ok: !0,
          reportId: String(SI.reportId),
          attachmentsFailed: GI.length,
          attachmentsRefused: fI
        }
      } catch (eI) {
        return console.warn("A player report couldn't be sent", eI instanceof Error ? eI.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }

    function bL() {
      const [II, LI] = (0, AI.useState)(xL);
      return (0, AI.useEffect)((() => {
        const II = () => {
          LI(xL())
        };
        return II(), eI = II, iL.add(eI), () => {
          iL.delete(eI)
        };
        var eI
      }), []), II
    }
    var kL = eI(38995),
      oL = eI(39001),
      Ie = eI(1853),
      Le = eI(1771),
      ee = eI(1864),
      Ae = eI(2203),
      Xe = eI(10176),
      ae = eI(39029),
      Ke = eI(4356),
      Se = eI(1336);

    function fe(II) {
      let {
        setApplySettingsCallback: LI
      } = II;
      const {
        clientEscMenuOptions: eI
      } = (0, HI.n)(["clientEscMenuOptions"]), [XI, aI] = (0, AI.useState)(!1), [KI, SI] = (0, AI.useState)(!1), [fI, GI] = (0, AI.useState)(6400), [uI, yI] = (0, AI.useState)(3600), [TI, vI] = (0, AI.useState)(!1), [cI, JI] = (0, AI.useState)(!1);

      function BI(II) {
        const LI = "screenshot" === II ? SI : aI;
        LI(!0);
        const eI = TI ? "normals" : cI ? "depth" : null;
        ae.devTools.downloadScene(II, {
          width: fI,
          height: uI,
          colouring: eI
        }).catch((II => {
          console.error("Couldn't download the scene", II)
        })).finally((() => {
          LI(!1)
        }))
      }
      return (0, Se.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, Se.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Se.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, Se.jsx)(Ie.f, {
            onClick: Ke.f,
            children: "Open Console"
          })]
        }), (0, Se.jsx)(Xe.e, {
          label: "Disable Ambient Occlusion",
          checked: eI.disableAmbientOcclusion,
          onClick: II => {
            HI.e.setClientEscMenuOptions({
              disableAmbientOcclusion: II
            }), LI(Xe.j)
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), ae.devTools.supports("ambientLight") && (0, Se.jsx)(Xe.i, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: eI.ambientLightIntensity,
          onChange: II => {
            ae.devTools.setAmbientLightIntensity(II).then((() => {
              HI.e.setClientEscMenuOptions({
                ambientLightIntensity: II
              })
            })).catch((II => {
              console.error("Couldn't set the ambient light", II)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), ae.devTools.supports("weaponRaycasts") && (0, Se.jsx)(Xe.e, {
          label: "Show Weapon Raycasts",
          checked: eI.showWeaponRaycasts,
          onClick: II => {
            HI.e.setClientEscMenuOptions({
              showWeaponRaycasts: II
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, Se.jsx)(Xe.e, {
          label: "Hide Nametags",
          checked: eI.hideNametags,
          onClick: II => {
            HI.e.setClientEscMenuOptions({
              hideNametags: II
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), ae.devTools.supports("sceneDownload") && (0, Se.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Se.jsx)(Xe.e, {
            label: "Apply normal-based coloring",
            checked: TI,
            onClick: II => {
              vI(II), II && JI(!1)
            },
            circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
          }), (0, Se.jsx)(Xe.e, {
            label: "Apply depth-based coloring",
            checked: cI,
            onClick: II => {
              JI(II), II && vI(!1)
            },
            circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
          }), (0, Se.jsxs)("div", {
            className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
            children: [(0, Se.jsx)("div", {
              className: "SettingLabel",
              children: "Screenshot size in pixels (width x height)"
            }), (0, Se.jsx)(Ae.c, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (II, LI) => {
                const eI = parseInt(II) || 6400;
                GI(eI)
              },
              placeholderText: "width",
              maxLength: 10,
              defaultValue: fI.toString()
            }), (0, Se.jsx)("span", {
              children: "X"
            }), (0, Se.jsx)(Ae.c, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (II, LI) => {
                const eI = parseInt(II) || 3600;
                yI(eI)
              },
              placeholderText: "height",
              maxLength: 10,
              defaultValue: uI.toString()
            }), (0, Se.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, Se.jsxs)(Ie.f, {
                onClick: () => {
                  BI("screenshot")
                },
                disabled: KI,
                children: [KI && (0, Se.jsx)(ee.e, {}), "Download Screenshot"]
              }), (0, Se.jsxs)(Ie.f, {
                onClick: () => {
                  BI("glb")
                },
                disabled: XI,
                children: [XI && (0, Se.jsx)(ee.e, {}), "Download GLB"]
              })]
            })]
          }), (0, Se.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var Ge = eI(3846),
      ue = eI(5600),
      ye = eI(38866),
      Te = eI(4788),
      He = eI(4802),
      ve = eI(1518),
      ce = eI(748),
      Je = eI(1921),
      Be = eI(4448);

    function he() {
      const {
        t: II
      } = (0, GI.C)(), {
        userContext: LI
      } = (0, aI.d)(), eI = (0, Je.useNavigatePreserveSearch)();
      return (0, Se.jsxs)("div", {
        className: "AccountSettingsInGameNameRow",
        children: [(0, Se.jsx)("div", {
          className: "AccountSettingsInGameName",
          children: (0, ve.d)(LI.getPlayerName(), !fI.featureFlags.canSeeRealPlayerNames)
        }), (0, Se.jsxs)(Ie.W, {
          className: "AccountSettingsEditName",
          title: II("playerProfile:changeName"),
          onClick: () => {
            (0, Be.k)(), eI((0, ce.h)({
              name: LI.getPlayerName()
            }), {
              state: Be.d
            })
          },
          children: [(0, Se.jsx)(Le.d, {
            name: "pen"
          }), " ", II("general:edit")]
        })]
      })
    }
    var pe = eI(4371),
      ze = eI(2767),
      de = eI(2894),
      Ce = eI(38849),
      we = eI(1905),
      me = eI(441),
      Ue = eI(692),
      se = eI(4034),
      We = eI(2683),
      Fe = eI(6602),
      le = eI(1473),
      ne = eI(4614),
      De = eI(1736),
      Oe = eI(4558),
      Me = eI(5018);

    function Ne(II) {
      let {
        preview: LI
      } = II;
      const {
        t: eI
      } = (0, GI.C)(), AI = (0, Me.i)(LI, "store:retiredRankRefundText"), XI = LI.premiumCurrency.toLocaleString();
      return (0, Se.jsx)(Se.Fragment, {
        children: eI("store:retiredRankRefundText", {
          time: AI,
          amount: XI,
          superFriendLimit: (0, le.e)([Ue.q.rank]),
          friendLimit: (0, le.e)([])
        })
      })
    }

    function Ze(II, LI) {
      De.NotificationProvider.showAlertPopup({
        title: II,
        textOpts: LI,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function je(II, LI, eI) {
      const AI = LI instanceof AL.d ? LI.errorMessageForUser : null;
      null === AI && console.error(`Retired rank refund: ${II} failed:`, LI), Ze(null !== AI && void 0 !== AI ? AI : eI)
    }

    function Qe(II) {
      let {
        className: LI
      } = II;
      const {
        t: eI
      } = (0, GI.C)(), [XI, aI] = (0, AI.useState)(!1);
      return (0, Se.jsx)(Ie.g, {
        className: LI,
        loading: XI,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          aI(!0), async function() {
            let II;
            try {
              II = await (0, ne.k)()
            } catch (LI) {
              return void je("loading the preview", LI, "store:rankCheckFailed")
            }
            if (!0 === await De.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, Se.jsx)(Ne, {
                  preview: II
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const II = await (0, ne.q)();
              (await KL.userContextManager.getCurrentUserContext()).setRanks(II.ranks), Oe.premiumCurrencyWalletStore.refresh(), Ze("store:retiredRankRefunded", {
                title: {
                  amount: II.premiumCurrency.toLocaleString()
                }
              })
            } catch (LI) {
              je("refunding", LI, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            aI(!1)
          }))
        },
        children: eI("store:retiredRankRefund")
      })
    }
    var ie = eI(4632),
      Ve = eI(6593),
      Ee = eI(6600);
    var xe = eI(6459),
      Ye = eI(4793),
      re = eI(4692),
      Re = eI(2665),
      qe = eI(9801);
    var te = eI(5008);

    function ge(II) {
      var LI;
      let {
        className: eI
      } = II;
      const {
        t: AI
      } = (0, GI.C)(), XI = function() {
        const {
          userContext: II
        } = (0, aI.d)(), {
          superRankInfo: LI
        } = II, eI = (0, me.vc)(LI) ? LI.tier : null, AI = null === eI ? null : (0, Ue.m)(eI), XI = null === AI ? null : {
          entitlementId: AI,
          placementId: (0, se.i)(Ue.e.id).placementId,
          renewalPlacementIdOf: II => (0, re.d)({
            productId: II
          }) ? Re.s : null
        }, KI = (0, qe.g)(XI, null !== eI || II.ranksMayChange);
        return {
          ...KI,
          tierId: null === KI.subscription ? null : eI
        }
      }(), KI = null === XI.tierId ? "" : AI((0, se.i)(XI.tierId).nameKey), SI = null === (LI = XI.subscription) || void 0 === LI ? void 0 : LI.info, fI = void 0 !== SI && (0, re.d)({
        productId: (0, qe.c)(SI)
      });
      return (0, Se.jsx)(te.h, {
        management: XI,
        name: KI,
        weeklyName: fI ? AI("store:weeklyPlan", {
          rank: KI
        }) : null,
        className: eI
      })
    }
    var Pe = eI(4993),
      be = eI(3137),
      ke = eI(4588),
      oe = eI(2629),
      IA = eI(4654),
      LA = eI(4563),
      eA = eI(2102),
      AA = eI(4713),
      XA = eI(5e3),
      aA = eI(4987);

    function KA(II) {
      const {
        t: LI,
        selectedLanguage: eI
      } = (0, GI.C)(), {
        userContext: XI
      } = (0, aI.d)(), {
        superRankInfo: KI
      } = XI, SI = (0, oe.usePurchasesAllowed)(), fI = II && ((0, me.vc)(KI) || XI.ranksMayChange) && SI, {
        accountId: uI,
        data: yI
      } = (0, LA.i)(AA.d, fI);
      if ((0, AI.useEffect)((() => {
          if (fI) return AA.d.watchAccount(), AA.d.refreshOnPush(eA.d, "billing")
        }), [fI]), !fI || !(0, me.vc)(KI) || null === yI || uI !== XI.whamm) return null;
      const TI = (0, Ue.m)(KI.tier),
        HI = null === TI ? null : (0, aA.b)(yI, TI, Date.now());
      if (null === HI) return null;
      const vI = HI.renews ? "store:renewsOn" : "store:endsOn",
        cI = (0, GI.c)(eI.code, vI, HI.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        JI = (0, oe.getBillingStore)(),
        BI = null !== JI && (0, IA.k)(JI) ? (0, XA.g)(yI, JI) : null;
      return {
        text: LI(vI, {
          date: cI
        }),
        manageUrl: BI
      }
    }
    var SA = eI(5108),
      fA = eI(5170),
      GA = eI(1309),
      uA = eI.n(GA);

    function yA(II) {
      let {
        subscribable: LI,
        days: eI,
        price: XI,
        buying: aI,
        onBuyDays: KI
      } = II;
      const {
        t: SI
      } = (0, GI.C)(), [fI, uI] = (0, AI.useState)(oe.subscriptionsSold), yI = (0, SA.f)(LI && fI), TI = LI && fI && !yI;
      return (0, Se.jsxs)(Se.Fragment, {
        children: [LI && (0, Se.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, Se.jsx)(fA.c, {
            onOfferedChange: uI,
            source: "accountSettings"
          })
        }), TI && (0, Se.jsx)(SA.c, {
          days: eI,
          price: XI,
          disabled: aI,
          onClick: KI
        }), !TI && (0, Se.jsxs)(Ie.k, {
          className: uA()("AccountSettingsHyperRankProlong", {
            GemSalientB: yI
          }),
          loading: aI,
          onClick: KI,
          children: [(0, Se.jsx)(se.e, {}), SI("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: eI,
            price: XI
          })]
        })]
      })
    }
    var TA = eI(1533),
      HA = eI(38871),
      vA = eI(5536),
      cA = eI(4083);

    function JA() {
      const {
        t: II
      } = (0, GI.C)(), {
        data: LI,
        failed: eI
      } = (0, LA.i)(vA.i, !0);
      return 0 === (null === LI || void 0 === LI ? void 0 : LI.length) || null === LI && !eI ? null : (0, Se.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, Se.jsx)("div", {
          className: "AccountSettingsLabel",
          children: II("paymentHistory:title")
        }), null === LI && eI && (0, Se.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: II("paymentHistory:loadFailed")
        }), null !== LI && (0, Se.jsx)("ul", {
          className: "PaymentHistoryList",
          children: LI.map((LI => (0, Se.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, Se.jsx)(cA.b, {
              entry: LI
            }), (0, Se.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, Se.jsx)("div", {
                children: (0, cA.f)(II, LI)
              }), (0, Se.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(LI.at).toLocaleDateString(), "number" === typeof LI.orderId && ` \xb7 ${II("paymentHistory:order",{orderId:LI.orderId})}`]
              })]
            })]
          }, (0, vA.e)(LI))))
        })]
      })
    }
    var BA = eI(2660),
      hA = eI(4981),
      pA = eI(9772),
      zA = eI(9779),
      dA = eI(9792),
      CA = eI(9829),
      wA = eI(3092),
      mA = eI(9809),
      UA = eI(4089),
      sA = eI(9826);

    function WA() {
      return BA.h ? (0, Se.jsx)(FA, {}) : null
    }

    function FA() {
      var II, LI;
      const {
        t: eI
      } = (0, GI.C)(), {
        data: AI,
        failed: XI
      } = (0, pA.h)(), aI = (0, qe.g)(zA.l, !0), KI = null !== (II = null === AI || void 0 === AI ? void 0 : AI.active) && void 0 !== II ? II : [], SI = (0, dA.g)(aI), fI = (0, zA.h)(aI.subscription, null !== (LI = null === SI || void 0 === SI ? void 0 : SI.movingTo) && void 0 !== LI ? LI : null, KI), uI = null !== AI && (AI.ownedCores > 0 || KI.length > 0) || null !== aI.subscription && (null !== AI || XI), yI = null !== AI && aI.loaded && !uI, TI = (0, sA.i)(yI);
      return uI || null !== TI ? (0, Se.jsxs)("div", {
        className: "SettingBox AccountSettingsMemberCores",
        children: [(0, Se.jsxs)("div", {
          className: "AccountSettingsLabel AccountSettingsLabelMemberCores",
          children: [(0, Se.jsx)(UA.g, {}), eI("memberCores:planName"), null !== AI && AI.ownedCores > 0 && (0, Se.jsxs)("div", {
            className: "AccountSettingsMemberCoresFree",
            children: ["(", eI("memberCores:freeCount", {
              free: String(AI.freeCores),
              owned: String(AI.ownedCores)
            }), ")"]
          })]
        }), null !== TI && (0, Se.jsxs)(Se.Fragment, {
          children: [(0, Se.jsx)("div", {
            className: "SettingNote",
            children: eI("memberCores:getNote")
          }), (0, Se.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, Se.jsxs)(Ie.k, {
              className: "AccountSettingsMemberCoresAction",
              to: wA.e,
              analyticsClick: {
                id: "settings.member_cores",
                value: "get"
              },
              onClick: vI.e,
              children: [(0, Se.jsx)(UA.g, {}), eI("memberCores:fromPrice", {
                price: (0, hA.f)(eI, TI.smallestPlan, "long")
              })]
            })
          })]
        }), uI && (0, Se.jsxs)(Se.Fragment, {
          children: [(0, Se.jsx)(mA.b, {
            management: aI,
            backsMemberships: null === AI || KI.length > 0
          }), null === AI && (0, Se.jsx)("div", {
            className: "SettingNote",
            children: eI("memberCores:loadFailed")
          }), KI.length > 0 && (0, Se.jsxs)("div", {
            className: "AccountSettingsMemberCoresList",
            children: [(0, pA.f)(AI, aI) && (0, Se.jsx)("div", {
              className: "SettingNote",
              children: eI("memberCores:coresEnded")
            }), KI.map((II => {
              var LI;
              return (0, Se.jsx)(CA.d, {
                delegation: II,
                endsAt: null !== (LI = fI.get(II.delegationId)) && void 0 !== LI ? LI : null,
                compact: !0
              }, II.delegationId)
            }))]
          }), (0, Se.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, Se.jsx)(Ie.g, {
              className: "AccountSettingsMemberCoresAction",
              to: wA.e,
              analyticsClick: {
                id: "settings.member_cores",
                value: "mine"
              },
              onClick: vI.e,
              children: eI("memberCores:title")
            })
          })]
        })]
      }) : null
    }
    var lA = eI(2896),
      nA = eI(39037),
      DA = eI(39046);

    function OA() {
      De.NotificationProvider.showCustomPopup({
        body: II => (0, Se.jsx)(DA.d, {
          initialCode: null,
          onSpend: () => {
            II(), (0, be.r)({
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

    function MA() {
      const {
        t: II
      } = (0, GI.C)();
      return (0, nA.g)() ? (0, Se.jsxs)("div", {
        className: "SettingBox",
        children: [(0, Se.jsx)("div", {
          className: "AccountSettingsLabel",
          children: II("giftCardRedeem:settingsLabel")
        }), (0, Se.jsx)(lA.b, {
          onClick: OA,
          children: II("giftCardRedeem:link")
        })]
      }) : null
    }
    var NA = eI(5182),
      ZA = eI(1490),
      jA = eI(7074),
      QA = eI(1097),
      iA = eI(1702),
      VA = eI(2940),
      EA = eI(4303);
    const xA = {
      appStore: {
        name: XA.k.appStore,
        ...BI.Fc.appStore
      },
      googlePlay: {
        name: XA.k.googlePlay,
        ...BI.Fc.googlePlay
      },
      discord: {
        name: XA.k.discord,
        ...BI.Fc.discord
      }
    };

    function YA(II) {
      let {
        warnings: LI,
        subscriptions: eI
      } = II;
      const {
        t: AI
      } = (0, GI.C)();
      return (0, Se.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [LI.map((II => (0, Se.jsx)("div", {
          className: "DeleteAccountSubtitleWarning",
          children: AI(II)
        }, II))), null === eI && (0, Se.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: AI("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== eI && eI.length > 0 && (0, Se.jsxs)(Se.Fragment, {
          children: [(0, Se.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: AI("auth:deleteAccountStoreSubscriptions")
          }), (0, Se.jsx)(EA.c, {
            className: "DeleteAccountSubtitleLinks",
            links: eI.map((II => {
              let {
                store: LI,
                managementUrl: eI
              } = II;
              return {
                ...xA[LI],
                url: eI
              }
            }))
          })]
        })]
      })
    }

    function rA(II) {
      let {
        deletion: LI
      } = II;
      const {
        t: eI,
        selectedLanguage: AI
      } = (0, GI.C)(), XI = II => null === II ? "" : (0, GI.c)(AI.code, LI.message, II, {
        dateStyle: "medium"
      });
      return (0, Se.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [eI(LI.message, {
          date: XI(LI.erasesAt),
          until: XI(LI.keptUntil),
          reviewDate: XI(LI.reviewAt)
        }), (0, Se.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: eI("auth:accountDeletionFooter")
        })]
      })
    }
    var RA = eI(7100);

    function qA() {
      const {
        userContext: II,
        isUserContextUpdating: LI
      } = (0, aI.d)(), {
        t: eI
      } = (0, GI.C)(), [XI, KI] = (0, AI.useState)(!1), [SI, uI] = (0, AI.useState)(null), [yI, TI] = (0, AI.useState)(null), vI = (0, VA.c)(), cI = LI || XI, JI = XI || LI && (null === yI || void 0 === yI ? void 0 : yI.account) === II.whamm;
      return (0, Se.jsxs)("div", {
        className: "AccountSettingsDeleteAccount",
        children: [(0, Se.jsxs)(lA.b, {
          onClick: async function() {
            if (!XI) {
              KI(!0);
              try {
                const LI = await async function() {
                  const [LI, AI] = await Promise.all([(0, XA.c)(), gA(II)]);
                  if (!vI.current) return ZA.c.ok();
                  const XI = (0, ve.d)(II.getPlayerName(), !fI.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await De.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: XI
                        }
                      },
                      subtitle: (0, Se.jsx)(YA, {
                        warnings: tA(II.hasLogin(), AI),
                        subscriptions: LI
                      }),
                      confirmText: "auth:deleteAccount",
                      tone: "destructive",
                      typedConfirm: AI ? eI("auth:deleteAccountTypedConfirm", {
                        playerName: XI
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return ZA.c.ok();
                  const aI = await (0, KL.postJsonWithMetricsCookiesAndJsonResponse)(`${aL.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: HI.e.get("gameState")
                  }, {
                    retries: 3
                  }, II.getMetricsCookies());
                  if (aI.error) return ZA.c.error(aI.error);
                  const {
                    deletion: KI
                  } = aI;
                  return await De.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, Se.jsx)(rA, {
                      deletion: KI
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, pI.isDiscordClient)() && (0, iA.t)("User deleted their account"), RA.c.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), TI({
                    account: II.whamm
                  }), (0, jA.f)(II.whamm, {
                    keepStoredGuest: !0
                  }), ZA.c.ok()
                }(), AI = LI.isError() ? LI.asError().message : null;
                uI(AI)
              } catch (LI) {
                console.error("Failed to delete account:", LI), uI(eI("auth:genericDeleteAccountError"))
              }
              KI(!1)
            }
          },
          className: "AccountSettingsDeleteAccountLink",
          disabled: cI,
          children: [eI("auth:deleteAccount"), JI ? (0, Se.jsx)("span", {
            className: "DeletingAccountLoader",
            children: (0, Se.jsx)(ee.e, {})
          }) : (0, Se.jsx)(Le.d, {
            name: "arrow-up-right-from-square"
          })]
        }), SI && (0, Se.jsx)("div", {
          className: "DeleteAccountError",
          children: SI
        })]
      })
    }

    function tA(II, LI) {
      const eI = II ? ["auth:deleteAccountPromptWarning"] : [LI ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"];
      return (0, pI.isDiscordClient)() ? [...eI, "auth:discordActivityKickWarning"] : eI
    }
    async function gA(II) {
      try {
        const {
          accountCreatedAt: LI
        } = await (0, QA.i)(we.b.getPlayerProfile(II, {
          lowerCaseName: II.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== LI && Date.now() - LI >= 7 * me.f
      } catch (LI) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", LI), !0
      }
    }
    var PA = eI(5285),
      bA = eI(6420),
      kA = eI(6411);

    function oA() {
      const {
        t: II
      } = (0, GI.C)(), {
        blockNonFriends: LI
      } = (0, HI.n)(["blockNonFriends"]), {
        userContext: eI
      } = (0, aI.d)(), [XI, KI] = (0, AI.useState)(!1), [SI, fI] = (0, AI.useState)(!1);
      return (0, Se.jsx)(Xe.e, {
        label: II("settingsMenu:blockNonFriends"),
        circleInfoText: II("settingsMenu:blockNonFriendsInfo"),
        note: SI ? II("settingsMenu:blockNonFriendsFailed") : void 0,
        checked: LI,
        disabled: XI,
        onClick: II => {
          (0, NI.reportAnalyticsClick)({
            id: "social.block_non_friends",
            value: II ? "on" : "off"
          }), KI(!0), fI(!1), we.b.setBlockNonFriends(eI, II).then((() => {
            HI.e.set({
              blockNonFriends: II
            })
          })).catch((II => {
            console.error("[BlockNonFriendsCheckbox] Failed to change blocking non-friends", II), fI(!0)
          })).finally((() => {
            KI(!1)
          }))
        }
      })
    }

    function IX() {
      const {
        t: II
      } = (0, GI.C)(), {
        data: LI,
        failed: eI
      } = (0, LA.i)(PA.c, !0), AI = null === LI ? null : (0, PA.g)(LI);
      return (0, Se.jsxs)(Se.Fragment, {
        children: [(0, Se.jsx)(oA, {}), (0, Se.jsxs)("div", {
          className: "SettingBox BlockedAndIgnoredPlayers",
          children: [(0, Se.jsx)("div", {
            className: "AccountSettingsLabel",
            children: II("settingsMenu:blockedAndIgnoredPlayers")
          }), null === AI && !eI && (0, Se.jsx)(ee.e, {}), null === AI && eI && (0, Se.jsxs)("div", {
            className: "BlockedAndIgnoredPlayersError",
            children: [II("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, Se.jsx)(Ie.f, {
              className: "SmallTextLight",
              onClick: () => {
                PA.c.refresh()
              },
              children: II("general:tryAgain")
            })]
          }), 0 === (null === AI || void 0 === AI ? void 0 : AI.length) && (0, Se.jsx)("div", {
            className: "BlockedAndIgnoredPlayersEmpty",
            children: II("settingsMenu:noBlockedOrIgnoredPlayers")
          }), null !== AI && AI.length > 0 && (0, Se.jsx)("ul", {
            className: "BlockedAndIgnoredPlayersList",
            children: AI.map((LI => {
              let {
                name: eI,
                exclusion: AI
              } = LI;
              const XI = kA.g[AI];
              return (0, Se.jsxs)("li", {
                className: "BlockedAndIgnoredPlayer",
                children: [(0, Se.jsx)("div", {
                  className: "BlockedAndIgnoredPlayerName",
                  children: eI
                }), (0, Se.jsx)(Ie.g, {
                  className: "SmallTextLight",
                  onClick: () => {
                    (0, bA.d)(XI, eI, {
                      chatMessage: null
                    })
                  },
                  children: II(kA.i[XI].text)
                })]
              }, eI)
            }))
          })]
        })]
      })
    }
    const LX = (0, AI.memo)((function(II) {
      var LI;
      let {
        inGame: eI
      } = II;
      const {
        t: XI,
        selectedLanguage: KI
      } = (0, GI.C)(), {
        hideSocialLocationFrom: SI
      } = (0, HI.n)(["hideSocialLocationFrom"]), uI = (0, oe.usePurchasesAllowed)(), yI = (0, NA.h)();
      (0, Ye.j)();
      const TI = (0, Ge.b)(),
        {
          userContext: vI,
          isUserContextUpdating: cI
        } = (0, aI.d)();
      (0, pe.h)();
      const JI = (0, me.hc)((0, GI.o)(KI.code, "general:timeLeft"), vI.superRankInfo),
        BI = null === (LI = KA(!0)) || void 0 === LI ? void 0 : LI.text,
        hI = Date.now(),
        pI = (0, We.g)(hI),
        zI = (0, se.q)(hI),
        dI = (0, We.f)(hI),
        CI = (0, se.i)(pI.id),
        {
          purchasing: wI,
          error: mI,
          purchase: UI
        } = (0, Te.d)(He.e),
        sI = dI && (0, Se.jsxs)(Ie.k, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, ke.d)({
              productId: zI.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, Se.jsx)(se.e, {}), XI(CI.giftKey)]
        }),
        WI = (0, se.f)(vI.getPlayerRanks(), hI),
        FI = (0, se.m)(vI.superRankInfo, hI),
        lI = function() {
          var II;
          return (0, ie.c)(DL.db, (null !== (II = (0, Ee.h)()) && void 0 !== II ? II : Ve.j).settingsLine)
        }(),
        nI = (0, xe.d)(null !== FI && void 0 !== FI ? FI : hI, "superRankEnds:settingsLine"),
        DI = pI.id !== Ue.q.id || (0, me.vc)(vI.superRankInfo),
        OI = DI && !WI && (0, me.vc)(vI.superRankInfo) ? vI.superRankInfo : null,
        MI = JI ? XI("general:timeLeft", {
          time: JI
        }) : !(DI && uI) && BI,
        [ZI, jI] = (0, AI.useState)(!1),
        QI = (0, AI.useRef)(null);
      (0, ue.c)(QI, eI);
      const iI = (0, ze.d)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        VI = vI !== KL.NULL_USER_CONTEXT && !vI.isLoggedIn() && 0 !== (null === iI || void 0 === iI ? void 0 : iI.length),
        [EI, xI] = (0, AI.useState)([]),
        [YI, rI] = (0, AI.useState)(!1),
        RI = vI.playerHasRank("youtuber"),
        qI = (0, AI.useCallback)((() => we.b.getPlayerProfile(vI, {
          lowerCaseName: vI.getPlayerName().toLowerCase()
        }).then((II => {
          xI(II.socialLinks)
        })).catch((II => {
          console.error("Failed to refresh social links", II)
        }))), [vI]);
      (0, AI.useEffect)((() => {
        const II = setInterval(TI, 1e3);
        return () => {
          clearInterval(II)
        }
      }), [TI]), (0, AI.useEffect)((() => {
        if (!RI || cI) return;
        let II = !1;
        return rI(!0), xI([]), we.b.getPlayerProfile(vI, {
          lowerCaseName: vI.getPlayerName().toLowerCase()
        }).then((LI => {
          II || xI(LI.socialLinks)
        })).catch((II => {
          console.error("Failed to load social links", II)
        })).finally((() => {
          II || rI(!1)
        })), () => {
          II = !0
        }
      }), [RI, cI, vI]);
      const tI = (0, Se.jsxs)("div", {
        className: "AccountSettingsLabel AccountSettingsNameLabel",
        children: [XI("homePage:discordNamePopupTitle"), (0, Se.jsxs)(Je.LinkPreserveSearch, {
          className: "AccountSettingsViewProfile",
          to: (0, ce.h)({
            name: vI.getPlayerName()
          }),
          showPress: !0,
          ...(0, pe.e)(vI, {
            closeMenus: !eI,
            plainClicksOnly: !0
          }),
          children: [(0, Se.jsx)(Le.d, {
            name: "arrow-up-right-from-square"
          }), " ", XI(eI ? "profileCard:viewProfileLeavesGame" : "profileCard:viewProfile")]
        })]
      });
      return (0, Se.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [eI && (0, Se.jsx)(TA.b, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: XI("settingsMenu:accountSettingsInGameWarning")
        }), eI && (0, Se.jsxs)("div", {
          className: "SettingBox AccountSettingsInGameProfile SmallTextLight",
          children: [tI, (0, Se.jsx)(he, {})]
        }), (0, Se.jsxs)("div", {
          ref: QI,
          className: uA()("AccountSettingsLockable", {
            AccountSettingsLocked: eI
          }),
          "data-pad-ignore": eI || void 0,
          children: [!eI && (0, Se.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [tI, (0, Se.jsx)(Ce.e, {})]
          }), (0, Se.jsx)(Xe.e, {
            label: (() => {
              if ((0, le.q)(SI)) {
                const II = (0, GI.o)(KI.code, "general:timeLeft"),
                  LI = (0, me.Y)(II, Date.now(), SI + le.o);
                return `${XI("settingsMenu:hideSocialLocation")} (${XI("general:timeLeft",{time:LI})})`
              }
              return XI("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const II = !(0, le.q)(SI);
              (0, NI.reportAnalyticsClick)({
                id: "social.hide_location",
                value: II ? "on" : "off"
              }), jI(!0), we.b.setHideSocialLocation(vI, II).then((() => {
                HI.e.set({
                  hideSocialLocationFrom: II ? Date.now() : null
                })
              })).finally((() => {
                jI(!1)
              }))
            },
            checked: (0, le.q)(SI),
            disabled: ZI
          }), RI && (0, Se.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, Se.jsx)("div", {
              className: "AccountSettingsLabel",
              children: XI("settingsMenu:socialLinks")
            }), YI && (0, Se.jsx)(ee.e, {}), !YI && (0, Se.jsx)(HA.c, {
              socialLinks: EI,
              editable: !0,
              userContext: vI,
              onLinksUpdated: qI
            })]
          }), !eI && (0, Se.jsxs)("div", {
            className: "SettingBox",
            children: [(0, Se.jsx)("div", {
              className: "AccountSettingsLabel",
              children: XI(VI ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, Se.jsx)(de.b, {
              showProgressUpdateMessage: !0,
              withLostAccountLink: !0
            }), (0, ye.e)(vI) && (0, Se.jsxs)(Se.Fragment, {
              children: [(0, Se.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, Se.jsx)(ye.c, {
                className: "AccountSettingsSignedInButton"
              })]
            }), (0, Se.jsx)(qA, {})]
          }), eI && (0, Se.jsx)(qA, {}), null !== OI && (0, Se.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, Se.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, Se.jsx)(se.d, {
                tierId: OI.tier
              })
            }), (0, Se.jsx)(ge, {})]
          }), !WI && uI && (0, Se.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, Se.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, Se.jsx)(se.d, {
                tierId: pI.id
              })
            }), null !== FI && (0, Se.jsx)(Fe.c, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: FI,
              timeLeft: lI ? nI : void 0
            }), (0, Se.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, Se.jsxs)(Ie.k, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, be.r)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, Se.jsx)(se.e, {}), XI(null !== FI ? "store:upgradeToHyperRank" : CI.getKey)]
              }), null !== FI && (0, Se.jsx)(Qe, {
                className: "AccountSettingsHyperRankProlong"
              }), sI]
            }), (0, Se.jsx)(NA.b, {
              ...yI
            })]
          }), WI && (0, Se.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, Se.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, Se.jsx)(se.d, {
                tierId: pI.id
              }), MI && (0, Se.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", MI, ")"]
              })]
            }), DI && (0, Se.jsx)(ge, {}), uI && dI && (0, Se.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, me.vc)(vI.superRankInfo) && (0, Se.jsx)(yA, {
                subscribable: pI.id === Ue.e.id,
                days: zI.product.days,
                price: zI.price,
                buying: wI,
                onBuyDays: () => {
                  UI(zI.id, "accountSettings")
                }
              }), sI]
            }), mI && (0, Se.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: XI(mI)
            }), (0, Se.jsx)(NA.b, {
              ...yI
            })]
          }), (0, Se.jsx)(Pe.c, {
            className: "SettingBox",
            labelClassName: "AccountSettingsLabel"
          }), (0, Se.jsx)(WA, {}), (0, Se.jsx)(MA, {}), (0, Se.jsx)(JA, {}), fI.featureFlags.useSocialFeatures && (0, Se.jsx)(IX, {})]
        })]
      })
    }));
    var eX = eI(39065),
      AX = eI(5136),
      XX = eI(39076),
      aX = eI(2593),
      KX = eI(12832),
      SX = eI(39081);

    function fX() {
      const {
        t: II
      } = (0, GI.C)();
      return (0, aX.m)("localPlayerAlive") ? (0, Se.jsx)(KX.d, {
        icon: "camera-alt",
        title: II("screenshotMode:title"),
        sub: II("screenshotMode:entrySub"),
        onClick: SX.h
      }) : null
    }
    var GX = eI(39088),
      uX = eI(39091);
    const yX = [.8, .9, 1, 1.1, 1.25];

    function TX(II, LI) {
      if (null !== II && "site" !== II) return LI("disableChat" === II ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
    }
    const HX = (0, AI.memo)((function(II) {
      let {
        inGame: LI
      } = II;
      const {
        t: eI,
        selectedLanguage: AI
      } = (0, GI.C)(), {
        clientEscMenuOptions: XI,
        showDebugOverlay: aI,
        isTouchScreen: KI
      } = (0, HI.n)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), uI = (0, SI.j)("hideCoordinates"), yI = (0, XX.i)(), TI = (0, uX.f)(XI, KI);
      let vI = "settingsMenu:showCoordinates",
        cI = "settingsMenu:showChunkCoordinates";

      function JI(II) {
        const LI = new Intl.DisplayNames([II], {
          type: "language"
        }).of(II);
        return LI.charAt(0).toUpperCase() + LI.slice(1)
      }
      return uI && (vI = "settingsMenu:showCoordinatesHidden", cI = "settingsMenu:showChunkCoordinatesHidden"), (0, Se.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [LI && fI.featureFlags.canUseInviteLinks && (0, Se.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Se.jsx)("div", {
            className: "SettingsMenuInviteHeader",
            children: eI("settingsMenu:inviteLink")
          }), (0, Se.jsx)(eX.e, {})]
        }), (0, Se.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Se.jsx)("div", {
            className: "SliderText SettingsMenuLanguageLabel",
            children: eI("settingsMenu:language")
          }), (0, Se.jsx)(AX.c, {
            options: Object.entries(GI.j).map((II => {
              let [LI, eI] = II;
              return {
                label: (0, Se.jsxs)("div", {
                  className: "SettingsMenuLanguageOption",
                  children: [(0, Se.jsx)("img", {
                    src: eI.flagImg,
                    alt: "flag"
                  }), (0, Se.jsxs)("span", {
                    children: [JI(LI), " ", (0, Se.jsxs)("span", {
                      className: "SettingsMenuLanguageOptionCode",
                      children: ["(", LI, ")"]
                    })]
                  })]
                }),
                value: LI
              }
            })),
            value: AI.code,
            onChange: II => {
              pL.i.get().setCurrentLanguage(II.value)
            }
          })]
        }), (0, Se.jsx)(Xe.g, {
          label: eI("settingsMenu:uiSize"),
          options: yX.map((II => ({
            value: String(II),
            label: `${Math.round(100*II)}%`
          }))),
          value: String(XI.uiSize),
          onChange: II => {
            HI.e.setClientEscMenuOptions({
              uiSize: Number(II)
            })
          },
          circleInfoText: eI("settingsMenu:uiSizeInfo")
        }), LI && KI && (0, GX.b)() && (0, Se.jsx)(fX, {}), !(0, fI.isMobileApp)() && (0, wL.l)() && fI.featureFlags.useForceRotateForceFullscreenOverlay && (0, Se.jsx)(Xe.e, {
          label: eI("settingsMenu:disableFullscreenMode"),
          checked: XI.disableFullscreen,
          onClick: II => {
            HI.e.setClientEscMenuOptions({
              disableFullscreen: II
            })
          }
        }), (0, Se.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Se.jsx)(Xe.e, {
            label: eI(vI),
            checked: XI.showCoordinates,
            onClick: II => {
              HI.e.setClientEscMenuOptions({
                showCoordinates: II
              })
            },
            disabled: uI
          }), (0, Se.jsx)(Xe.e, {
            label: eI(cI),
            checked: XI.showChunkCoordinates,
            onClick: II => {
              HI.e.setClientEscMenuOptions({
                showChunkCoordinates: II
              })
            },
            disabled: uI
          }), (0, Se.jsx)(Xe.e, {
            label: eI("settingsMenu:showFps"),
            checked: XI.showFPS,
            onClick: II => {
              HI.e.setClientEscMenuOptions({
                showFPS: II
              })
            }
          }), XI.experimentalNewHud && (0, Se.jsx)(Xe.g, {
            label: eI("hudInfo:position"),
            options: BI.Nb.filter((II => (0, uX.e)(II, KI))).map((II => ({
              value: II,
              label: eI(`hudInfo:${II}`)
            }))),
            value: TI,
            onChange: II => {
              !async function(II) {
                if ("topRight" === II) {
                  const II = De.NotificationProvider.showPromptPopup({
                    title: "hudInfo:topRightPopupTitle",
                    subtitle: "hudInfo:topRightNote",
                    confirmText: "hudInfo:topRightPopupConfirm",
                    confirmTooltip: "",
                    cancelText: "general:cancel",
                    cancelTooltip: "",
                    unlockPointerKey: "hudInfoTopRightPopup"
                  });
                  if (!0 !== await II.getResult()) return
                }
                HI.e.setClientEscMenuOptions({
                  hudInfoPosition: II
                })
              }(II)
            },
            circleInfoText: eI("hudInfo:positionInfo"),
            note: "topRight" === TI ? eI("hudInfo:topRightNote") : void 0
          }), "site" !== yI && (0, Se.jsx)(Xe.e, {
            label: eI("settingsMenu:showChat"),
            checked: null === yI && XI.showChat,
            onClick: II => {
              HI.e.setClientEscMenuOptions({
                showChat: II
              })
            },
            disabled: null !== yI,
            note: TX(yI, eI)
          }), (0, Se.jsx)(Xe.e, {
            label: eI("settingsMenu:showDebugOverlay"),
            checked: aI,
            onClick: II => {
              HI.e.set({
                showDebugOverlay: II
              })
            }
          }), (0, Se.jsx)(Xe.e, {
            label: eI("settingsMenu:showNewItemIndicator"),
            checked: XI.showNewItemIndicator,
            onClick: II => {
              HI.e.setClientEscMenuOptions({
                showNewItemIndicator: II
              })
            }
          }), (0, Se.jsx)(Xe.e, {
            label: eI("settingsMenu:showTeamSymbols"),
            checked: XI.showTeamSymbols,
            onClick: II => {
              HI.e.setClientEscMenuOptions({
                showTeamSymbols: II
              })
            },
            circleInfoText: eI("settingsMenu:showTeamSymbolsInfo")
          })]
        }), (0, Se.jsx)(Xe.e, {
          label: eI("settingsMenu:legacyNavigationBar"),
          checked: XI.legacyNavigationBar,
          onClick: II => {
            HI.e.setClientEscMenuOptions({
              legacyNavigationBar: II
            })
          },
          circleInfoText: eI("settingsMenu:legacyNavigationBarInfo")
        }), (0, Se.jsx)(Xe.e, {
          label: eI("newHud:setting"),
          checked: XI.experimentalNewHud,
          onClick: II => {
            HI.e.setClientEscMenuOptions({
              experimentalNewHud: II
            }), (0, NI.reportAnalyticsClick)({
              id: "settings.new_hud",
              value: II ? "on" : "off"
            })
          },
          circleInfoText: eI("newHud:settingInfo")
        })]
      })
    }));

    function vX(II) {
      return `${Math.round(100*II)}%`
    }
    const cX = (0, AI.memo)((function() {
      const {
        t: II
      } = (0, GI.C)(), {
        soundVolume: LI,
        musicVolume: eI,
        clientEscMenuOptions: AI
      } = (0, HI.n)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
      return (0, Se.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, Se.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Se.jsx)(Xe.i, {
            name: II("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: eI,
            onChange: II => {
              HI.e.set({
                musicVolume: Math.round(100 * II) / 100
              })
            },
            format: vX
          }), (0, Se.jsx)(Xe.i, {
            name: II("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: LI,
            onChange: II => {
              HI.e.set({
                soundVolume: Math.round(100 * II) / 100
              })
            },
            format: vX
          })]
        }), (0, Se.jsx)(Xe.e, {
          label: II("settingsMenu:showSoundDirections"),
          checked: AI.showSoundDirections,
          onClick: II => {
            HI.e.setClientEscMenuOptions({
              showSoundDirections: II
            })
          },
          circleInfoText: II("settingsMenu:showSoundDirectionsInfo")
        })]
      })
    }));
    var JX = eI(1071),
      BX = eI(3112),
      hX = eI(3098);
    const pX = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function zX() {
      const {
        t: II
      } = (0, GI.C)(), LI = (0, VA.c)(), {
        mobilePushNotificationsCanAsk: eI
      } = (0, HI.n)(["mobilePushNotificationsCanAsk"]), [XI, aI] = (0, AI.useState)(null), [KI, SI] = (0, AI.useState)(!1), [fI, uI] = (0, AI.useState)(null), [yI, TI] = (0, AI.useState)(!1), vI = (0, AI.useCallback)((() => {
        (0, BX.d)().then((II => {
          LI.current && (aI(II), SI(!1))
        })).catch((II => {
          console.error("Failed to load push notification targets:", II), LI.current && SI(!0)
        }))
      }), [LI]), cI = (0, AI.useCallback)((() => {
        (0, hX.e)().then((II => {
          LI.current && uI((() => II))
        }))
      }), [LI]);
      (0, AI.useEffect)((() => {
        vI()
      }), [vI]), (0, AI.useEffect)((() => {
        cI()
      }), [cI, eI]), (0, JI.i)(BX.h, vI);
      const BI = null === XI ? [] : Object.keys(pX).filter((II => XI[II] > 0));
      return (0, Se.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, Se.jsx)("div", {
          className: "SliderText",
          children: II("notificationSettings:pushNotifications")
        }), null === XI && KI && (0, Se.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: II("notificationSettings:pushTargetsLoadFailed")
        }), null !== XI && 0 === BI.length && (0, Se.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: II("notificationSettings:pushTargetsNone")
        }), BI.length > 0 && (0, Se.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: BI.map((LI => {
            var eI;
            return (0, Se.jsx)("li", {
              children: II(pX[LI], {
                count: null !== (eI = null === XI || void 0 === XI ? void 0 : XI[LI]) && void 0 !== eI ? eI : 0
              })
            }, LI)
          }))
        }), null !== fI && (0, Se.jsx)(Ie.f, {
          className: "PushNotificationSettingsButton",
          loading: yI,
          onClick: () => {
            TI(!0), fI().catch((II => {
              console.error("Failed to turn on push notifications:", II)
            })).finally((() => {
              LI.current && (TI(!1), cI())
            }))
          },
          children: II("notificationSettings:pushTurnOn")
        })]
      })
    }
    var dX = eI(4469),
      CX = eI(3077),
      wX = eI(2120);
    async function mX() {
      return "dailyDropReminderAsked_" + (await KL.userContextManager.getCurrentUserContext()).whamm
    }

    function UX(II) {
      return async function(II) {
        if (II.remindersOn || (0, HI.i)(HI.e.get("gameState"))) return null;
        const LI = await mX();
        if (null !== mI.g.getItem(LI)) return null;
        const [eI, AI] = await Promise.all([(0, hX.e)().catch((II => (console.error("Couldn't tell whether this device can take push notifications:", II), null))), sX()]);
        if (null === eI && !AI) return null;
        if (null !== eI && ((0, CX.d)() || (0, hX.h)())) return null;
        return {
          askedKey: LI,
          requester: eI
        }
      }(II).catch((II => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", II), null)))
    }

    function sX() {
      return (0, BX.d)().then((II => II.app + II.browser + II.msnPlay > 0), (II => (console.error("Couldn't tell where push notifications reach this account:", II), !0)))
    }
    async function WX(II) {
      const LI = (0, dX.t)({
          remindersOn: !0
        }),
        eI = null === II ? Promise.resolve() : II(),
        [AI, XI] = await Promise.allSettled([LI, eI]);
      "rejected" === AI.status && console.error("Failed to turn on Lucky Skin Block reminders:", AI.reason), "rejected" === XI.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", XI.reason), "rejected" !== AI.status && "rejected" !== XI.status || wX.i.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const FX = {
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
      lX = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function nX(II) {
      let {
        setting: LI,
        value: eI
      } = II;
      const {
        t: XI
      } = (0, GI.C)(), aI = (0, VA.c)(), [KI, SI] = (0, AI.useState)(null), [fI, uI] = (0, AI.useState)(!1), [yI, TI] = (0, AI.useState)(null);
      return (0, AI.useEffect)((() => {
        "remindersOn" === LI && (0, hX.e)().then((II => {
          aI.current && TI((() => II))
        }), (II => {
          console.error("Couldn't tell whether this device can take push notifications:", II)
        }))
      }), [LI, aI]), (0, Se.jsx)(Xe.e, {
        className: uA()({
          DailyDropSettingFailed: fI
        }),
        label: XI(lX[LI].label),
        checked: null !== KI && void 0 !== KI ? KI : eI,
        note: fI ? XI("dailyDrop:settingFailed") : void 0,
        onClick: II => {
          null === KI && (SI(II), uI(!1), II && null !== yI && yI().catch((II => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", II)
          })), (0, dX.q)("daily_drop.setting", `${lX[LI].reportAs}_${II?"on":"off"}`), "remindersOn" === LI && mX().then((II => {
            mI.g.setItem(II, !0)
          }), (II => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", II)
          })), (0, dX.t)("hidden" === LI ? {
            hidden: II
          } : {
            remindersOn: II
          }).catch((II => {
            console.error(`Failed to save the Lucky Skin Block's ${LI} setting:`, II), aI.current && uI(!0)
          })).finally((() => {
            aI.current && SI(null)
          })))
        }
      })
    }
    const DX = (0, AI.memo)((function() {
      const {
        t: II
      } = (0, GI.C)(), {
        clientEscMenuOptions: LI
      } = (0, HI.n)(["clientEscMenuOptions"]), {
        userContext: eI
      } = (0, aI.d)(), AI = eI.dailyDrop;
      return (0, Se.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [fI.featureFlags.useSocialFeatures && (0, Se.jsx)(Xe.g, {
          label: II("notificationSettings:friendRequests"),
          options: JX.d.map((LI => ({
            value: LI,
            label: II(FX[LI].label)
          }))),
          value: LI.friendRequestNotifications,
          onChange: II => {
            HI.e.setClientEscMenuOptions({
              friendRequestNotifications: II
            })
          },
          circleInfoText: (0, Se.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: JX.d.map((LI => (0, Se.jsxs)("div", {
              children: [(0, Se.jsx)("b", {
                children: II(FX[LI].label)
              }), ": ", II(FX[LI].info)]
            }, LI)))
          })
        }), fI.featureFlags.useSocialFeatures && (0, Se.jsx)(Xe.e, {
          label: II("settingsMenu:showFriendOnlineToasts"),
          checked: LI.showFriendOnlineToasts,
          onClick: II => {
            HI.e.setClientEscMenuOptions({
              showFriendOnlineToasts: II
            })
          }
        }), null !== AI && (0, Se.jsxs)(Se.Fragment, {
          children: [(0, Se.jsx)(nX, {
            setting: "remindersOn",
            value: AI.remindersOn
          }), (0, Se.jsx)(nX, {
            setting: "hidden",
            value: AI.hidden
          })]
        }), (0, Se.jsx)(zX, {})]
      })
    }));
    var OX = eI(896),
      MX = eI(986),
      NX = eI(1035),
      ZX = eI(10150),
      jX = eI(5691),
      QX = eI(29),
      iX = eI(1110),
      VX = eI(1135),
      EX = eI(1114);

    function xX() {
      const {
        t: II
      } = (0, GI.C)(), {
        clientEscMenuOptions: LI
      } = (0, HI.n)(["clientEscMenuOptions"]), eI = (0, EX.m)(iX.l), XI = (0, AI.useRef)({
        landscape: !1,
        portrait: !1
      });
      XI.current.landscape ||= (0, VX.c)(), XI.current.portrait ||= (0, VX.d)();
      const aI = function(II, LI, eI) {
        return II ? LI ? ["portrait", "landscape"] : ["portrait"] : eI ? ["landscape", "portrait"] : ["landscape"]
      }(eI, XI.current.landscape, XI.current.portrait);
      return (0, Se.jsx)(Se.Fragment, {
        children: aI.map((eI => {
          const AI = function(II) {
              return "portrait" === II ? "cameraFOVPortrait" : "cameraFOV"
            }(eI),
            XI = "portrait" === eI || aI.length > 1,
            KI = II("portrait" === eI ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, Se.jsx)(Xe.i, {
            name: XI ? `${II("settingsMenu:fieldOfView")} (${KI})` : II("settingsMenu:fieldOfView"),
            min: iX.f,
            max: iX.e,
            step: 1,
            initValue: LI[AI],
            onChange: II => {
              HI.e.setClientEscMenuOptions("cameraFOVPortrait" === AI ? {
                cameraFOVPortrait: II
              } : {
                cameraFOV: II
              })
            }
          }, eI)
        }))
      })
    }
    var YX = eI(6778),
      rX = eI(39097);

    function RX() {
      var II;
      const {
        t: LI
      } = (0, GI.C)(), {
        clientEscMenuOptions: eI
      } = (0, HI.n)(["clientEscMenuOptions"]), [XI, aI] = (0, AI.useState)(!1), [KI, SI] = (0, AI.useState)(!1), fI = () => {
        aI((0, rX.v)()), SI((0, YX.h)("pixelScale"))
      };
      (0, AI.useEffect)((() => (fI(), (0, rX.B)(fI))), []), (0, JI.i)("appManagerUpdated|clientEscMenuOptions", fI);
      const uI = eI.pixelSmoothing && (KI || XI) ? (0, Se.jsx)(qX, {
        on: !KI
      }) : null;
      return (0, Se.jsx)(Xe.i, {
        name: LI("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (II = eI.pixelScale) && void 0 !== II ? II : 1,
        onChange: II => {
          const LI = II !== HI.e.get("clientEscMenuOptions").pixelScale || (0, rX.r)();
          LI && (0, YX.k)("pixelScale"), HI.e.setClientEscMenuOptions({
            pixelScale: II
          }), LI && (0, rX.h)()
        },
        circleInfoText: LI("settingsMenu:pixelScaleInfo"),
        note: XI ? LI("settingsMenu:pixelScaleLowered") : void 0,
        format: II => `${II}x`,
        labelAction: uI
      })
    }

    function qX(II) {
      let {
        on: LI
      } = II;
      const {
        t: eI
      } = (0, GI.C)();
      return (0, Se.jsx)(Ie.W, {
        ariaLabel: eI("settingsMenu:pixelScaleAutoLabel"),
        active: LI,
        pressed: LI,
        onClick: () => {
          LI ? (0, YX.k)("pixelScale") : ((0, YX.d)("pixelScale"), HI.e.setClientEscMenuOptions({
            pixelScale: (0, fI.getDeviceDefaultPixelScale)()
          })), (0, rX.h)()
        },
        children: eI("settingsMenu:pixelScaleAuto")
      })
    }
    var tX = eI(39115),
      gX = eI(39122),
      PX = eI(39129);

    function bX(II) {
      var LI, XI, aI;
      let {
        minChunkAddDist: KI,
        getValue: uI,
        onChange: yI,
        setApplySettingsCallback: TI
      } = II;
      const {
        t: vI
      } = (0, GI.C)(), {
        clientEscMenuOptions: cI
      } = (0, HI.n)(["clientEscMenuOptions", "showDistantNametags"]), [, pI] = (0, AI.useReducer)((II => II + 1), 0);
      (0, JI.i)("updatedChunkLoadDist", pI);
      const dI = (0, AI.useRef)(cI.antiAliasing),
        CI = (0, AI.useRef)(cI.useWebGpu),
        [wI, UI] = (0, AI.useState)(null),
        [sI, WI] = (0, AI.useState)(!1),
        [FI, lI] = (0, AI.useState)((() => (0, jX.g)(fI.featureFlags.settings.canUseShaderPacks))),
        [OI] = (0, AI.useState)((() => HI.e.isWebGpuDefaultOff())),
        [MI] = (0, AI.useState)(MX.i),
        [NI] = (0, AI.useState)(NX.p),
        [ZI] = (0, AI.useState)((() => !0 === mI.g.getItem(BI.Yc)));
      (0, AI.useEffect)((() => {
        let II = !1;
        return (0, fI.hasUsableWebGpuAdapter)().then((async LI => {
          const eI = !LI && await (0, PX.f)();
          II || (UI(LI || eI), WI(eI))
        })), (0, jX.k)(fI.featureFlags.settings.canUseShaderPacks) && (0, ZX.g)().then((async LI => {
          const AI = null !== LI && await async function(II) {
            const [{
              isShaderPackActive: LI
            }, {
              loadPageShaderPackCompiler: AI
            }] = await Promise.all([eI.e(202).then((() => eI(10144))), Promise.all([eI.e(104), eI.e(198), eI.e(201)]).then((() => eI(10102)))]);
            return LI(II, await AI())
          }(LI);
          II || lI(AI)
        })), () => {
          II = !0
        }
      }), []);
      const jI = (!(FI && !ZI) || !sI) && wI,
        QI = function(II, LI, eI, AI, XI, aI) {
          return aI ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : function(II, LI) {
            return II && !LI
          }(eI, AI) && !0 === LI ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== LI ? "settingsMenu:newWebGpu" : XI ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: II && !1 !== LI,
            disabled: !0 !== LI
          }
        }(cI.useWebGpu, jI, FI, OI, MI, NI),
        iI = (0, SI.j)("lightingOverride"),
        VI = !(0, hI.G)(iI);
      let EI = "settingsMenu:enableLighting";
      VI && (EI = iI ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const xI = II => {
          var LI, eI;
          const AI = null !== (LI = II.antiAliasing) && void 0 !== LI ? LI : cI.antiAliasing,
            XI = null !== (eI = II.useWebGpu) && void 0 !== eI ? eI : cI.useWebGpu,
            aI = AI !== dI.current || XI !== CI.current;
          TI(aI ? Xe.j : null)
        },
        YI = (0, SI.j)("fogChunkDistanceOverride"),
        rI = (0, SI.j)("fogBlockDistanceOverride"),
        RI = !(0, hI.G)(YI) || !(0, hI.G)(rI),
        qI = RI ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [tI, gI] = (0, zI.b)(KI),
        [PI, bI] = (0, gX.c)(KI),
        kI = vI("settingsMenu:chunkLoadDistanceDeviceLimit"),
        oI = Math.min(null !== (LI = uI("chunkHorizAddDist")) && void 0 !== LI ? LI : KI[0], PI),
        [IL] = (0, AI.useState)((() => nI("chunkHorizAddDist"))),
        [LL] = (0, AI.useState)((() => nI("chunkVertAddDist"))),
        eL = !RI && function(II, LI) {
          return !0 === II.showFog && II.fogChunkDistance > LI
        }(cI, oI);
      return (0, Se.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, Se.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Se.jsx)(Xe.i, {
            name: vI("settingsMenu:horizontalChunkLoadDistance"),
            min: KI[0],
            max: tI,
            selectableMax: PI,
            cappedNote: kI,
            cappedNoteOnPush: !0,
            formatLabel: DI(PI, IL, KI),
            step: 1,
            initValue: oI,
            onChange: II => {
              !0 === uI("showFog") && II < uI("fogChunkDistance") && yI("fogChunkDistance", II), yI("chunkHorizAddDist", II, IL.toSave(II, PI, KI)), QX.i.zy("updatedChunkLoadDist")
            },
            circleInfoText: vI("settingsMenu:chunkLoadDistanceInfo")
          }), (0, Se.jsx)(Xe.i, {
            name: vI("settingsMenu:verticalChunkLoadDistance"),
            min: KI[1],
            max: gI,
            selectableMax: bI,
            cappedNote: kI,
            cappedNoteOnPush: !0,
            formatLabel: DI(bI, LL, KI),
            step: 1,
            initValue: Math.min(null !== (XI = uI("chunkVertAddDist")) && void 0 !== XI ? XI : KI[1], bI),
            onChange: II => {
              yI("chunkVertAddDist", II, LL.toSave(II, bI, KI)), QX.i.zy("updatedChunkLoadDist")
            },
            circleInfoText: vI("settingsMenu:chunkLoadDistanceInfo")
          })]
        }), (0, Se.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Se.jsx)(Xe.e, {
            label: vI(qI),
            checked: cI.showFog,
            onClick: II => {
              HI.e.setClientEscMenuOptions({
                showFog: II
              })
            },
            disabled: RI,
            className: uA()({
              SettingBoxWarning: eL
            })
          }), (0, Se.jsx)(Xe.i, {
            name: vI("settingsMenu:fogChunkDistance"),
            min: KI[0],
            max: OX.i.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (aI = cI.fogChunkDistance) && void 0 !== aI ? aI : KI[0],
            onChange: II => {
              HI.e.setClientEscMenuOptions({
                fogChunkDistance: II
              }), QX.i.zy("fogChunkDistanceChanged", II)
            },
            circleInfoText: vI("settingsMenu:fogChunkDistanceInfo"),
            disabled: RI || !1 === uI("showFog"),
            className: uA()({
              SettingBoxWarning: eL
            })
          }), eL && (0, Se.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: vI("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, Se.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Se.jsx)(xX, {}), (0, Se.jsx)(RX, {})]
        }), (0, Se.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Se.jsx)(Xe.e, {
            label: vI("settingsMenu:chunkFadeIn"),
            checked: cI.chunkFadeIn,
            onClick: II => {
              HI.e.setClientEscMenuOptions({
                chunkFadeIn: II
              })
            },
            circleInfoText: vI("settingsMenu:chunkFadeInInfo")
          }), ae.devTools.supports("chunkBorders") && (0, Se.jsx)(Xe.e, {
            label: vI("settingsMenu:showChunkBorders"),
            checked: cI.showChunkBorders,
            onClick: II => {
              HI.e.setClientEscMenuOptions({
                showChunkBorders: II
              })
            },
            circleInfoText: vI("settingsMenu:showChunkBordersInfo")
          }), (0, Se.jsx)(Xe.e, {
            label: vI(EI),
            checked: cI.enableLighting,
            onClick: II => {
              HI.e.setClientEscMenuOptions({
                enableLighting: II
              })
            },
            disabled: VI
          }), (0, Se.jsx)(Xe.e, {
            label: vI("settingsMenu:disableViewBobbing"),
            checked: cI.disableBobbing,
            onClick: II => {
              HI.e.setClientEscMenuOptions({
                disableBobbing: II
              })
            },
            circleInfoText: vI("settingsMenu:disableViewBobbingInfo")
          }), (0, Se.jsx)(Xe.e, {
            label: vI("settingsMenu:antiAliasing"),
            checked: cI.antiAliasing,
            onClick: II => {
              xI({
                antiAliasing: II
              }), (0, YX.k)("antiAliasing"), HI.e.setClientEscMenuOptions({
                antiAliasing: II
              })
            },
            circleInfoText: vI("settingsMenu:antiAliasingInfo")
          }), (0, Se.jsx)(Xe.e, {
            label: vI("settingsMenu:pixelSmoothing"),
            checked: cI.pixelSmoothing,
            onClick: II => {
              HI.e.setClientEscMenuOptions({
                pixelSmoothing: II
              })
            },
            circleInfoText: vI("settingsMenu:pixelSmoothingInfo")
          }), (0, Se.jsx)(Xe.e, {
            label: vI("settingsMenu:distantNametags"),
            checked: (0, tX.e)(),
            onClick: II => {
              HI.e.set({
                showDistantNametags: II
              })
            },
            circleInfoText: vI("settingsMenu:distantNametagsInfo")
          }), (0, Se.jsx)(Xe.e, {
            label: vI(QI.translationKey),
            checked: QI.checked,
            onClick: II => {
              xI({
                useWebGpu: II
              }), HI.e.setWebGpuSettingByToggle(II)
            },
            circleInfoText: vI("settingsMenu:newWebGpuInfo"),
            disabled: QI.disabled
          })]
        })]
      })
    }
    var kX = eI(12808),
      oX = eI(39131),
      Ia = eI(12816),
      La = eI(12900),
      ea = eI(39136);
    const Aa = {
        color: 16777215,
        name: "white"
      },
      Xa = {
        color: 0,
        name: "black"
      },
      aa = [Aa, {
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
      }, Xa],
      Ka = [Xa, Aa];

    function Sa(II) {
      return `${II} px`
    }

    function fa(II) {
      return `${II}%`
    }

    function Ga(II) {
      let {
        settings: LI,
        onChange: eI
      } = II;
      const {
        t: AI
      } = (0, GI.C)(), XI = (II, AI) => {
        eI((0, ea.C)(LI, II, AI))
      }, aI = function(II, eI) {
        let AI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Sa;
        const {
          min: aI,
          max: KI,
          step: SI
        } = ea.e[II];
        return (0, Se.jsx)(Xe.i, {
          name: eI,
          min: aI,
          max: KI,
          step: SI,
          initValue: LI[II],
          format: AI,
          onChange: LI => {
            XI(II, LI)
          }
        }, II)
      }, KI = (II, eI, aI) => (0, Se.jsx)(La.e, {
        label: II,
        value: (0, ea.o)(LI[eI]),
        swatches: aI.map((II => {
          let {
            color: LI,
            name: eI
          } = II;
          return {
            colour: (0, ea.o)(LI),
            label: AI(`crosshairSettings:color_${eI}`)
          }
        })),
        customLabel: AI("crosshairSettings:customColor"),
        onChange: II => {
          const LI = (0, ea.u)(II);
          null !== LI && XI(eI, LI)
        }
      }), SI = ["lines", "dot", "circle"].filter((II => LI[II])), fI = (II, eI, AI) => (0, Se.jsx)(Xe.e, {
        label: eI,
        checked: LI[II],
        disabled: 1 === SI.length && SI[0] === II,
        circleInfoText: AI,
        onClick: LI => {
          XI(II, LI)
        }
      }, II), uI = "shapes" === LI.style;
      return (0, Se.jsxs)(Se.Fragment, {
        children: [(0, Se.jsx)(Xe.g, {
          label: AI("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: AI("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: AI("crosshairSettings:styleShapes")
          }],
          value: LI.style,
          onChange: II => {
            XI("style", II)
          }
        }), KI(AI("crosshairSettings:color"), "color", aa), aI("opacity", AI("crosshairSettings:opacity"), fa), !uI && aI("size", AI("crosshairSettings:size"), fa), uI && (0, Se.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [fI("lines", AI("crosshairSettings:lines")), LI.lines && aI("lineLength", AI("crosshairSettings:lineLength")), LI.lines && aI("lineThickness", AI("crosshairSettings:lineThickness")), LI.lines && aI("gap", AI("crosshairSettings:gap")), LI.lines && fI("tStyle", AI("crosshairSettings:tStyle"))]
        }), uI && (0, Se.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [fI("dot", AI("crosshairSettings:dot")), LI.dot && aI("dotSize", AI("crosshairSettings:dotSize"))]
        }), uI && (0, Se.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [fI("circle", AI("crosshairSettings:circle")), LI.circle && aI("circleRadius", AI("crosshairSettings:circleRadius")), LI.circle && aI("circleThickness", AI("crosshairSettings:circleThickness"))]
        }), (0, Se.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [aI("outline", AI("crosshairSettings:outline"), (II => II > 0 ? Sa(II) : AI("crosshairSettings:off"))), LI.outline > 0 && KI(AI("crosshairSettings:outlineColor"), "outlineColor", Ka)]
        }), fI("growOnClick", AI("crosshairSettings:growOnClick")), uI && fI("forGuns", AI("crosshairSettings:forGuns"), AI("crosshairSettings:forGunsInfo"))]
      })
    }
    var ua = eI(1543),
      ya = eI(7217),
      Ta = eI(7329),
      Ha = eI(7364),
      va = eI(7377);
    const ca = ["sky", "grass", "stone", "sand", "snow", "night"],
      Ja = "4rem";

    function Ba(II) {
      return {
        backgroundImage: `url(${II})`,
        backgroundSize: `${Ja} ${Ja}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function ha(II) {
      return {
        ...(() => {
          switch (II) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return Ba(ya);
            case "stone":
              return Ba(Ta);
            case "sand":
              return Ba(Ha);
            case "snow":
              return Ba(va);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function pa(II) {
      return Object.freeze({
        ...ea.i,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...II
      })
    }
    const za = [{
        id: "default",
        settings: ea.i
      }, {
        id: "cross",
        settings: pa({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: pa({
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
        settings: pa({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: pa({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: pa({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: pa({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: pa({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      da = ["growOnClick", "forGuns"];
    var Ca = eI(39145);

    function wa(II) {
      let {
        label: LI,
        selected: eI,
        onClick: AI,
        className: XI,
        style: aI,
        children: KI
      } = II;
      return (0, Se.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": eI,
        title: LI,
        "aria-label": LI,
        "data-pad-focusable": !0,
        className: uA()("CrosshairBackdropSwatch", XI, {
          Selected: eI
        }),
        style: aI,
        onClick: AI,
        children: KI
      })
    }

    function ma(II) {
      let {
        backdrop: LI,
        onChange: eI,
        game: AI
      } = II;
      const {
        t: XI
      } = (0, GI.C)();
      return (0, Se.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": XI("crosshairSettings:background"),
        children: [AI && (0, Se.jsx)(wa, {
          label: XI("crosshairSettings:bg_game"),
          selected: AI.selected,
          onClick: AI.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, Se.jsx)(Le.d, {
            name: "cube"
          })
        }), ca.map((II => (0, Se.jsx)(wa, {
          label: XI(`crosshairSettings:bg_${II}`),
          selected: !(null !== AI && void 0 !== AI && AI.selected) && II === LI,
          style: ha(II),
          onClick: () => {
            eI(II)
          }
        }, II)))]
      })
    }

    function Ua(II) {
      let {
        settings: LI,
        touch: eI,
        backdrop: AI,
        onChange: XI
      } = II;
      const {
        t: aI
      } = (0, GI.C)(), KI = function(II) {
        var LI;
        return null !== (LI = za.find((LI => (0, ea.y)(LI.settings, II, da)))) && void 0 !== LI ? LI : null
      }(LI);
      return (0, Se.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": aI("crosshairSettings:presets"),
        children: za.map((II => {
          const SI = (null === KI || void 0 === KI ? void 0 : KI.id) === II.id;
          return (0, Se.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": SI,
            "data-pad-focusable": !0,
            className: uA()("CrosshairPreset", {
              Selected: SI
            }),
            onClick: () => {
              XI(function(II, LI) {
                return {
                  ...LI.settings,
                  growOnClick: II.growOnClick,
                  forGuns: II.forGuns
                }
              }(LI, II))
            },
            children: [(0, Se.jsx)("div", {
              className: "CrosshairPresetStage",
              style: ha(AI),
              children: (0, Se.jsx)(Ca.e, {
                settings: II.settings,
                touch: eI,
                inPreview: !0
              })
            }), (0, Se.jsx)("div", {
              className: "CrosshairPresetName",
              children: aI(`crosshairSettings:preset_${II.id}`)
            })]
          }, II.id)
        }))
      })
    }
    var sa = eI(2197);

    function Wa(II, LI) {
      const [eI, XI] = (0, AI.useState)(!1), aI = () => {
        XI(!1)
      }, [KI, SI] = (0, AI.useState)(!1), fI = (0, AI.useRef)({
        growOnClick: II.growOnClick,
        forGuns: II.forGuns
      });
      (0, AI.useEffect)((() => {
        const LI = fI.current;
        fI.current = {
          growOnClick: II.growOnClick,
          forGuns: II.forGuns
        }, (II.growOnClick && !LI.growOnClick || II.forGuns && !LI.forGuns) && SI(!0)
      }), [II.growOnClick, II.forGuns]), (0, AI.useEffect)((() => {
        if (!KI) return;
        const II = setTimeout((() => {
          SI(!1)
        }), 600);
        return () => {
          clearTimeout(II)
        }
      }), [KI]);
      const GI = eI || KI;
      return {
        view: {
          pressed: GI,
          spread: GI && II.forGuns && !II.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: II => {
            !II.target.closest(LI) && (0, sa.d)(II.currentTarget, II.pointerId) && XI(!0)
          },
          onPointerUp: aI,
          onPointerCancel: aI,
          onLostPointerCapture: aI
        }
      }
    }

    function Fa(II) {
      let {
        settings: LI,
        touch: eI,
        backdrop: AI,
        className: XI,
        children: aI,
        label: KI
      } = II;
      const SI = Wa(LI, ".CrosshairStageControls");
      return (0, Se.jsxs)(TA.b, {
        level: 2,
        className: uA()("CrosshairStage", XI),
        style: ha(AI),
        ...SI.handlers,
        children: [(0, Se.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": KI,
          children: (0, Se.jsx)(Ca.e, {
            settings: LI,
            touch: eI,
            inPreview: !0,
            ...SI.view
          })
        }), aI]
      })
    }
    const la = "crosshairFullScreen";

    function na(II) {
      let {
        settings: LI,
        touch: eI,
        backdrop: aI,
        onBackdrop: KI,
        inGame: SI,
        onChange: fI,
        onClose: uI
      } = II;
      const {
        t: yI
      } = (0, GI.C)(), TI = (0, AI.useRef)(null);
      (0, ua.p)("popup", TI, uI),
      function(II) {
        const LI = (0, AI.useRef)(II);
        LI.current = II, (0, AI.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [la]: !0
          }, "");
          let II = !1;
          const eI = () => {
            II = !0, LI.current()
          };
          return window.addEventListener("popstate", eI), () => {
            var LI;
            window.removeEventListener("popstate", eI), !II && null !== (LI = window.history.state) && void 0 !== LI && LI[la] && window.history.back()
          }
        }), [])
      }(uI);
      const vI = (0, AI.useRef)(uI);
      vI.current = uI, (0, AI.useEffect)((() => {
        function II(II) {
          "Escape" === II.key && (II.stopPropagation(), vI.current())
        }
        return window.addEventListener("keydown", II, !0), () => {
          window.removeEventListener("keydown", II, !0)
        }
      }), []);
      const cI = Wa(LI, ".CrosshairFullScreenPanel"),
        [JI, BI] = (0, AI.useState)(!0),
        hI = JI && SI;
      (0, AI.useEffect)((() => {
        if (hI) return HI.e.set({
          crosshairGameView: !0
        }), () => {
          HI.e.set({
            crosshairGameView: !1
          })
        }
      }), [hI]);
      const [pI, zI] = (0, AI.useState)(!0);
      return (0, XI.createPortal)((0, Se.jsxs)("div", {
        ref: TI,
        className: "CrosshairFullScreen",
        style: hI ? void 0 : ha(aI),
        ...cI.handlers,
        children: [(0, Se.jsx)(Ca.e, {
          settings: LI,
          touch: eI,
          inEditor: !0,
          ...cI.view
        }), (0, Se.jsxs)(TA.b, {
          level: 2,
          className: uA()("CrosshairFullScreenPanel", {
            Collapsed: !pI
          }),
          children: [(0, Se.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, Se.jsx)(ma, {
              backdrop: aI,
              onChange: II => {
                BI(!1), KI(II)
              },
              game: SI ? {
                selected: hI,
                onSelect: () => {
                  BI(!0)
                }
              } : void 0
            }), (0, Se.jsx)(Ie.W, {
              className: "CrosshairPanelToggle",
              ariaLabel: yI(pI ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                zI(!pI)
              },
              children: (0, Se.jsx)(Le.d, {
                name: pI ? "caret-up" : "pen"
              })
            }), (0, Se.jsx)(Ie.f, {
              className: "CrosshairFullScreenDone",
              onClick: uI,
              padDefaultFocus: !0,
              children: yI("crosshairSettings:done")
            })]
          }), pI && (0, Se.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, Se.jsx)(Ua, {
              settings: LI,
              touch: eI,
              backdrop: aI,
              onChange: fI
            }), (0, Se.jsx)(Ga, {
              settings: LI,
              onChange: fI
            })]
          })]
        })]
      }), document.body)
    }
    var Da = eI(5322),
      Oa = eI(39151);

    function Ma(II) {
      let {
        settings: LI,
        onChange: eI
      } = II;
      const {
        t: XI
      } = (0, GI.C)(), aI = (0, Oa.m)(LI), [KI, SI] = (0, Da.i)(), [fI, uI] = (0, AI.useState)(!1), yI = (0, AI.useRef)(null), [TI, HI] = (0, Da.i)(), [vI, cI] = (0, AI.useState)(!1);
      return (0, Se.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, Se.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, Se.jsxs)(Ie.W, {
            className: uA()("CrosshairCopy", {
              ActiveSecondaryButton: KI
            }),
            onClick: () => {
              (0, Da.g)(aI, {
                useShareSheet: !1,
                onOutcome: II => {
                  uI("failed" === II), "copied" === II && SI()
                }
              })
            },
            children: [(0, Se.jsx)(Le.d, {
              name: KI ? "check" : "copy"
            }), " ", XI(KI ? "general:copied" : "crosshairSettings:copy")]
          }), (0, Se.jsx)(Ae.c, {
            className: "CrosshairPaste",
            domRef: yI,
            ariaLabel: XI("crosshairSettings:paste"),
            placeholderText: XI("crosshairSettings:paste"),
            onValueChange: II => {
              const LI = (0, Oa.i)(II);
              cI(!LI && II.trim().length >= Oa.e), LI && (eI(LI), yI.current.value = "", HI())
            }
          })]
        }), fI && (0, Se.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: aI,
          "aria-label": XI("crosshairSettings:copy"),
          onFocus: II => {
            II.currentTarget.select()
          }
        }), (0, Se.jsxs)("div", {
          "aria-live": "polite",
          children: [vI && (0, Se.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: XI("crosshairSettings:pasteInvalid")
          }), TI && !vI && (0, Se.jsx)("div", {
            className: "CrosshairShareNote",
            children: XI("crosshairSettings:applied")
          })]
        })]
      })
    }
    var Na = eI(39153);
    let Za = "sky";

    function ja() {
      const {
        t: II
      } = (0, GI.C)(), {
        isTouchScreen: LI,
        gameState: eI,
        clientEscMenuOptions: XI
      } = (0, HI.n)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), aI = (0, Na.j)(), [KI, SI] = (0, AI.useState)(Za), fI = II => {
        Za = II, SI(II)
      }, [uI, yI] = (0, AI.useState)(!1);
      return (0, Se.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, Se.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, Se.jsx)(Fa, {
            className: "CrosshairPreviewStage",
            settings: aI,
            touch: LI,
            backdrop: KI,
            label: II("crosshairSettings:preview"),
            children: (0, Se.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, Se.jsx)(ma, {
                backdrop: KI,
                onChange: fI
              }), (0, Se.jsxs)(Ie.W, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  yI(!0)
                },
                children: [(0, Se.jsx)(Le.d, {
                  name: "expand"
                }), " ", II("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, Se.jsx)("div", {
          className: "SettingBox",
          children: (0, Se.jsx)(Ua, {
            settings: aI,
            touch: LI,
            backdrop: KI,
            onChange: Na.h
          })
        }), (0, Se.jsx)(Ma, {
          settings: aI,
          onChange: Na.h
        }), LI && (0, Se.jsx)(Ia.d, {
          note: (0, oX.g)(LI, XI.touchActionButtons) ? II("crosshairSettings:touchNote") : void 0
        }), (0, Se.jsx)(Ga, {
          settings: aI,
          onChange: Na.h
        }), uI && (0, Se.jsx)(na, {
          settings: aI,
          touch: LI,
          backdrop: KI,
          onBackdrop: fI,
          inGame: "inGame" === eI,
          onChange: Na.h,
          onClose: () => {
            yI(!1)
          }
        })]
      })
    }
    var Qa = eI(12814),
      ia = eI(7903),
      Va = eI(39158),
      Ea = eI(6448),
      xa = eI(2494),
      Ya = eI(39161),
      ra = eI(9938),
      Ra = eI(1078);
    const qa = (0, AI.memo)((function() {
      const {
        clientEscMenuOptions: II
      } = (0, HI.n)(["clientEscMenuOptions"]), {
        recording: LI,
        clipping: eI,
        hasClipBuffer: XI
      } = (0, aX.m)("replayRecorder"), aI = (0, aX.i)("connectedGame", (II => II.replay)), KI = (0, Ea.j)(), fI = !1 === (0, SI.j)("canRecordReplays"), GI = !(0, Ya.i)();
      (0, AI.useEffect)((() => {
        uI.gameBridge.send("setRecorderPrefs", {
          clipping: II.enableClipping,
          clipSeconds: II.clipDurationSeconds
        })
      }), [II.enableClipping, II.clipDurationSeconds]);
      const yI = KI || aI,
        TI = !yI && !fI && !GI,
        cI = LI || TI,
        JI = TI,
        BI = JI && eI && !LI;

      function hI() {
        cI && uI.gameBridge.send("toggleRecording", null)
      }
      return (0, Se.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, Se.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Se.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: LI ? (0, Se.jsxs)(Se.Fragment, {
              children: [(0, Se.jsxs)(Ie.N, {
                className: "ReplayViewerCategoryButton",
                onClick: hI,
                disabled: !cI,
                children: [(0, Se.jsx)("span", {
                  children: "Stop Recording"
                }), (0, Se.jsx)(xa.d, {
                  noaAction: "recordGame"
                })]
              }), (0, Se.jsx)(Va.e, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, Se.jsxs)(Ie.f, {
              className: "ReplayViewerCategoryButton",
              onClick: hI,
              disabled: !cI,
              children: [(0, Se.jsx)("span", {
                children: "Start Recording"
              }), (0, Se.jsx)(xa.d, {
                noaAction: "recordGame"
              })]
            })
          }), GI && (0, Se.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: ra.b.appCantSave.text
          }), fI && !GI && (0, Se.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), yI && !LI && !GI && (0, Se.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, Se.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Se.jsx)(Xe.e, {
            label: "Enable clipping",
            checked: II.enableClipping,
            disabled: !JI,
            onClick: function(II) {
              JI && HI.e.setClientEscMenuOptions({
                enableClipping: II
              })
            },
            className: uA()({
              SettingBoxDisabled: !JI
            })
          }), (0, Se.jsx)(Xe.i, {
            name: "Clip duration (seconds)",
            min: Ra.h,
            max: Ra.e,
            step: Ra.b,
            initValue: II.clipDurationSeconds,
            onChange: function(II) {
              HI.e.setClientEscMenuOptions({
                clipDurationSeconds: II
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !JI || !II.enableClipping
          })]
        }), (0, Se.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Se.jsxs)(Ie.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              BI && uI.gameBridge.send("saveClip", null)
            },
            disabled: !BI,
            children: [(0, Se.jsx)("span", {
              children: "Record clip"
            }), (0, Se.jsx)(xa.d, {
              noaAction: "recordClip"
            })]
          }), II.enableClipping && !XI && JI && !LI && (0, Se.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), LI && (0, Se.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, Se.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Se.jsxs)(Ie.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, Ea.g)(!0), vI.h.close()
            },
            disabled: KI,
            children: [(0, Se.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, Se.jsx)(xa.d, {
              noaAction: "replayViewerOpen"
            })]
          }), KI && (0, Se.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, Se.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Se.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, Se.jsx)("iframe", {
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
    var ta = eI(4953);
    const ga = {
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
    let Pa = ga,
      ba = null,
      ka = 0;

    function oa() {
      var II;
      const LI = KL.userContextManager.peekCurrentUserContextOwner();
      return null === LI ? null : null !== (II = LI.signedInAccountId()) && void 0 !== II ? II : "guest"
    }

    function IK(II, LI) {
      return II.kind === LI.kind && II.categories.bug === LI.categories.bug && II.categories.feedback === LI.categories.feedback && II.severities.bug === LI.severities.bug && II.severities.feedback === LI.severities.feedback && II.text === LI.text && II.game === LI.game
    }

    function LK() {
      const II = oa();
      return null !== II && null !== ba && II !== ba && AK(), {
        opened: Pa,
        owner: null !== II && void 0 !== II ? II : ba,
        confirmedSends: ka
      }
    }

    function eK(II, LI) {
      Pa = function(II) {
        let {
          categories: LI,
          text: eI,
          game: AI
        } = II;
        return null === LI.bug && null === LI.feedback && "" === eI && "" === AI
      }(II) ? ga : II, ba = null !== LI && void 0 !== LI ? LI : oa()
    }

    function AK() {
      Pa = ga, ba = null
    }
    const XK = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      aK = {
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
      KK = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      SK = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      fK = {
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
      GK = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      uK = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      yK = 1048576;

    function TK(II) {
      return II.contentTypes.some((II => II.startsWith("video/")))
    }

    function HK(II) {
      return {
        min: String(II.minTextLength),
        max: String(II.maxFiles),
        size: String(Math.floor(II.maxFileBytes / yK))
      }
    }
    const vK = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function cK(II, LI) {
      return "attachmentTypeNotAllowed" !== II || TK(LI) ? vK[II] : "feedback:fileTypeImages"
    }
    var JK = eI(5923);
    const BK = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function hK(II) {
      var LI;
      const eI = null === (LI = /\.([a-z0-9]+)$/i.exec(II.name)) || void 0 === LI ? void 0 : LI[1].toLowerCase(),
        AI = "" === II.type && void 0 !== eI ? BK[eI] : void 0;
      return void 0 === AI ? II : new File([II], II.name, {
        type: AI,
        lastModified: II.lastModified
      })
    }

    function pK(II, LI) {
      return II.contentTypes.some((II => II === LI))
    }

    function zK(II) {
      let {
        files: LI,
        onChange: eI,
        limits: XI,
        disabled: aI
      } = II;
      const {
        t: KI
      } = (0, GI.C)(), SI = (0, AI.useRef)(null), [fI, uI] = (0, AI.useState)(null), yI = HK(XI);
      return (0, Se.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, Se.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, Se.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [TK(XI) && KI("feedback:attachHintClips", yI), !TK(XI) && KI("feedback:attachHintImages", yI)]
          }), (0, Se.jsx)("input", {
            ref: SI,
            type: "file",
            accept: XI.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: II => {
              var AI;
              const aI = Array.from(null !== (AI = II.target.files) && void 0 !== AI ? AI : []);
              II.target.value = "";
              const KI = function(II, LI, eI) {
                const AI = [...II];
                let XI = null;
                for (const aI of LI.map(hK)) {
                  let II = null;
                  pK(eI, aI.type) ? 0 === aI.size ? II = "invalid" : aI.size > eI.maxFileBytes ? II = "attachmentTooLarge" : AI.length >= eI.maxFiles && (II = "tooManyAttachments") : II = "attachmentTypeNotAllowed", null === II ? AI.push(aI) : XI ??= II
                }
                return {
                  files: AI,
                  refusal: XI
                }
              }(LI, aI, XI);
              uI(KI.refusal), eI(KI.files)
            }
          }), (0, Se.jsx)(Ie.f, {
            className: "PlayerFeedbackAttachButton",
            disabled: aI || LI.length >= XI.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, JK.c)(SI.current)
            },
            children: KI("feedback:attach")
          })]
        }), LI.length > 0 && (0, Se.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: LI.map(((II, AI) => {
            return (0, Se.jsxs)(TA.b, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, Se.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: II.name
              }), (0, Se.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (XI = II.size, XI >= yK ? `${(XI/yK).toFixed(1)} MB` : `${Math.max(1,Math.round(XI/1024))} KB`)
              }), (0, Se.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": KI("feedback:removeFile", {
                  name: II.name
                }),
                onClick: () => {
                  uI(null), eI(LI.filter(((II, LI) => LI !== AI)))
                },
                children: (0, Se.jsx)(Le.d, {
                  name: "xmark"
                })
              })]
            }, `${AI}:${II.name}`);
            var XI
          }))
        }), null !== fI && (0, Se.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: KI(cK(fI, XI), yI)
        })]
      })
    }

    function dK(II, LI, eI) {
      return II.attachmentsRefused && LI > 0 ? "feedback:sentWithoutAttachments" : II.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : uK[eI]
    }

    function CK(II) {
      let {
        onSent: LI
      } = II;
      const {
        t: eI
      } = (0, GI.C)(), {
        gameState: XI
      } = (0, HI.n)(["gameState"]), aI = rL(), [KI] = (0, AI.useState)(LK), {
        opened: SI
      } = KI, [uI, yI] = (0, AI.useState)(SI.kind), [TI, cI] = (0, AI.useState)(SI.categories), [JI, hI] = (0, AI.useState)(SI.severities), [pI, zI] = (0, AI.useState)(SI.text), [dI, CI] = (0, AI.useState)(SI.game), [wI, mI] = (0, AI.useState)([]), [UI, sI] = (0, AI.useState)(!1), [WI, FI] = (0, AI.useState)(null), [lI, nI] = (0, AI.useState)(0), DI = (0, AI.useRef)(!0), OI = (0, AI.useRef)(!1), MI = (0, AI.useRef)(SI);
      MI.current = {
        kind: uI,
        categories: TI,
        severities: JI,
        text: pI,
        game: dI
      }, (0, AI.useEffect)((() => () => {
        DI.current = !1, OI.current || function(II, LI) {
          LI.confirmedSends !== ka && IK(II, LI.opened) || eK(II, LI.owner)
        }(MI.current, KI)
      }), [KI]);
      const NI = "bug" === uI,
        ZI = TI[uI],
        jI = JI[uI],
        QI = pI.trim(),
        iI = QI.length >= aI.minTextLength,
        VI = null !== ZI && iI && !UI,
        EI = "inGame" !== XI,
        xI = !(0, fI.isMobileApp)(),
        YI = HK(aI),
        rI = async () => {
          if (null === ZI || !VI) return;
          sI(!0), FI(null);
          const II = dI.trim(),
            eI = {
              kind: uI,
              category: ZI,
              ...null === jI ? {} : {
                severity: jI
              },
              text: QI,
              files: wI,
              ...EI && "" !== II ? {
                game: II
              } : {}
            },
            AI = MI.current;
          let XI;
          OI.current = !0, eK(AI, KI.owner);
          try {
            XI = await PL(eI)
          } catch (fI) {
            console.warn("The feedback form's report threw", fI), XI = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === XI.ok) return ka++, IK(Pa, AI) && AK(), wX.i.showMessage({
            translationKey: dK(XI, wI.length, uI)
          }), void LI();
          if (!DI.current) {
            const II = "disabled" === XI.reason ? "feedback:disabled" : function(II) {
              const LI = oa();
              return IK(Pa, II) && (null === LI || null === ba || LI === ba)
            }(AI) ? "feedback:failedKept" : "feedback:failed";
            return void wX.i.showMessage({
              translationKey: II
            })
          }
          const SI = function(II, LI) {
            switch (II.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return cK(II.refusal, LI);
              default:
                return "feedback:failed"
            }
          }(XI, aI);
          OI.current = !1, sI(!1), FI(SI)
        }, RI = NI ? tI.map((II => ({
          value: II,
          label: eI(aK[II])
        }))) : gI.map((II => ({
          value: II,
          label: eI(KK[II])
        })));
      return (0, Se.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, Se.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: UI,
          children: (0, Se.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, Se.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, Se.jsx)(ta.b, {
                className: "PlayerFeedbackKind",
                ariaLabel: eI("feedback:title"),
                options: qI.map((II => ({
                  value: II,
                  label: eI(XK[II])
                }))),
                value: uI,
                onChange: yI
              })
            }), (0, Se.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Se.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: eI("feedback:type")
              }), (0, Se.jsx)(AX.c, {
                options: RI,
                value: null !== ZI && void 0 !== ZI ? ZI : "",
                placeholder: eI("feedback:chooseType"),
                disabled: UI,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: II => {
                  if (NI && "social" === II.value) return nI(lI + 1), void
                  function(II) {
                    "inGame" === II ? (vI.h.openPage(BI.r.LOBBY_LEADERBOARD), wX.i.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : fI.featureFlags.useSocialFeatures ? (vI.h.openPage(BI.r.SOCIAL), wX.i.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : wX.i.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(XI);
                  cI(NI ? {
                    ...TI,
                    bug: II.value
                  } : {
                    ...TI,
                    feedback: II.value
                  })
                }
              }, `${uI}-${lI}`)]
            }), (0, Se.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Se.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: eI(SK[uI])
              }), (0, Se.jsx)(ta.b, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: eI(SK[uI]),
                options: bI.map((II => ({
                  value: II,
                  label: eI(fK[uI][II])
                }))),
                value: jI,
                onChange: II => {
                  hI({
                    ...JI,
                    [uI]: II
                  })
                }
              })]
            }), EI && (0, Se.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Se.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: eI("general:game")
              }), (0, Se.jsx)(Ae.c, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: SI.game,
                placeholderText: eI("feedback:gamePlaceholder"),
                ariaLabel: eI("feedback:gamePlaceholder"),
                onValueChange: CI
              })]
            }), (0, Se.jsx)(Ae.c, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: aI.maxTextLength,
              defaultValue: SI.text,
              placeholderText: eI(GK[uI]),
              ariaLabel: eI(GK[uI]),
              onValueChange: zI
            }), (0, Se.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, Se.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!iI && eI("feedback:tooShort", YI), iI && null === ZI && eI("feedback:chooseTypeToSend")]
              }), (0, Se.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${pI.length} / ${aI.maxTextLength}`
              })]
            }), xI && (0, Se.jsx)(zK, {
              files: wI,
              onChange: mI,
              limits: aI,
              disabled: UI
            }), NI && (0, Se.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: eI("feedback:playerReportNote")
            })]
          })
        }), null !== WI && (0, Se.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: eI(WI, YI)
        }), (0, Se.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, Se.jsx)(Ie.f, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              rI()
            },
            disabled: !VI,
            loading: UI,
            children: eI("feedback:send")
          })
        })]
      })
    }

    function wK() {
      const [II, LI] = (0, AI.useState)(0);
      return (0, AI.useEffect)((() => {
        ! function() {
          try {
            FL = WL()
          } catch (II) {
            FL = null, console.warn("The player report's viewport wasn't read", II)
          }
        }()
      }), []), (0, Se.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, Se.jsx)(CK, {
          onSent: () => {
            LI((II => II + 1))
          }
        }, II)
      })
    }
    var mK = eI(4032),
      UK = eI(4028);

    function sK() {
      vI.h.close()
    }

    function WK() {
      const [II, LI] = (0, AI.useState)([]);
      return (0, AI.useEffect)((() => {
        let II = !1;
        return (0, mK.c)().then((eI => {
          II || LI(eI)
        })).catch((II => {
          console.warn("Failed to load the update logs", II)
        })), () => {
          II = !0
        }
      }), []), (0, Se.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, Se.jsx)("div", {
          className: "UpdateLogsContainer",
          children: II.map(((II, LI) => (0, Se.jsx)(UK.e, {
            updateLog: II,
            index: LI,
            close: sK
          }, LI)))
        })
      })
    }

    function FK() {
      return Promise.all([eI.e(104), eI.e(197), eI.e(198), eI.e(137)]).then((() => eI(44510))).then((II => ({
        default: II.ShaderPackCategory
      })), (II => (console.error("Failed to load the shader pack settings", II), {
        default: lK
      })))
    }

    function lK() {
      const {
        t: II
      } = (0, GI.C)();
      return (0, Se.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: II("shaderPack:tabLoadFailed")
      })
    }
    const nK = (0, AI.lazy)((() => eI.e(351).then((() => eI(44497))).then((II => ({
        default: II.BloxdInformation
      }))))),
      DK = (0, AI.lazy)(FK);

    function OK() {
      const II = new Date,
        LI = 6 * (II.getMonth() + II.getDate()) % BI.H.length;
      return [...BI.H, ...BI.H].slice(LI, LI + 6)
    }

    function MK() {
      const {
        t: II
      } = (0, GI.C)(), [LI] = (0, AI.useState)(OK);
      return (0, Se.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, Se.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Se.jsx)("div", {
            className: "AlternativeDomainsTitle",
            children: II("settingsMenu:unblockedDomainsDescription")
          }), (0, Se.jsx)("div", {
            className: "AlternativeDomainsList",
            children: LI.map((II => (0, Se.jsxs)(Ie.f, {
              onClick: () => {
                window.open(`https://${II}`)
              },
              children: [(0, Se.jsx)(Le.d, {
                name: "arrow-up-right-from-square"
              }), " ", II]
            }, II)))
          })]
        })
      })
    }
    const NK = (0, AI.memo)((function(II) {
      let {
        tab: LI,
        inGame: eI,
        minChunkAddDist: XI,
        setApplySettingsCallback: aI
      } = II;
      switch (LI) {
        case "account":
          return (0, Se.jsx)(LX, {
            inGame: eI
          });
        case "general":
          return (0, Se.jsx)(HX, {
            inGame: eI
          });
        case "audio":
          return (0, Se.jsx)(cX, {});
        case "notifications":
          return (0, Se.jsx)(DX, {});
        case "graphics":
          return (0, Se.jsx)(bX, {
            minChunkAddDist: XI,
            getValue: FI,
            onChange: OI,
            setApplySettingsCallback: aI
          });
        case "texturePack":
          return (0, Se.jsx)(ia.b, {});
        case "zH":
          return (0, Se.jsx)(AI.Suspense, {
            fallback: (0, Se.jsx)(ee.e, {}),
            children: (0, Se.jsx)(DK, {
              setApplySettingsCallback: aI
            })
          });
        case "controls":
          return (0, Se.jsx)(kX.e, {});
        case "crosshair":
          return (0, Se.jsx)(ja, {});
        case "controller":
          return (0, Se.jsx)(Qa.e, {});
        case "updateLog":
          return (0, Se.jsx)(WK, {});
        case "information":
          return (0, Se.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, Se.jsx)("div", {
              className: "SettingBox",
              children: (0, Se.jsx)(AI.Suspense, {
                fallback: null,
                children: (0, Se.jsx)(nK, {})
              })
            })
          });
        case "alternativeDomains":
          return (0, Se.jsx)(MK, {});
        case "replayViewer":
          return (0, Se.jsx)(qa, {});
        case "developerTools":
          return (0, Se.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, Se.jsx)(fe, {
              setApplySettingsCallback: aI
            })
          });
        case "feedback":
          return (0, Se.jsx)(wK, {})
      }
    }));

    function ZK(II) {
      return II ? "general" : "account"
    }
    const jK = new Map,
      QK = [2, 2],
      iK = (0, AI.memo)((function(II) {
        let {
          show: LI
        } = II;
        const {
          gameState: eI,
          openSettingsCategory: XI
        } = (0, HI.n)(["gameState", "openSettingsCategory"]), {
          userContext: mI
        } = (0, aI.d)(), {
          t: UI
        } = (0, GI.C)(), sI = bL(), WI = (0, AI.useContext)(kL.h).tabs, [lI, nI] = (0, AI.useState)(null), DI = (0, AI.useRef)(null), MI = (0, SI.j)("minChunkAddDist"), ZI = "inGame" === eI, [QI, iI] = (0, AI.useState)({
          tab: ZK(ZI),
          seq: 0
        }), VI = (0, AI.useRef)(0), [xI, YI] = (0, AI.useState)(null), qI = (0, AI.useRef)(xI);
        qI.current = xI;
        const [tI, gI] = (0, AI.useState)(!1), PI = (0, AI.useRef)(null), bI = (0, JI.m)(TI.j, (0, TI.e)()), kI = (II, LI, eI) => {
          switch (II) {
            case "replayViewer":
              return ZI;
            case "developerTools":
              return (0, KI.e)(mI);
            case "texturePack":
              return fI.featureFlags.settings.canChangeTexturePack;
            case "zH":
              return fI.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return fI.featureFlags.useSocialFeatures || null !== mI.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== pI.siteUsed;
            case "controller":
              return fI.featureFlags.useControllerSupport && (bI || "controller" === LI);
            case "feedback":
              return eI;
            default:
              return !0
          }
        }, oI = QI.tab, IL = Object.keys(CI.c).filter((II => kI(II, oI, sI || tI))), LL = IL.includes(oI) ? oI : ZK(ZI), [eL, AL] = (0, AI.useState)(!1), XL = (0, AI.useRef)(null);
        if (eL !== LI)
          if (AL(LI), VI.current++, LI) {
            var aL;
            const II = HI.e.get("openSettingsCategory");
            PI.current = II, gI(sI);
            const LI = (0, wI.j)() ? jK.get(ZI) : void 0,
              eI = XL.current,
              AI = eI && vI.h.stack().includes(eI.screen) ? eI.tab : null,
              XI = null !== (aL = null !== II && void 0 !== II ? II : AI) && void 0 !== aL ? aL : LI;
            XL.current = null, iI({
              tab: void 0 !== XI && kI(XI, XI, sI) ? XI : ZK(ZI),
              seq: QI.seq + 1
            }), YI(null)
          } else {
            const II = vI.h.stack().find((II => "page" === II.kind && II.page === BI.r.SETTINGS));
            XL.current = II ? {
              tab: LL,
              screen: II
            } : null
          }(0, JI.i)("toggleFullCoordinateOverlay", (() => {
            const II = FI("showCoordinates") && FI("showChunkCoordinates") && FI("showFPS");
            OI("showCoordinates", !II), OI("showChunkCoordinates", !II), OI("showFPS", !II)
          }));
        const KL = null !== lI && void 0 !== lI ? lI : WI;
        (0, AI.useEffect)((() => {
          if (LI && null !== KL) return function(II) {
            if (jI) return () => {};
            let LI = null,
              eI = null;
            const AI = () => {
                var II;
                null !== eI && (clearTimeout(eI), eI = null), null === (II = LI) || void 0 === II || II.disconnect(), LI = null
              },
              XI = () => {
                const LI = EI(II);
                null !== LI && (jI = !0, AI(), (0, NI.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: RI(window.location.hostname, rI(LI))
                }))
              };
            return eI = setTimeout((() => {
              eI = null, XI(), jI || (LI = new MutationObserver(XI), LI.observe(II, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), AI
          }(KL)
        }), [LI, KL]), (0, AI.useLayoutEffect)((() => {
          null !== DI.current && (DI.current.scrollTop = 0)
        }), [QI.seq]), (0, AI.useEffect)((() => {
          if ((0, hI.G)(MI)) return;
          const [II, LI] = (0, yI.g)(), [eI, AI] = (0, zI.b)(MI), XI = (0, dI.b)(MI[0], II, eI), aI = (0, dI.b)(MI[1], LI, AI);
          uI.gameBridge.send("setChunkAddDistance", {
            horizontal: XI,
            vertical: aI
          })
        }), [MI]);
        const SL = (0, AI.useCallback)((II => {
            YI((() => II))
          }), []),
          fL = (0, AI.useRef)(!1),
          GL = (0, AI.useRef)(null),
          uL = (0, AI.useCallback)((async () => {
            const II = qI.current;
            if (null !== II) {
              qI.current = null, YI(null), fL.current = !0;
              try {
                await II()
              } finally {
                fL.current = !1;
                const II = GL.current;
                GL.current = null, II && (0, cI.u)(vI.h.stack()) === BI.r.SETTINGS && II()
              }
            }
          }), []),
          yL = (0, AI.useCallback)((async II => {
            jK.set(ZI, II);
            const LI = ++VI.current;
            II !== LL && await uL(), LI === VI.current && iI((LI => ({
              tab: II,
              seq: LI.seq + 1
            })))
          }), [ZI, LL, uL]);
        return (0, AI.useEffect)((() => {
          if (null !== XI) {
            if (HI.e.set({
                openSettingsCategory: null
              }), PI.current === XI) return PI.current = null, void jK.set(ZI, XI);
            yL(XI)
          }
        }), [XI, ZI, yL]), (0, AI.useEffect)((() => {
          if (!LI) return;
          const II = vI.h.registerHold((II => fL.current ? (GL.current = II, !0) : null !== qI.current && (GL.current = II, uL(), !0)));
          return () => {
            II(), GL.current = null, uL()
          }
        }), [LI, uL]), LI ? (0, Se.jsx)(oL.c, {
          tabs: IL.map((II => ({
            value: II,
            icon: CI.c[II].icon,
            label: UI(CI.c[II].displayName)
          }))),
          value: LL,
          ariaLabel: UI("general:settings"),
          swipeable: !0,
          tabsRef: nI,
          tallTabs: !0,
          onChange: II => {
            yL(II)
          },
          children: (0, Se.jsx)("div", {
            ref: DI,
            className: "SettingsMenu",
            children: (0, Se.jsxs)("div", {
              className: "SettingsMenuRight",
              children: [(0, Se.jsx)(NK, {
                tab: LL,
                inGame: ZI,
                minChunkAddDist: null !== MI && void 0 !== MI ? MI : QK,
                setApplySettingsCallback: SL
              }, LL), null !== xI && (0, Se.jsx)("div", {
                className: "SettingsMenuRightFooter",
                children: (0, Se.jsx)(Ie.f, {
                  className: "SettingsMenuRightFooterButton",
                  onClick: () => {
                    uL()
                  },
                  children: UI("general:apply")
                })
              })]
            })
          })
        }) : null
      }));
    var VK = eI(4382);

    function EK() {
      const {
        userContext: II
      } = (0, aI.d)();
      return (0, Se.jsxs)("div", {
        className: "CharacterCustomisationLoading",
        children: [(0, Se.jsx)("div", {
          className: "CharacterCustomisationLoadingItems"
        }), (0, Se.jsx)("div", {
          className: "CharacterCustomisationLoadingFigure",
          children: (0, Se.jsx)(VK.c, {
            outfit: II.getPlayerCosmetics()
          })
        })]
      })
    }
    var xK = eI(4411),
      YK = eI(3197),
      rK = eI(39168),
      RK = eI(5236);
    const qK = (0, AI.lazy)((() => (0, xK.b)((II => II.loadCharacterCustomisationUI()), (II => II.CharacterCustomisationUI)))),
      tK = "openCustomisationTab";

    function gK(II) {
      var LI, eI, XI;
      let {
        show: KI
      } = II;
      const {
        t: SI
      } = (0, GI.C)(), {
        userContext: fI
      } = (0, aI.d)(), uI = (0, oe.usePurchasesAllowed)(), yI = (0, AI.useRef)(null);
      var TI, HI;
      fI !== KL.NULL_USER_CONTEXT && (null === (LI = yI.current) || void 0 === LI ? void 0 : LI.whamm) !== fI.whamm && (yI.current = {
        whamm: fI.whamm,
        mountKey: (null !== (TI = null === (HI = yI.current) || void 0 === HI ? void 0 : HI.mountKey) && void 0 !== TI ? TI : -1) + 1
      });
      const [vI, cI] = (0, AI.useState)("characters"), [hI, pI] = (0, AI.useState)({
        tab: "characters",
        seq: 0
      }), zI = II => {
        pI((LI => ({
          tab: II,
          seq: LI.seq + 1
        })))
      };
      (0, JI.i)(tK, zI);
      const dI = null !== (0, RK.h)(),
        CI = fI.getOwnedCosmeticPacks(),
        wI = BI.xc.filter((II => "pet" === II || "aura" === II || "hands" === II || "walk" === II ? dI || (0, YK.r)(II).some((LI => LI !== `${II}_none` && (0, YK.H)(II, LI, CI))) : "cape" !== II && "nameColour" !== II || ((0, Ue.d)(fI.getPlayerRanks()) || uI || "cape" === II && (0, YK.r)(II).some((LI => !(0, YK.y)(II, LI) && (0, YK.H)(II, LI, CI)))))).join(),
        mI = (0, AI.useMemo)((() => wI.split(",")), [wI]);
      return KI ? (0, Se.jsx)(oL.c, {
        tabs: mI.map((II => ({
          value: II,
          icon: BI.Q[II],
          label: SI(BI.S[II])
        }))),
        value: vI,
        ariaLabel: SI("general:customize"),
        reselectable: !0,
        onChange: zI,
        children: (0, Se.jsx)("div", {
          className: "Menu CharCustomisation",
          children: (0, Se.jsx)("div", {
            className: "CharCustomisationMain",
            children: (0, Se.jsx)(AI.Suspense, {
              fallback: (0, Se.jsx)(EK, {}),
              children: (0, Se.jsx)(qK, {
                sections: mI,
                jump: hI,
                onSectionShown: cI
              }, null !== (eI = null === (XI = yI.current) || void 0 === XI ? void 0 : XI.mountKey) && void 0 !== eI ? eI : 0)
            })
          })
        })
      }) : null
    }
    var PK = eI(39175),
      bK = eI(6828),
      kK = eI(6258),
      oK = eI(6325),
      IS = eI(12660),
      LS = eI(39178),
      eS = eI(39190),
      AS = eI(9522),
      XS = eI(2706),
      aS = eI(7784);

    function KS(II) {
      let {
        item: LI,
        size: eI
      } = II;
      const {
        image: AI,
        schematicId: XI,
        imageColour: aI
      } = LI;
      if (XI) return (0, Se.jsx)("div", {
        className: "ShopSchematic",
        style: eI && {
          width: `${eI.width}rem`,
          height: `${eI.height}rem`
        },
        children: (0, Se.jsx)(aS.d, {
          game: {
            schematicId: XI
          }
        })
      });
      if ((0, AS.k)(AI)) {
        const II = eI && `${eI.height}rem`;
        return (0, Se.jsx)("img", {
          src: UA.p[AI],
          style: eI && {
            width: II,
            height: II
          },
          alt: AI,
          draggable: !1
        })
      }
      var KI, SI, fI;
      if ((0, XS.e)(AI)) return eI ? (0, Se.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${eI.width}rem`,
          height: "0",
          minHeight: `${eI.height}rem`
        },
        children: (0, Se.jsx)(XS.b, {
          itemName: AI,
          amount: null !== (KI = LI.amount) && void 0 !== KI ? KI : 0,
          amountFontSize: eI.height / 4 + "rem",
          enchantmentTier: null === (SI = LI.enchant) || void 0 === SI ? void 0 : SI.tier
        })
      }) : (0, Se.jsx)(XS.b, {
        itemName: AI,
        amount: 0,
        enchantmentTier: null === (fI = LI.enchant) || void 0 === fI ? void 0 : fI.tier
      });
      const GI = AI.slice(-4);
      return ".jpg" === GI || ".png" === GI ? (0, Se.jsx)(SS, {
        image: AI,
        width: null === eI || void 0 === eI ? void 0 : eI.width
      }) : (0, Se.jsx)(Le.d, {
        name: AI,
        className: "SelectedItemImage",
        style: {
          color: aI
        }
      })
    }

    function SS(II) {
      let {
        image: LI,
        width: eI
      } = II;
      const {
        gameNameWithVariation: AI
      } = (0, aX.m)("connectedGame"), XI = LI.endsWith(".jpg");
      return (0, Se.jsx)("img", {
        className: uA()({
          ShopPixelImage: !XI
        }),
        style: void 0 === eI ? void 0 : {
          width: `${XI?1.6*eI:eI}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,me.Ib)(AI)}/${LI}`,
        alt: LI,
        draggable: !1
      })
    }
    var fS = eI(2798),
      GS = eI(39026),
      uS = eI(2492),
      yS = eI(39203),
      TS = eI(1509),
      HS = eI(2191),
      vS = eI(12783),
      cS = eI(4137),
      JS = eI(4146),
      BS = eI(39208);
    const hS = [{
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

    function pS(II) {
      for (const {
          threshold: LI,
          suffix: eI
        }
        of hS)
        if (II >= LI) {
          const AI = II / LI;
          return AI >= 100 ? `${Math.floor(AI)}${eI}` : AI >= 10 ? `${AI.toFixed(1).replace(/\.0$/,"")}${eI}` : `${AI.toFixed(2).replace(/\.?0+$/,"")}${eI}`
        } return String(II)
    }
    const zS = {
        normal: "0.8em",
        big: "1em"
      },
      dS = (0, AI.memo)((function(II) {
        let {
          item: LI,
          amount: eI = 0,
          size: AI = "normal",
          tier: XI = null
        } = II;
        return (0, Se.jsx)("div", {
          className: uA()("SmpSlot", `SmpSlot-${AI}`),
          children: LI && (0, Se.jsx)(XS.b, {
            itemName: LI,
            amount: eI > 1 ? eI : 0,
            amountFontSize: zS[AI],
            enchantmentTier: XI
          })
        })
      }));

    function CS(II) {
      let {
        enchant: LI
      } = II;
      const eI = LI ? (0, LS.m)(LI.enchantments) : [];
      return 0 === eI.length ? null : (0, Se.jsx)("small", {
        className: "SmpEnchantments",
        children: eI.map((II => {
          let [eI, AI] = II;
          return (0, Se.jsxs)("span", {
            children: [(0, Se.jsx)(uS.b, {
              text: [{
                icon: (0, LS.h)(eI, null === LI || void 0 === LI ? void 0 : LI.enchantmentData)
              }]
            }), (0, LS.l)(eI, AI)]
          }, eI)
        }))
      })
    }

    function wS(II) {
      let {
        amount: LI,
        exact: eI = !1,
        className: AI
      } = II;
      return (0, Se.jsxs)("span", {
        className: uA()("SmpGold", AI),
        children: [(0, Se.jsx)("span", {
          className: "SmpCoin",
          children: (0, Se.jsx)(XS.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), eI ? LI.toLocaleString("en-US") : pS(LI)]
      })
    }

    function mS(II) {
      let {
        className: LI,
        children: eI
      } = II;
      return (0, Se.jsx)(TA.b, {
        level: 3,
        size: "medium",
        surface: "raised",
        className: LI,
        children: eI
      })
    }

    function US(II) {
      let {
        className: LI,
        children: eI,
        ...AI
      } = II;
      return (0, Se.jsx)(TA.b, {
        ...AI,
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: LI,
        children: eI
      })
    }

    function sS(II) {
      let {
        count: LI = 5,
        grid: eI = !1
      } = II;
      return (0, Se.jsx)("div", {
        className: eI ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: LI
        }, ((II, LI) => (0, Se.jsxs)(mS, {
          className: uA()(eI ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, Se.jsx)("div", {
            className: uA()("SmpSlot", eI ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, Se.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, Se.jsx)("b", {}), (0, Se.jsx)("small", {})]
          }), (0, Se.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, LI)))
      })
    }

    function WS(II) {
      let {
        title: LI,
        children: eI
      } = II;
      return (0, Se.jsxs)(TA.b, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, Se.jsx)("b", {
          children: LI
        }), eI && (0, Se.jsx)("small", {
          children: eI
        })]
      })
    }

    function FS(II) {
      let {
        entry: LI
      } = II;
      return (0, Se.jsx)(WS, {
        title: (0, Se.jsx)(uS.b, {
          text: LI.item.customTitle
        }),
        children: (0, Se.jsx)(uS.b, {
          text: LI.item.description
        })
      })
    }

    function lS(II) {
      return 0 === II.options.length ? null : (0, Se.jsx)(ta.b, {
        ...II,
        className: uA()("SmpChoice", II.className),
        reselectable: !0
      })
    }

    function nS() {
      return (0, Se.jsx)("span", {
        className: "SmpLoader",
        children: (0, Se.jsx)(ee.e, {})
      })
    }

    function DS(II) {
      let {
        value: LI,
        onChange: eI,
        min: XI = 1,
        max: aI,
        step: KI = 1,
        label: SI
      } = II;
      const fI = (0, AI.useRef)(null),
        GI = (0, AI.useRef)(LI);
      GI.current = LI;
      const [uI, yI] = (0, AI.useState)(null), TI = II => Math.max(XI, Math.min(aI, Math.floor(II))), HI = II => {
        const LI = GI.current,
          AI = "function" === typeof KI ? KI(LI, II) : KI,
          XI = TI(LI + AI * II);
        GI.current = XI, eI(XI)
      };
      (0, AI.useEffect)((() => {
        if (null === uI) return;
        let II;
        const LI = () => {
            yI(null)
          },
          eI = setTimeout((() => {
            II = setInterval((() => {
              HI(uI);
              const II = GI.current;
              (uI > 0 ? II >= aI : II <= XI) && LI()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", LI), window.addEventListener("pointercancel", LI), window.addEventListener("blur", LI), () => {
          clearTimeout(eI), clearInterval(II), window.removeEventListener("pointerup", LI), window.removeEventListener("pointercancel", LI), window.removeEventListener("blur", LI)
        }
      }), [uI]), (0, AI.useEffect)((() => {
        const II = fI.current;
        II && document.activeElement !== II && II.value !== String(LI) && (II.value = String(LI))
      }), [LI]), (0, AI.useEffect)((() => {
        const II = fI.current;
        if (!II) return;
        const LI = () => {
          II.value = String(GI.current)
        };
        return II.addEventListener("blur", LI), () => {
          II.removeEventListener("blur", LI)
        }
      }), []);
      const vI = II => (0, Se.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${II>0?"More":"Less"} ${SI}`,
        disabled: II > 0 ? LI >= aI : LI <= XI,
        onPointerDown: LI => {
          0 === LI.button && (HI(II), yI(II))
        },
        onKeyDown: LI => {
          "Enter" !== LI.key && " " !== LI.key || HI(II)
        },
        onContextMenu: II => {
          II.preventDefault()
        },
        children: II > 0 ? "+" : "\u2212"
      });
      return (0, Se.jsxs)("div", {
        className: "SmpStepper",
        children: [vI(-1), (0, Se.jsx)(Ae.c, {
          className: "SmpStepperInput",
          domRef: fI,
          defaultValue: String(LI),
          ariaLabel: SI,
          type: "text",
          blurOnEnter: !0,
          onValueChange: II => {
            const LI = II.replace(/[^\d]/g, "");
            fI.current && LI !== II && (fI.current.value = LI), "" !== LI && eI(TI(Number(LI)))
          }
        }), vI(1)]
      })
    }

    function OS(II) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, II))) - 1))
    }
    var MS = eI(39211),
      NS = eI(757);
    const ZS = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    NS.v, me.Bc.length;
    new Map;
    var jS = eI(6120);

    function QS(II, LI) {
      var eI;
      return LI && (null === (eI = II[LI]) || void 0 === eI ? void 0 : eI.smp) || null
    }

    function iS(II, LI) {
      const eI = [];
      for (const XI of (0, BS.r)(II)) {
        var AI;
        const aI = II[XI];
        (null === (AI = aI.smp) || void 0 === AI ? void 0 : AI.kind) === LI && eI.push({
          key: XI,
          item: aI,
          meta: aI.smp
        })
      }
      return eI
    }

    function VS(II, LI) {
      var eI;
      return null !== (eI = iS(II, LI)[0]) && void 0 !== eI ? eI : null
    }
    const ES = "50% 0% 50% 0%",
      xS = [{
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

    function YS(II) {
      const LI = II - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: eI,
          suffix: AI
        }
        of xS)
        if (LI >= eI) return `${Math.floor(LI/eI)}${AI}`;
      return "<1s"
    }

    function rS(II) {
      const LI = II.map(IS.e),
        eI = [];
      return LI.forEach(((II, AI) => {
        const XI = function(II) {
            const LI = II.match(/\d+/);
            return LI ? Number(LI[0]) : 0
          }(II),
          aI = AI === LI.length - 1;
        (aI || 1 === XI || 10 === XI || 100 === XI) && eI.push({
          label: II,
          quantity: XI,
          isAll: aI
        })
      })), eI
    }
    let RS = null;

    function qS(II, LI) {
      const eI = LI.trim().toLowerCase();
      if (!eI) return [];
      const AI = II => {
          if (II === eI) return 0;
          if (II.startsWith(eI)) return 1;
          const LI = II.indexOf(eI);
          return -1 === LI ? -1 : 2 + LI
        },
        XI = [];
      for (const SI of II) {
        const II = [AI(SI.lowerLabel), AI(SI.lowerName)].filter((II => -1 !== II));
        II.length && XI.push({
          item: SI,
          rank: Math.min(...II)
        })
      }
      if (XI.length > 0) return XI.sort(((II, LI) => II.rank - LI.rank)).map((II => II.item));
      const aI = [...eI],
        KI = II => {
          let LI = 0;
          for (const eI of aI) {
            if (LI = II.indexOf(eI, LI), -1 === LI) return !1;
            LI++
          }
          return !0
        };
      return II.filter((II => KI(II.lowerLabel) || KI(II.lowerName)))
    }

    function tS(II, LI) {
      var eI;
      return null !== (eI = null === II || void 0 === II ? void 0 : II[LI]) && void 0 !== eI ? eI : LI
    }

    function gS(II, LI) {
      const eI = II.userInput;
      return void 0 !== LI && "dropdown" === (null === eI || void 0 === eI ? void 0 : eI.type) && eI.dropdownOptions.map(IS.e).includes(LI) ? LI : function(II) {
        const LI = II.userInput;
        if ("dropdown" !== (null === LI || void 0 === LI ? void 0 : LI.type) || 0 === LI.dropdownOptions.length) return null;
        const eI = LI.dropdownOptions.map(IS.e);
        return LI.initialValue && eI.includes(LI.initialValue) ? LI.initialValue : eI[eI.length - 1]
      }(II)
    }

    function PS(II) {
      return void 0 === II ? "" : JSON.stringify(II)
    }
    const bS = (0, AI.createContext)(null);

    function kS() {
      return (0, AI.useContext)(bS)
    }
    var oS = eI(5412);
    const If = (0, AI.memo)((function(II) {
        let {
          name: LI,
          label: eI,
          onPick: AI
        } = II;
        return (0, Se.jsxs)(US, {
          className: "SmpCatalogueTile",
          title: eI,
          onClick: () => {
            AI(LI)
          },
          children: [(0, Se.jsx)(dS, {
            item: LI,
            size: "big"
          }), (0, Se.jsx)("span", {
            children: eI
          })]
        })
      })),
      Lf = (0, AI.memo)((function(II) {
        let {
          items: LI,
          query: eI,
          onPick: XI
        } = II;
        const {
          t: aI
        } = (0, GI.C)(), [KI, SI] = (0, AI.useState)(new Set), fI = (0, AI.useMemo)((() => function(II) {
          const LI = new Map;
          for (const eI of II) {
            let II = LI.get(eI.category);
            II || (II = [], LI.set(eI.category, II)), II.push(eI)
          }
          return [...ZS, "other"].filter((II => LI.has(II))).map((II => ({
            category: II,
            items: LI.get(II)
          })))
        }(LI)), [LI]), uI = (0, AI.useMemo)((() => qS(LI, eI).slice(0, 60)), [LI, eI]);
        return eI.trim() ? 0 === uI.length ? (0, Se.jsx)(WS, {
          title: aI("smpShop:noItemsFound", {
            query: eI.trim()
          }),
          children: aI("smpShop:tryShorterName")
        }) : (0, Se.jsx)(oS.b, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: ES,
          observerUpdateDeps: [eI],
          children: uI.map((II => (0, Se.jsx)(If, {
            name: II.name,
            label: II.label,
            onPick: XI
          }, II.name)))
        }) : (0, Se.jsx)(Se.Fragment, {
          children: fI.map((II => {
            let {
              category: LI,
              items: eI
            } = II;
            const AI = KI.has(LI) || eI.length <= 48,
              fI = AI ? eI : eI.slice(0, 48);
            return (0, Se.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, Se.jsxs)("h4", {
                children: [aI("other" === LI ? "smpShop:otherItems" : `creativeInventory:${LI}`), !AI && (0, Se.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    SI(new Set([...KI, LI]))
                  },
                  children: aI("smpShop:showAll", {
                    count: eI.length
                  })
                })]
              }), (0, Se.jsx)(oS.b, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: ES,
                observerUpdateDeps: [AI],
                children: fI.map((II => (0, Se.jsx)(If, {
                  name: II.name,
                  label: II.label,
                  onPick: XI
                }, II.name)))
              })]
            }, LI)
          }))
        })
      }));

    function ef(II, LI) {
      const {
        searched: eI,
        shown: XI,
        searchFor: aI,
        loading: KI
      } = function(II, LI) {
        var eI;
        const XI = kS(),
          [aI, KI] = (0, AI.useState)(void 0),
          SI = (0, AI.useRef)(void 0),
          fI = (0, AI.useRef)(0),
          GI = (0, AI.useRef)(void 0),
          uI = null !== (eI = null === II || void 0 === II ? void 0 : II.meta.item) && void 0 !== eI ? eI : null,
          yI = !!II && XI.isPending(II.key);
        (0, AI.useEffect)((() => {
          if (!II || yI || !LI || void 0 === aI || aI === uI) return;
          const eI = aI === SI.current && XI.gaveUpAt(II.key) > fI.current && GI.current !== aI;
          (aI !== SI.current || eI) && XI.act(II.key, null !== aI && void 0 !== aI ? aI : "*", eI) && (eI && (GI.current = aI), SI.current = aI, fI.current = Date.now())
        }), [II, yI, LI, aI, uI, XI]);
        const TI = (0, AI.useCallback)((II => {
            SI.current = void 0, GI.current = void 0, KI(II)
          }), []),
          HI = void 0 !== aI && aI !== uI && (yI || SI.current !== aI);
        return {
          searched: uI,
          shown: HI ? aI : uI,
          searchFor: TI,
          loading: HI || yI || null !== uI && !LI
        }
      }(II, LI), SI = (0, AI.useMemo)((() => function() {
        var II;
        let LI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          AI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const XI = `${(0,jS.j)()}\x1f${LI.join("\x1e")}\x1f${eI.join("\x1e")}\x1f${JSON.stringify(AI)}`;
        if ((null === (II = RS) || void 0 === II ? void 0 : II.key) === XI) return RS.items;
        const aI = new Set(eI),
          KI = new Set,
          SI = [],
          fI = (II, LI) => {
            var eI;
            if (!II || KI.has(II) || aI.has(II)) return;
            KI.add(II);
            const XI = null !== (eI = AI[II]) && void 0 !== eI ? eI : II;
            SI.push({
              name: II,
              label: XI,
              lowerLabel: XI.toLowerCase(),
              lowerName: II.toLowerCase(),
              category: LI
            })
          };
        for (const uI of (0, MS.creativeItemIds)()) {
          var GI;
          (0, MS.itemIsDisabled)(uI, !0, !0, !1) || (0, MS.showOnlyInCreativeSearch)(uI) || fI((0, jS.f)(uI), null !== (GI = (0, MS.creativeCategoryOf)(uI)) && void 0 !== GI ? GI : "other")
        }
        for (const uI of LI) fI(uI, "other");
        return RS = {
          key: XI,
          items: SI
        }, SI
      }(null === II || void 0 === II ? void 0 : II.meta.extra, null === II || void 0 === II ? void 0 : II.meta.excluded, null === II || void 0 === II ? void 0 : II.meta.names)), [null === II || void 0 === II ? void 0 : II.meta.extra, null === II || void 0 === II ? void 0 : II.meta.excluded, null === II || void 0 === II ? void 0 : II.meta.names]), [fI, GI] = (0, AI.useState)(""), [uI, yI] = (0, AI.useState)(0), [TI, HI] = (0, AI.useState)("recent"), vI = (0, AI.useCallback)((II => {
        GI(""), yI((II => II + 1)), aI(II)
      }), [aI]), cI = "browse" === TI || "" !== fI.trim();
      return {
        searched: eI,
        shown: XI,
        searchFor: aI,
        loading: KI,
        catalogue: SI,
        names: null === II || void 0 === II ? void 0 : II.meta.names,
        query: fI,
        setQuery: GI,
        searchBoxKey: uI,
        pickItem: vI,
        setView: HI,
        browsing: cI
      }
    }

    function Af(II) {
      let {
        browser: LI,
        children: eI
      } = II;
      const {
        t: AI
      } = (0, GI.C)(), XI = kS();
      return (0, Se.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, Se.jsx)("div", {
          className: "SmpSearch",
          children: (0, Se.jsx)(Ae.c, {
            className: "SmpSearchInput",
            placeholderText: AI("smpShop:searchPlaceholder"),
            defaultValue: LI.query,
            onValueChange: II => {
              LI.setQuery(II), LI.searched && II.trim() && LI.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const II = qS(LI.catalogue, LI.query)[0];
              II ? LI.pickItem(II.name) : LI.query.trim() && XI.notify(AI("smpShop:noItemsFound", {
                query: LI.query.trim()
              }))
            }
          }, LI.searchBoxKey)
        }), eI]
      })
    }

    function Xf(II) {
      let {
        browser: LI,
        recentLabel: eI,
        children: AI
      } = II;
      const {
        t: XI
      } = (0, GI.C)();
      return (0, Se.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, Se.jsx)(lS, {
          options: [{
            value: "recent",
            label: eI
          }, {
            value: "browse",
            label: XI("smpShop:browseItems")
          }],
          value: LI.browsing ? "browse" : "recent",
          onChange: LI.setView,
          ariaLabel: XI("smpShop:show")
        }), !LI.browsing && AI]
      })
    }

    function af(II) {
      let {
        item: LI,
        names: eI,
        summary: AI,
        onBack: XI,
        children: aI
      } = II;
      const {
        t: KI
      } = (0, GI.C)();
      return (0, Se.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, Se.jsx)(Ie.e, {
          className: "SmpBackButton",
          onClick: XI,
          children: KI("general:back")
        }), (0, Se.jsx)(dS, {
          item: LI,
          size: "big"
        }), (0, Se.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, Se.jsx)("b", {
            children: tS(eI, LI)
          }), AI && (0, Se.jsx)("small", {
            children: AI
          })]
        }), aI]
      })
    }

    function Kf(II) {
      let {
        browser: LI,
        className: eI,
        action: AI,
        above: XI,
        list: aI,
        summary: KI,
        recentLabel: SI,
        listControls: fI,
        onBack: GI
      } = II;
      return (0, Se.jsxs)("div", {
        className: uA()("SmpScreen", eI),
        children: [(0, Se.jsx)(Af, {
          browser: LI,
          children: AI
        }), LI.shown && (0, Se.jsx)(af, {
          item: LI.shown,
          names: LI.names,
          summary: !LI.loading && KI,
          onBack: () => {
            null === GI || void 0 === GI || GI(), LI.searchFor(null)
          },
          children: fI
        }), XI, LI.shown ? aI : (0, Se.jsxs)(Se.Fragment, {
          children: [(0, Se.jsx)(Xf, {
            browser: LI,
            recentLabel: SI,
            children: fI
          }), LI.browsing ? (0, Se.jsx)(Lf, {
            items: LI.catalogue,
            query: LI.query,
            onPick: LI.pickItem
          }) : aI]
        })]
      })
    }

    function Sf(II, LI) {
      const eI = II.map((II => {
        let {
          meta: LI
        } = II;
        return LI.pricePerItem
      }));
      return "min" === LI ? Math.min(...eI) : Math.max(...eI)
    }
    var ff = eI(10065);
    const Gf = (0, AI.memo)((function(II) {
      var LI, eI, AI;
      const {
        t: XI
      } = (0, GI.C)(), aI = null === II.seller, KI = II.quantity * II.pricePerItem;
      return (0, Se.jsxs)(mS, {
        className: II.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, Se.jsx)(dS, {
          item: II.item,
          amount: II.quantity,
          size: II.grid ? "big" : "normal",
          tier: null !== (LI = null === (eI = II.enchant) || void 0 === eI ? void 0 : eI.tier) && void 0 !== LI ? LI : null
        }), (0, Se.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Se.jsx)("b", {
            children: (0, Se.jsx)(uS.b, {
              text: null !== (AI = II.title) && void 0 !== AI ? AI : `${II.quantity}x ${II.item}`
            })
          }), (0, Se.jsx)(CS, {
            enchant: II.enchant
          }), (0, Se.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, Se.jsx)("span", {
              children: aI ? XI("smpShop:you") : (0, Se.jsx)(uS.b, {
                text: [{
                  entityName: II.seller
                }]
              })
            }), (0, Se.jsx)("span", {
              children: XI("smpShop:timeLeft", {
                time: YS(II.expiresAt)
              })
            })]
          })]
        }), (0, Se.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, Se.jsx)(wS, {
            amount: II.pricePerItem
          }), (0, Se.jsx)("small", {
            children: XI("smpShop:each")
          })]
        }), (0, Se.jsx)(Ie.f, {
          className: "SmpBuyButton",
          disabled: aI || !II.canAfford && !II.busy,
          loading: II.busy,
          onClick: () => {
            II.onBuy(II.itemKey)
          },
          children: aI ? XI("smpShop:yours") : (0, Se.jsx)(wS, {
            amount: KI
          })
        })]
      })
    }));

    function uf(II) {
      let {
        view: LI,
        onChange: eI
      } = II;
      const {
        t: AI
      } = (0, GI.C)();
      return (0, Se.jsx)(ta.b, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: AI("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, Se.jsx)(Le.d, {
            name: "list"
          }),
          ariaLabel: AI("smpShop:listView")
        }, {
          value: "grid",
          label: (0, Se.jsx)(Le.d, {
            name: "grid-2"
          }),
          ariaLabel: AI("smpShop:gridView")
        }],
        value: LI,
        onChange: eI
      })
    }

    function yf(II) {
      let {
        entries: LI,
        view: eI
      } = II;
      const {
        t: AI
      } = (0, GI.C)(), XI = kS(), aI = "grid" === eI;
      return (0, Se.jsxs)(Se.Fragment, {
        children: [!aI && (0, Se.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, Se.jsx)("span", {}), (0, Se.jsx)("span", {
            children: AI("smpShop:columnItem")
          }), (0, Se.jsx)("span", {
            children: AI("smpShop:columnPriceEach")
          }), (0, Se.jsx)("span", {
            children: AI("smpShop:columnTotal")
          })]
        }), (0, Se.jsx)(oS.b, {
          lazyLoadedClassName: aI ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: ES,
          observerUpdateDeps: [LI.length],
          children: LI.map((II => {
            let {
              key: LI,
              item: eI,
              meta: AI
            } = II;
            const KI = AI.quantity * AI.pricePerItem;
            return (0, Se.jsx)(Gf, {
              itemKey: LI,
              item: AI.item,
              title: eI.customTitle,
              quantity: AI.quantity,
              pricePerItem: AI.pricePerItem,
              seller: AI.seller,
              expiresAt: AI.expiresAt,
              enchant: eI.enchant,
              busy: XI.isPending(LI) || null !== AI.seller && !1 === eI.canBuy,
              canAfford: XI.canAfford(eI, KI),
              grid: aI,
              onBuy: XI.act
            }, LI)
          }))
        }, eI)]
      })
    }
    const Tf = [1, 10, 100],
      Hf = [1, 10, 100, 999];

    function vf(II) {
      var LI, eI, XI, aI, KI, SI, fI, uI, yI, TI;
      const {
        t: HI
      } = (0, GI.C)(), vI = kS(), {
        creator: cI,
        mode: JI
      } = II, [BI, hI] = (0, AI.useState)(null !== (LI = null === cI || void 0 === cI ? void 0 : cI.meta.item) && void 0 !== LI ? LI : null), [pI, zI] = (0, AI.useState)(1), [dI, CI] = (0, AI.useState)(0), [wI, mI] = (0, AI.useState)(""), [UI, sI] = (0, AI.useState)(0), WI = (0, AI.useRef)(BI), FI = (0, AI.useRef)(!1), [lI, nI] = (0, AI.useState)(!1), DI = null !== (eI = null === cI || void 0 === cI ? void 0 : cI.meta.item) && void 0 !== eI ? eI : null, OI = null !== (XI = null === cI || void 0 === cI ? void 0 : cI.meta.owned) && void 0 !== XI ? XI : 0;
      (0, AI.useEffect)((() => {
        II.searching || null === DI || DI === WI.current || (WI.current = DI, FI.current = !1, hI(DI), CI(0), zI("list" === JI ? Math.max(1, OI) : 1))
      }), [DI, II.searching]);
      const MI = !!cI && !!BI && cI.meta.item === BI,
        NI = MI ? cI.meta.owned : null !== (aI = null === (KI = II.inventory) || void 0 === KI || null === (SI = KI.find((II => II.item === BI))) || void 0 === SI ? void 0 : SI.quantity) && void 0 !== aI ? aI : 0,
        ZI = "list" === JI ? Math.max(1, NI) : 45954,
        jI = null !== (fI = II.prices[0]) && void 0 !== fI ? fI : null,
        QI = II.prices.length ? Math.round(II.prices.reduce(((II, LI) => II + LI), 0) / II.prices.length) : null,
        iI = null === (uI = II.inventory) || void 0 === uI || null === (yI = uI.find((II => II.item === BI))) || void 0 === yI ? void 0 : yI.sellPrice;
      (0, AI.useEffect)((() => {
        var II;
        MI && (zI((II => "list" === JI ? Math.min(Math.max(1, II), Math.max(1, NI)) : II)), FI.current || CI(null !== (II = null !== jI && void 0 !== jI ? jI : QI) && void 0 !== II ? II : Math.max(1, null !== iI && void 0 !== iI ? iI : 1)))
      }), [MI, NI, BI, jI, QI]);
      const VI = II => {
          FI.current = !0, CI(II)
        },
        EI = LI => {
          var eI, AI, XI;
          WI.current = LI, FI.current = !1, nI(!1), mI(""), sI((II => II + 1)), hI(LI), CI(0), zI("list" === JI && null !== (eI = null === (AI = II.inventory) || void 0 === AI || null === (XI = AI.find((II => II.item === LI))) || void 0 === XI ? void 0 : XI.quantity) && void 0 !== eI ? eI : 1), (null === cI || void 0 === cI ? void 0 : cI.meta.item) !== LI && II.onPickItem(LI)
        },
        xI = pI * dI,
        YI = "list" === JI && null !== cI && void 0 !== cI && cI.meta.fee ? function(II, LI) {
          const eI = Math.max(0, LI - II.taxFreeAllowance);
          return Math.ceil(Math.round(eI * II.rate * 1e6) / 1e6)
        }(cI.meta.fee, xI) : 0,
        rI = !!cI && vI.isPending(cI.key),
        RI = MI && !II.searching && pI >= 1 && dI >= 1 && ("order" === JI || NI >= pI) && !rI,
        qI = !!BI && !MI && !II.searching && pI >= 1 && dI >= 1,
        tI = () => {
          RI ? vI.act(cI.key, `${pI}|${dI}`) : qI && (II.onPickItem(BI), nI(!0))
        };
      (0, AI.useEffect)((() => {
        lI && MI && !II.searching && (nI(!1), tI())
      }), [lI, MI, II.searching]);
      const gI = !!BI && !MI && (II.searching || lI),
        PI = BI ? tS(II.names, BI) : "",
        bI = (0, AI.useMemo)((() => qS(II.catalogue, wI).slice(0, 8)), [II.catalogue, wI]),
        kI = ("list" === JI ? Tf.filter((II => II < NI)) : Hf).map((II => ({
          value: II,
          label: String(II)
        })));
      "list" === JI && NI > 0 && kI.push({
        value: NI,
        label: HI("smpShop:all", {
          count: NI
        })
      });
      const oI = [];
      return null !== jI && (jI > 1 && oI.push({
        value: jI - 1,
        label: HI("smpShop:undercut", {
          price: pS(jI - 1)
        })
      }), oI.push({
        value: jI,
        label: HI("smpShop:lowest", {
          price: pS(jI)
        })
      })), null !== QI && QI !== jI && oI.push({
        value: QI,
        label: HI("smpShop:average", {
          price: pS(QI)
        })
      }), (0, Se.jsxs)(TA.b, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, Se.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, Se.jsx)("b", {
            children: HI("list" === JI ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, Se.jsx)(US, {
            className: "SmpIconButton",
            "aria-label": HI("smpShop:close"),
            onClick: II.onClose,
            children: (0, Se.jsx)(Le.d, {
              name: "xmark"
            })
          })]
        }), "list" === JI && (0, Se.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (TI = II.inventory) && void 0 !== TI && TI.length ? II.inventory.map((II => {
            let {
              item: LI,
              quantity: eI
            } = II;
            return (0, Se.jsx)(US, {
              title: LI,
              className: uA()("SmpPickerSlot", {
                SmpPickerSlotOn: LI === BI
              }),
              onClick: () => {
                EI(LI)
              },
              children: (0, Se.jsx)(dS, {
                item: LI,
                amount: eI
              })
            }, LI)
          })) : (0, Se.jsx)("span", {
            className: "SmpMuted",
            children: HI("smpShop:nothingToList")
          })
        }), ("list" === JI || !BI) && (0, Se.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, Se.jsx)(Ae.c, {
            className: "SmpSearchInput",
            placeholderText: HI("list" === JI ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: wI,
            onValueChange: mI,
            blurOnEnter: !0,
            onEnter: () => {
              bI[0] && EI(bI[0].name)
            }
          }, UI), bI.length > 0 && (0, Se.jsx)("div", {
            className: "SmpPicker",
            children: bI.map((II => {
              let {
                name: LI
              } = II;
              return (0, Se.jsx)(US, {
                title: LI,
                className: uA()("SmpPickerSlot", {
                  SmpPickerSlotOn: LI === BI
                }),
                onClick: () => {
                  EI(LI)
                },
                children: (0, Se.jsx)(dS, {
                  item: LI
                })
              }, LI)
            }))
          })]
        }), BI && (0, Se.jsxs)(Se.Fragment, {
          children: [(0, Se.jsxs)("div", {
            className: "SmpPickedName",
            children: [PI, gI && (0, Se.jsx)(nS, {})]
          }), (0, Se.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, Se.jsxs)("div", {
              className: "SmpField",
              children: [(0, Se.jsxs)("span", {
                children: [HI("smpShop:quantity"), "list" === JI && MI && (0, Se.jsx)("small", {
                  children: HI("smpShop:youHave", {
                    count: NI
                  })
                })]
              }), (0, Se.jsx)(DS, {
                value: pI,
                onChange: zI,
                max: ZI,
                label: HI("smpShop:quantity")
              }), (0, Se.jsx)(lS, {
                options: kI,
                value: pI,
                onChange: zI,
                ariaLabel: HI("smpShop:quantity")
              })]
            }), (0, Se.jsxs)("div", {
              className: "SmpField",
              children: [(0, Se.jsx)("span", {
                children: HI("smpShop:pricePerItem")
              }), (0, Se.jsx)(DS, {
                value: Math.max(1, dI),
                onChange: VI,
                max: 9999999,
                step: OS,
                label: HI("smpShop:pricePerItem")
              }), (0, Se.jsx)(lS, {
                options: oI,
                value: dI,
                onChange: VI,
                ariaLabel: HI("smpShop:pricePerItem")
              })]
            })]
          }), "list" === JI && (0, Se.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, Se.jsxs)("span", {
              children: [HI("smpShop:youGet"), " ", (0, Se.jsx)(wS, {
                amount: Math.max(0, xI - YI),
                exact: !0
              })]
            }), (0, Se.jsx)("small", {
              children: YI > 0 ? HI("smpShop:listingFee", {
                fee: YI.toLocaleString("en-US")
              }) : HI("smpShop:listingRules")
            })]
          }), (0, Se.jsx)(Ie.n, {
            className: "SmpSubmit",
            disabled: !RI && !qI && !rI,
            loading: rI || gI || MI && II.searching,
            onClick: tI,
            children: "list" === JI ? HI("smpShop:listButton", {
              count: pI,
              item: PI
            }) : (0, Se.jsxs)(Se.Fragment, {
              children: [HI("smpShop:orderButton", {
                count: pI,
                item: PI
              }), " ", dI >= 1 && (0, Se.jsx)(wS, {
                amount: xI
              })]
            })
          })]
        })]
      })
    }

    function Jf() {
      var II;
      const {
        t: LI
      } = (0, GI.C)(), eI = kS(), XI = null === (II = eI.shopInfo[eI.categoryKey]) || void 0 === II ? void 0 : II.items, aI = VS(XI, "search"), KI = VS(XI, "creator"), SI = iS(XI, "enchantedCreator"), fI = iS(XI, "listing"), uI = VS(XI, "empty"), yI = ef(aI, fI.length > 0 || null !== uI), {
        searched: TI,
        shown: HI,
        loading: vI
      } = yI, [cI, JI] = (0, AI.useState)(!1), [BI, hI] = function() {
        const [II, LI] = (0, ff.b)("smpMarketView", "list");
        return ["grid" === II ? "grid" : "list", LI]
      }(), pI = "grid" === BI, zI = (0, AI.useMemo)((() => fI.filter((II => {
        let {
          meta: LI
        } = II;
        return null !== LI.seller && LI.item === TI
      })).map((II => {
        let {
          meta: LI
        } = II;
        return LI.pricePerItem
      })).sort(((II, LI) => II - LI))), [fI, TI]), dI = (0, AI.useMemo)((() => {
        const II = new Set(yI.catalogue.map((II => {
          let {
            name: LI
          } = II;
          return LI
        })));
        return function(II) {
          for (const LI in II)
            if ("sell" === II[LI].smp) return iS(II[LI].items, "sell").filter((II => {
              let {
                item: LI
              } = II;
              return !LI.enchant
            })).map((II => {
              let {
                meta: LI
              } = II;
              return {
                item: LI.item,
                quantity: LI.quantity,
                sellPrice: LI.pricePerItem
              }
            }));
          return []
        }(eI.shopInfo).filter((LI => {
          let {
            item: eI
          } = LI;
          return II.has(eI)
        }))
      }), [eI.shopInfo, yI.catalogue]);
      return (0, Se.jsx)(Kf, {
        browser: yI,
        className: "SmpMarketTab",
        recentLabel: LI("smpShop:recentlyListed"),
        action: (0, Se.jsx)(Ie.n, {
          className: "SmpSellButton",
          onClick: () => {
            JI((II => !II))
          },
          children: LI("smpShop:sell")
        }),
        above: cI && (0, Se.jsxs)(Se.Fragment, {
          children: [(0, Se.jsx)(vf, {
            mode: "list",
            creator: KI,
            inventory: dI,
            catalogue: yI.catalogue,
            names: yI.names,
            searching: vI,
            prices: zI,
            onPickItem: yI.searchFor,
            onClose: () => {
              JI(!1)
            }
          }), SI.length > 0 && (0, Se.jsx)(Bf, {
            entries: SI
          })]
        }),
        listControls: (0, Se.jsx)(uf, {
          view: BI,
          onChange: hI
        }),
        summary: HI && (fI.length > 0 ? LI(1 === fI.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: fI.length,
          price: pS(Sf(fI, "min"))
        }) : LI("smpShop:noOneSelling", {
          item: tS(yI.names, HI)
        })),
        list: vI ? (0, Se.jsx)(sS, {
          grid: pI
        }) : fI.length > 0 ? (0, Se.jsx)(yf, {
          entries: fI,
          view: BI
        }) : uI ? (0, Se.jsx)(FS, {
          entry: uI
        }) : (0, Se.jsx)(sS, {
          count: 3,
          grid: pI
        })
      })
    }

    function Bf(II) {
      let {
        entries: LI
      } = II;
      const {
        t: eI
      } = (0, GI.C)(), XI = kS(), [aI, KI] = (0, AI.useState)({});
      return (0, Se.jsx)("div", {
        className: "SmpList",
        children: LI.map((II => {
          var LI, AI, SI;
          let {
            key: fI,
            item: GI,
            meta: uI
          } = II;
          const yI = null !== (LI = aI[fI]) && void 0 !== LI ? LI : 1;
          return (0, Se.jsxs)(mS, {
            className: "SmpRow",
            children: [(0, Se.jsx)(dS, {
              item: uI.item,
              amount: uI.quantity,
              tier: null !== (AI = null === (SI = GI.enchant) || void 0 === SI ? void 0 : SI.tier) && void 0 !== AI ? AI : null
            }), (0, Se.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, Se.jsx)("b", {
                children: (0, Se.jsx)(uS.b, {
                  text: GI.customTitle
                })
              }), (0, Se.jsx)(CS, {
                enchant: GI.enchant
              })]
            }), (0, Se.jsx)(DS, {
              value: yI,
              onChange: II => {
                KI({
                  ...aI,
                  [fI]: II
                })
              },
              max: 9999999,
              step: OS,
              label: eI("smpShop:pricePerItem")
            }), (0, Se.jsxs)(Ie.n, {
              loading: XI.isPending(fI),
              onClick: () => {
                XI.act(fI, String(yI))
              },
              children: [eI("smpShop:list"), " ", (0, Se.jsx)(wS, {
                amount: yI
              })]
            })]
          }, fI)
        }))
      })
    }
    const hf = (0, AI.memo)((function(II) {
      let {
        itemKey: LI,
        item: eI,
        quantity: AI,
        pricePerItem: XI,
        tier: aI,
        selected: KI,
        onSelect: SI
      } = II;
      return (0, Se.jsxs)(US, {
        className: uA()("SmpInventorySlot", {
          SmpInventorySlotOn: KI
        }),
        title: eI,
        onClick: () => {
          SI(LI)
        },
        children: [(0, Se.jsx)(dS, {
          item: eI,
          amount: AI,
          tier: aI
        }), (0, Se.jsx)(wS, {
          amount: XI
        })]
      })
    }));

    function pf() {
      var II;
      const {
        t: LI
      } = (0, GI.C)(), eI = kS(), XI = null === (II = eI.shopInfo[eI.categoryKey]) || void 0 === II ? void 0 : II.items, aI = iS(XI, "sell"), KI = VS(XI, "empty"), [SI, fI] = (0, AI.useState)(null), [uI, yI] = (0, AI.useState)({}), TI = aI.find((II => {
        let {
          key: LI
        } = II;
        return LI === SI
      }));
      return 0 === aI.length ? (0, Se.jsx)("div", {
        className: "SmpScreen",
        children: (0, Se.jsx)(WS, {
          title: KI ? (0, Se.jsx)(uS.b, {
            text: KI.item.customTitle
          }) : LI("smpShop:nothingToSell"),
          children: KI && (0, Se.jsx)(uS.b, {
            text: KI.item.description
          })
        })
      }) : (0, Se.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, Se.jsx)("div", {
          className: "SmpInventoryGrid",
          children: aI.map((II => {
            var LI, eI;
            let {
              key: AI,
              item: XI,
              meta: aI
            } = II;
            return (0, Se.jsx)(hf, {
              itemKey: AI,
              item: aI.item,
              quantity: aI.quantity,
              pricePerItem: aI.pricePerItem,
              tier: null !== (LI = null === (eI = XI.enchant) || void 0 === eI ? void 0 : eI.tier) && void 0 !== LI ? LI : null,
              selected: AI === SI,
              onSelect: fI
            }, AI)
          }))
        }), (0, Se.jsx)(TA.b, {
          level: 3,
          surface: "panel",
          className: uA()("SmpSellBar", {
            SmpSellBarIdle: !TI
          }),
          children: TI ? (0, Se.jsx)(zf, {
            entry: TI,
            choice: gS(TI.item, uI[TI.key]),
            onChoose: II => {
              yI({
                ...uI,
                [TI.key]: II
              })
            }
          }) : (0, Se.jsx)("span", {
            className: "SmpMuted",
            children: LI("smpShop:tapToSell")
          })
        })]
      })
    }

    function zf(II) {
      var LI, eI, AI, XI;
      let {
        entry: aI,
        choice: KI,
        onChoose: SI
      } = II;
      const {
        t: fI
      } = (0, GI.C)(), uI = kS(), {
        key: yI,
        item: TI,
        meta: HI
      } = aI, vI = rS("dropdown" === (null === (LI = TI.userInput) || void 0 === LI ? void 0 : LI.type) ? TI.userInput.dropdownOptions : []), cI = null === KI ? 0 : -(0, IS.d)(TI, KI);
      return (0, Se.jsxs)(Se.Fragment, {
        children: [(0, Se.jsx)(dS, {
          item: HI.item,
          amount: HI.quantity,
          tier: null !== (eI = null === (AI = TI.enchant) || void 0 === AI ? void 0 : AI.tier) && void 0 !== eI ? eI : null
        }), (0, Se.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Se.jsx)("b", {
            children: (0, Se.jsx)(uS.b, {
              text: null !== (XI = TI.customTitle) && void 0 !== XI ? XI : HI.item
            })
          }), (0, Se.jsx)(CS, {
            enchant: TI.enchant
          }), (0, Se.jsx)("small", {
            children: fI("smpShop:sellEach", {
              count: HI.quantity
            })
          })]
        }), (0, Se.jsx)(lS, {
          options: vI.map((II => {
            let {
              label: LI,
              quantity: eI,
              isAll: AI
            } = II;
            return {
              value: LI,
              label: AI ? fI("smpShop:all", {
                count: eI
              }) : String(eI)
            }
          })),
          value: KI,
          onChange: SI,
          ariaLabel: fI("smpShop:quantity")
        }), (0, Se.jsxs)(Ie.n, {
          loading: uI.isPending(yI),
          disabled: null === KI,
          onClick: () => {
            uI.act(yI, KI)
          },
          children: [fI("smpShop:sellButton"), " ", (0, Se.jsx)(wS, {
            amount: cI
          })]
        })]
      })
    }
    var df = eI(3858),
      Cf = eI(2734),
      wf = eI(2620),
      mf = eI(3853);

    function Uf(II) {
      let {
        count: LI
      } = II;
      const {
        t: eI
      } = (0, GI.C)(), AI = (0, aI.d)().userContext.getPlayerRanks().includes(Ue.e.rank), XI = (0, wf.d)(), KI = AI ? df.l : df.g;
      return (0, Se.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [eI(LI > KI ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: LI,
          limit: KI
        }), !AI && XI && (0, Se.jsxs)(US, {
          className: "SmpHyperLimit",
          onClick: () => {
            (0, mf.p)("smpListings", "hyperLimit:smpListings")
          },
          children: [(0, Se.jsx)(Cf.b, {}), " ", eI("smpShop:hyperRankUpTo", {
            count: df.l
          })]
        })]
      })
    }

    function sf() {
      var II;
      const {
        t: LI
      } = (0, GI.C)(), eI = kS(), AI = null === (II = eI.shopInfo[eI.categoryKey]) || void 0 === II ? void 0 : II.items, XI = iS(AI, "collect"), aI = iS(AI, "myListing"), KI = (II, LI) => eI.isPending(II) || !1 === LI.canBuy;
      return (0, Se.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, Se.jsx)("h3", {
          className: "SmpSectionTitle",
          children: LI("smpShop:readyToCollect")
        }), XI.length > 0 ? (0, Se.jsx)("div", {
          className: "SmpList",
          children: XI.map((II => {
            var AI, XI;
            let {
              key: aI,
              item: SI,
              meta: fI
            } = II;
            return (0, Se.jsxs)(mS, {
              className: "SmpRow",
              children: [(0, Se.jsx)(dS, {
                item: "sold" === fI.type ? "Gold Coin" : fI.item,
                amount: "sold" === fI.type ? 0 : fI.quantity,
                tier: null !== (AI = null === (XI = SI.enchant) || void 0 === XI ? void 0 : XI.tier) && void 0 !== AI ? AI : null
              }), (0, Se.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Se.jsx)("b", {
                  children: (0, Se.jsx)(uS.b, {
                    text: SI.customTitle
                  })
                }), (0, Se.jsx)(CS, {
                  enchant: SI.enchant
                }), (0, Se.jsx)("small", {
                  children: (0, Se.jsx)(uS.b, {
                    text: SI.description
                  })
                })]
              }), (0, Se.jsx)(Ie.k, {
                loading: KI(aI, SI),
                onClick: () => {
                  eI.act(aI)
                },
                children: LI("smpShop:collect")
              })]
            }, aI)
          }))
        }) : (0, Se.jsx)(WS, {
          title: LI("smpShop:nothingToCollect"),
          children: LI("smpShop:nothingToCollectHint")
        }), (0, Se.jsx)(Uf, {
          count: aI.length
        }), aI.length > 0 ? (0, Se.jsx)("div", {
          className: "SmpList",
          children: aI.map((II => {
            var AI, XI;
            let {
              key: aI,
              item: SI,
              meta: fI
            } = II;
            return (0, Se.jsxs)(mS, {
              className: "SmpRow",
              children: [(0, Se.jsx)(dS, {
                item: fI.item,
                amount: fI.quantity,
                tier: null !== (AI = null === (XI = SI.enchant) || void 0 === XI ? void 0 : XI.tier) && void 0 !== AI ? AI : null
              }), (0, Se.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Se.jsx)("b", {
                  children: (0, Se.jsx)(uS.b, {
                    text: SI.customTitle
                  })
                }), (0, Se.jsx)(CS, {
                  enchant: SI.enchant
                }), (0, Se.jsx)("small", {
                  children: LI("smpShop:timeLeft", {
                    time: YS(fI.expiresAt)
                  })
                })]
              }), (0, Se.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, Se.jsx)(wS, {
                  amount: fI.pricePerItem
                }), (0, Se.jsx)("small", {
                  children: LI("smpShop:each")
                })]
              }), (0, Se.jsx)(Ie.N, {
                loading: KI(aI, SI),
                onClick: () => {
                  eI.act(aI)
                },
                children: LI("smpShop:cancel")
              })]
            }, aI)
          }))
        }) : (0, Se.jsx)(WS, {
          title: LI("smpShop:noActiveListings"),
          children: LI("smpShop:noActiveListingsHint")
        })]
      })
    }

    function Wf(II) {
      let {
        done: LI,
        of: eI
      } = II;
      return (0, Se.jsx)("span", {
        className: "SmpProgress",
        children: (0, Se.jsx)("i", {
          style: {
            width: `${Math.min(100,LI/Math.max(1,eI)*100)}%`
          }
        })
      })
    }

    function Ff(II) {
      var LI, eI, AI;
      let {
        entry: XI,
        choice: aI,
        onChoose: KI
      } = II;
      const {
        t: SI
      } = (0, GI.C)(), fI = kS(), {
        key: uI,
        item: yI,
        meta: TI
      } = XI, HI = "dropdown" === (null === (LI = yI.userInput) || void 0 === LI ? void 0 : LI.type) ? yI.userInput.dropdownOptions : [], vI = !0 === TI.processing, cI = null !== TI.creator && (TI.owned > 0 || vI), JI = cI && TI.owned > 0 ? rS(HI) : [], BI = null === aI ? 0 : null !== (eI = null === (AI = JI.find((II => II.label === aI))) || void 0 === AI ? void 0 : AI.quantity) && void 0 !== eI ? eI : 0;
      return (0, Se.jsxs)(mS, {
        className: "SmpRow SmpOrderRow",
        children: [(0, Se.jsx)(dS, {
          item: TI.item
        }), (0, Se.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Se.jsx)("b", {
            children: (0, Se.jsx)(uS.b, {
              text: yI.customTitle
            })
          }), (0, Se.jsxs)("small", {
            children: [(0, Se.jsx)(wS, {
              amount: TI.pricePerItem
            }), " ", SI("smpShop:each"), " \xb7", " ", null === TI.creator ? SI("smpShop:you") : (0, Se.jsx)(uS.b, {
              text: [{
                entityName: TI.creator
              }]
            })]
          }), (0, Se.jsx)(Wf, {
            done: TI.delivered,
            of: TI.wanted
          })]
        }), cI ? (0, Se.jsxs)(Se.Fragment, {
          children: [(0, Se.jsx)(lS, {
            options: JI.map((II => {
              let {
                label: LI,
                quantity: eI,
                isAll: AI
              } = II;
              return {
                value: LI,
                label: AI ? SI("smpShop:max", {
                  count: eI
                }) : String(eI)
              }
            })),
            value: aI,
            onChange: KI,
            ariaLabel: SI("smpShop:quantity")
          }), (0, Se.jsxs)(Ie.n, {
            loading: fI.isPending(uI) || vI,
            disabled: null === aI,
            onClick: () => {
              fI.act(uI, aI)
            },
            children: [SI("smpShop:deliver"), " ", (0, Se.jsx)(wS, {
              amount: BI * TI.pricePerItem
            })]
          })]
        }) : (0, Se.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === TI.creator ? SI("smpShop:yourOrder") : SI("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function lf() {
      var II;
      const {
        t: LI
      } = (0, GI.C)(), eI = kS(), XI = null === (II = eI.shopInfo[eI.categoryKey]) || void 0 === II ? void 0 : II.items, aI = VS(XI, "search"), KI = VS(XI, "creator"), SI = iS(XI, "order"), fI = VS(XI, "empty"), uI = ef(aI, SI.length > 0 || null !== fI), [yI, TI] = (0, AI.useState)(!1), [HI, vI] = (0, AI.useState)({});
      return (0, Se.jsx)(Kf, {
        browser: uI,
        recentLabel: LI("smpShop:recentOrders"),
        action: (0, Se.jsx)(Ie.n, {
          onClick: () => {
            TI((II => !II))
          },
          children: LI("smpShop:createOrder")
        }),
        above: yI && (0, Se.jsx)(vf, {
          mode: "order",
          creator: KI,
          catalogue: uI.catalogue,
          names: uI.names,
          searching: uI.loading,
          prices: [],
          onPickItem: uI.searchFor,
          onClose: () => {
            TI(!1)
          }
        }),
        onBack: () => {
          TI(!1)
        },
        summary: SI.length > 0 && LI(1 === SI.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: SI.length,
          price: pS(Sf(SI, "max"))
        }),
        list: uI.loading ? (0, Se.jsx)(sS, {}) : SI.length > 0 ? (0, Se.jsx)(oS.b, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: ES,
          observerUpdateDeps: [SI.length],
          children: SI.map((II => (0, Se.jsx)(Ff, {
            entry: II,
            choice: gS(II.item, HI[II.key]),
            onChoose: LI => {
              vI({
                ...HI,
                [II.key]: LI
              })
            }
          }, II.key)))
        }) : fI ? (0, Se.jsx)(FS, {
          entry: fI
        }) : (0, Se.jsx)(sS, {
          count: 3
        })
      })
    }

    function nf() {
      var II;
      const {
        t: LI
      } = (0, GI.C)(), eI = kS(), AI = iS(null === (II = eI.shopInfo[eI.categoryKey]) || void 0 === II ? void 0 : II.items, "myOrder");
      return 0 === AI.length ? (0, Se.jsx)("div", {
        className: "SmpScreen",
        children: (0, Se.jsx)(WS, {
          title: LI("smpShop:noOrders"),
          children: LI("smpShop:noOrdersHint")
        })
      }) : (0, Se.jsx)("div", {
        className: "SmpScreen",
        children: (0, Se.jsx)("div", {
          className: "SmpList",
          children: AI.map((II => {
            let {
              key: AI,
              item: XI,
              meta: aI
            } = II;
            const KI = eI.isPending(AI) || !1 === XI.canBuy;
            return (0, Se.jsxs)(mS, {
              className: "SmpRow",
              children: [(0, Se.jsx)(dS, {
                item: aI.item,
                amount: aI.collectable
              }), (0, Se.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Se.jsx)("b", {
                  children: (0, Se.jsx)(uS.b, {
                    text: XI.customTitle
                  })
                }), (0, Se.jsxs)("small", {
                  children: [(0, Se.jsx)(wS, {
                    amount: aI.pricePerItem
                  }), " ", LI("smpShop:each"), aI.collectable > 0 && ` \xb7 ${LI("smpShop:readyCount",{count:aI.collectable})}`]
                }), (0, Se.jsx)(Wf, {
                  done: aI.delivered,
                  of: aI.wanted
                })]
              }), aI.collectable > 0 ? (0, Se.jsx)(Ie.k, {
                loading: KI,
                onClick: () => {
                  eI.act(AI)
                },
                children: LI("smpShop:collectCount", {
                  count: aI.collectable
                })
              }) : (0, Se.jsx)(Ie.N, {
                loading: KI,
                onClick: () => {
                  eI.act(AI)
                },
                children: LI("smpShop:cancel")
              })]
            }, AI)
          }))
        })
      })
    }
    const Df = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      Of = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function Mf(II, LI) {
      let eI = !1;
      const AI = {};
      for (const XI in II) LI(XI, II[XI]) ? AI[XI] = II[XI] : eI = !0;
      return eI ? AI : II
    }

    function Nf(II) {
      var LI, eI, XI, aI;
      const {
        show: KI,
        shopInfo: SI,
        selectedCategoryKey: fI
      } = II, {
        t: uI
      } = (0, GI.C)(), yI = null !== fI && void 0 !== fI ? fI : "", TI = QS(SI, yI), HI = null === (LI = SI[yI]) || void 0 === LI ? void 0 : LI.items, vI = null !== TI, [cI, JI] = (0, AI.useState)({}), [BI, hI] = (0, AI.useState)([]), [pI, zI] = (0, AI.useState)(!1), [dI, CI] = (0, AI.useState)(null), [, wI] = (0, AI.useState)(0), mI = (0, AI.useRef)(0), UI = (0, AI.useRef)({}), sI = (0, AI.useRef)({
        items: HI,
        pending: cI,
        shopInfo: SI,
        active: vI,
        show: KI,
        canAfford: II.canAfford,
        buy: II.buy
      });
      sI.current = {
        items: HI,
        pending: cI,
        shopInfo: SI,
        active: vI,
        show: KI,
        canAfford: II.canAfford,
        buy: II.buy
      };
      const WI = (0, AI.useCallback)((II => {
        mI.current++;
        const LI = mI.current;
        hI((eI => [{
          id: LI,
          text: II
        }, ...eI].slice(0, 8))), CI(LI)
      }), []);
      (0, AI.useEffect)((() => {
        if (null === dI) return;
        const II = setTimeout((() => {
          CI(null)
        }), BS.e);
        return () => {
          clearTimeout(II)
        }
      }), [dI]), (0, AI.useEffect)((() => {
        const LI = II.message;
        if (!LI) return;
        const {
          shopInfo: eI,
          active: AI,
          items: XI
        } = sI.current, aI = null !== LI.categoryKey ? null !== QS(eI, LI.categoryKey) : AI;
        (aI || AI) && WI(LI.text), aI && JI((II => Mf(II, (II => {
          var LI, eI;
          return !Df.has(null === XI || void 0 === XI || null === (LI = XI[II]) || void 0 === LI || null === (eI = LI.smp) || void 0 === eI ? void 0 : eI.kind)
        }))))
      }), [II.message, WI]), (0, AI.useEffect)((() => {
        JI((II => Mf(II, ((II, LI) => PS(null === HI || void 0 === HI ? void 0 : HI[II]) === LI.snapshot))))
      }), [SI, HI]);
      const FI = Object.keys(cI).length > 0;
      (0, AI.useEffect)((() => {
        if (!FI) return;
        const II = setInterval((() => {
          const {
            pending: II,
            items: LI,
            show: eI
          } = sI.current;
          if (!eI) return;
          wI((II => II + 1));
          const AI = Date.now(),
            XI = Object.keys(II).filter((eI => AI - II[eI].at >= 12e3 && PS(null === LI || void 0 === LI ? void 0 : LI[eI]) === II[eI].snapshot));
          if (0 === XI.length) return;
          const aI = XI.some((eI => {
            var AI, XI;
            return "search" !== (null === LI || void 0 === LI || null === (AI = LI[eI]) || void 0 === AI || null === (XI = AI.smp) || void 0 === XI ? void 0 : XI.kind) || II[eI].resend
          }));
          for (const KI of XI) UI.current[KI] = AI;
          JI((II => Mf(II, (II => !XI.includes(II))))), aI && WI(uI("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(II)
        }
      }), [FI]), (0, AI.useEffect)((() => {
        JI({})
      }), [yI]), (0, AI.useEffect)((() => {
        KI || zI(!1)
      }), [KI]);
      const lI = (0, AI.useCallback)((function(II, LI) {
          let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: AI,
            pending: XI,
            canAfford: aI,
            buy: KI
          } = sI.current, SI = null === AI || void 0 === AI ? void 0 : AI[II];
          if (!SI || II in XI || !1 === SI.canBuy) return !1;
          if (!aI(SI, (0, IS.d)(SI, LI))) return !1;
          KI(II, SI, LI);
          const fI = {
            snapshot: PS(SI),
            at: Date.now(),
            resend: eI
          };
          return sI.current.pending = {
            ...sI.current.pending,
            [II]: fI
          }, JI((LI => ({
            ...LI,
            [II]: fI
          }))), !0
        }), []),
        nI = (0, AI.useMemo)((() => ({
          shopInfo: SI,
          categoryKey: yI,
          canAfford: II.canAfford,
          isPending: II => II in cI,
          gaveUpAt: II => {
            var LI;
            return null !== (LI = UI.current[II]) && void 0 !== LI ? LI : 0
          },
          act: lI,
          notify: WI
        })), [SI, yI, II.canAfford, cI, lI, WI]),
        DI = Math.min(...Object.values(cI).map((II => II.at))),
        OI = FI && Date.now() - DI > 1500,
        MI = BI.length > 1,
        NI = null !== (eI = null === (XI = SI[yI]) || void 0 === XI ? void 0 : XI.customTitle) && void 0 !== eI ? eI : yI,
        ZI = null === (aI = SI[yI]) || void 0 === aI ? void 0 : aI.description;
      let jI = null;
      return "market" === TI ? jI = (0, Se.jsx)(Jf, {}) : "sell" === TI ? jI = (0, Se.jsx)(pf, {}) : "collect" === TI ? jI = (0, Se.jsx)(sf, {}) : "orders" === TI ? jI = (0, Se.jsx)(lf, {}) : "myOrders" === TI && (jI = (0, Se.jsx)(nf, {})), (0, Se.jsx)(bS.Provider, {
        value: nI,
        children: (0, Se.jsx)("div", {
          className: "SmpShopHost",
          hidden: !vI,
          children: (0, Se.jsxs)("div", {
            className: "SmpShop",
            children: [(0, Se.jsx)("header", {
              className: "SmpHeader",
              children: (0, Se.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, Se.jsxs)("h2", {
                  children: [TI && (0, Se.jsx)(Le.d, {
                    name: Of[TI]
                  }), uI(NI)]
                }), ZI && (0, Se.jsx)("p", {
                  children: (0, Se.jsx)(uS.b, {
                    text: ZI
                  })
                })]
              })
            }), (0, Se.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: KI && jI
            }), (0, Se.jsxs)("button", {
              type: "button",
              className: uA()("SmpStatus", {
                SmpStatusWaiting: FI,
                SmpStatusFresh: !FI && null !== dI,
                SmpStatusHasHistory: MI
              }),
              "aria-live": "polite",
              "aria-expanded": MI ? pI : void 0,
              onClick: () => {
                MI && zI((II => !II))
              },
              children: [FI ? (0, Se.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, Se.jsx)(nS, {}), uI(OI ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : BI[0] ? (0, Se.jsx)("span", {
                className: "SmpStatusText",
                children: (0, Se.jsx)(uS.b, {
                  text: BI[0].text
                })
              }, BI[0].id) : (0, Se.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: uI("smpShop:ready")
              }), MI && (0, Se.jsx)("small", {
                children: uI("smpShop:recentMessages", {
                  count: BI.length
                })
              })]
            }), pI && MI && (0, Se.jsx)(TA.b, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: BI.map((II => (0, Se.jsx)("div", {
                children: (0, Se.jsx)(uS.b, {
                  text: II.text
                })
              }, II.id)))
            })]
          })
        })
      })
    }
    var Zf = eI(2562),
      jf = eI(9671);
    const Qf = "\x1floadout";

    function Vf(II) {
      const LI = [];
      for (const eI in II) {
        const AI = II[eI].loadout;
        AI && LI.push({
          categoryKey: eI,
          config: AI
        })
      }
      return LI.sort(((II, LI) => Ef(II.config) - Ef(LI.config)))
    }

    function Ef(II) {
      return "gun" === II.slot ? 0 : II.tier
    }

    function xf(II) {
      const LI = [];
      for (const eI of (0, BS.r)(II)) II[eI].loadout ? LI.includes(Qf) || LI.push(Qf) : LI.push(eI);
      return LI
    }

    function Yf(II, LI) {
      const eI = [];
      for (const AI in II) {
        const XI = II[AI].loadout;
        (null === XI || void 0 === XI ? void 0 : XI.kind) === LI && eI.push({
          key: AI,
          item: II[AI],
          meta: XI
        })
      }
      return eI.sort(((II, LI) => {
        const eI = Rf(II.meta) - Rf(LI.meta);
        return 0 !== eI ? eI : II.meta.free !== LI.meta.free ? II.meta.free ? -1 : 1 : II.key.localeCompare(LI.key)
      }))
    }
    const rf = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function Rf(II) {
      return "gun" === II.kind ? rf.indexOf(II.gunClass) : 0
    }
    const qf = ["damage", "fireRate", "accuracy"];

    function tf(II, LI) {
      var eI, AI, XI;
      const aI = jf.d[II];
      if (!aI) return null;
      const KI = {
        ...aI,
        ...LI
      };
      return {
        damage: KI.damage * (null !== (eI = KI.shotPelletCount) && void 0 !== eI ? eI : 1),
        fireRate: gf(KI.fireRate, null !== (AI = KI.burstCount) && void 0 !== AI ? AI : 1, null !== (XI = KI.burstDelay) && void 0 !== XI ? XI : 0),
        accuracy: -(KI.altInaccuracyStanding + KI.altInaccuracyFromShot),
        clipSize: KI.clipSize
      }
    }

    function gf(II, LI, eI) {
      return 6e4 * LI / (6e4 / II + (LI - 1) * eI)
    }

    function Pf(II, LI, eI, AI) {
      if ("accuracy" !== II) return eI <= 0 ? 1 : LI / eI;
      const XI = Math.sqrt(-AI) - Math.sqrt(-eI);
      return XI <= 0 ? 1 : 1 - (Math.sqrt(-LI) - Math.sqrt(-eI)) / XI * .94
    }

    function bf(II) {
      let {
        iconName: LI
      } = II;
      return uI.gameBridge.lookup("isItemName", LI) ? (0, Se.jsx)(XS.b, {
        itemName: LI,
        amount: 1
      }) : (0, Se.jsx)(Le.d, {
        name: LI,
        className: "2x"
      })
    }

    function kf(II) {
      let {
        currency: LI,
        className: eI,
        iconRef: AI
      } = II;
      return (0, Se.jsx)("span", {
        ref: AI,
        className: eI,
        style: {
          color: LI.iconColour
        },
        children: (0, Se.jsx)(bf, {
          iconName: LI.icon
        })
      })
    }
    const of = {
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

    function IG(II) {
      let {
        entry: LI,
        stats: eI,
        bars: AI,
        compared: XI,
        buy: aI,
        canAfford: KI,
        currency: SI
      } = II;
      const {
        t: fI
      } = (0, GI.C)(), {
        meta: uI
      } = LI;
      return (0, Se.jsxs)("div", {
        className: uA()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: uI.equipped,
          LoadoutCardLocked: !uI.unlocked
        }),
        children: [!uI.unlocked && (0, Se.jsx)(Le.d, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, Se.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, Se.jsx)(XS.b, {
            itemName: uI.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, Se.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, Se.jsx)("b", {
            children: LI.key
          }), (0, Se.jsxs)("small", {
            children: [fI(of [uI.gunClass]), eI && (0, Se.jsxs)(Se.Fragment, {
              children: [" \xb7 ", fI("loadoutShop:rounds", {
                count: eI.clipSize
              })]
            })]
          })]
        }), eI && AI && (0, Se.jsx)("div", {
          className: "LoadoutStats",
          children: qf.map((II => {
            const LI = XI ? function(II, LI) {
              const eI = Math.max(Math.abs(II), Math.abs(LI), 1);
              return Math.abs(II - LI) / eI < .05 ? null : II > LI ? "better" : "worse"
            }(eI[II], XI[II]) : null;
            return (0, Se.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, Se.jsx)("span", {
                children: fI(`loadoutShop:${II}`)
              }), (0, Se.jsx)("div", {
                className: "LoadoutBar",
                children: (0, Se.jsx)("i", {
                  className: uA()({
                    LoadoutBarBetter: "better" === LI,
                    LoadoutBarWorse: "worse" === LI
                  }),
                  style: {
                    width: 100 * AI[II] + "%"
                  }
                })
              })]
            }, II)
          }))
        }), (0, Se.jsx)(eG, {
          entry: LI,
          buy: aI,
          canAfford: KI,
          currency: SI
        })]
      })
    }

    function LG(II) {
      let {
        entry: LI,
        buy: eI,
        canAfford: AI,
        currency: XI
      } = II;
      const {
        meta: aI
      } = LI;
      return (0, Se.jsxs)("div", {
        className: uA()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: aI.equipped,
          LoadoutCardLocked: !aI.unlocked
        }),
        children: [!aI.unlocked && (0, Se.jsx)(Le.d, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, Se.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, Se.jsx)(Le.d, {
            name: aI.icon
          })
        }), (0, Se.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, Se.jsx)("b", {
            children: LI.key
          }), (0, Se.jsx)("small", {
            children: aI.description
          })]
        }), (0, Se.jsx)(eG, {
          entry: LI,
          buy: eI,
          canAfford: AI,
          currency: XI
        })]
      })
    }

    function eG(II) {
      let {
        entry: LI,
        buy: eI,
        canAfford: AI,
        currency: XI
      } = II;
      const {
        t: aI
      } = (0, GI.C)(), {
        meta: KI,
        item: SI
      } = LI, fI = () => {
        eI(LI.key, SI)
      };
      return (0, Se.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [KI.equipped && (0, Se.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, Se.jsx)(Le.d, {
            name: "check"
          }), aI("loadoutShop:equipped")]
        }), KI.unlocked && !KI.equipped && (0, Se.jsxs)(Se.Fragment, {
          children: [(0, Se.jsx)("span", {
            className: "LoadoutCardState",
            children: KI.free ? aI("loadoutShop:free") : aI("loadoutShop:owned")
          }), (0, Se.jsx)(Ie.f, {
            className: "LoadoutCardButton",
            disabled: !AI,
            onClick: fI,
            children: aI("loadoutShop:equip")
          })]
        }), !KI.unlocked && (0, Se.jsxs)(Se.Fragment, {
          children: [(0, Se.jsxs)("span", {
            className: uA()("LoadoutPrice", {
              LoadoutPriceShort: !AI
            }),
            children: [XI && (0, Se.jsx)(kf, {
              currency: XI,
              className: "LoadoutPriceIcon"
            }), SI.cost]
          }), (0, Se.jsx)(Ie.k, {
            className: "LoadoutCardButton",
            disabled: !AI,
            onClick: fI,
            children: aI("loadoutShop:unlock")
          })]
        })]
      })
    }

    function AG(II) {
      let {
        shopInfo: LI,
        selectedCategoryKey: eI,
        selectCategory: XI,
        buy: aI,
        canAfford: KI,
        currencyAmounts: SI
      } = II;
      const {
        t: fI
      } = (0, GI.C)(), uI = Vf(LI), {
        loadout: yI,
        items: TI
      } = LI[eI], HI = II => KI(II, (0, IS.d)(II, null)), vI = {
        buy: (II, LI) => {
          HI(LI) && aI(II, LI)
        },
        affordable: HI,
        currencyAmounts: SI
      };
      return (0, Se.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, Se.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, Se.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, Se.jsx)("h2", {
              children: fI("loadoutShop:title")
            }), (0, Se.jsx)("p", {
              children: fI("loadoutShop:subtitle")
            })]
          }), (0, Se.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: uI.map((II => {
              var aI, KI;
              const {
                config: fI
              } = II;
              return (0, Se.jsxs)(AI.Fragment, {
                children: ["perk" === fI.slot && (0, Se.jsx)(aG, {
                  points: fI.points,
                  reached: (null !== (aI = null === SI || void 0 === SI || null === (KI = SI[fI.pointsCurrency]) || void 0 === KI ? void 0 : KI.amount) && void 0 !== aI ? aI : 0) >= fI.points
                }), (0, Se.jsx)(KG, {
                  slot: II,
                  items: LI[II.categoryKey].items,
                  selected: II.categoryKey === eI,
                  onClick: () => {
                    XI(II.categoryKey)
                  }
                })]
              }, II.categoryKey)
            }))
          }), (0, Se.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            "data-pad-tab-panel": !0,
            children: ["gun" === (null === yI || void 0 === yI ? void 0 : yI.slot) && (0, Se.jsx)(fG, {
              items: TI,
              ...vI
            }), "perk" === (null === yI || void 0 === yI ? void 0 : yI.slot) && (0, Se.jsxs)(Se.Fragment, {
              children: [(0, Se.jsx)("p", {
                className: "LoadoutPickerNote",
                children: fI("loadoutShop:tierPicker", {
                  tier: yI.tier,
                  points: yI.points
                })
              }), (0, Se.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: Yf(TI, "perk").map((II => (0, Se.jsx)(LG, {
                  entry: II,
                  buy: vI.buy,
                  canAfford: HI(II.item),
                  currency: XG(SI, II.item)
                }, II.key)))
              })]
            })]
          })]
        })
      })
    }

    function XG(II, LI) {
      return LI.currency ? null === II || void 0 === II ? void 0 : II[LI.currency] : void 0
    }

    function aG(II) {
      let {
        points: LI,
        reached: eI
      } = II;
      const {
        t: AI
      } = (0, GI.C)();
      return (0, Se.jsxs)("div", {
        className: uA()("LoadoutStep", {
          LoadoutStepReached: eI
        }),
        title: AI("loadoutShop:pointsTooltip", {
          points: LI
        }),
        children: [(0, Se.jsx)(Le.d, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, Se.jsxs)("span", {
          children: [eI && (0, Se.jsx)(Le.d, {
            name: "check"
          }), AI("loadoutShop:points", {
            points: LI
          })]
        })]
      })
    }

    function KG(II) {
      let {
        slot: LI,
        items: eI,
        selected: AI,
        onClick: XI
      } = II;
      const {
        t: aI
      } = (0, GI.C)(), {
        config: KI
      } = LI, SI = "gun" === KI.slot ? SG(Yf(eI, "gun")) : SG(Yf(eI, "perk")), fI = "gun" === KI.slot ? aI("loadoutShop:gun") : aI("loadoutShop:tier", {
        tier: KI.tier
      });
      return (0, Se.jsxs)("button", {
        type: "button",
        className: uA()("LoadoutSlot", {
          LoadoutSlotSelected: AI,
          LoadoutSlotEmpty: !SI
        }),
        "data-pad-tab": !0,
        "data-pad-selected": AI ? "true" : void 0,
        "aria-pressed": AI,
        onClick: XI,
        children: [(0, Se.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === SI || void 0 === SI ? void 0 : SI.meta.kind) && (0, Se.jsx)(XS.b, {
            itemName: SI.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === SI || void 0 === SI ? void 0 : SI.meta.kind) && (0, Se.jsx)(Le.d, {
            name: SI.meta.icon
          }), !SI && (0, Se.jsx)(Le.d, {
            name: "plus"
          })]
        }), (0, Se.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, Se.jsx)("small", {
            children: fI
          }), (0, Se.jsx)("b", {
            children: SI ? SI.key : aI("gun" === KI.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function SG(II) {
      var LI;
      return null !== (LI = II.find((II => II.meta.equipped))) && void 0 !== LI ? LI : null
    }

    function fG(II) {
      let {
        items: LI,
        buy: eI,
        affordable: AI,
        currencyAmounts: XI
      } = II;
      const {
        t: aI
      } = (0, GI.C)(), KI = Yf(LI, "gun"), SI = SG(KI), fI = {};
      for (const {
          meta: GI
        }
        of KI) {
        const II = Zf.c.get(`${GI.gun}GunStats`),
          LI = tf(GI.gun, II);
        LI && (fI[GI.gun] = LI)
      }
      const uI = function(II) {
          const LI = {},
            eI = {};
          for (const XI of qf) {
            LI[XI] = -1 / 0, eI[XI] = 1 / 0;
            for (const AI in II) LI[XI] = Math.max(LI[XI], II[AI][XI]), eI[XI] = Math.min(eI[XI], II[AI][XI])
          }
          const AI = {};
          for (const XI in II) {
            AI[XI] = {};
            for (const aI of qf) AI[XI][aI] = Math.max(.06, Pf(aI, II[XI][aI], LI[aI], eI[aI]))
          }
          return AI
        }(fI),
        yI = SI ? fI[SI.meta.gun] : void 0,
        [TI, HI] = aI("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, Se.jsxs)(Se.Fragment, {
        children: [SI && (0, Se.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [TI, (0, Se.jsx)("b", {
            className: "LoadoutGold",
            children: SI.key
          }), HI]
        }), (0, Se.jsx)("div", {
          className: "LoadoutGunGrid",
          children: KI.map((II => (0, Se.jsx)(IG, {
            entry: II,
            stats: fI[II.meta.gun],
            bars: uI[II.meta.gun],
            compared: II.meta.equipped ? void 0 : yI,
            buy: eI,
            canAfford: AI(II.item),
            currency: XG(XI, II.item)
          }, II.key)))
        })]
      })
    }
    var GG = eI(2294);
    const uG = (0, AI.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var yG = eI(5952),
      TG = eI(39213);

    function HG(II, LI, eI) {
      const AI = II.filter((II => II !== LI));
      return AI.splice(eI, 0, LI), AI
    }

    function vG(II, LI) {
      return II.length === LI.length && II.every(((II, eI) => II === LI[eI]))
    }
    var cG = eI(39224);

    function JG(II) {
      let {
        count: LI,
        max: eI,
        canReset: XI,
        onReset: aI,
        onDone: KI
      } = II;
      const {
        t: SI
      } = (0, GI.C)(), [fI, uI] = (0, AI.useState)(!1);
      return (0, AI.useEffect)((() => {
        if (!fI) return;
        const II = window.setTimeout((() => {
          uI(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(II)
        }
      }), [fI]), (0, Se.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, Se.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: SI("bedwarsShop:editing")
        }), (0, Se.jsxs)(TA.b, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: uA()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: LI >= eI
          }),
          title: SI("bedwarsShop:pinnedCount", {
            pinned: LI,
            max: eI
          }),
          children: [(0, Se.jsx)(Le.d, {
            name: "thumbs-up"
          }), LI, "/", eI]
        }), (0, Se.jsxs)(TA.b, {
          level: 3,
          surface: "raised",
          interactive: XI,
          as: "button",
          type: "button",
          className: uA()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: fI
          }),
          disabled: !XI,
          "aria-label": SI("bedwarsShop:resetQuickBuy"),
          title: SI("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            fI ? (uI(!1), aI()) : uI(!0)
          },
          children: [(0, Se.jsx)(Le.d, {
            name: "rotate-left"
          }), fI && SI("bedwarsShop:resetConfirm")]
        }), (0, Se.jsxs)(TA.b, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: KI,
          children: [(0, Se.jsx)(Le.d, {
            name: "check"
          }), SI("bedwarsShop:done")]
        })]
      })
    }
    var BG = eI(39228),
      hG = eI(1880);

    function pG(II) {
      let {
        item: LI,
        state: eI,
        currency: AI
      } = II;
      const {
        t: XI
      } = (0, GI.C)();
      if ((0, TG.E)(eI)) {
        var aI;
        const II = null === (aI = LI.bedwars) || void 0 === aI ? void 0 : aI.tiers,
          AI = void 0 !== II && II.owned >= II.total;
        return (0, Se.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, Se.jsx)(Le.d, {
            name: "done" === eI ? "check" : "xmark"
          }), AI && XI("bedwarsShop:max"), !AI && LI.buyButtonText && (0, Se.jsx)(uS.b, {
            text: LI.buyButtonText
          })]
        })
      }
      return (0, Se.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [AI && (0, Se.jsx)(kf, {
          currency: AI,
          className: "BedwarsTilePriceIcon"
        }), (0, Se.jsx)("b", {
          children: (0, IS.d)(LI, null)
        }), "short" === eI && (0, Se.jsx)(Le.d, {
          name: "lock"
        })]
      })
    }

    function zG(II) {
      let {
        paid: LI,
        price: eI
      } = II;
      return (0, Se.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, Se.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * LI / eI + "%"
          }
        }), (0, Se.jsxs)("b", {
          children: [LI, "/", eI]
        })]
      })
    }

    function dG(II) {
      var LI;
      let {
        item: eI
      } = II;
      return (0, Se.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, Se.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [eI.image && (0, Se.jsx)(KS, {
            item: eI
          }), (null !== (LI = eI.amount) && void 0 !== LI ? LI : 0) > 1 && (0, Se.jsx)("b", {
            className: "BedwarsTileAmount",
            children: eI.amount
          })]
        })
      })
    }

    function CG(II) {
      var LI, eI, XI, aI, KI, SI;
      let {
        itemKey: fI,
        keyCode: uI,
        touch: yI,
        item: TI,
        state: HI,
        currency: vI,
        waiting: cI,
        actions: JI
      } = II;
      const {
        t: BI
      } = (0, GI.C)(), hI = (0, AI.useRef)(null), pI = (0, AI.useRef)({
        itemKey: fI,
        state: HI,
        actions: JI
      });
      pI.current = {
        itemKey: fI,
        state: HI,
        actions: JI
      };
      const zI = (0, AI.useRef)(null),
        dI = (0, AI.useRef)(0),
        CI = (0, AI.useRef)(0),
        wI = (0, AI.useRef)(null),
        mI = (0, AI.useRef)(!1),
        UI = !0 === (null === (LI = TI.bedwars) || void 0 === LI ? void 0 : LI.stackable),
        sI = null === (eI = TI.bedwars) || void 0 === eI ? void 0 : eI.board,
        WI = () => {
          var II, LI;
          window.clearTimeout(dI.current), window.clearInterval(CI.current), null === (II = wI.current) || void 0 === II || II.abort(), wI.current = null, zI.current = null, null === (LI = hI.current) || void 0 === LI || LI.classList.remove("BedwarsTileHolding")
        };
      (0, AI.useEffect)((() => WI), []);
      const FI = (0, TG.E)(HI);
      return (0, Se.jsxs)(TA.b, {
        as: "button",
        level: 3,
        interactive: !FI,
        ref: hI,
        type: "button",
        className: uA()("BedwarsTile", `BedwarsTile-${HI}`),
        "data-key-code": null !== uI && void 0 !== uI ? uI : void 0,
        "aria-disabled": FI || void 0,
        "data-pad-repeat": null !== (XI = (0, vS.d)(TI)) && void 0 !== XI ? XI : void 0,
        "data-pad-repeat-wait": cI || void 0,
        onPointerDown: II => {
          if (II.button > 0 || (0, HS.q)(II.nativeEvent)) return;
          WI(), mI.current = !1, zI.current = {
            x: II.clientX,
            y: II.clientY
          };
          const LI = "mouse" !== II.pointerType;
          dI.current = window.setTimeout((() => {
            (II => {
              const LI = hI.current;
              if (!zI.current || !LI) return;
              const eI = UI && "buy" === pI.current.state;
              if ((eI || II) && (mI.current = !0, II && pI.current.actions.showTip(pI.current.itemKey, LI), eI && pI.current.actions.attempt(pI.current.itemKey, LI, !1))) {
                LI.classList.add("BedwarsTileHolding");
                const II = new AbortController;
                window.addEventListener("pointerdown", WI, {
                  capture: !0,
                  signal: II.signal
                }), window.addEventListener("blur", WI, {
                  signal: II.signal
                }), document.addEventListener("visibilitychange", WI, {
                  signal: II.signal
                }), wI.current = II;
                let eI = 0;
                CI.current = window.setInterval((() => {
                  (++eI > 16 || !pI.current.actions.attempt(pI.current.itemKey, LI, !0)) && WI()
                }), 250)
              }
            })(LI)
          }), 380)
        },
        onPointerMove: II => {
          const LI = zI.current;
          !LI || mI.current || (0, hG.b)(LI, II) || window.clearTimeout(dI.current)
        },
        onPointerUp: WI,
        onPointerCancel: WI,
        onPointerLeave: II => {
          WI(), "mouse" === II.pointerType && JI.showTip(null, null)
        },
        onPointerEnter: II => {
          "mouse" === II.pointerType && hI.current && JI.showTip(fI, hI.current)
        },
        onContextMenu: II => {
          II.preventDefault()
        },
        onClick: II => {
          const LI = mI.current && II.detail > 0;
          II.detail > 0 && (mI.current = !1), LI || hI.current && JI.attempt(fI, hI.current, !1)
        },
        children: [(uI || yI || TI.badge) && (0, Se.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [uI && (0, Se.jsx)(xa.d, {
            keyCode: uI,
            padHidesKey: !0
          }), yI && (0, Se.jsx)(TA.b, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: II => {
              II.stopPropagation()
            },
            onClick: II => {
              II.stopPropagation(), JI.showTip(fI, hI.current)
            },
            children: (0, Se.jsx)(Le.d, {
              name: "circle-info"
            })
          }), TI.badge && (0, Se.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, Se.jsx)(uS.b, {
              text: TI.badge.text
            })
          })]
        }), (null === (aI = TI.bedwars) || void 0 === aI ? void 0 : aI.tiers) && (0, Se.jsx)(BG.b, {
          owned: TI.bedwars.tiers.owned,
          total: TI.bedwars.tiers.total
        }), (0, Se.jsx)(dG, {
          item: TI
        }), (0, Se.jsxs)("span", {
          className: "BedwarsTileName",
          children: [sI && BI(`bedwarsShop:${sI}`), !sI && (0, Se.jsx)(uS.b, {
            text: null !== (KI = TI.customTitle) && void 0 !== KI ? KI : fI
          })]
        }), sI && (0, Se.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, Se.jsx)(uS.b, {
            text: TI.description
          })
        }), (null === (SI = TI.bedwars) || void 0 === SI ? void 0 : SI.chipIn) && (0, Se.jsx)(zG, {
          paid: TI.bedwars.chipIn.paid,
          price: TI.bedwars.chipIn.price
        }), (0, Se.jsx)(pG, {
          item: TI,
          state: HI,
          currency: vI
        })]
      })
    }

    function wG(II) {
      II.animate([{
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

    function mG(II) {
      var LI, eI;
      let {
        itemKey: AI,
        item: XI,
        className: aI,
        corner: KI,
        extra: SI,
        bar: fI,
        ...GI
      } = II;
      return (0, Se.jsxs)(TA.b, {
        as: "button",
        level: 3,
        type: "button",
        className: uA()("BedwarsTile", "BedwarsEditTile", aI),
        onContextMenu: II => {
          II.preventDefault()
        },
        ...GI,
        children: [(0, Se.jsx)("span", {
          className: "BedwarsTileCorner",
          children: KI
        }), SI, (null === (LI = XI.bedwars) || void 0 === LI ? void 0 : LI.tiers) && (0, Se.jsx)(BG.b, {
          owned: XI.bedwars.tiers.owned,
          total: XI.bedwars.tiers.total
        }), (0, Se.jsx)(dG, {
          item: XI
        }), (0, Se.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, Se.jsx)(uS.b, {
            text: null !== (eI = XI.customTitle) && void 0 !== eI ? eI : AI
          })
        }), fI]
      })
    }

    function UG(II) {
      let {
        shopInfo: LI,
        categoryKey: eI,
        editable: XI,
        draft: aI,
        setDraft: KI,
        touch: SI,
        tileStateOf: fI,
        currencyOf: uI,
        keyCodes: yI
      } = II;
      const {
        t: TI
      } = (0, GI.C)(), HI = XI.maxPins, [vI, cI] = (0, AI.useState)(null), JI = null !== vI && aI.includes(vI) ? vI : null, BI = function(II) {
        const [LI, eI] = (0, AI.useState)(null), XI = (0, AI.useRef)(null), aI = (0, AI.useRef)(null), KI = (0, AI.useRef)(!1), SI = (0, AI.useRef)(II);
        return SI.current = II, (0, AI.useEffect)((() => () => {
          var II;
          null === (II = aI.current) || void 0 === II || II.abort()
        }), []), {
          dragging: LI,
          ghostRef: XI,
          onPointerDown: (II, LI) => {
            var AI;
            if (KI.current = !1, LI.button > 0 || (0, HS.q)(LI.nativeEvent)) return;
            null === (AI = aI.current) || void 0 === AI || AI.abort();
            const fI = new AbortController;
            aI.current = fI;
            const GI = {
                x: LI.clientX,
                y: LI.clientY
              },
              uI = LI.pointerId;
            let yI = !1;
            window.addEventListener("pointermove", (LI => {
              if (LI.pointerId !== uI || !yI && (0, hG.b)(GI, LI)) return;
              yI || (yI = !0, eI({
                pin: II,
                x: LI.clientX,
                y: LI.clientY
              }));
              const AI = XI.current;
              AI && (AI.style.left = `${LI.clientX}px`, AI.style.top = `${LI.clientY}px`), SI.current(II, LI.clientX, LI.clientY)
            }), {
              signal: fI.signal
            });
            const TI = II => {
              II.pointerId === uI && (fI.abort(), yI && (KI.current = !0, eI(null)))
            };
            window.addEventListener("pointerup", TI, {
              signal: fI.signal
            }), window.addEventListener("pointercancel", TI, {
              signal: fI.signal
            })
          },
          endsDrag: () => {
            const II = KI.current;
            return KI.current = !1, II
          }
        }
      }(((II, LI, eI) => {
        var AI;
        const XI = null === (AI = document.elementFromPoint(LI, eI)) || void 0 === AI ? void 0 : AI.closest("[data-qb-slot]"),
          SI = XI ? Math.min(Number(XI.dataset.qbSlot), aI.length - 1) : -1; - 1 !== SI && aI[SI] !== II && KI(HG(aI, II, SI))
      })), hI = LI[eI].items;
      if (eI !== XI.categoryKey) return (0, Se.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, TG.P)(hI).map((II => {
          var LI;
          const eI = hI[II],
            AI = null === (LI = eI.bedwars) || void 0 === LI ? void 0 : LI.pin,
            XI = void 0 !== AI && aI.includes(AI);
          return (0, Se.jsx)(mG, {
            itemKey: II,
            item: eI,
            className: uA()({
              BedwarsEditTilePinned: XI,
              BedwarsEditTileOff: void 0 === AI || !XI && aI.length >= HI
            }),
            "aria-disabled": void 0 === AI || void 0,
            "aria-pressed": XI,
            corner: null,
            bar: (0, Se.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, Se.jsx)(Le.d, {
                name: XI ? "check" : "plus"
              }), TI(XI ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: II => {
              const LI = void 0 === AI ? null : function(II, LI, eI) {
                return II.includes(LI) ? II.filter((II => II !== LI)) : II.length < eI ? [...II, LI] : null
              }(aI, AI, HI);
              LI ? KI(LI) : wG(II.currentTarget)
            }
          }, II)
        }))
      });
      const pI = function(II) {
          const LI = new Map;
          for (const {
              categoryKey: AI,
              tab: XI
            }
            of(0, TG.k)(II)) {
            if (null === XI || "quickBuy" === XI) continue;
            const aI = II[AI].items;
            for (const II in aI) {
              var eI;
              const XI = null === (eI = aI[II].bedwars) || void 0 === eI ? void 0 : eI.pin;
              void 0 === XI || LI.has(XI) || LI.set(XI, {
                categoryKey: AI,
                itemKey: II
              })
            }
          }
          return LI
        }(LI),
        zI = aI.flatMap((II => {
          const eI = pI.get(II);
          return eI ? [{
            pin: II,
            ...eI,
            item: LI[eI.categoryKey].items[eI.itemKey]
          }] : []
        })),
        dI = function(II) {
          return (0, TG.P)(II).filter((LI => {
            var eI;
            return void 0 === (null === (eI = II[LI].bedwars) || void 0 === eI ? void 0 : eI.pin)
          }))
        }(hI),
        CI = Math.max(0, HI - zI.length),
        wI = BI.dragging && pI.get(BI.dragging.pin),
        mI = II => {
          null !== JI && KI(HG(aI, JI, Math.min(II, aI.length - 1))), cI(null)
        };
      return (0, Se.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [zI.map(((II, LI) => {
          var eI, AI;
          let {
            pin: XI,
            itemKey: GI,
            item: HI
          } = II;
          const vI = SI ? null : null !== (eI = yI[LI]) && void 0 !== eI ? eI : null;
          return (0, Se.jsx)(mG, {
            itemKey: GI,
            item: HI,
            className: uA()("BedwarsEditTileMovable", `BedwarsTile-${fI(HI)}`, {
              BedwarsEditTileSelected: JI === XI,
              BedwarsEditTileDragging: (null === (AI = BI.dragging) || void 0 === AI ? void 0 : AI.pin) === XI
            }),
            "data-qb-slot": LI,
            "data-pad-key": `quickBuy-${XI}`,
            "aria-pressed": JI === XI,
            corner: (0, Se.jsxs)(Se.Fragment, {
              children: [vI && (0, Se.jsx)(xa.d, {
                keyCode: vI,
                padHidesKey: !0
              }), SI && (0, Se.jsx)(Le.d, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, Se.jsx)(TA.b, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "aria-label": TI("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: II => {
                II.stopPropagation()
              },
              onClick: II => {
                II.stopPropagation(), cI(null), KI(aI.filter((II => II !== XI)))
              },
              children: (0, Se.jsx)(Le.d, {
                name: "xmark"
              })
            }),
            bar: (0, Se.jsx)(pG, {
              item: HI,
              state: fI(HI),
              currency: uI(HI)
            }),
            onPointerDown: II => {
              BI.onPointerDown(XI, II)
            },
            onClick: () => {
              BI.endsDrag() || (null === JI || JI === XI ? cI(JI === XI ? null : XI) : mI(LI))
            }
          }, XI)
        })), dI.map(((II, LI) => {
          var eI;
          const AI = hI[II],
            XI = SI ? null : null !== (eI = yI[zI.length + LI]) && void 0 !== eI ? eI : null;
          return (0, Se.jsx)(mG, {
            itemKey: II,
            item: AI,
            className: uA()("BedwarsEditTileLocked", `BedwarsTile-${fI(AI)}`),
            "data-qb-slot": zI.length + LI,
            title: TI("bedwarsShop:luckyLocked"),
            corner: (0, Se.jsxs)(Se.Fragment, {
              children: [XI && (0, Se.jsx)(xa.d, {
                keyCode: XI,
                padHidesKey: !0
              }), AI.badge && (0, Se.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, Se.jsx)(uS.b, {
                  text: AI.badge.text
                })
              })]
            }),
            extra: (0, Se.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, Se.jsx)(Le.d, {
                name: "lock"
              })
            }),
            bar: (0, Se.jsx)(pG, {
              item: AI,
              state: fI(AI),
              currency: uI(AI)
            }),
            onClick: II => {
              null === JI ? wG(II.currentTarget) : mI(aI.length - 1)
            }
          }, II)
        })), Array.from({
          length: CI
        }, ((II, LI) => (0, Se.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": zI.length + dI.length + LI,
          children: (0, Se.jsx)(Le.d, {
            name: "plus"
          })
        }, LI))), BI.dragging && wI && (0, Se.jsx)("span", {
          ref: BI.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: BI.dragging.x,
            top: BI.dragging.y
          },
          children: (0, Se.jsx)(KS, {
            item: LI[wI.categoryKey].items[wI.itemKey]
          })
        })]
      })
    }
    var sG = eI(2565);
    const WG = {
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
      FG = new Map([
        [sG.g, "shield-halved"],
        [sG.j, "gavel"],
        [sG.m, "hammer"]
      ]);

    function lG(II) {
      let {
        tabs: LI,
        labels: eI,
        named: AI,
        selectedCategoryKey: XI,
        selectCategory: aI,
        traderDot: KI,
        disabled: SI,
        editKey: fI,
        manageLobby: uI
      } = II;
      const {
        t: yI
      } = (0, GI.C)();
      return (0, Se.jsxs)("nav", {
        className: uA()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: AI
        }),
        "data-pad-tabs": "2",
        children: [LI.map(((II, LI) => {
          var fI;
          const {
            categoryKey: GI,
            tab: uI
          } = II, yI = GI === XI, TI = eI[LI], HI = SI(II);
          return (0, Se.jsxs)(TA.b, {
            level: 3,
            surface: "raised",
            interactive: !HI,
            as: "button",
            type: "button",
            className: uA()("BedwarsShopTab", {
              BedwarsShopTabSelected: yI
            }),
            "aria-label": AI ? void 0 : TI,
            title: AI ? void 0 : TI,
            "aria-pressed": yI,
            disabled: HI,
            "data-pad-tab": !0,
            "data-pad-selected": yI ? "true" : void 0,
            "data-pad-default-focus": yI && (0, vS.f)(GI) || void 0,
            onClick: () => {
              aI(GI)
            },
            children: [(0, Se.jsx)(Le.d, {
              name: null === uI ? null !== (fI = FG.get(GI)) && void 0 !== fI ? fI : "list" : WG[uI]
            }), AI && (0, Se.jsx)("span", {
              className: "BedwarsShopTabName",
              children: TI
            }), (0, TG.H)(uI) && !yI && KI && (0, Se.jsx)(fS.e, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, GI)
        })), fI && (0, Se.jsx)(TA.b, {
          level: 3,
          surface: "raised",
          interactive: !fI.disabled,
          as: "button",
          type: "button",
          className: uA()("BedwarsShopTab", {
            BedwarsShopTabSelected: fI.editing
          }),
          "aria-label": yI(fI.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: yI(fI.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": fI.editing,
          disabled: fI.disabled,
          onClick: fI.toggle,
          children: (0, Se.jsx)(Le.d, {
            name: fI.editing ? "check" : "pen"
          })
        }), uI && (0, Se.jsx)(TA.b, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": yI("lobbyManageEntry:manageLobby"),
          title: yI("lobbyManageEntry:manageLobby"),
          onClick: uI,
          "data-pad-destructive": !0,
          children: (0, Se.jsx)(Le.d, {
            name: "users-gear"
          })
        })]
      })
    }

    function nG(II) {
      var LI;
      const eI = function(II) {
          var LI;
          const eI = (0, TG.k)(II).find((II => {
              let {
                tab: LI
              } = II;
              return "quickBuy" === LI
            })),
            AI = eI && (null === (LI = II[eI.categoryKey].bedwars) || void 0 === LI ? void 0 : LI.quickBuy);
          return eI && AI ? {
            categoryKey: eI.categoryKey,
            ...AI
          } : null
        }(II),
        [XI, aI] = (0, AI.useState)(null),
        KI = (0, AI.useRef)(XI);
      KI.current = XI;
      const SI = null === eI || void 0 === eI ? void 0 : eI.pins,
        fI = (0, AI.useRef)(SI);
      fI.current = SI;
      const [GI, yI] = (0, AI.useState)(null), TI = () => {
        var II;
        const LI = KI.current;
        if (!LI) return null;
        const eI = null !== (II = fI.current) && void 0 !== II ? II : LI.from;
        return vG(LI.pins, LI.from) || vG(LI.pins, eI) ? null : (uI.gameBridge.send("saveBedwarsQuickBuy", {
          pins: LI.pins
        }), eI)
      }, HI = () => {
        const II = TI();
        II && yI(II), aI(null)
      }, vI = null !== eI;
      (0, AI.useEffect)((() => {
        !vI && KI.current && HI()
      }), [vI]), (0, AI.useEffect)((() => () => {
        TI()
      }), []);
      const cI = null !== GI && void 0 !== SI && vG(SI, GI);
      return GI && !cI && yI(null), {
        editable: eI,
        saving: cI,
        draft: null !== (LI = null === XI || void 0 === XI ? void 0 : XI.pins) && void 0 !== LI ? LI : null,
        setDraft: II => {
          aI((LI => LI && {
            from: LI.from,
            pins: II
          }))
        },
        start: () => {
          eI && aI({
            from: eI.pins,
            pins: [...eI.pins]
          })
        },
        finish: HI
      }
    }

    function DG(II) {
      let {
        scrollerRef: LI
      } = II;
      const eI = (0, AI.useRef)(null),
        XI = (0, AI.useRef)(null);
      (0, AI.useEffect)((() => {
        const II = LI.current,
          AI = eI.current,
          aI = XI.current;
        if (!II || !AI || !aI) return;
        const KI = () => {
          const LI = II.clientHeight / Math.max(1, II.scrollHeight);
          AI.classList.toggle("BedwarsShopScrollbarIdle", II.scrollHeight - II.clientHeight <= 1);
          const eI = Math.max(28, Math.round(AI.clientHeight * Math.min(1, LI))),
            XI = Math.max(1, II.scrollHeight - II.clientHeight);
          aI.style.height = `${eI}px`, aI.style.transform = `translateY(${Math.round((AI.clientHeight-eI)*II.scrollTop/XI)}px)`
        };
        KI(), II.addEventListener("scroll", KI, {
          passive: !0
        });
        const SI = new ResizeObserver(KI);
        return SI.observe(II), II.firstElementChild && SI.observe(II.firstElementChild), () => {
          II.removeEventListener("scroll", KI), SI.disconnect()
        }
      }), [LI]);
      return (0, Se.jsx)("div", {
        ref: eI,
        className: "BedwarsShopScrollbar",
        onPointerDown: II => {
          const eI = LI.current,
            AI = XI.current;
          if (!eI || !AI || II.target !== II.currentTarget) return;
          const aI = II.clientY < AI.getBoundingClientRect().top;
          eI.scrollBy({
            top: (aI ? -1 : 1) * eI.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, Se.jsx)(TA.b, {
          level: 2,
          surface: "control",
          ref: XI,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: II => {
            const AI = LI.current,
              aI = eI.current,
              KI = XI.current;
            if (!AI || !aI || !KI) return;
            II.preventDefault(), II.stopPropagation(), KI.setPointerCapture(II.pointerId);
            const SI = II.clientY,
              fI = AI.scrollTop,
              GI = (AI.scrollHeight - AI.clientHeight) / Math.max(1, aI.clientHeight - KI.offsetHeight),
              uI = II => {
                AI.scrollTop = fI + (II.clientY - SI) * GI
              },
              yI = () => {
                KI.removeEventListener("pointermove", uI), KI.removeEventListener("pointerup", yI), KI.removeEventListener("pointercancel", yI)
              };
            KI.addEventListener("pointermove", uI), KI.addEventListener("pointerup", yI), KI.addEventListener("pointercancel", yI)
          }
        })
      })
    }
    var OG = eI(9698),
      MG = eI(4566),
      NG = eI(39230);

    function ZG(II) {
      let {
        currencyAmounts: LI,
        fx: eI,
        onFxEnd: AI
      } = II;
      return (0, Se.jsx)("div", {
        className: "BedwarsShopWallet",
        children: LI && jG(Object.keys(LI)).map((II => {
          const XI = LI[II];
          return XI.hidden ? null : (0, Se.jsx)(QG, {
            currency: II,
            info: XI,
            fx: eI.filter((LI => LI.currency === II)),
            onFxEnd: AI
          }, II)
        }))
      })
    }

    function jG(II) {
      const LI = II => {
        const LI = NG.b.indexOf(II);
        return -1 === LI ? NG.b.length : LI
      };
      return [...II].sort(((II, eI) => LI(II) - LI(eI)))
    }

    function QG(II) {
      var LI;
      let {
        currency: eI,
        info: XI,
        fx: aI,
        onFxEnd: KI
      } = II;
      const SI = (0, AI.useRef)(null),
        fI = (0, AI.useRef)(null);
      (0, MG.j)(eI, fI);
      const GI = (0, MG.n)(eI, XI.amount),
        uI = null === (LI = aI.findLast((II => null === II.amount))) || void 0 === LI ? void 0 : LI.id;
      return (0, AI.useEffect)((() => {
        var II;
        void 0 !== uI && (null === (II = SI.current) || void 0 === II || II.animate([{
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
      }), [uI]), (0, Se.jsxs)(TA.b, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: SI,
        className: uA()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === GI
        }),
        title: eI,
        children: [(0, Se.jsx)(kf, {
          currency: XI,
          className: "BedwarsShopChipIcon",
          iconRef: fI
        }), (0, Se.jsx)("b", {
          children: (0, OG.e)(GI, 4)
        }), aI.map((II => (0, Se.jsx)("i", {
          className: null === II.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            KI(II.id)
          },
          children: null !== II.amount && `-${II.amount}`
        }, II.id)))]
      })
    }
    const iG = ".BedwarsShopWallet, .BedwarsQuickBuyEditBar";
    const VG = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDiv", "EverythingMenuBody"];
    let EG = !1;

    function xG() {
      return !EG
    }
    const YG = ["upgrades", "luckyUpgrades"],
      rG = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function RG(II) {
      var LI, eI, XI;
      const {
        shopInfo: aI,
        selectedCategoryKey: KI,
        selectCategory: SI,
        canAfford: fI,
        currencyAmounts: uI,
        awaitingPurchase: yI,
        message: TI,
        renderCategoryRows: vI,
        manageLobby: cI
      } = II, {
        t: JI
      } = (0, GI.C)(), {
        isTouchScreen: BI
      } = (0, HI.n)(["isTouchScreen"]), hI = !0 === (null === (LI = (0, cG.e)()) || void 0 === LI ? void 0 : LI.goldDot), pI = (0, AI.useContext)(uG), zI = (0, EX.m)(TG.g), dI = (0, TG.d)(aI, zI), CI = (0, TG.I)(aI, dI), wI = (0, TG.$)(aI, dI, zI), mI = (0, AI.useRef)(null), UI = (0, AI.useRef)(null), sI = (0, AI.useRef)(null), WI = (0, AI.useRef)(0), [FI, lI] = (0, AI.useState)(null), [nI, DI] = (0, AI.useState)([]), [OI, MI] = (0, AI.useState)([]), NI = nG(aI), ZI = NI.draft, jI = (0, TG.k)(aI), QI = (0, AI.useRef)(null), iI = jI.map((II => {
        var LI;
        let {
          categoryKey: eI,
          tab: AI
        } = II;
        return JI(null === AI ? null !== (LI = aI[eI].customTitle) && void 0 !== LI ? LI : eI : `bedwarsShop:${AI}`)
      })), VI = [...iI, cI && "manageLobby", NI.editable && "editQuickBuy", ZI && "editing"].join(), EI = function(II, LI) {
        const [eI, XI] = (0, AI.useState)(""), [aI, KI] = (0, AI.useState)("measureIcons"), SI = (0, AI.useRef)(0), [fI, GI] = (0, AI.useState)(""), uI = `${eI}|${LI}`, yI = (0, AI.useRef)(null);
        return (0, AI.useLayoutEffect)((() => {
          const LI = II.current;
          if (!LI) return;
          const eI = new ResizeObserver((() => {
            var II, eI;
            const AI = LI.querySelector(iG);
            XI(`${LI.offsetWidth}:${null!==(II=null===AI||void 0===AI?void 0:AI.offsetWidth)&&void 0!==II?II:0}x${null!==(eI=null===AI||void 0===AI?void 0:AI.offsetHeight)&&void 0!==eI?eI:0}`)
          }));
          return eI.observe(LI), yI.current = eI, () => {
            eI.disconnect(), yI.current = null
          }
        }), [II]), (0, AI.useLayoutEffect)((() => {
          var LI;
          const eI = yI.current,
            AI = null === (LI = II.current) || void 0 === LI ? void 0 : LI.querySelector(iG);
          if (eI && AI) return eI.observe(AI), () => {
            eI.unobserve(AI)
          }
        }), [II, LI]), (0, AI.useLayoutEffect)((() => {
          KI("measureIcons")
        }), [eI, LI]), (0, AI.useLayoutEffect)((() => {
          const LI = II.current;
          if (LI && 0 !== LI.offsetWidth)
            if ("measureIcons" === aI) SI.current = LI.offsetHeight, KI("measureNames");
            else if ("measureNames" === aI) {
            GI(uI);
            const II = LI.querySelector(".BedwarsShopTabs"),
              eI = LI.getBoundingClientRect().right - parseFloat(getComputedStyle(LI).paddingRight),
              AI = LI.scrollWidth > LI.clientWidth + 1 || null !== II && II.getBoundingClientRect().right > eI + 1;
            KI(LI.offsetHeight > SI.current || AI ? "icons" : "names")
          }
        }), [aI, eI, II, uI]), {
          named: "names" === aI || "measureNames" === aI,
          settled: ("names" === aI || "icons" === aI) && fI === uI
        }
      }(QI, VI), xI = function(II, LI, eI, XI, aI) {
        const [KI, SI] = (0, AI.useState)(""), [fI, GI] = (0, AI.useState)(!1);
        return (0, AI.useLayoutEffect)((() => {
          const LI = II.current;
          if (!LI) return;
          const eI = new ResizeObserver((() => {
            SI(`${LI.offsetWidth}x${LI.offsetHeight}`)
          }));
          return eI.observe(LI), () => {
            eI.disconnect()
          }
        }), [II]), (0, AI.useLayoutEffect)((() => {
          GI(!1)
        }), [KI, XI]), (0, AI.useLayoutEffect)((() => {
          const II = LI.current,
            AI = eI.current;
          !fI && aI && II && AI && II.offsetHeight > 0 && AI.offsetHeight > II.offsetHeight + 1 && GI(!0)
        }), [LI, eI, fI, aI, KI, XI]), fI
      }(mI, UI, sI, `${wI}|${VI}`, EI.settled), YI = null === (eI = jI.find((II => II.categoryKey === KI))) || void 0 === eI ? void 0 : eI.tab, rI = (0, TG.A)(null !== YI && void 0 !== YI ? YI : null), RI = aI[KI].items, qI = (0, TG.o)(RI), tI = (0, TG.P)(RI), gI = (0, TG.X)(aI, KI, zI), PI = II => fI(II, (0, IS.d)(II, null)), bI = II => II.currency ? null === uI || void 0 === uI ? void 0 : uI[II.currency] : void 0, kI = (0, AI.useRef)({
        props: II,
        items: RI,
        selectedTab: YI
      });
      kI.current = {
        props: II,
        items: RI,
        selectedTab: YI
      }, (0, AI.useEffect)((() => {
        var II;
        null === (II = UI.current) || void 0 === II || II.scrollTo({
          top: 0
        }), lI(null)
      }), [KI]), (0, yG.c)((II => !BI && rG.includes(II.code) && !II.ctrlKey && !II.altKey && !II.metaKey && !(0, GG.isTypingInInput)()), (II => {
        var LI, eI;
        (II.stopPropagation(), II.repeat) || (null === (LI = UI.current) || void 0 === LI || null === (eI = LI.querySelector(`.BedwarsTile[data-key-code="${II.code}"]`)) || void 0 === eI || eI.click())
      }));
      const oI = II => {
          DI((LI => [...LI, II]))
        },
        IL = {
          attempt: (II, LI, eI) => {
            const {
              props: AI,
              items: XI,
              selectedTab: aI
            } = kI.current, KI = XI[II];
            if (!KI) return !1;
            if (eI && AI.awaitingPurchase) return !0;
            const SI = (0, IS.d)(KI, null),
              fI = (0, TG.T)(KI, AI.canAfford(KI, SI));
            if ("buy" !== fI) return LI.animate([{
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
            }), "short" === fI && KI.currency && oI({
              id: WI.current++,
              currency: KI.currency,
              amount: null
            }), !1;
            AI.buy(II, KI), LI.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), KI.currency && SI > 0 && oI({
              id: WI.current++,
              currency: KI.currency,
              amount: SI
            });
            const GI = LI.querySelector(".BedwarsTileArtBox");
            if (GI && aI && !YG.includes(aI)) {
              const II = GI.getBoundingClientRect(),
                LI = {
                  id: WI.current++,
                  item: KI,
                  left: II.left,
                  top: II.top,
                  size: II.width,
                  drop: window.innerHeight - II.top
                };
              MI((II => [...II, LI]))
            }
            return !0
          },
          showTip: (II, LI) => {
            if (null === II || null === LI) return void lI(null);
            const eI = LI.getBoundingClientRect();
            lI({
              itemKey: II,
              left: eI.left + eI.width / 2,
              top: eI.top,
              bottom: eI.bottom
            })
          }
        },
        LL = (II, LI, eI) => {
          var AI;
          const XI = RI[LI];
          return (0, Se.jsx)(CG, {
            itemKey: LI,
            keyCode: null !== (AI = rG[eI]) && void 0 !== AI ? AI : null,
            touch: BI,
            item: XI,
            state: (0, TG.T)(XI, PI(XI)),
            currency: bI(XI),
            waiting: yI,
            actions: IL
          }, II)
        },
        eL = NI.editable,
        AL = eL && {
          editing: null !== ZI,
          disabled: NI.saving,
          toggle: () => {
            null === ZI ? NI.start() : NI.finish(), SI(eL.categoryKey)
          }
        },
        XL = FI ? RI[FI.itemKey] : void 0;
      ! function(II, LI) {
        const eI = (0, AI.useRef)(II);
        eI.current = II, (0, AI.useEffect)((() => {
          const II = () => {
            EG = eI.current, LI(null)
          };
          return window.addEventListener("pointerdown", II, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", II, {
              capture: !0
            }), EG = !1
          }
        }), [LI])
      }(void 0 !== XL, lI);
      const aL = {
        "--bwRows": CI,
        "--bwCols": dI.columns,
        "--bwTileMinW": `${dI.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, Se.jsxs)("div", {
        ref: mI,
        className: uA()("BedwarsShopHost", {
          BedwarsShopTouch: BI,
          BedwarsShopScrolls: xI,
          BedwarsShopFullTiles: dI.fullTiles
        }),
        style: aL,
        children: [(0, Se.jsxs)(TA.b, {
          level: 3,
          size: "large",
          surface: "panel",
          className: uA()("BedwarsShop", {
            BedwarsShopEditing: ZI
          }),
          children: [(0, Se.jsxs)("header", {
            ref: QI,
            className: "BedwarsShopHead",
            children: [(0, Se.jsx)(lG, {
              tabs: jI,
              labels: iI,
              named: EI.named,
              selectedCategoryKey: KI,
              selectCategory: SI,
              traderDot: hI,
              disabled: II => {
                let {
                  categoryKey: LI,
                  tab: eI
                } = II;
                return null !== ZI && ! function(II, LI) {
                  return "quickBuy" === II || Object.values(LI).some((II => {
                    var LI;
                    return void 0 !== (null === (LI = II.bedwars) || void 0 === LI ? void 0 : LI.pin)
                  }))
                }(eI, aI[LI].items)
              },
              editKey: AL,
              manageLobby: cI
            }), ZI && eL && AL && (0, Se.jsx)(JG, {
              count: ZI.length,
              max: eL.maxPins,
              canReset: !vG(ZI, eL.defaults),
              onReset: () => {
                NI.setDraft([...eL.defaults])
              },
              onDone: AL.toggle
            }), !ZI && (0, Se.jsx)(ZG, {
              currencyAmounts: uI,
              fx: nI,
              onFxEnd: II => {
                DI((LI => LI.filter((LI => LI.id !== II))))
              }
            }), (0, Se.jsx)("div", {
              ref: pI,
              className: "BedwarsShopClose"
            })]
          }), (0, Se.jsxs)(TA.b, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            style: {
              "--bwWellH": wI
            },
            children: [(0, Se.jsx)("div", {
              ref: sI,
              className: "BedwarsShopRuler",
              "aria-hidden": !0
            }), (0, Se.jsx)("div", {
              ref: UI,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              "data-pad-tab-panel": !0,
              onScroll: () => {
                lI(null)
              },
              children: (0, Se.jsxs)("div", {
                className: uA()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, TG.t)(RI)
                }),
                children: [rI && (0, Se.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: vI()
                }), qI.length > 0 && (0, Se.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": qI.length
                  },
                  children: qI.map(((II, LI) => {
                    let {
                      stat: eI,
                      itemKey: AI
                    } = II;
                    return LL(eI, AI, LI)
                  }))
                }), ZI && eL && !rI && (0, Se.jsx)(UG, {
                  shopInfo: aI,
                  categoryKey: KI,
                  editable: eL,
                  draft: ZI,
                  setDraft: NI.setDraft,
                  touch: BI,
                  tileStateOf: II => (0, TG.T)(II, PI(II)),
                  currencyOf: bI,
                  keyCodes: rG
                }, KI), !ZI && !rI && (0, Se.jsx)("div", {
                  className: uA()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== gI
                  }),
                  style: null === gI ? void 0 : {
                    "--bwGridRows": gI
                  },
                  children: tI.map(((II, LI) => LL(II, II, qI.length + LI)))
                })]
              })
            }), (0, Se.jsx)(DG, {
              scrollerRef: UI
            })]
          }), TI]
        }), FI && XL && (0, Se.jsxs)(TA.b, {
          level: 3,
          surface: "page",
          className: uA()("BedwarsShopTip", {
            BedwarsShopTipBelow: FI.top < 120
          }),
          style: {
            "--bwTipX": `${FI.left}px`,
            top: FI.top < 120 ? FI.bottom : FI.top
          },
          children: [(0, Se.jsx)("b", {
            children: (0, Se.jsx)(uS.b, {
              text: null !== (XI = XL.customTitle) && void 0 !== XI ? XI : FI.itemKey
            })
          }), (0, Se.jsx)(uS.b, {
            text: XL.description
          })]
        }), OI.map((II => (0, Se.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: II.left,
            top: II.top,
            width: II.size,
            height: II.size,
            "--bwDrop": `${II.drop}px`
          },
          onAnimationEnd: () => {
            MI((LI => LI.filter((LI => LI.id !== II.id))))
          },
          children: II.item.image && (0, Se.jsx)(KS, {
            item: II.item
          })
        }, II.id)))]
      })
    }

    function qG(II) {
      let {
        currency: LI,
        info: eI,
        smaller: XI,
        show: aI
      } = II;
      const KI = (0, AI.useRef)(null);
      (0, MG.j)(LI, KI, aI);
      const SI = (0, MG.n)(LI, eI.amount);
      return (0, Se.jsxs)("div", {
        className: uA()("ShopCurrencyDiv", {
          SmallText: XI
        }),
        children: [(0, Se.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, Se.jsx)("div", {
            ref: KI,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: eI.iconColour
            },
            children: (0, Se.jsx)(bf, {
              iconName: eI.icon
            })
          }), "\xa0", (0, OG.e)(SI, 6)]
        }), void 0 !== eI.subtext && eI.subtext.length > 0 && (0, Se.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, Se.jsx)(uS.b, {
            text: eI.subtext
          })
        })]
      })
    }
    class tG {
      constructor(II) {
        this.info = II
      }
      static fromShopInfo(II) {
        const LI = {};
        for (const eI in II) {
          const AI = !0 === II[eI].redDot && !0 !== II[eI].forceRemoveRedDot;
          LI[eI] = {
            redDot: AI,
            items: {}
          };
          for (const XI in II[eI].items) {
            const AI = II[eI].items[XI],
              aI = !0 === AI.redDot && !0 !== AI.forceRemoveRedDot;
            LI[eI].items[XI] = {
              redDot: aI
            }
          }
        }
        return new tG(LI)
      }
      anyCategoryHasRedDots() {
        for (const II in this.info)
          if (this.categoryHasRedDot(II)) return !0;
        return !1
      }
      doesCategoryExist(II) {
        return !(0, hI.G)(this.info[II])
      }
      categoryHasRedDot(II) {
        return !0 === this.info[II].redDot
      }
      updateCategoryRedDot(II, LI) {
        this.info[II].redDot = LI
      }
      doesItemExist(II, LI) {
        return this.doesCategoryExist(II) && !(0, hI.G)(this.info[II].items[LI])
      }
      itemHasRedDot(II, LI) {
        return !0 === this.info[II].items[LI].redDot
      }
      updateItemRedDot(II, LI, eI) {
        this.info[II].items[LI].redDot = eI
      }
      shallowCopy() {
        return new tG(this.info)
      }
    }

    function gG(II, LI) {
      return `${II}\x1f${LI}`
    }

    function PG(II, LI, eI) {
      const AI = tG.fromShopInfo(II);
      for (const SI in II) {
        var XI;
        if (eI.doesCategoryExist(SI)) {
          (null === (XI = LI[SI]) || void 0 === XI ? void 0 : XI.redDot) === II[SI].redDot && AI.updateCategoryRedDot(SI, eI.categoryHasRedDot(SI));
          for (const XI in II[SI].items) {
            var aI, KI;
            eI.doesItemExist(SI, XI) && ((null === (aI = LI[SI]) || void 0 === aI || null === (KI = aI.items[XI]) || void 0 === KI ? void 0 : KI.redDot) === II[SI].items[XI].redDot && AI.updateItemRedDot(SI, XI, eI.itemHasRedDot(SI, XI)))
          }
        }
      }
      return AI
    }

    function bG(II, LI, eI, AI, XI) {
      if (null !== LI && !AI) return LI;
      if (null === eI || !II[eI] || XI && !AI) {
        const LI = (0, TG.p)(II);
        return LI.length > 0 ? LI[0] : null
      }
      return eI
    }

    function kG(II, LI, eI) {
      if ((0, hI.G)(II) || 0 === Object.keys(II).length) return {
        shopInfo: {},
        redDotInfo: tG.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: AI,
        autoSelectCategory: XI
      } = function(II) {
        const LI = pI.siteUsedData[pI.siteUsed].adConfig.showRewardedAds,
          eI = {};
        let AI = null;
        for (const XI in II) {
          const aI = II[XI],
            KI = {};
          let SI = !1;
          for (const II in aI.items) {
            const eI = aI.items[II];
            (0, IS.j)(eI, LI) && (KI[II] = eI, SI = !0)
          }
          SI && (eI[XI] = {
            ...aI,
            items: KI
          }, !0 === aI.autoSelectCategory && (AI = XI))
        }
        return {
          shopInfo: eI,
          autoSelectCategory: AI
        }
      }(II);
      return {
        shopInfo: AI,
        redDotInfo: PG(AI, LI.shopInfo, LI.redDotInfo),
        selectedCategoryKey: bG(AI, XI, LI.selectedCategoryKey, eI, (0, TG.w)(AI) && !(0, TG.w)(LI.shopInfo))
      }
    }

    function oG(II, LI, eI, AI, XI) {
      const aI = {},
        KI = (II, LI, KI, SI) => {
          var fI, GI;
          const uI = gG(II, LI),
            yI = null !== (fI = eI[uI]) && void 0 !== fI ? fI : eI[LI];
          if (null !== (GI = SI.userInput) && void 0 !== GI && GI.type) switch (SI.userInput.type) {
            case "dropdown": {
              var TI;
              const II = !yI || !SI.userInput.dropdownOptions.some((II => (0, IS.e)(II) === yI)),
                LI = SI.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === KI || void 0 === KI || null === (TI = KI.userInput) || void 0 === TI ? void 0 : TI.type) || JSON.stringify(KI.userInput.dropdownOptions) !== JSON.stringify(SI.userInput.dropdownOptions)),
                eI = SI.userInput,
                AI = !(0, hI.G)(eI.initialValue) && eI.dropdownOptions.some((II => (0, IS.e)(II) === eI.initialValue));
              var HI;
              if (II || LI)
                if (AI) aI[uI] = null !== (HI = SI.userInput.initialValue) && void 0 !== HI ? HI : null;
                else SI.userInput.dropdownOptions.length > 0 ? aI[uI] = (0, IS.e)(SI.userInput.dropdownOptions[0]) : aI[uI] = null;
              else aI[uI] = yI;
              return
            }
            case "text":
            case "number":
              var vI, cI, JI;
              if ((null === KI || void 0 === KI ? void 0 : KI.userInput) !== SI.userInput) aI[uI] = null !== (vI = null !== (cI = SI.userInput.initialValue) && void 0 !== cI ? cI : yI) && void 0 !== vI ? vI : "";
              else aI[uI] = null !== (JI = null !== yI && void 0 !== yI ? yI : SI.userInput.initialValue) && void 0 !== JI ? JI : "";
              return;
            case "color":
              var BI, pI, zI;
              if ((null === KI || void 0 === KI ? void 0 : KI.userInput) !== SI.userInput) aI[uI] = null !== (BI = null !== (pI = SI.userInput.initialValue) && void 0 !== pI ? pI : yI) && void 0 !== BI ? BI : "#000000";
              else aI[uI] = null !== (zI = null !== yI && void 0 !== yI ? yI : SI.userInput.initialValue) && void 0 !== zI ? zI : "#000000";
              return;
            case "player": {
              const II = (0, IS.h)(AI, XI, SI.userInput);
              return void(yI && II.includes(yI) ? aI[uI] = yI : aI[uI] = II.length > 0 ? II[0] : null)
            }
          }
        };
      for (const fI in II)
        for (const eI in II[fI].items) {
          var SI;
          const AI = II[fI].items[eI];
          KI(fI, eI, null === (SI = LI[fI]) || void 0 === SI ? void 0 : SI.items[eI], AI)
        }
      return aI
    }
    var Iu = eI(915);
    const Lu = (0, AI.memo)((function(II) {
      let {
        show: LI
      } = II;
      const {
        t: eI
      } = (0, GI.C)(), XI = (0, aX.i)("players", au), aI = (0, aX.i)("players", Ku), KI = (0, cS.c)(), [fI, yI] = (0, AI.useState)({
        shopInfo: {},
        userInputsPerItem: {},
        redDotInfo: tG.fromShopInfo({}),
        currencyAmounts: {},
        selectedCategoryKey: null,
        onBoughtInfo: null,
        awaitingPurchase: !1
      }), TI = (0, AI.useRef)(""), HI = (0, AI.useRef)(null), cI = (0, AI.useRef)(0), hI = (0, AI.useRef)(void 0), pI = (0, AI.useRef)(null), zI = (0, AI.useRef)(fI), dI = (0, AI.useRef)(null), CI = (0, AI.useRef)(!1), wI = fI.redDotInfo.anyCategoryHasRedDots(), [mI, UI] = (0, AI.useState)(null), sI = (0, AI.useRef)(!1);
      let WI = !1,
        FI = 0,
        lI = 0;
      if (fI.currencyAmounts) {
        for (const II in fI.currencyAmounts) {
          var nI;
          const LI = fI.currencyAmounts[II];
          LI.hidden || (FI++, (null === (nI = LI.subtext) || void 0 === nI ? void 0 : nI.length) > 0 && lI++)
        }
        WI = FI + lI > 4
      }(0, AI.useEffect)((() => {
        QX.i.zy("showShopIconRedDot", wI, !0)
      }), [wI]), (0, AI.useEffect)((() => {
        uI.gameBridge.send("setShopOpen", LI), LI || (clearTimeout(hI.current), yI((II => II.awaitingPurchase ? {
          ...II,
          awaitingPurchase: !1
        } : II)))
      }), [LI]), (0, AI.useEffect)((() => () => {
        uI.gameBridge.send("setShopOpen", !1), clearTimeout(hI.current)
      }), []), (0, AI.useEffect)((() => {
        var II;
        zI.current = fI, (0, cG.b)((null !== (II = dI.current) && void 0 !== II ? II : fI).shopInfo, fI.currencyAmounts)
      }), [fI]), (0, AI.useEffect)((() => {
        if (null === mI) return;
        return (0, HS.d)("pointerdown", (II => {
          const LI = II.target;
          null !== LI && void 0 !== LI && LI.closest(".ShopItem") || UI(null)
        }))
      }), [mI]);
      const DI = II => {
          yI((LI => ({
            ...LI,
            ...II
          })))
        },
        OI = II => {
          var LI;
          clearTimeout(null === (LI = fI.onBoughtInfo) || void 0 === LI ? void 0 : LI.timeout);
          const eI = setTimeout((() => {
            DI({
              onBoughtInfo: null
            })
          }), BS.e);
          TI.current = II, DI({
            onBoughtInfo: {
              text: II,
              timeout: eI,
              categoryKey: HI.current
            }
          })
        },
        MI = II => {
          const LI = kG(II, fI, !0);
          return (0 === Object.keys(LI.shopInfo).length || CI.current && !(0, TG.w)(LI.shopInfo)) && vI.h.closePage(BI.r.SHOP), {
            ...LI,
            userInputsPerItem: oG(LI.shopInfo, fI.shopInfo, fI.userInputsPerItem, XI, aI)
          }
        },
        NI = () => {
          var II;
          return null !== (II = dI.current) && void 0 !== II ? II : fI
        },
        ZI = II => {
          const LI = NI(),
            eI = kG(II, LI, !1);
          dI.current = eI, QI(), (0, cG.b)(eI.shopInfo, zI.current.currencyAmounts);
          const AI = eI.redDotInfo.anyCategoryHasRedDots();
          AI !== LI.redDotInfo.anyCategoryHasRedDots() && QX.i.zy("showShopIconRedDot", AI, !0)
        },
        jI = () => {
          const II = dI.current;
          null !== II && (dI.current = null, yI((LI => {
            const eI = oG(II.shopInfo, LI.shopInfo, LI.userInputsPerItem, XI, aI);
            return {
              ...LI,
              ...II,
              userInputsPerItem: eI
            }
          })))
        },
        {
          schedulePremount: QI,
          itemsToDraw: iI
        } = function(II, LI) {
          const eI = (0, AI.useRef)(null),
            XI = (0, AI.useRef)(null),
            aI = (0, aX.i)("connectedGame", (II => II.gameNameWithVariation)),
            KI = (0, AI.useRef)(aI),
            SI = (0, AI.useRef)(0),
            [fI, GI] = (0, AI.useState)(null),
            uI = (0, AI.useRef)(null);
          var yI;
          KI.current !== aI && (KI.current = aI, SI.current++, eI.current = null, null === (yI = uI.current) || void 0 === yI || yI.call(uI), uI.current = null);
          const TI = fI === SI.current;
          return (0, AI.useEffect)((() => () => {
            var II;
            null === (II = uI.current) || void 0 === II || II.call(uI)
          }), []), (0, AI.useEffect)((() => {
            const LI = XI.current;
            if (II || null === LI) return;
            (0, AX.f)(LI), document.activeElement instanceof HTMLElement && LI.contains(document.activeElement) && document.activeElement.blur();
            const eI = LI.closest(".ShopItemsWrapper");
            null !== eI && (eI.scrollTop = 0)
          }), [II]), (0, AI.useLayoutEffect)((() => {
            TI && LI()
          }), [TI]), {
            schedulePremount: () => {
              if (TI || null !== uI.current || !(0, Iu.c)()) return;
              const II = SI.current;
              uI.current = (0, Iu.f)((() => {
                GI(II)
              }))
            },
            itemsToDraw: (LI, aI) => {
              if (null !== eI.current && (!LI || !II)) return eI.current;
              if (!II && (!LI || !TI)) return null;
              const KI = (0, AI.cloneElement)(aI(), {
                ref: XI
              });
              return eI.current = KI, KI
            }
          }
        }(LI, jI),
        VI = (II, LI, eI) => {
          const AI = fI.selectedCategoryKey,
            XI = gG(AI, II),
            aI = null !== eI && void 0 !== eI ? eI : fI.userInputsPerItem[XI],
            KI = {
              categoryKey: AI,
              itemKey: II,
              userInput: aI
            };
          if (HI.current = AI, LI.isRewardedAd) {
            if (Date.now() - cI.current < 5e3) return;
            (0, iA.pb)((() => {
              var eI, AI, aI;
              console.log("bought rewarded ad");
              const SI = dI.current,
                fI = (null !== SI && void 0 !== SI ? SI : zI.current).shopInfo,
                GI = KI.categoryKey ? null === (eI = fI[KI.categoryKey]) || void 0 === eI ? void 0 : eI.items[II] : null;
              if (!GI || !GI.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (AI = LI.userInput) || void 0 === AI ? void 0 : AI.type) === (null === GI || void 0 === GI || null === (aI = GI.userInput) || void 0 === aI ? void 0 : aI.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: yI,
                userInputsPerItem: TI
              } = zI.current, HI = YI.current;
              KI.userInput = (null === SI ? TI : oG(SI.shopInfo, yI, TI, HI.playerIds, HI.localPlayerId))[XI], uI.gameBridge.send("buyShopItem", KI), LI.onBoughtMessage && OI(LI.onBoughtMessage)
            })), cI.current = Date.now()
          } else {
            uI.gameBridge.send("buyShopItem", KI), DI({
              awaitingPurchase: !0
            }), clearTimeout(hI.current), hI.current = setTimeout((() => {
              pI.current = null, DI({
                awaitingPurchase: !1
              })
            }), 1e3);
            const II = (0, IS.d)(LI, aI);
            if (pI.current = null, !isNaN(II) && (0, BS.k)(fI.currencyAmounts, LI.currency)) {
              0 !== II && (pI.current = {
                currency: LI.currency,
                amountBefore: fI.currencyAmounts[LI.currency].amount
              });
              const eI = {
                ...fI.currencyAmounts
              };
              eI[LI.currency].amount -= II, DI({
                currencyAmounts: eI
              })
            }
            LI.onBoughtMessage && OI(LI.onBoughtMessage)
          }
        },
        EI = (II, LI) => {
          if (null === LI || !II.shopInfo[LI]) return II;
          let eI = II.redDotInfo;
          return eI.categoryHasRedDot(LI) && (eI.updateCategoryRedDot(LI, !1), eI = eI.shallowCopy()), {
            ...II,
            selectedCategoryKey: LI,
            redDotInfo: eI
          }
        },
        xI = II => {
          jI(), yI((LI => EI(LI, II)))
        };
      (0, JI.i)(vS.h, (() => {
        jI(), yI((II => {
          const LI = (0, vS.i)((0, TG.p)(II.shopInfo), II.selectedCategoryKey, (LI => (0, vS.g)(II.shopInfo[LI].items)));
          return LI === II.selectedCategoryKey ? II : EI(II, LI)
        }))
      })), (0, JI.i)("showShopFromServer", (II => {
        let {
          toggle: eI,
          bI: AI
        } = II;
        const XI = 0 !== Object.keys(NI().shopInfo).length;
        AI && xI(AI), !XI || eI && LI ? vI.h.closePage(BI.r.SHOP) : vI.h.openPage(BI.r.SHOP)
      })), (0, JI.i)(BS.o, (II => {
        xI(II), vI.h.openPage(BI.r.SHOP)
      })), (0, JI.i)("closeShopOnDamaged", (() => {
        LI && vI.h.close()
      })), (0, JI.i)("overShopInfo", (II => {
        OI(II)
      })), (0, SI.g)("currencyAmounts", (II => {
        var LI;
        const eI = pI.current;
        eI && (null === II || void 0 === II || null === (LI = II[eI.currency]) || void 0 === LI ? void 0 : LI.amount) === eI.amountBefore ? DI({
          currencyAmounts: II
        }) : (pI.current = null, DI({
          currencyAmounts: II,
          awaitingPurchase: !1
        }))
      })), (0, SI.g)("shopInfo", (II => {
        LI ? DI({
          ...MI(II),
          awaitingPurchase: !1
        }) : ZI(II)
      })), (0, AI.useLayoutEffect)((() => {
        LI && (CI.current = (0, TG.w)(NI().shopInfo), jI())
      }), [LI]);
      const YI = (0, AI.useRef)({
        playerIds: XI,
        localPlayerId: aI
      });
      (0, AI.useEffect)((() => {
        YI.current.playerIds === XI && YI.current.localPlayerId === aI || (YI.current = {
          playerIds: XI,
          localPlayerId: aI
        }, LI ? yI((II => {
          const LI = MI(II.shopInfo);
          return {
            ...II,
            ...LI
          }
        })) : ZI(NI().shopInfo))
      }), [XI, aI]);
      const rI = fI.selectedCategoryKey,
        RI = (0, wf.d)(),
        qI = (II, LI) => (0, BS.i)(fI.currencyAmounts, II, LI),
        tI = (II, LI) => {
          var eI, AI, XI;
          const aI = gG(rI, II),
            KI = fI.shopInfo[rI].items[II],
            SI = RI ? KI : function(II) {
              var LI, eI, AI, XI, aI;
              const KI = II.ifHyperRankUnsold;
              if (!KI) return II;
              return {
                ...II,
                canBuy: null !== (LI = KI.canBuy) && void 0 !== LI ? LI : II.canBuy,
                buyButtonText: null !== (eI = KI.buyButtonText) && void 0 !== eI ? eI : II.buyButtonText,
                customTitle: null !== (AI = KI.customTitle) && void 0 !== AI ? AI : II.customTitle,
                description: null !== (XI = KI.description) && void 0 !== XI ? XI : II.description,
                hidden: null !== (aI = KI.hidden) && void 0 !== aI ? aI : II.hidden
              }
            }(KI);
          if (SI.hidden) return null;
          const GI = fI.userInputsPerItem[aI],
            uI = (0, IS.d)(SI, GI),
            yI = qI(SI, uI),
            TI = SI.enchant,
            HI = TI ? (0, me.ob)(null !== (eI = SI.customTitle) && void 0 !== eI ? eI : II, {
              colour: me.gb[TI.tier]
            }) : null !== (AI = SI.customTitle) && void 0 !== AI ? AI : II,
            vI = LI => {
              const eI = null !== LI && void 0 !== LI ? LI : GI,
                AI = void 0 !== LI ? (0, IS.d)(SI, LI) : uI;
              qI(SI, AI) && null !== eI && VI(II, SI, LI);
              let XI = fI.redDotInfo;
              XI.itemHasRedDot(rI, II) && (XI.updateItemRedDot(rI, II, !1), XI = XI.shallowCopy()), DI({
                redDotInfo: XI
              })
            };
          return SI.hyperRankOffer && !SI.userInput ? (0, Se.jsx)(yS.d, {
            title: HI,
            buttonText: SI.buyButtonText,
            onClick: () => {
              vI()
            }
          }, aI) : (0, Se.jsxs)(TA.b, {
            level: 3,
            size: "medium",
            interactive: !SI.userInput && yI,
            className: uA()("ShopItem", {
              ShopItemNoInput: !SI.userInput,
              ShopItemNoInputCanBuy: !SI.userInput && yI,
              ShopItemNoInputSelected: SI.isSelected,
              ShopItemEnchant: !!TI
            }),
            "data-pad-focusable": !SI.userInput || void 0,
            "data-pad-unavailable": !SI.userInput && !yI || void 0,
            "data-pad-repeat": null !== (XI = (0, vS.d)(SI)) && void 0 !== XI ? XI : void 0,
            "data-pad-repeat-wait": fI.awaitingPurchase || void 0,
            onClick: () => {
              if (TI && sI.current) {
                if (mI !== aI) return void UI(aI);
                UI(null)
              }
              SI.userInput || vI()
            },
            onPointerDown: II => {
              TI && (sI.current = (0, eS.t)(II))
            },
            onPointerEnter: II => {
              TI && !(0, eS.t)(II) && UI(aI)
            },
            onPointerLeave: II => {
              TI && !(0, eS.t)(II) && UI((II => II === aI ? null : II))
            },
            style: {
              zIndex: Object.keys(fI.shopInfo[rI].items).length - LI
            },
            children: [fI.redDotInfo.itemHasRedDot(rI, II) && (0, Se.jsx)(fS.e, {
              top: "-6px",
              right: "-6px"
            }), SI.badge && (0, Se.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, Se.jsx)("div", {
                className: uA()("ShopBadgeMain", SI.badge.type),
                children: (0, Se.jsx)(uS.b, {
                  text: SI.badge.text
                })
              })
            }), (0, Se.jsx)("div", {
              className: "ShopItemLeft",
              children: SI.image && (0, Se.jsx)(KS, {
                item: SI,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, Se.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, Se.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, Se.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, Se.jsx)(uS.b, {
                    text: HI
                  })
                }), (0, Se.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, Se.jsx)(uS.b, {
                    text: SI.description
                  })
                })]
              }), SI.userInput && (0, Se.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: II => {
                  II.stopPropagation()
                },
                children: [(0, Se.jsx)(Au, {
                  item: SI,
                  currInput: GI,
                  updateInput: LI => {
                    ((II, LI, eI) => {
                      const AI = gG(II, LI),
                        XI = {
                          ...fI.userInputsPerItem
                        };
                      XI[AI] = eI, DI({
                        userInputsPerItem: XI
                      })
                    })(rI, II, LI)
                  },
                  onSubmit: II => {
                    vI(II)
                  }
                }), ("dropdown" !== SI.userInput.type || !SI.userInput.autoSubmit) && (0, Se.jsx)(Ie.f, {
                  className: "ItemCostButton",
                  disabled: !yI && null !== GI,
                  onClick: () => {
                    vI()
                  },
                  children: (0, Se.jsx)(eu, {
                    item: SI,
                    cost: uI,
                    currencyAmounts: fI.currencyAmounts
                  })
                })]
              })]
            }), !SI.userInput && (0, Se.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, Se.jsx)(eu, {
                item: SI,
                cost: uI,
                currencyAmounts: fI.currencyAmounts
              })
            }), TI && mI === aI && (0, Se.jsxs)(TA.b, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, Se.jsx)(uS.b, {
                text: HI
              }), (0, Se.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, Se.jsx)(uS.b, {
                  text: (0, LS.e)("", TI.enchantments, TI.enchantmentData)
                })
              })]
            })]
          }, aI)
        },
        gI = function(II) {
          for (const LI in II)
            if (II[LI].smp) return !0;
          return !1
        }(fI.shopInfo),
        PI = QS(fI.shopInfo, rI),
        bI = function(II, LI) {
          var eI;
          return !!LI && !(null === (eI = II[LI]) || void 0 === eI || !eI.loadout)
        }(fI.shopInfo, rI),
        kI = () => {
          (0, JS.e)({
            page: (0, JS.c)(),
            source: "shop"
          })
        },
        oI = (0, TG.w)(fI.shopInfo),
        IL = oI && LI,
        LL = () => {
          var II;
          return (0, Se.jsxs)(Se.Fragment, {
            children: [(null === (II = fI.shopInfo[rI]) || void 0 === II ? void 0 : II.description) && (0, Se.jsx)(TA.b, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, Se.jsx)(uS.b, {
                text: fI.shopInfo[rI].description
              })
            }), iI(null === dI.current, (() => {
              var II;
              return (0, Se.jsx)("div", {
                className: "ShopItems",
                "data-pad-initial-area": !0,
                children: (0, BS.r)(null === (II = fI.shopInfo[rI]) || void 0 === II ? void 0 : II.items).map(((II, LI) => tI(II, LI)))
              })
            }))]
          })
        },
        eL = (0, Se.jsx)("div", {
          className: uA()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== fI.onBoughtInfo
          }),
          children: (0, Se.jsx)(uS.b, {
            text: TI.current
          })
        });
      return (0, Se.jsxs)(kK.b, {
        className: uA()("Menu ShopBody", {
          ShopBodyBedwars: IL
        }),
        show: LI,
        children: [IL && fI.shopInfo[rI] && (0, Se.jsx)(RG, {
          shopInfo: fI.shopInfo,
          selectedCategoryKey: rI,
          selectCategory: xI,
          buy: VI,
          canAfford: qI,
          currencyAmounts: fI.currencyAmounts,
          awaitingPurchase: fI.awaitingPurchase,
          message: eL,
          renderCategoryRows: LL,
          manageLobby: KI ? kI : null
        }), 0 !== Object.keys(fI.shopInfo).length && !oI && (0, Se.jsxs)(Se.Fragment, {
          children: [(0, Se.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, Se.jsx)(GS.d, {
              items: xf(fI.shopInfo).map((II => {
                var LI;
                return II === Qf ? {
                  id: II,
                  title: eI("loadoutShop:title"),
                  redDot: !1
                } : {
                  id: II,
                  title: eI(null !== (LI = fI.shopInfo[II].customTitle) && void 0 !== LI ? LI : II),
                  redDot: fI.redDotInfo.categoryHasRedDot(II)
                }
              })),
              link: KI ? {
                faIcon: "users-gear",
                title: eI("lobbyManageEntry:manageLobby"),
                onClick: kI
              } : void 0,
              selectedItemId: bI ? Qf : rI,
              onClick: II => {
                II !== Qf ? xI(II) : bI || xI(Vf(fI.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, vS.f)(rI)
            }), (0, Se.jsx)("div", {
              className: "MenuSideBarFooter",
              children: fI.currencyAmounts && Object.keys(fI.currencyAmounts).map((II => {
                const eI = fI.currencyAmounts[II];
                return eI.hidden ? null : (0, Se.jsx)(qG, {
                  currency: II,
                  info: eI,
                  smaller: WI,
                  show: LI
                }, II)
              }))
            })]
          }), (0, Se.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            "data-pad-tab-panel": !0,
            children: [gI && (0, Se.jsx)(Nf, {
              show: LI,
              shopInfo: fI.shopInfo,
              selectedCategoryKey: rI,
              buy: (II, LI, eI) => {
                VI(II, LI, eI)
              },
              canAfford: qI,
              message: fI.onBoughtInfo
            }), bI && LI && (0, Se.jsxs)(Se.Fragment, {
              children: [eL, (0, Se.jsx)(AG, {
                shopInfo: fI.shopInfo,
                selectedCategoryKey: rI,
                selectCategory: xI,
                buy: VI,
                canAfford: qI,
                currencyAmounts: fI.currencyAmounts
              })]
            }), null === PI && !bI && (0, Se.jsxs)(Se.Fragment, {
              children: [eL, (0, Se.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, Se.jsx)("div", {
                  className: "ShopItemsInner",
                  children: LL()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function eu(II) {
      let {
        item: LI,
        cost: eI,
        currencyAmounts: AI
      } = II;
      const XI = !isNaN(eI) && 0 !== eI && (0, BS.k)(AI, LI.currency);
      let aI = null;
      return LI.buyButtonText ? aI = LI.buyButtonText : XI ? (aI = eI, LI.sell && (aI = -1 * eI), aI = aI.toString()) : 0 === eI ? aI = "Free" : LI.isRewardedAd && (aI = "Watch ad"), (0, hI.G)(aI) || " " === aI ? null : (0, Se.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [XI && (0, Se.jsx)("div", {
          style: {
            color: AI[LI.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, Se.jsx)(bf, {
            iconName: AI[LI.currency].icon
          })
        }), (0, Se.jsx)("div", {
          className: "BuyItemCost",
          children: (0, Se.jsx)(uS.b, {
            text: aI
          })
        })]
      })
    }

    function Au(II) {
      let {
        item: LI,
        currInput: eI,
        updateInput: XI,
        onSubmit: aI
      } = II;
      const {
        t: KI
      } = (0, GI.C)(), SI = (0, AI.useRef)(null);
      if ((0, AI.useEffect)((() => {
          const II = SI.current;
          II && II.value !== eI && document.activeElement !== II && (II.value = null !== eI && void 0 !== eI ? eI : "")
        }), [eI]), !LI.userInput) return null;
      let uI = LI.userInput;
      if (fI.featureFlags.sanitizeShopInput && "text" === LI.userInput.type && (uI = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === uI.type || "number" === uI.type) {
        var yI, TI;
        console.assert(void 0 !== eI, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(LI)}`);
        const II = "text" === uI.type && uI.wordCharsOnly;
        return (0, Se.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, Se.jsx)(Ae.c, {
            className: "ShopItemUserInputText",
            placeholderText: KI(uI.placeholderText),
            defaultValue: eI,
            domRef: SI,
            onValueChange: (LI, eI) => {
              !0 === II && (LI = (0, TL.U)(LI)), SI.current.value = LI, XI(LI)
            },
            onEnter: aI,
            type: uI.type
          }, (null !== (yI = uI.initialValue) && void 0 !== yI ? yI : "") + (null !== (TI = uI.placeholderText) && void 0 !== TI ? TI : ""))
        })
      }
      if ("dropdown" === uI.type) {
        console.assert(void 0 !== eI, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(LI)}`);
        const II = uI.autoSubmit;
        return (0, Se.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, Se.jsx)(AX.c, {
            revealOnOpen: !0,
            options: uI.dropdownOptions.map((II => (0, IS.e)(II))),
            value: eI,
            onChange: LI => {
              let {
                value: eI
              } = LI;
              XI(eI), II && aI(eI)
            }
          })
        })
      }
      return "player" === uI.type ? (0, Se.jsx)(Xu, {
        userInput: uI,
        currInput: eI,
        updateInput: XI
      }) : "color" === uI.type ? (0, Se.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, Se.jsx)("input", {
          type: "color",
          value: eI,
          onChange: II => {
            XI(II.target.value)
          }
        })
      }) : null
    }

    function Xu(II) {
      let {
        userInput: LI,
        currInput: eI,
        updateInput: AI
      } = II;
      const XI = (0, aX.m)("players"),
        aI = (0, aX.m)("hiddenPlayerNames"),
        KI = (0, IS.h)(XI.ids, XI.localId, LI);
      return (0, Se.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, Se.jsx)(AX.c, {
          revealOnOpen: !0,
          options: KI.map((II => {
            const {
              name: LI
            } = XI.byId[II];
            return {
              value: II,
              label: null === LI ? "" : (0, TS.e)(LI, aI)
            }
          })),
          value: eI,
          onChange: II => {
            let {
              value: LI
            } = II;
            AI(LI)
          }
        })
      })
    }

    function au(II) {
      let {
        ids: LI
      } = II;
      return LI
    }

    function Ku(II) {
      let {
        localId: LI
      } = II;
      return LI
    }
    var Su = eI(39236),
      fu = eI(39005);
    const Gu = (0, AI.lazy)((() => Promise.resolve().then((() => eI(7078))).then((II => II.inGameUiLoaded().then((() => ({
        default: II.Lobbyleaderboard
      }))))))),
      uu = (0, AI.lazy)((() => eI.e(325).then((() => eI(44513))).then((II => ({
        default: II.LobbyManageView
      })))));

    function yu(II) {
      let {
        show: LI
      } = II;
      return LI ? (0, Se.jsx)(Tu, {}) : null
    }

    function Tu() {
      const {
        t: II
      } = (0, GI.C)(), LI = (0, cS.c)(), eI = (0, SI.j)("lobbyTeamColumns"), [XI, aI] = (0, AI.useState)(eI ? "teams" : "lobby"), KI = [{
        value: "lobby",
        icon: "trophy",
        label: II(eI ? "lobbyManage:allStats" : "general:lobby")
      }];
      return eI && KI.unshift({
        value: "teams",
        icon: "user-group",
        label: II("lobbyManage:teams")
      }), (0, Se.jsxs)(AI.Suspense, {
        fallback: (0, Se.jsx)("div", {
          className: "LobbyLeaderboardLoading",
          children: (0, Se.jsx)(ee.e, {})
        }),
        children: [LI && (0, Se.jsx)(uu, {
          leaderboard: (0, Se.jsx)(Gu, {})
        }), !LI && (0, Se.jsxs)(oL.b, {
          bleed: !0,
          children: [(0, Se.jsx)(fu.e, {
            tabs: KI,
            value: XI,
            ariaLabel: II("general:lobby"),
            onChange: aI
          }), (0, Se.jsxs)("div", {
            className: "LobbyLeaderboardPage",
            "data-pad-tab-panel": !0,
            children: [(0, Se.jsx)(Su.d, {}), (0, Se.jsx)(Gu, {
              fillsPage: !0,
              teamColumns: "teams" === XI ? eI : null
            })]
          })]
        })]
      })
    }
    var Hu = eI(1565),
      vu = eI(4340);
    const cu = (0, vu.d)() ? {
      Label: (0, AI.lazy)((() => Promise.all([eI.e(314), eI.e(308), eI.e(312), eI.e(316), eI.e(349), eI.e(350)]).then((() => eI(44486))).then((II => ({
        default: II.AchievementsTabLabel
      }))))),
      Shown: (0, AI.lazy)((() => Promise.all([eI.e(314), eI.e(308), eI.e(312), eI.e(316), eI.e(349), eI.e(350)]).then((() => eI(44486))).then((II => ({
        default: II.AchievementsTabShown
      })))))
    } : null;
    const Ju = cu && {
      Label: function(II) {
        let {
          nameClassName: LI,
          short: eI
        } = II;
        const {
          Label: XI
        } = cu;
        return (0, Se.jsx)(AI.Suspense, {
          fallback: null,
          children: (0, Se.jsx)(XI, {
            nameClassName: LI,
            short: eI
          })
        })
      },
      Shown: function(II) {
        let {
          children: LI
        } = II;
        const {
          Shown: eI
        } = cu;
        return (0, Se.jsx)(AI.Suspense, {
          fallback: LI,
          children: (0, Se.jsx)(eI, {
            children: LI
          })
        })
      }
    };
    var Bu = eI(5939),
      hu = eI(39024),
      pu = eI(703),
      zu = eI(4395),
      du = eI(4380),
      Cu = eI(5553),
      wu = eI(4081),
      mu = eI(7032),
      Uu = eI(1126),
      su = eI(39241);
    const Wu = {
      radius: 50,
      min: 36,
      max: 70
    };

    function Fu() {
      const {
        userContext: II
      } = (0, aI.d)(), LI = (0, AI.useRef)(null), eI = (0, Cu.d)("pauseMenu"), XI = (0, Uu.f)("(max-aspect-ratio: 2/3)"), [KI, SI] = (0, AI.useState)(!1), fI = (0, mu.c)(), GI = (0, AI.useMemo)((() => {
        var LI;
        return {
          name: II === KL.NULL_USER_CONTEXT ? "" : II.getPlayerName(),
          ranks: II.getPlayerRanks(),
          nameColour: null !== (LI = II.getPlayerCosmetics().nameColour) && void 0 !== LI ? LI : pu.c
        }
      }), [II]), uI = II.getPlayerCosmetics(), yI = JSON.stringify(uI);
      (0, AI.useEffect)((() => {
        var II;
        null !== (II = LI.current) && void 0 !== II && II.isReady() && LI.current.setAllCosmetics(uI)
      }), [yI]);
      const TI = (0, Se.jsx)("div", {
        className: "PauseMenuCharacterFallback",
        children: (0, Se.jsx)(wu.c, {
          cosmetics: uI
        })
      });
      if (eI || KI) return (0, Se.jsx)("div", {
        className: "PauseMenuCharacter",
        children: TI
      });
      const HI = XI ? void 0 : Wu;
      return fI ? (0, Se.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, Se.jsx)(du.c, {
          ref: LI,
          owner: "pauseMenu",
          nametag: GI,
          zoom: HI,
          loadingOutfit: uI,
          still: !(0, su.v)(uI),
          onReady: () => {
            LI.current.setAllCosmetics(uI)
          },
          onSetupFailed: () => {
            SI(!0)
          }
        })
      }) : (0, Se.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, Se.jsx)(VK.c, {
          zoom: HI,
          outfit: (0, zu.r)(uI, void 0)
        })
      })
    }
    var lu = eI(1334),
      nu = eI(3921),
      Du = eI(1349);

    function Ou() {
      const {
        t: II
      } = (0, GI.C)();
      return (0, pI.isDiscordClient)() ? (0, Se.jsx)(Ie.N, {
        onClick: () => {
          (0, iA.t)()
        },
        children: (0, Se.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, Se.jsx)(Le.d, {
            name: "right-from-bracket"
          }), II("settingsMenu:exitGame")]
        })
      }) : null
    }

    function Mu() {
      const {
        t: II
      } = (0, GI.C)(), {
        userContext: LI,
        isUserContextUpdating: eI
      } = (0, aI.d)(), AI = (0, ze.e)({
        enabled: !eI && !LI.isLoggedIn()
      });
      return null === AI || 0 === AI.length ? null : (0, Se.jsx)(Ie.f, {
        padKey: "pauseMenu-login",
        touchPressOn: "pointerup",
        onClick: () => {
          vI.h.openAccountSettings()
        },
        children: (0, Se.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, Se.jsx)(Le.d, {
            name: "triangle-exclamation"
          }), II("auth:login")]
        })
      })
    }

    function Nu() {
      const {
        t: II
      } = (0, GI.C)(), {
        userContext: LI,
        isUserContextUpdating: eI
      } = (0, aI.d)();
      if ((0, pe.h)(), eI) return null;
      const {
        onPointerDownCapture: AI,
        onClick: XI
      } = (0, pe.e)(LI, {
        holdsPress: !1
      });
      return (0, Se.jsx)(Ie.f, {
        padKey: "pauseMenu-profile",
        onPointerDown: AI,
        touchPressOn: "pointerup",
        onClick: XI,
        children: (0, Se.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, Se.jsx)(Le.d, {
            name: "user"
          }), (0, Se.jsx)("span", {
            className: "PauseMenuIconName",
            children: II("general:profile")
          })]
        })
      })
    }

    function Zu() {
      const {
        userContext: II
      } = (0, aI.d)(), LI = II.getPlayerCosmetics().profileEffect, eI = LI ? nu.c[LI] : void 0;
      return (0, Se.jsxs)("div", {
        className: "PauseMenuHubBackdrop",
        "aria-hidden": "true",
        children: [eI && (0, Se.jsx)(eI, {
          simple: !0
        }), (0, Du.b)().motion && (0, Se.jsx)(lu.b, {
          className: "PauseMenuHubSnowfall"
        })]
      })
    }
    var ju = eI(4166),
      Qu = eI(39252);

    function iu(II) {
      let {
        canInvite: LI
      } = II;
      const {
        t: eI
      } = (0, GI.C)(), {
        shownLobbyName: AI
      } = (0, aX.m)("connectedGame"), XI = (0, Qu.d)();
      return (0, Se.jsxs)("div", {
        className: "PauseMenuHeaderRow",
        children: [(0, Se.jsx)(Vu, {
          gameTitle: XI,
          lobbyName: AI
        }), LI && (0, Se.jsxs)(Ie.W, {
          className: "PauseMenuHeaderInvite",
          showPress: !0,
          touchPressOn: "pointerup",
          padKey: "pauseMenu-invite",
          onClick: ju.i,
          children: [(0, Se.jsx)(Le.d, {
            name: "user-plus"
          }), eI("general:invite")]
        })]
      })
    }

    function Vu(II) {
      let {
        gameTitle: LI,
        lobbyName: eI
      } = II;
      const XI = (0, AI.useRef)(null),
        [aI, KI] = (0, AI.useState)("closed"),
        [SI, fI] = (0, AI.useState)(!1);
      (0, AI.useLayoutEffect)((() => {
        const II = XI.current,
          LI = new ResizeObserver((() => {
            const LI = Array.from(II.children).some((II => II.scrollWidth > II.clientWidth));
            fI(LI), LI || KI("closed")
          }));
        return LI.observe(II), () => {
          LI.disconnect()
        }
      }), [LI, eI]);
      const GI = "closed" !== aI && SI;
      return (0, Se.jsxs)("div", {
        className: uA()("PauseMenuGameNames", {
          Expandable: SI
        }),
        ...SI ? (0, Ie.fb)() : {},
        "aria-expanded": SI ? "open" === aI : void 0,
        onClick: SI ? () => {
          KI("open" === aI ? "closing" : "open")
        } : void 0,
        children: [(0, Se.jsxs)("div", {
          ref: XI,
          className: "PauseMenuHeaderSubtitle",
          "aria-hidden": "open" === aI || void 0,
          children: [(0, Se.jsxs)("div", {
            className: "PauseMenuHeaderGame",
            children: [null === LI && (0, Se.jsx)(ee.e, {}), LI]
          }), eI && (0, Se.jsxs)(Se.Fragment, {
            children: [(0, Se.jsx)("div", {
              className: "PauseMenuHeaderSpacer"
            }), (0, Se.jsx)("div", {
              className: "PauseMenuHeaderLobby",
              children: eI
            })]
          })]
        }), GI && (0, Se.jsxs)("div", {
          className: uA()("PauseMenuGameNamesFull", {
            Closing: "closing" === aI
          }),
          onAnimationEnd: () => {
            "closing" === aI && KI("closed")
          },
          children: [(0, Se.jsxs)("div", {
            children: [null === LI && (0, Se.jsx)(ee.e, {}), LI]
          }), eI && (0, Se.jsx)("div", {
            className: "PauseMenuGameNamesFullLobby",
            children: eI
          })]
        })]
      })
    }

    function Eu() {
      return (0, Se.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }

    function xu() {
      const II = (0, be.L)(),
        {
          view: LI
        } = (0, dX.v)();
      return {
        shown: (0, dX.p)(LI),
        badge: null !== II && void 0 !== II ? II : "ready" === (null === LI || void 0 === LI ? void 0 : LI.kind) ? "dot" : null
      }
    }

    function Yu(II) {
      let {
        badge: LI
      } = II;
      return (0, Se.jsxs)(Se.Fragment, {
        children: ["new" === LI && (0, Se.jsx)(Eu, {}), "dot" === LI && (0, Se.jsx)("span", {
          className: "StoreMenuDot"
        })]
      })
    }
    var ru = eI(4114),
      Ru = eI(4177),
      qu = eI(4409),
      tu = eI(7528);

    function gu(II) {
      let {
        icon: LI,
        name: eI,
        shortName: AI = eI,
        padKey: XI,
        className: aI,
        analyticsClick: KI,
        onClick: SI,
        badges: fI,
        children: GI
      } = II;
      return (0, Se.jsx)(Ie.W, {
        className: uA()("PauseMenuIconButton", aI),
        title: eI,
        analyticsClick: KI,
        showPress: !0,
        touchPressOn: "pointerup",
        padKey: XI,
        onClick: SI,
        children: (0, Se.jsxs)("span", {
          className: "PauseMenuIconFace",
          children: [(0, Se.jsx)(Le.d, {
            name: LI
          }), AI && (0, Se.jsx)("span", {
            className: "PauseMenuIconName",
            children: (0, Se.jsx)("span", {
              children: AI
            })
          }), GI, fI && (0, Se.jsx)("span", {
            className: "PauseMenuIconBadges",
            children: fI
          })]
        })
      })
    }

    function Pu(II) {
      let {
        labelled: LI,
        open: eI,
        children: XI
      } = II;
      const aI = (0, AI.useRef)(null);
      return (0, AI.useLayoutEffect)((() => {
        if (LI || !eI) return;
        const II = aI.current;
        let AI = 1;
        const XI = new ResizeObserver((() => {
            const LI = II.querySelectorAll(".PauseMenuIconButton");
            if (0 === LI.length || 0 === II.clientWidth) return;
            const eI = getComputedStyle(LI[0]),
              XI = parseFloat(eI.fontSize),
              aI = parseFloat(eI.paddingLeft) + parseFloat(eI.paddingRight),
              KI = parseFloat(getComputedStyle(LI[0].querySelector(".PauseMenuIconFace")).columnGap),
              SI = [];
            for (const II of LI) {
              const LI = II.querySelector(".PauseMenuIconName");
              if (!LI) continue;
              const eI = II.querySelector(".PauseMenuIconFace").firstElementChild.getBoundingClientRect().width;
              SI.push({
                box: LI,
                width: LI.firstElementChild.getBoundingClientRect().width / AI,
                room: II.clientWidth - aI - eI - KI - 1
              })
            }
            let fI = Math.max(Math.min(1, tu.b.minText / XI), Math.min(1, ...SI.map((II => II.room / II.width))));
            const GI = (0, qu.e)() ? 1 : 4 / 3,
              uI = SI.every((II => II.room / II.width * GI >= fI));
            II.dataset.iconWords = uI ? "shown" : "none", uI || (fI = 1), Math.abs(fI - AI) > .001 && (AI = fI, II.style.setProperty("--pauseMenuIconWordScale", String(AI)));
            for (const II of SI) {
              const LI = II.width * AI - II.room,
                eI = uI && LI > .5;
              II.box.toggleAttribute("data-scrolls", eI), eI && II.box.style.setProperty("--pauseMenuIconWordShift", `${LI}px`)
            }
          })),
          KI = () => {
            XI.disconnect(), XI.observe(II);
            for (const LI of II.querySelectorAll(".PauseMenuIconFace > :first-child")) XI.observe(LI)
          };
        KI();
        const SI = new MutationObserver(KI);
        return SI.observe(II, {
          childList: !0,
          characterData: !0,
          subtree: !0
        }), document.fonts.addEventListener("loadingdone", KI), () => {
          XI.disconnect(), SI.disconnect(), document.fonts.removeEventListener("loadingdone", KI), delete II.dataset.iconWords, II.style.removeProperty("--pauseMenuIconWordScale")
        }
      }), [LI, eI]), (0, Se.jsx)("div", {
        ref: aI,
        className: uA()("PauseMenuIconRow", {
          PauseMenuIconRowLabelled: LI
        }),
        children: XI
      })
    }

    function bu(II) {
      let {
        action: LI
      } = II;
      const {
        isTouchScreen: eI
      } = (0, HI.n)(["isTouchScreen"]), AI = (0, wI.w)();
      return eI && !AI ? null : (0, Se.jsx)(xa.d, {
        className: "PauseMenuKey",
        noaAction: LI,
        padHidesKey: !0
      })
    }

    function ku(II) {
      let {
        page: LI,
        icon: eI,
        Button: AI = Ie.f,
        className: XI,
        title: aI,
        analyticsClick: KI,
        padDefaultFocus: SI,
        children: fI
      } = II;
      return (0, Se.jsx)(AI, {
        className: XI,
        title: aI,
        analyticsClick: KI,
        padDefaultFocus: SI,
        padKey: `pauseMenu-${LI}`,
        touchPressOn: "pointerup",
        onClick: () => {
          vI.h.openPage(LI)
        },
        children: (0, Se.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, Se.jsx)(Le.d, {
            name: eI
          }), fI]
        })
      })
    }

    function ou(II) {
      let {
        page: LI,
        labelled: eI = !1,
        ...AI
      } = II;
      return eI ? (0, Se.jsxs)(ku, {
        page: LI,
        icon: AI.icon,
        className: AI.className,
        title: AI.name,
        analyticsClick: AI.analyticsClick,
        children: [AI.name && (0, Se.jsx)("span", {
          className: "PauseMenuIconName",
          children: AI.name
        }), AI.children, AI.badges]
      }) : (0, Se.jsx)(gu, {
        ...AI,
        padKey: `pauseMenu-${LI}`,
        onClick: () => {
          vI.h.openPage(LI)
        }
      })
    }

    function Iy() {
      const {
        t: II
      } = (0, GI.C)(), LI = xu();
      return LI.shown ? (0, Se.jsxs)(ku, {
        page: BI.r.COSMETIC_SHOP,
        icon: "store",
        Button: Ie.F,
        children: [II("store:title"), (0, Se.jsx)(Yu, {
          badge: LI.badge
        })]
      }) : null
    }

    function Ly(II) {
      let {
        inGame: LI
      } = II;
      const {
        t: eI
      } = (0, GI.C)();
      return (0, RK.h)() ? (0, Se.jsx)(ou, {
        page: BI.r.SEASON_PASS,
        icon: "ticket-perforated",
        name: eI("seasonPass:title"),
        shortName: eI("seasonPass:titleShort"),
        className: uA()({
          PauseMenuChristmasButton: !LI && (0, Du.b)().theme
        }),
        labelled: !LI
      }) : null
    }

    function ey() {
      const II = (0, ru.p)().length > 0;
      return (0, Se.jsx)(iu, {
        canInvite: II
      })
    }

    function Ay(II) {
      let {
        inGame: LI,
        keyBadge: eI
      } = II;
      const {
        t: AI
      } = (0, GI.C)(), XI = !!(0, SI.j)("canCustomiseChar");
      return LI && !XI ? null : (0, Se.jsxs)(ku, {
        page: BI.r.CUSTOMISATION,
        icon: "shirt",
        children: [AI("general:customize"), eI && (0, Se.jsx)(bu, {
          action: "OpenCharacterCustomization"
        })]
      })
    }

    function Xy() {
      const {
        t: II
      } = (0, GI.C)();
      return (0, Ru.d)() ? (0, Se.jsx)(gu, {
        icon: ru.i.icon,
        name: II("general:lobby"),
        padKey: `pauseMenu-${BI.r.LOBBY_LEADERBOARD}`,
        onClick: ru.i.open
      }) : null
    }

    function ay() {
      const {
        t: II
      } = (0, GI.C)(), LI = (0, ru.q)();
      return null === LI ? null : (0, Se.jsx)(gu, {
        icon: ru.k.icon,
        name: II("general:tasksAndLeaderboards"),
        shortName: II("tasks" === LI ? "general:tasks" : "general:leaderboardShort"),
        padKey: "pauseMenu-tasks",
        onClick: ru.k.open
      })
    }

    function Ky() {
      const {
        t: II
      } = (0, GI.C)(), LI = (0, ru.n)();
      return LI ? (0, Se.jsx)(gu, {
        icon: LI.icon,
        name: II("general:codeEditor"),
        padKey: "pauseMenu-codeEditor",
        onClick: LI.open
      }) : null
    }
    var Sy = eI(4451),
      fy = eI(39258);

    function Gy(II) {
      let {
        show: LI,
        open: eI
      } = II;
      const {
        t: AI
      } = (0, GI.C)(), {
        gameState: XI
      } = (0, HI.n)(["gameState"]), aI = "inGame" === XI, KI = Ju && (0, Se.jsx)(ou, {
        page: BI.G,
        icon: "trophy",
        labelled: !aI,
        children: (0, Se.jsx)(Ju.Label, {
          nameClassName: "PauseMenuIconName",
          short: aI
        })
      }), SI = eI && KI && Ju && (0, Se.jsx)(Ju.Shown, {
        children: KI
      });
      return (0, Se.jsxs)("div", {
        className: uA()("PauseMenuScroll", {
          PauseMenuHub: !aI
        }),
        style: LI ? void 0 : {
          display: "none"
        },
        children: [!aI && (0, Se.jsx)(Zu, {}), (0, Se.jsxs)("div", {
          className: "PauseMenu",
          children: [(0, Se.jsxs)("div", {
            className: "PauseMenuMain",
            children: [(0, Se.jsxs)("div", {
              className: "PauseMenuHeader",
              children: [(0, Se.jsxs)("div", {
                className: "PauseMenuHeaderLogo",
                children: [(0, Se.jsx)(ee.e, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), aI && eI && (0, Se.jsx)(ey, {})]
            }), aI && (0, Se.jsx)(Ie.k, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: () => {
                vI.h.close(), (0, Hu.v)(Hu.b), QX.i.zy(Bu.g)
              },
              children: (0, Se.jsxs)("span", {
                className: "PauseMenuButtonLabel",
                children: [(0, Se.jsx)(Le.d, {
                  name: "play"
                }), AI("general:resume")]
              })
            }), eI && (0, Se.jsx)(Iy, {}), (0, Se.jsxs)(ku, {
              page: BI.r.SETTINGS,
              icon: "gear",
              className: "PauseMenuSettings",
              padDefaultFocus: !aI,
              children: [AI("general:settings"), eI && (0, Se.jsx)(bu, {
                action: "OpenSettingsPage"
              })]
            }), aI && (0, Se.jsx)(hu.d, {
              className: "PauseMenuLeave",
              labelClassName: "PauseMenuButtonLabel"
            }), !aI && (0, Se.jsx)(Mu, {}), !aI && (0, Se.jsx)(Ou, {}), (0, Se.jsxs)(Pu, {
              labelled: !aI,
              open: eI,
              children: [!aI && SI, aI && fI.featureFlags.useSocialFeatures && (0, Se.jsx)(ou, {
                page: BI.r.SOCIAL,
                icon: "user-group",
                name: AI("socialBar:social"),
                analyticsClick: {
                  id: "social.open_menu",
                  value: "menu_tab"
                },
                badges: eI && (0, Se.jsx)(Sy.c, {})
              }), eI && (0, Se.jsx)(Ly, {
                inGame: aI
              }), aI && SI, !aI && (0, Se.jsx)(Nu, {}), (0, Se.jsx)(Xy, {}), aI && (0, Se.jsx)(ay, {}), aI && (0, Se.jsx)(Ky, {})]
            })]
          }), (0, Se.jsxs)("div", {
            className: "PauseMenuPlayer",
            children: [LI && (0, Se.jsx)(Fu, {}), (0, Se.jsx)(Ay, {
              inGame: aI,
              keyBadge: eI
            })]
          })]
        })]
      })
    }
    const uy = (0, AI.memo)((function(II) {
      let {
        open: LI,
        show: eI
      } = II;
      return (0, fy.d)(LI, {
        idleOnly: !0
      }) ? (0, Se.jsx)(Gy, {
        show: eI,
        open: LI
      }) : null
    }));
    eI(4593);
    var yy = eI(4910),
      Ty = eI(1968),
      Hy = eI(4036),
      vy = eI(4616),
      cy = eI(1860),
      Jy = eI(4784),
      By = eI(4622),
      hy = eI(4957),
      py = eI(3210),
      zy = eI(5151),
      dy = eI(3208),
      Cy = eI(3054),
      wy = eI(7089),
      my = eI(4640);
    const Uy = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];

    function sy(II, LI) {
      const [XI] = (0, AI.useState)(Cy.g), [aI, KI] = (0, AI.useState)(!1);
      XI && LI && !aI && KI(!0),
        function(II) {
          const LI = (0, wI.w)(),
            XI = II && !LI;
          (0, AI.useEffect)((() => {
            if (!XI) return;
            let II = null,
              LI = null,
              AI = null;
            const aI = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, my.getBillingClient)().purchaseUnderWay,
              KI = () => {
                var eI;
                null === (eI = AI) || void 0 === eI || eI(), AI = null, null !== II && (clearTimeout(II), II = null), null !== LI && (clearTimeout(LI), LI = null)
              },
              SI = () => {
                (0, wy.k)(!1), (0, wy.h)(!1), KI(), II = setTimeout((() => {
                  II = null, AI = (0, Iu.f)((() => {
                    AI = null, aI() ? SI() : ((0, wy.k)(!0), LI = setTimeout((() => {
                      LI = null, AI = (0, Iu.f)((() => {
                        AI = null, aI() ? SI() : (0, wy.h)(!0)
                      }))
                    }), 3e3), Promise.resolve().then((() => eI(7078))).then((II => {
                      II.startBackgroundGameSetup()
                    }), (II => {
                      console.warn("Background game setup: its chunk failed to load", II)
                    })))
                  }))
                }), 2e3)
              };
            for (const eI of Uy) window.addEventListener(eI, SI, {
              capture: !0,
              passive: !0
            });
            return SI(), () => {
              for (const II of Uy) window.removeEventListener(II, SI, {
                capture: !0
              });
              KI(), (0, wy.k)(!1), (0, wy.h)(!1)
            }
          }), [XI])
        }(XI && aI && II)
    }
    var Wy = eI(3143),
      Fy = eI(5122),
      ly = eI(5127),
      ny = eI(5147),
      Dy = eI(5149);

    function Oy(II) {
      let {
        giftRecipient: LI,
        selfName: eI,
        inputRef: AI,
        pickerRef: XI
      } = II;
      const {
        t: aI
      } = (0, GI.C)(), KI = (0, Dy.k)(), {
        suggestions: SI,
        loaded: fI
      } = (0, Dy.m)({
        selfName: eI,
        max: KI ? void 0 : 0
      }), {
        query: uI,
        via: yI,
        recipient: TI,
        recipientCosmetics: HI
      } = LI, vI = uI.trim().toLowerCase(), cI = "search" !== yI && vI ? SI.find((II => II.name.toLowerCase() === vI)) : void 0, JI = "" !== vI && !cI, {
        showPicker: BI,
        showChooseFriendLink: hI,
        typeNameInstead: pI,
        chooseFriendInstead: zI
      } = (0, Dy.h)({
        pickerOn: KI,
        suggestions: SI,
        loaded: fI,
        typedName: JI,
        friendChosen: void 0 !== cI,
        inputRef: AI
      }), dI = (0, Se.jsx)(ly.c, {
        className: "CosmeticShopGiftRecipientInput",
        placeholderText: aI("socialBar:enterPlayerName"),
        giftRecipient: LI,
        inputRef: AI,
        text: uI
      });
      return KI ? BI ? (0, Se.jsx)(ny.f, {
        className: "CosmeticShopGiftPicker",
        handleRef: XI,
        suggestions: SI,
        loaded: fI,
        chosenName: null !== (CI = null === cI || void 0 === cI ? void 0 : cI.name) && void 0 !== CI ? CI : null,
        chosenCosmetics: cI ? HI : null,
        pending: void 0 !== cI && "pending" === TI.status,
        onChoose: II => {
          "gift" !== (0, py.p)(uI) && (0, NI.reportAnalyticsClick)({
            id: "store.mode",
            value: "gift"
          }), LI.choose(II.name, II.kind)
        },
        onTypeNameInstead: pI
      }) : (0, Se.jsxs)("div", {
        className: "CosmeticShopGiftNameColumn",
        children: [dI, hI && (0, Se.jsx)(ny.b, {
          onClick: () => {
            zI(), JI && LI.clear()
          }
        })]
      }) : dI;
      var CI
    }
    var My = eI(5093),
      Ny = eI(4917),
      Zy = eI(1985),
      jy = eI(6403),
      Qy = eI(5904),
      iy = eI(5541);

    function Vy(II) {
      let {
        wearer: LI
      } = II;
      return (0, Se.jsx)(iy.b, {
        className: "HyperRankShowcase",
        wearer: LI,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var Ey = eI(5074),
      xy = eI(3152);
    const Yy = eI.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function ry() {
      (0, xy.i)(Yy, {
        lowPriority: !1
      })
    }

    function Ry() {
      const {
        t: II
      } = (0, GI.C)(), [LI, eI] = (0, AI.useState)("starting"), XI = (0, AI.useRef)(null), aI = (0, VA.c)(), KI = (0, AI.useRef)(null), SI = (0, AI.useCallback)((() => {
        const II = XI.current;
        null !== II.error && II.load();
        const LI = II.play();
        KI.current = LI, LI.catch((II => {
          (0, jy.b)("Failed to play Super Rank video", II), aI.current && KI.current === LI && eI("failed")
        }))
      }), [aI]);
      return (0, AI.useEffect)((() => {
        const II = XI.current;
        let LI;

        function eI() {
          clearTimeout(LI), LI = setTimeout(SI, 3e3)
        }
        return SI(), II.addEventListener("ended", eI), () => {
          clearTimeout(LI), II.removeEventListener("ended", eI)
        }
      }), [SI]), (0, Se.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, Se.jsx)("video", {
          ref: XI,
          src: `${aL.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: Yy,
          muted: !0,
          playsInline: !0,
          controls: "playing" === LI,
          onPlaying: () => {
            eI("playing")
          },
          onError: () => {
            eI("failed")
          }
        }), ("failed" === LI || "loading" === LI) && (0, Se.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, Se.jsx)(Ie.f, {
            ariaLabel: II("general:play"),
            loading: "loading" === LI,
            onClick: () => {
              eI("loading"), SI()
            },
            touchPressOn: "pointerup",
            children: (0, Se.jsx)(Le.d, {
              name: "play"
            })
          })
        })]
      })
    }

    function qy(II) {
      let {
        tierId: LI,
        wearer: eI,
        onBack: AI,
        cta: XI,
        recipient: aI,
        afterCta: KI
      } = II;
      const {
        t: SI
      } = (0, GI.C)(), fI = "hyper" === (0, se.i)(LI).look;
      return (0, Se.jsxs)("div", {
        className: uA()("StoreSuperRankDetail", {
          StoreHyperRankDetail: fI
        }),
        children: [(0, Se.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, Se.jsx)(Ie.e, {
            className: "StoreDetailBackButton",
            onClick: AI,
            padBack: !0,
            showPress: !0,
            children: SI("general:back")
          }), (0, Se.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, Se.jsx)(se.d, {
              tierId: LI
            })
          }), aI]
        }), (0, Se.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [fI && (0, Se.jsx)(Vy, {
            wearer: eI
          }), !fI && (0, Se.jsx)(Ry, {}), (0, Se.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [fI && (0, Se.jsx)(Ey.d, {}), !fI && (0, Se.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, Se.jsx)(Qy.e, {
                tierId: LI
              })
            }), (0, Se.jsxs)("div", {
              className: "StoreTileActions",
              children: [XI, KI]
            })]
          })]
        })]
      })
    }
    const ty = (0, AI.createContext)(!1);
    var gy = eI(4923);

    function Py() {
      const {
        t: II
      } = (0, GI.C)();
      return (0, Se.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, Se.jsxs)("li", {
          children: [(0, Se.jsx)(Le.d, {
            name: "check"
          }), (0, Se.jsx)(My.e, {
            text: II("store:colourfulNames")
          })]
        }), (0, Se.jsxs)("li", {
          children: [(0, Se.jsx)(Le.d, {
            name: "check"
          }), II("store:perkCapes")]
        }), (0, Se.jsxs)("li", {
          children: [(0, Se.jsx)(Le.d, {
            name: "check"
          }), II("store:perkNoAdverts")]
        }), (0, Se.jsxs)("li", {
          children: [(0, Se.jsx)(Le.d, {
            name: "check"
          }), II("store:perkFriends", {
            count: (0, le.e)(["super"])
          })]
        })]
      })
    }

    function by(II, LI) {
      return 1 === LI ? II("store:oneDayLeft") : II("store:daysLeft", {
        days: LI
      })
    }

    function ky(II) {
      let {
        daysLeft: LI,
        totalDays: eI,
        urgent: AI
      } = II;
      const {
        t: XI
      } = (0, GI.C)(), aI = eI > 0 ? Math.min(1, Math.max(.03, LI / eI)) : 1;
      return (0, Se.jsxs)("div", {
        className: uA()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: AI
        }),
        children: [(0, Se.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: by(XI, LI)
        }), (0, Se.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, Se.jsx)("i", {
            style: {
              width: 100 * aI + "%"
            }
          })
        })]
      })
    }

    function oy(II) {
      var LI;
      let {
        state: eI,
        urgent: XI,
        daysLeft: aI,
        totalDays: KI,
        recipientHasSuperRank: SI,
        busy: fI,
        highlight: uI,
        onOpen: yI,
        onAct: TI,
        onNeedRecipient: HI,
        wearer: vI,
        live: cI,
        portrait: JI,
        half: BI = !1
      } = II;
      const {
        t: hI
      } = (0, GI.C)(), pI = Date.now(), zI = (0, se.n)(pI), dI = "hyper" === zI.look, CI = dI ? void 0 : ry, wI = (0, My.n)(eI), mI = (0, se.q)(pI), {
        days: UI
      } = mI.product, sI = hI("store:recipientHasSuperRank", {
        giftDays: UI
      }), WI = null === (LI = KA("subscribed" === eI)) || void 0 === LI ? void 0 : LI.text, FI = dI && !wI && "subscribed" !== eI && "pending" !== eI && (0, oe.subscriptionsSold)(), [lI, nI] = (0, AI.useState)(!0), [DI, OI] = (0, AI.useState)(!1), MI = (0, AI.useContext)(ty), NI = (0, AI.useRef)(null);
      return (0, gy.d)(NI), (0, Se.jsx)(TA.b, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: uA()("StoreTile StoreSuperRankTile", {
          StoreTileGift: wI,
          BoxLiftByOffset: wI,
          StoreSuperRankTileUrgent: "recharge" === eI && XI,
          StoreSuperRankTileWithChip: SI,
          StoreSuperRankTileGiftReady: "gift" === eI,
          StoreHyperRankTile: dI,
          StoreHyperRankTileHalf: BI,
          StoreHyperRankTileWeekly: FI && DI
        }),
        ...(0, My.j)(hI(zI.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: CI,
        onFocus: CI,
        onClick: yI,
        children: (0, Se.jsxs)("div", {
          className: "StoreTileClip",
          children: [dI && (0, Se.jsx)(iy.b, {
            className: "StoreHyperRankTileStage",
            wearer: vI,
            active: cI && !MI,
            turnable: !0
          }), !dI && (0, Se.jsx)("div", {
            className: "StoreSuperRankArt",
            style: {
              backgroundImage: `url(${zI.artUrl})`
            }
          }), wI && (0, Se.jsx)("div", {
            className: "StoreGiftRibbon"
          }), (0, Se.jsxs)("div", {
            className: "StoreTileContent",
            children: [SI && (0, Se.jsx)("span", {
              className: "StoreChip StoreChipGift",
              title: sI,
              children: sI
            }), (0, Se.jsx)("div", {
              ref: NI,
              className: "StoreTileTitle StoreSuperRankTitle",
              children: (0, Se.jsx)(se.d, {
                tierId: (0, We.g)(pI).id
              })
            }), wI && (0, Se.jsx)("div", {
              className: "StoreTilePitch",
              children: hI("store:giftPitch", {
                days: UI
              })
            }), "recharge" === eI && (0, Se.jsx)(ky, {
              daysLeft: aI,
              totalDays: KI,
              urgent: XI
            }), WI && (0, Se.jsx)("div", {
              className: "StoreSuperRankMeterArea",
              children: (0, Se.jsx)("span", {
                className: "StoreSuperRankDaysLeft",
                children: WI
              })
            }), dI && (0, Se.jsx)(Ey.h, {
              portrait: JI,
              summary: BI
            }), !dI && (0, Se.jsx)(Py, {}), (0, Se.jsxs)("div", {
              className: "StoreTileActions",
              children: [FI && (0, Se.jsx)(fA.c, {
                onOfferedChange: nI,
                onWeeklyShownChange: OI
              }), (0, Zy.f)(mI.product.tierId, pI) && (0, Se.jsx)(My.g, {
                state: eI,
                item: "superRank",
                price: mI.price,
                busy: fI,
                highlight: uI,
                quiet: FI && lI,
                onAct: TI,
                onNeedRecipient: HI
              }), "needsRecipient" === eI && (0, Se.jsx)("span", {
                className: "StoreTileNote StoreTileNoteGift",
                children: hI("store:pickRecipientFirst")
              }), "recharge" === eI && XI && (0, Se.jsx)("span", {
                className: "StoreTileNote StoreSuperRankEnding",
                children: 1 === aI ? hI("store:endsInOneDay") : hI("store:endsInDays", {
                  days: aI
                })
              })]
            })]
          })]
        })
      })
    }
    var IT = eI(1962),
      LT = eI(1320),
      eT = eI(5034),
      AT = eI(1871),
      XT = eI(1977),
      aT = eI(39272);

    function KT(II) {
      let {
        character: LI,
        drawn: eI,
        onDrawn: XI
      } = II;
      const aI = (0, AI.useRef)(null);
      if ((0, AI.useContext)(ty)) return null;
      const KI = (0, aT.b)(LI);
      return (0, Se.jsx)("div", {
        className: uA()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: eI
        }),
        children: (0, Se.jsx)(du.c, {
          ref: aI,
          framing: "store",
          turntableFromYaw: eI ? KI.yaw : null,
          loadingCover: eI,
          onReady: () => {
            var II, eI;
            null === (II = aI.current) || void 0 === II || II.setOrbit(KI), null === (eI = aI.current) || void 0 === eI || eI.setAllCosmetics(XT.c[LI].cosmetics)
          },
          onDrawn: XI
        })
      })
    }
    var ST = eI(4871),
      fT = eI(4880),
      GT = eI(5054);
    const uT = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      yT = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function TT(II) {
      var LI;
      let {
        tile: eI,
        seasonPass: XI,
        canGoLive: aI,
        live: KI,
        busy: SI,
        highlight: fI,
        onLiveStart: uI,
        onLiveEnd: yI,
        onOpen: TI,
        onAct: HI,
        onNeedRecipient: vI
      } = II;
      const {
        t: cI
      } = (0, GI.C)(), {
        pack: JI,
        state: BI
      } = eI, hI = Ty.e[JI], pI = (0, Ty.f)(JI), zI = (0, Wy.o)(JI), dI = Jy.h[zI], CI = yT.has(zI), {
        tier: wI
      } = hI, mI = (0, fT.k)(JI), UI = "legendary" === wI || "mythic" === wI || "ultra" === wI, sI = (0, AI.useRef)(null);
      (0, AT.e)(sI, "epic" === wI || UI || CI);
      const [WI, FI] = (0, AI.useState)(!1);
      return !KI && WI && FI(!1), (0, Se.jsx)(TA.b, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: sI,
        className: uA()("StoreCharacterCard", uT[wI], {
          StoreCharacterCardOwned: "owned" === BI || "recipientOwns" === BI,
          StoreCharacterCardGift: (0, My.n)(BI),
          BoxLiftByOffset: (0, My.n)(BI),
          StoreCharacterCardItem: void 0 === pI
        }),
        onPointerMove: II => {
          "mouse" !== II.pointerType || 0 === II.movementX && 0 === II.movementY || !aI || KI || void 0 === pI || uI()
        },
        onPointerLeave: yI,
        children: (0, Se.jsxs)("div", {
          className: "StoreCharacterCardClip",
          children: [(0, Se.jsx)("div", {
            className: "StoreCharacterBackdrop",
            children: dI && (0, Se.jsx)(dI, {
              simple: !0
            })
          }), UI && (0, Se.jsx)("div", {
            className: "StoreCharacterRays"
          }), (0, Se.jsxs)(Je.LinkPreserveSearch, {
            className: "StoreCharacterLink",
            to: (0, IT.e)({
              kind: "pack",
              pack: JI
            }, Date.now()),
            "data-store-item": JI,
            onClick: II => {
              (0, LT.b)(II) && (II.preventDefault(), TI())
            },
            children: [(0, Se.jsxs)("div", {
              className: "StoreCharacterStage",
              children: [(0, Se.jsx)("div", {
                className: "StoreCharacterHalo"
              }), (0, Se.jsx)("div", {
                className: uA()("StoreCharacterFigure", {
                  StoreCharacterFigureCovered: WI
                }),
                style: {
                  backgroundImage: `url(${(0,Wy.t)(JI)})`
                }
              }), KI && void 0 !== pI && (0, Se.jsx)(KT, {
                character: pI,
                drawn: WI,
                onDrawn: () => {
                  FI(!0)
                }
              })]
            }), (0, Se.jsx)("div", {
              className: "StoreCharacterName",
              children: null !== (LI = hI.displayName) && void 0 !== LI ? LI : JI
            }), (0, Se.jsxs)("div", {
              className: "StoreCharacterTierLine",
              children: [(0, Se.jsx)(ST.e, {
                tier: wI
              }), mI.length > 0 && (0, Se.jsx)("span", {
                className: uA()("StoreCharacterAnimatedWords", {
                  StoreCharacterAnimatedWordsOwnLine: mI.length > 1
                }),
                children: mI.map((II => {
                  let {
                    icon: LI,
                    label: eI
                  } = II;
                  return (0, Se.jsxs)("span", {
                    className: "StoreTierLabel StoreCharacterAnimated",
                    children: [(0, Se.jsx)(Le.d, {
                      name: LI,
                      className: "StoreCharacterAnimatedIcon"
                    }), eI]
                  }, LI)
                }))
              }), null !== XI && (0, eT.Q)(XI, JI) && (0, Se.jsx)("span", {
                className: "StoreTierLabel StoreCharacterInSeasonPass",
                children: cI("store:inBlockPass", {
                  emoji: XI.emoji
                })
              })]
            })]
          }), (0, Se.jsx)("div", {
            className: "StoreCharacterScrim"
          }), CI && (0, Se.jsx)("span", {
            className: "StoreCharacterNew",
            children: (0, Se.jsx)(Eu, {})
          }), (0, Se.jsx)(fT.d, {
            labels: mI,
            iconOnly: !0,
            className: uA()({
              PackAnimationBadgesBelowOwned: "owned" === BI
            })
          }), "owned" === BI && (0, Se.jsx)("span", {
            className: "StoreCharacterOwned",
            title: cI("general:owned"),
            "aria-label": cI("general:owned"),
            children: (0, Se.jsx)(Le.d, {
              name: "check"
            })
          }), (0, Se.jsx)("div", {
            className: "StoreCharacterPlate",
            children: (0, Se.jsx)(My.g, {
              state: BI,
              item: JI,
              price: (0, Hy.f)(JI),
              busy: SI,
              highlight: fI,
              onAct: HI,
              onNeedRecipient: vI
            })
          })]
        })
      })
    }

    function HT(II) {
      let {
        tiles: LI,
        busy: eI,
        highlightItem: XI,
        onOpen: aI,
        onAct: KI,
        onNeedRecipient: SI,
        livePack: fI,
        setLivePack: GI
      } = II;
      const [uI] = (0, AI.useState)(Cy.g), yI = (0, GT.b)();
      return (0, Se.jsx)("div", {
        className: "StoreCharacterGrid",
        children: LI.map((II => (0, Se.jsx)(TT, {
          tile: II,
          seasonPass: yI,
          canGoLive: !uI,
          live: fI === II.pack,
          busy: eI,
          highlight: XI === II.pack,
          onLiveStart: () => {
            GI(II.pack)
          },
          onLiveEnd: () => {
            GI((LI => LI === II.pack ? null : LI))
          },
          onOpen: () => {
            aI(II.pack)
          },
          onAct: () => {
            KI(II.pack)
          },
          onNeedRecipient: SI
        }, II.pack)))
      })
    }
    const vT = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      cT = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();
    var JT = eI(791);
    const BT = new URLSearchParams(window.location.search).has("storeFeatured"),
      hT = BT || "featured" === JT.b.store_featured_v1;
    var pT = eI(39278),
      zT = eI(9847),
      dT = eI(9857),
      CT = eI(9840),
      wT = eI(4093);
    const mT = [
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

    function UT(II) {
      let {
        count: LI,
        lit: eI = LI
      } = II;
      const AI = mT[Math.min(LI, 10) - 1];
      let XI = 0;
      return (0, Se.jsx)("div", {
        className: "MemberCoreCluster",
        style: {
          "--clusterRows": AI.length,
          "--clusterWidest": Math.max(...AI)
        },
        "aria-hidden": !0,
        children: AI.map(((II, LI) => (0, Se.jsx)("div", {
          className: "MemberCoreClusterRow",
          children: Array.from({
            length: II
          }, (() => {
            const II = XI++;
            return (0, Se.jsx)("img", {
              className: uA()("MemberCoreClusterCore", {
                MemberCoreClusterCoreDim: II >= eI
              }),
              style: {
                "--coreIndex": II
              },
              src: wT.b,
              alt: "",
              draggable: !1
            }, II)
          }))
        }, LI)))
      })
    }

    function sT() {
      return (0, Se.jsx)("div", {
        className: "StoreMemberCoresBurst",
        style: {
          "--burstDuration": "1200ms"
        },
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((II, LI) => (0, Se.jsx)("span", {
          className: "StoreMemberCoresShard",
          style: {
            "--shardAngle": 45 * LI + 22.5 + "deg"
          }
        }, LI)))
      })
    }
    var WT = eI(9815);

    function FT(II) {
      let {
        cluster: LI,
        burstFrom: eI = null,
        children: AI
      } = II;
      return (0, Se.jsxs)("div", {
        className: "StoreMemberCoresArt",
        children: [(0, Se.jsxs)("div", {
          className: "StoreMemberCoresStage",
          children: [(0, Se.jsx)("div", {
            className: "StoreMemberCoresRays"
          }), null !== eI && performance.now() - eI < 1200 && (0, Se.jsx)(sT, {}, eI), (0, Se.jsx)("div", {
            className: "StoreMemberCoresSparks",
            "aria-hidden": !0,
            children: Array.from({
              length: 8
            }, ((II, LI) => (0, Se.jsx)("span", {
              className: "StoreMemberCoresSpark"
            }, LI)))
          }), LI]
        }), (0, Se.jsx)("div", {
          className: "StoreMemberCoresCaption",
          children: AI
        })]
      })
    }

    function lT(II, LI) {
      return eI => {
        let {
          game: AI,
          fewestCores: XI
        } = eI;
        return XI <= II && !LI.some((II => {
          let {
            schematicId: LI
          } = II;
          return LI === AI.schematicId
        }))
      }
    }

    function nT(II) {
      let {
        games: LI,
        joinable: eI
      } = II;
      const {
        t: AI
      } = (0, GI.C)();
      return 0 === LI.length ? null : (0, Se.jsxs)("div", {
        className: "StoreMemberCoresGames",
        children: [(0, Se.jsx)("div", {
          className: "StoreMemberCoresGamesTitle",
          children: AI("memberCores:storeGames")
        }), (0, Se.jsx)(WT.d, {
          games: LI,
          layout: "card",
          joinable: eI,
          analyticsValue: "game",
          onClick: vI.e
        })]
      })
    }

    function DT(II) {
      var LI, eI;
      let {
        offer: {
          games: XI,
          levels: aI
        },
        active: KI,
        waiting: SI,
        onSubscribed: fI,
        onNoneSold: uI
      } = II;
      const {
        t: yI
      } = (0, GI.C)(), {
        plans: TI,
        loadFailed: HI,
        retry: vI,
        purchaseUnderWay: cI,
        subscribeHeld: JI,
        notice: BI,
        subscribePlan: hI
      } = (0, dA.e)(He.e), [pI, zI] = (0, AI.useState)(null), dI = 0 === (null === TI || void 0 === TI ? void 0 : TI.length) && null === BI;
      (0, AI.useEffect)((() => {
        dI && uI()
      }), [dI, uI]);
      const CI = null !== (LI = null === (eI = (0, zT.k)(TI, pI)) || void 0 === eI ? void 0 : eI.cores) && void 0 !== LI ? LI : aI[0];
      return (0, Se.jsxs)(Se.Fragment, {
        children: [(0, Se.jsx)(FT, {
          cluster: (0, Se.jsx)(UT, {
            count: CI
          }, CI),
          children: (0, Re.J)(CI)
        }), (0, Se.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [HI && (0, Se.jsx)(zT.i, {
            retry: vI
          }), !HI && (0, Se.jsx)(zT.e, {
            plans: SI ? null : TI,
            loadingLevels: aI,
            Xv: {
              cores: pI,
              set: zI
            },
            actionLabel: II => yI("payments:subscribe", {
              price: II
            }),
            busy: cI,
            paymentPending: JI,
            notice: BI,
            analyticsClick: {
              id: "store.buy",
              value: "memberCores_card"
            },
            onChoose: II => {
              hI(II, "memberCores").then((II => {
                "completed" === (null === II || void 0 === II ? void 0 : II.kind) && fI()
              }))
            }
          })]
        }), (0, Se.jsx)(nT, {
          games: XI,
          joinable: lT(CI, KI)
        })]
      })
    }

    function OT(II) {
      var LI, eI, XI;
      let {
        games: aI,
        mine: KI,
        subscription: SI,
        awaitingCores: fI,
        arrivedAt: uI,
        canJoin: yI
      } = II;
      const {
        t: TI
      } = (0, GI.C)(), HI = (0, dA.j)(SI), [cI, JI] = (0, AI.useState)(null), BI = null !== (LI = null === KI || void 0 === KI ? void 0 : KI.ownedCores) && void 0 !== LI ? LI : 0, hI = null !== (eI = null === KI || void 0 === KI ? void 0 : KI.freeCores) && void 0 !== eI ? eI : 0, pI = BI > 0 && null !== cI && cI > BI && null !== HI && void 0 !== HI && HI.levels.includes(cI) ? cI : null, zI = null === pI ? 0 : pI - BI, dI = null !== (XI = null === KI || void 0 === KI ? void 0 : KI.active) && void 0 !== XI ? XI : [], CI = (0, Se.jsx)(nT, {
        games: aI,
        joinable: lT(hI + zI, dI)
      }, "games");
      return (0, Se.jsxs)(Se.Fragment, {
        children: [(0, Se.jsxs)(FT, {
          burstFrom: uI,
          cluster: (0, Se.jsx)(UT, {
            count: null !== pI && void 0 !== pI ? pI : Math.max(BI, 1),
            lit: hI + zI
          }, `${BI}/${hI}/${pI}`),
          children: [null !== pI && (0, Re.J)(pI), null === pI && null !== KI && BI > 0 && (0, Se.jsx)(CT.d, {
            mine: KI,
            amountClassName: "StoreMemberCoresFree"
          }), 0 === BI && fI && TI("creatorPurchase:awaitingCores")]
        }), yI && CI, (0, Se.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [null !== HI && (0, Se.jsx)(dT.c, {
            upgrading: HI,
            quiet: yI,
            Xv: {
              cores: cI,
              set: JI
            }
          }), (0, Se.jsx)(Ie.g, {
            className: "StoreMemberCoresMine",
            to: wA.e,
            analyticsClick: {
              id: "store.member_cores",
              value: "mine"
            },
            onClick: vI.e,
            children: TI("memberCores:title")
          })]
        }), !yI && CI]
      })
    }
    const MT = (0, AI.memo)((function(II) {
      var LI, eI, XI, KI;
      let {
        offer: SI,
        onNoneSold: fI
      } = II;
      const {
        t: uI
      } = (0, GI.C)(), yI = (0, AI.useRef)(null);
      (0, AT.e)(yI);
      const {
        data: TI,
        failed: HI
      } = (0, pA.h)(), vI = function(II) {
        const [LI, eI] = (0, AI.useState)(null), XI = (0, AI.useRef)(null);
        return (0, AI.useEffect)((() => {
          null === II ? eI(null) : null !== XI.current && II > XI.current && eI(performance.now()), XI.current = II
        }), [II]), LI
      }(null === TI ? null : TI.ownedCores), cI = (0, qe.g)(zA.l, !0), {
        userContext: JI
      } = (0, aI.d)(), BI = (0, AI.useRef)(JI.whamm);
      BI.current = JI.whamm;
      const [hI, pI] = (0, AI.useState)(void 0), zI = hI === JI.whamm;
      (0, pT.d)({
        waiting: zI,
        store: pA.e,
        data: TI,
        arrived: II => {
          var LI;
          return (null !== (LI = null === II || void 0 === II ? void 0 : II.ownedCores) && void 0 !== LI ? LI : 0) > 0
        },
        onArrived: () => {
          pI(void 0)
        },
        onGaveUp: () => {
          pI(void 0)
        }
      });
      const dI = (null !== (LI = null === TI || void 0 === TI ? void 0 : TI.ownedCores) && void 0 !== LI ? LI : 0) > 0 || null !== cI.subscription || zI,
        CI = SI.games.some(lT(null !== (eI = null === TI || void 0 === TI ? void 0 : TI.freeCores) && void 0 !== eI ? eI : 0, null !== (XI = null === TI || void 0 === TI ? void 0 : TI.active) && void 0 !== XI ? XI : []));
      return (0, Se.jsxs)(TA.b, {
        ref: yI,
        level: 3,
        size: "medium",
        surface: "content",
        className: uA()("StoreTile StoreMemberCoresTile", {
          StoreMemberCoresJoinFirst: CI
        }),
        "data-store-item": "memberCores",
        children: [(0, Se.jsxs)("ol", {
          className: "StoreMemberCoresSteps",
          children: [(0, Se.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, Se.jsx)(Le.d, {
              name: "gamepad"
            }), uI("memberCores:stepJoin")]
          }), (0, Se.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, Se.jsx)(Le.d, {
              name: "star"
            }), uI("memberCores:stepPerks")]
          })]
        }), !dI && (0, Se.jsx)(DT, {
          offer: SI,
          active: null !== (KI = null === TI || void 0 === TI ? void 0 : TI.active) && void 0 !== KI ? KI : [],
          waiting: !cI.loaded && !cI.loadFailed || null === TI && !HI,
          onSubscribed: () => {
            pI(BI.current), cI.reload()
          },
          onNoneSold: fI
        }), dI && (0, Se.jsx)(OT, {
          games: SI.games,
          mine: TI,
          subscription: cI,
          awaitingCores: zI,
          arrivedAt: vI,
          canJoin: CI
        })]
      })
    }));
    var NT = eI(39284),
      ZT = eI(4065),
      jT = eI(39292),
      QT = eI(4042),
      iT = eI(4052);

    function VT() {
      (0, iT.g)(), OA()
    }

    function ET() {
      const {
        t: II
      } = (0, GI.C)();
      return (0, Se.jsxs)(TA.b, {
        level: 3,
        className: "GiftCardStoreTile",
        children: [(0, Se.jsxs)("div", {
          className: "GiftCardStoreTileCard",
          "aria-hidden": !0,
          children: [(0, Se.jsx)("img", {
            className: "GiftCardStoreTileCardArt",
            src: jT.e,
            alt: "",
            draggable: !1
          }), (0, Se.jsx)(Le.d, {
            name: "gift",
            className: "GiftCardStoreTileBow"
          })]
        }), (0, Se.jsx)("div", {
          className: "GiftCardStoreTileText",
          children: II("giftCard:subline")
        }), (0, Se.jsxs)("div", {
          className: "GiftCardStoreTileButtons",
          children: [(0, Se.jsxs)(Ie.k, {
            className: "GiftCardStoreTileBuy",
            onClick: QT.e,
            ariaLabel: II("giftCard:storeTileBuyLabel"),
            children: [II("general:buy"), " ", (0, Se.jsx)(Le.d, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, Se.jsx)(Ie.W, {
            className: "GiftCardStoreTileRedeem",
            onClick: VT,
            children: II("giftCardRedeem:redeem")
          })]
        })]
      })
    }
    var xT = eI(3145);

    function YT() {
      const {
        t: II
      } = (0, GI.C)(), LI = (0, sA.i)(), [eI, XI] = (0, AI.useState)(!1), aI = (0, AI.useCallback)((() => {
        XI(!0)
      }), []);
      return null === LI || eI ? null : (0, Se.jsxs)(Se.Fragment, {
        children: [(0, Se.jsx)(NT.d, {
          title: II("memberCores:planName")
        }), (0, Se.jsx)(MT, {
          offer: LI,
          onNoneSold: aI
        })]
      })
    }

    function rT(II) {
      let {
        mountAtOnce: LI,
        children: eI
      } = II;
      const XI = (0, AI.useRef)(null),
        [aI, KI] = (0, AI.useState)(LI),
        SI = (0, mu.c)();
      return (0, AI.useLayoutEffect)((() => {
        const II = XI.current;
        II && II.getBoundingClientRect().top < II.parentElement.getBoundingClientRect().bottom && KI(!0)
      }), []), aI || SI ? (0, Se.jsx)(Se.Fragment, {
        children: eI
      }) : (0, Se.jsx)("div", {
        ref: XI
      })
    }

    function RT(II) {
      const [LI, eI] = (0, AI.useState)(null), [XI, aI] = (0, AI.useState)(II.hidden);
      XI !== II.hidden && (aI(II.hidden), II.hidden || eI(null));
      const KI = (0, mu.c)(),
        SI = (0, AI.useRef)(!1);
      return (KI || II.mountAtOnce || II.hidden) && (SI.current = !0), SI.current ? (0, Se.jsx)(ty.Provider, {
        value: II.hidden,
        children: (0, Se.jsx)(PT, {
          ...II,
          livePack: LI,
          setLivePack: eI
        })
      }) : (0, Se.jsx)(tT, {
        layout: II.layout,
        portrait: II.portrait,
        bundlesShown: null === II.bundleGift || !(0, fI.isMobileApp)(),
        dailyDrop: !!II.dailyDropTile,
        dealBanner: II.dealBanner ? II.dealPackCount : 0
      })
    }

    function qT(II) {
      let {
        count: LI,
        className: eI
      } = II;
      return (0, Se.jsx)(Se.Fragment, {
        children: Array.from({
          length: LI
        }, ((II, LI) => (0, Se.jsx)("div", {
          className: uA()("StoreSkeletonBlock", eI)
        }, LI)))
      })
    }

    function tT(II) {
      let {
        layout: LI,
        portrait: eI,
        bundlesShown: AI,
        dailyDrop: XI,
        dealBanner: aI
      } = II;
      const {
        t: KI
      } = (0, GI.C)(), {
        packTiles: SI,
        featuredTiles: fI,
        otherCharacterTiles: uI,
        featuredBand: yI,
        rankHalf: TI
      } = gT(LI, eI), HI = AI ? (0, xT.c)().length : 0, vI = null !== LI.superRank && (0, Se.jsx)("div", {
        className: uA()("StoreSkeletonBlock StoreSkeletonRank", {
          StoreSkeletonHyperRank: "hyper" === (0, se.n)(Date.now()).look,
          StoreSkeletonRankHalf: TI
        })
      }), cI = (0, Se.jsx)(qT, {
        count: aI > 0 ? 1 : 0,
        className: uA()("StoreSkeletonDeal", {
          StoreSkeletonDealTwo: aI > 1
        })
      }), JI = (0, Se.jsx)(qT, {
        count: HI,
        className: "StoreSkeletonBundle"
      });
      return (0, Se.jsxs)(Se.Fragment, {
        children: [(HI > 0 || XI || aI > 0) && (0, Se.jsxs)("div", {
          className: "PremiumCurrencyBundles StoreSuperGems",
          "aria-busy": "true",
          children: [!XI && cI, (HI > 0 || XI) && (0, Se.jsxs)("div", {
            className: uA()("PremiumCurrencyBundleGrid", {
              PremiumCurrencyBundleGridTileOnly: 0 === HI
            }),
            children: [XI && (0, Se.jsx)(qT, {
              count: 1,
              className: "StoreSkeletonBundle"
            }), XI && aI > 0 && (0, Se.jsx)("div", {
              className: "PremiumCurrencyBundleGridAfterTile",
              children: cI
            }), HI > 0 && (0, Se.jsx)("div", {
              className: "PremiumCurrencyBundleGridBundles",
              children: JI
            })]
          })]
        }), vI && !TI && (0, Se.jsxs)(Se.Fragment, {
          children: [(0, Se.jsx)(NT.d, {
            title: KI("store:rank")
          }), vI]
        }), yI && (0, Se.jsxs)(Se.Fragment, {
          children: [(0, Se.jsx)(NT.d, {
            title: KI("store:featured")
          }), (0, Se.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, Se.jsxs)("div", {
              className: uA()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: TI
              }),
              style: {
                "--featuredCount": fI.length
              },
              children: [TI && vI, (0, Se.jsx)("div", {
                className: "StoreCharacterGrid",
                children: (0, Se.jsx)(qT, {
                  count: fI.length,
                  className: "StoreSkeletonCard"
                })
              })]
            })
          })]
        }), SI.length > 0 && (0, Se.jsxs)(Se.Fragment, {
          children: [(0, Se.jsx)(NT.d, {
            title: KI("store:bundles")
          }), (0, Se.jsx)("div", {
            className: "StorePackGrid",
            children: (0, Se.jsx)(qT, {
              count: SI.length,
              className: "StoreSkeletonCard"
            })
          })]
        }), (0, Se.jsx)(NT.d, {
          title: KI("store:characters")
        }), (0, Se.jsx)("div", {
          className: "StoreCharacterGrid",
          children: (0, Se.jsx)(qT, {
            count: uI.length,
            className: "StoreSkeletonCard"
          })
        })]
      })
    }

    function gT(II, LI) {
      const eI = II.packs.filter((II => void 0 === (0, Ty.f)(II.pack) && !(0, Ty.k)(II.pack))),
        AI = II.packs.filter((II => void 0 !== (0, Ty.f)(II.pack))),
        XI = II.packs.filter((II => (0, Ty.k)(II.pack))),
        {
          featured: aI,
          rest: KI
        } = hT ? function(II, LI) {
          const eI = new Map(II.map((II => [II.pack, II]))),
            AI = II => II.flatMap((II => {
              const LI = eI.get(II);
              return LI ? [LI] : []
            })),
            XI = AI(vT),
            aI = LI ? XI.slice(0, XI.length - XI.length % 2) : XI,
            KI = new Set([...vT, ...cT]),
            SI = II.filter((II => !KI.has(II.pack)));
          return {
            featured: aI,
            rest: [...XI.slice(aI.length), ...AI(cT), ...SI]
          }
        }(AI, LI) : {
          featured: [],
          rest: AI
        },
        SI = aI.length > 0;
      return {
        packTiles: eI,
        itemTiles: XI,
        featuredTiles: aI,
        otherCharacterTiles: KI,
        featuredBand: SI,
        rankHalf: SI && null !== II.superRank && "hyper" === (0, se.n)(Date.now()).look
      }
    }
    const PT = (0, AI.memo)(bT, ((II, LI) => LI.hidden));

    function bT(II) {
      let {
        layout: LI,
        livePack: eI,
        setLivePack: XI,
        mountAtOnce: aI,
        bundleGift: KI,
        superRankTotalDays: SI,
        busy: fI,
        highlightItem: uI,
        onOpen: yI,
        onAct: TI,
        onNeedRecipient: HI,
        dailyDropTile: vI,
        dealBanner: cI,
        rankWearer: JI,
        portrait: BI,
        memberCoresShown: hI
      } = II;
      const {
        t: pI
      } = (0, GI.C)(), zI = (0, ZT.l)(), {
        packTiles: dI,
        itemTiles: CI,
        featuredTiles: wI,
        otherCharacterTiles: mI,
        featuredBand: UI,
        rankHalf: sI
      } = gT(LI, BI);
      (0, AI.useEffect)((() => {
        !BT && (0, JT.j)("store_featured_v1") && (0, JT.l)("store_featured_v1")
      }), []);
      const WI = null === eI,
        FI = null !== LI.superRank && (0, Se.jsx)(oy, {
          state: LI.superRank.state,
          urgent: LI.superRank.urgent,
          daysLeft: LI.superRankDaysLeft,
          totalDays: SI,
          recipientHasSuperRank: LI.recipientHasSuperRank,
          wearer: JI,
          live: WI,
          portrait: BI,
          half: sI,
          busy: fI,
          highlight: "superRank" === uI,
          onOpen: () => {
            yI("superRank")
          },
          onAct: () => {
            TI("superRank")
          },
          onNeedRecipient: HI
        });
      return (0, Se.jsxs)(Se.Fragment, {
        children: [(0, Se.jsx)(Ny.c, {
          className: "StoreSuperGems",
          gift: KI,
          highlightSku: uI,
          leadingTile: vI,
          afterLeadingTile: cI
        }), FI && !sI && (0, Se.jsxs)(Se.Fragment, {
          children: [(0, Se.jsx)(NT.d, {
            title: pI("store:rank")
          }), FI]
        }), UI && (0, Se.jsxs)(Se.Fragment, {
          children: [(0, Se.jsx)(NT.d, {
            title: pI("store:featured")
          }), (0, Se.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, Se.jsxs)("div", {
              className: uA()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: sI
              }),
              style: {
                "--featuredCount": wI.length
              },
              children: [sI && FI, (0, Se.jsx)(HT, {
                tiles: wI,
                busy: fI,
                highlightItem: uI,
                onOpen: yI,
                onAct: TI,
                onNeedRecipient: HI,
                livePack: eI,
                setLivePack: XI
              })]
            })
          })]
        }), (0, Se.jsxs)(rT, {
          mountAtOnce: aI,
          children: [dI.length > 0 && (0, Se.jsxs)(Se.Fragment, {
            children: [(0, Se.jsx)(NT.d, {
              title: pI("store:bundles")
            }), (0, Se.jsx)("div", {
              className: "StorePackGrid",
              children: dI.map((II => (0, Se.jsx)(My.d, {
                pack: II.pack,
                state: II.state,
                busy: fI,
                onOpen: () => {
                  yI(II.pack)
                },
                onAct: () => {
                  TI(II.pack)
                },
                onNeedRecipient: HI
              }, II.pack)))
            })]
          }), (0, Se.jsxs)(rT, {
            mountAtOnce: aI,
            children: [(0, Se.jsx)(NT.d, {
              title: pI("store:characters")
            }), (0, Se.jsx)(HT, {
              tiles: mI,
              busy: fI,
              highlightItem: uI,
              onOpen: yI,
              onAct: TI,
              onNeedRecipient: HI,
              livePack: eI,
              setLivePack: XI
            }), CI.length > 0 && (0, Se.jsxs)(Se.Fragment, {
              children: [(0, Se.jsx)(NT.d, {
                title: pI("store:premiumItems")
              }), (0, Se.jsx)(HT, {
                tiles: CI,
                busy: fI,
                highlightItem: uI,
                onOpen: yI,
                onAct: TI,
                onNeedRecipient: HI,
                livePack: eI,
                setLivePack: XI
              })]
            }), zI && (0, Se.jsxs)(Se.Fragment, {
              children: [(0, Se.jsx)(NT.d, {
                title: pI("giftCard:storeTileTitle")
              }), (0, Se.jsx)(ET, {})]
            }), hI && (0, Se.jsx)(YT, {})]
          })]
        })]
      })
    }
    var kT = eI(38806),
      oT = eI(4046);

    function IH(II) {
      let {
        giftName: LI,
        onChooseRecipient: eI
      } = II;
      const {
        t: AI
      } = (0, GI.C)();
      return LI ? (0, Se.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: AI("store:giftFor", {
          name: LI
        }),
        children: [py.d, " ", AI("store:giftFor", {
          name: LI
        })]
      }) : (0, Se.jsxs)("div", {
        ...(0, Ie.fb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: eI,
        children: [py.d, " ", AI("store:chooseRecipient")]
      })
    }

    function LH(II) {
      return (0, We.c)(Date.now()) ? (0, Se.jsx)(AH, {
        ...II
      }) : (0, Se.jsx)(eH, {
        ...II
      })
    }

    function eH(II) {
      let {
        state: LI,
        wearer: eI,
        mode: AI,
        giftName: XI,
        busy: aI,
        highlight: KI,
        purchaseError: SI,
        onBack: fI,
        onChooseRecipient: uI,
        onAct: yI
      } = II;
      const {
        t: TI
      } = (0, GI.C)(), HI = KA("gift" !== AI);
      return (0, Se.jsx)(qy, {
        tierId: Ue.q.id,
        wearer: eI,
        onBack: fI,
        recipient: "gift" === AI && (0, Se.jsx)(IH, {
          giftName: XI,
          onChooseRecipient: uI
        }),
        cta: (0, Se.jsx)(My.g, {
          state: LI,
          item: "superRank",
          price: (0, se.q)(Date.now()).price,
          busy: aI,
          highlight: KI,
          onAct: yI,
          onNeedRecipient: uI
        }),
        afterCta: (0, Se.jsxs)(Se.Fragment, {
          children: [HI && (0, Se.jsx)("span", {
            className: "StoreTileNote",
            children: HI.text
          }), (null === HI || void 0 === HI ? void 0 : HI.manageUrl) && (0, Se.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: HI.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: II => {
              (0, oT.e)(II, HI.manageUrl)
            },
            children: TI("payments:manageSubscription")
          }), SI && (0, Se.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: TI(SI)
          })]
        })
      })
    }

    function AH(II) {
      let {
        state: LI,
        daysLeft: eI,
        wearer: XI,
        mode: aI,
        giftName: KI,
        busy: SI,
        highlight: fI,
        purchaseError: uI,
        onBack: yI,
        onChooseRecipient: TI,
        onAct: HI
      } = II;
      const {
        t: vI
      } = (0, GI.C)(), cI = Date.now(), JI = "gift" !== aI, BI = JI && "subscribed" === LI, hI = JI && !BI && "pending" !== LI && (0, oe.subscriptionsSold)(), [pI, zI] = (0, AI.useState)(!0);
      return (0, Se.jsx)(qy, {
        tierId: Ue.e.id,
        wearer: XI,
        onBack: yI,
        recipient: !JI && (0, Se.jsx)(IH, {
          giftName: KI,
          onChooseRecipient: TI
        }),
        cta: (0, Se.jsxs)(Se.Fragment, {
          children: ["recharge" === LI && eI > 0 && (0, Se.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: by(vI, eI)
          }), hI && (0, Se.jsx)(fA.c, {
            onOfferedChange: zI,
            prefetch: !0
          }), JI && (0, Se.jsx)(ge, {}), !BI && (0, Zy.f)(Ue.e.id, cI) && (0, Se.jsx)(My.g, {
            state: LI,
            item: "superRank",
            price: (0, se.q)(cI).price,
            busy: SI,
            highlight: fI,
            quiet: hI && pI,
            onAct: HI,
            onNeedRecipient: TI
          })]
        }),
        afterCta: uI && (0, Se.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: vI(uI)
        })
      })
    }
    var XH = eI(4800);
    var aH = eI(4507);

    function KH(II) {
      let {
        state: LI,
        view: eI,
        claiming: XI,
        onOpen: aI
      } = II;
      const {
        t: KI
      } = (0, GI.C)(), SI = (0, AI.useRef)(null), fI = "ready" === eI.kind;
      return (0, AT.e)(SI, fI), (0, Se.jsxs)(TA.b, {
        level: 3,
        ref: SI,
        className: uA()("DailyDropTile", {
          DailyDropTileReady: fI
        }),
        children: [fI && (0, Se.jsx)(fS.e, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, Se.jsx)("div", {
          className: "DailyDropTileTitle",
          children: KI("dailyDrop:name")
        }), (0, Se.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, Se.jsx)(aH.c, {
            className: "DailyDropTileBlock"
          }), (0, Se.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, Se.jsx)("span", {
              children: KI("dailyDrop:basicItems")
            }), " ", (0, Se.jsx)("span", {
              children: KI("dailyDrop:collected", {
                count: LI.collected.length,
                total: LI.total
              })
            })]
          })]
        }), "ready" === eI.kind && (0, Se.jsx)(Ie.k, {
          className: "DailyDropTileOpen",
          onClick: aI,
          loading: XI,
          children: KI("dailyDrop:open")
        }), "waiting" === eI.kind && (0, Se.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: KI("dailyDrop:nextIn", {
            count: eI.hours
          })
        })]
      })
    }
    var SH = eI(3200);
    const fH = Math.PI / 180;

    function GH(II) {
      return II / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function uH(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const AI = (II / (2 * Math.PI / eI) % eI + eI) % eI;
      let XI = null,
        aI = 1 / 0;
      for (let KI = 0; KI < eI; KI++) {
        if (!LI[KI]) continue;
        const II = Math.abs(KI - AI),
          SI = Math.min(II, eI - II);
        SI < aI && (XI = KI, aI = SI)
      }
      return XI
    }

    function yH(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const AI = uH(II, LI, eI);
      if (null === AI) return II;
      const XI = GH(AI, eI) - II;
      return II + XI - 2 * Math.PI * Math.round(XI / (2 * Math.PI))
    }
    const TH = 32;

    function HH(II) {
      if (0 === II.width || 0 === II.height) return !0;
      const LI = document.createElement("canvas");
      LI.width = TH, LI.height = TH;
      const eI = LI.getContext("2d", {
        willReadFrequently: !0
      });
      if (!eI) return !0;
      eI.drawImage(II, 0, 0, TH, TH);
      const {
        data: AI
      } = eI.getImageData(0, 0, TH, TH);
      for (let XI = 3; XI < AI.length; XI += 4)
        if (AI[XI] > 0) return !1;
      return !0
    }

    function vH(II) {
      II.width = 0, II.height = 0
    }

    function cH() {
      return "hidden" === document.visibilityState
    }
    async function JH(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (cH() ? new Promise((II => {
          const LI = () => {
            cH() || (document.removeEventListener("visibilitychange", LI), II())
          };
          document.addEventListener("visibilitychange", LI)
        })) : Promise.resolve());
        const eI = Math.min(LI(), 1e3);
        if (eI <= 0) return null;
        const AI = await II.captureFrame(eI);
        if (null !== AI || !cH()) return null !== AI && HH(AI) ? (vH(AI), null) : AI
      }
    }
    async function BH(II, LI) {
      const eI = performance.now();
      let AI = 0,
        XI = cH() ? eI : null;
      const aI = () => {
          cH() ? XI ??= performance.now() : null !== XI && (AI += performance.now() - XI, XI = null)
        },
        KI = () => {
          const II = performance.now();
          return 3e3 - (II - eI - AI - (null === XI ? 0 : II - XI))
        };
      document.addEventListener("visibilitychange", aI);
      try {
        let eI = await JH(II);
        for (; null === eI && LI() && KI() > 0;) eI = await JH(II, KI);
        return eI
      } finally {
        document.removeEventListener("visibilitychange", aI)
      }
    }

    function hH(II) {
      let {
        cosmetics: LI
      } = II;
      return (0, Se.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, Se.jsx)(wu.c, {
          cosmetics: LI
        })
      })
    }

    function pH(II) {
      let {
        worn: LI,
        rI: eI,
        RI: XI,
        prompting: aI,
        className: KI
      } = II;
      const {
        t: SI
      } = (0, GI.C)(), fI = (0, AI.useRef)(null), [uI, yI] = (0, AI.useState)(null), [TI, HI] = (0, AI.useState)(!1), vI = (0, AI.useMemo)((() => ({
        ...LI,
        [eI]: XI
      })), [LI, eI, XI]), cI = (0, AI.useRef)([]), JI = (0, AI.useRef)(null), BI = (0, AI.useRef)(0), hI = (0, AI.useRef)(null), pI = (0, AI.useRef)(!0), zI = (0, AI.useCallback)((() => {
        const II = JI.current,
          LI = cI.current,
          eI = uH(BI.current, LI),
          AI = null === eI ? null : LI[eI],
          XI = null === II || void 0 === II ? void 0 : II.getContext("2d");
        II && AI && XI && (II.width === AI.width && II.height === AI.height || (II.width = AI.width, II.height = AI.height), XI.clearRect(0, 0, II.width, II.height), XI.drawImage(AI, 0, 0))
      }), []);
      async function dI(II, LI) {
        const eI = performance.now(),
          AI = () => fI.current === II;
        let XI = 0;
        for (const aI of function() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const LI = [],
              eI = new Set;
            for (let AI = II / 2; AI >= 1 && Number.isInteger(AI); AI /= 2)
              for (let XI = 0; XI < II; XI += AI) eI.has(XI) || (eI.add(XI), LI.push(XI));
            for (let AI = 0; AI < II; AI++) eI.has(AI) || LI.push(AI);
            return LI
          }()) {
          if (!AI()) break;
          II.turnCamera(GH(aI));
          const eI = 0 === aI ? await BH(LI, AI) : await JH(LI);
          if (!AI()) {
            null !== eI && vH(eI);
            break
          }
          if (null !== eI) cI.current[aI] = eI, XI++, 0 === aI && yI("stills");
          else if (0 === aI) break
        }
        XI > 0 && console.info(`Lucky Skin Block's Before: ${XI} stills in ${Math.round(performance.now()-eI)} ms`)
      }

      function CI(II) {
        var LI, eI;
        (null === (LI = hI.current) || void 0 === LI ? void 0 : LI.pointerId) === II.pointerId && (hI.current = null, pI.current || (BI.current = yH(BI.current, cI.current), zI(), null === (eI = fI.current) || void 0 === eI || eI.turnCamera(BI.current)))
      }(0, AI.useEffect)((() => {
        "stills" === uI && zI()
      }), [uI, zI]), (0, AI.useEffect)((() => () => {
        for (const II of cI.current) II && vH(II);
        cI.current = []
      }), []);
      const wI = aI,
        mI = wI ? {
          onPointerDown: II => {
            null === hI.current && (II.currentTarget.setPointerCapture(II.pointerId), hI.current = {
              pointerId: II.pointerId,
              startX: II.clientX,
              startTurn: BI.current
            })
          },
          onPointerMove: II => {
            const LI = hI.current;
            var eI;
            null !== LI && LI.pointerId === II.pointerId && (BI.current = LI.startTurn - (II.clientX - LI.startX) * fH, zI(), pI.current || null === (eI = fI.current) || void 0 === eI || eI.turnCamera(BI.current))
          },
          onPointerUp: CI,
          onPointerCancel: CI
        } : {};
      return (0, Se.jsxs)("div", {
        className: uA()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: wI
        }, KI),
        children: [(0, Se.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, Se.jsxs)(TA.b, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...mI,
            children: ["stills" === uI && (0, Se.jsx)("canvas", {
              ref: JI,
              className: "DailyDropRevealBeforeStill"
            }), "head" === uI && (0, Se.jsx)(hH, {
              cosmetics: LI
            }), null === uI && (0, Se.jsx)(VK.f, {
              outfit: LI
            })]
          }), (0, Se.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: SI("dailyDrop:before")
          })]
        }), (0, Se.jsx)(Le.d, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, Se.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, Se.jsxs)(TA.b, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, Se.jsx)("div", {
              className: uA()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: TI
              }),
              children: (0, Se.jsx)(du.c, {
                ref: fI,
                loadingCover: !1,
                onReady: () => {
                  var II, eI;
                  null === (II = fI.current) || void 0 === II || II.resetCamera(), null === (eI = fI.current) || void 0 === eI || eI.setAllCosmetics(LI)
                },
                onDrawn: () => {
                  requestAnimationFrame((() => {
                    !async function() {
                      const II = fI.current;
                      if (!II) return;
                      const LI = II.getDevTools();
                      try {
                        LI && await dI(II, LI)
                      } catch (aI) {
                        console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", aI)
                      } finally {
                        pI.current = !1
                      }
                      if (fI.current !== II) return;
                      cI.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, dX.q)("daily_drop.before_head", "no_front_still"), yI("head")), null === hI.current && (BI.current = yH(BI.current, cI.current)), II.turnCamera(BI.current), zI(), II.updateCosmetic(eI, XI);
                      const AI = new Promise((II => {
                        setTimeout(II, 1e4)
                      }));
                      await Promise.race([II.ensureReadyForCapture(eI), AI]).catch((II => {
                        console.error("Failed to draw the Lucky Skin Block's piece on the character preview", II)
                      })), fI.current === II && HI(!0)
                    }()
                  }))
                }
              })
            }), !TI && (0, Se.jsx)(VK.f, {
              outfit: vI
            }), (0, Se.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...mI
            })]
          }), (0, Se.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: SI("dailyDrop:after")
          })]
        })]
      })
    }
    const zH = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      dH = {
        opening: 900,
        shrinking: 700
      };

    function CH(II) {
      let {
        drop: LI,
        onClose: eI
      } = II;
      const {
        t: XI
      } = (0, GI.C)(), {
        userContext: KI
      } = (0, aI.d)(), {
        state: SI,
        view: fI
      } = (0, dX.v)(), [uI, yI] = (0, AI.useState)("closed"), [TI] = (0, AI.useState)((() => ({
        ...KI.getPlayerCosmetics()
      }))), [cI] = (0, AI.useState)((() => (0, dX.h)(LI, TI))), [JI, hI] = (0, AI.useState)(!1), [pI, zI] = (0, AI.useState)(!1), [dI] = (0, AI.useState)((() => null === SI ? Promise.resolve(null) : UX(SI))), [CI, wI] = (0, AI.useState)(null), UI = (0, VA.c)(), {
        gameState: sI
      } = (0, HI.n)(["gameState"]);
      async function WI() {
        const II = await dI;
        UI.current && (null === II ? (eI(), async function(II) {
          let LI = null;
          try {
            const eI = await mX();
            null === II || II.remindersOn || null !== mI.g.getItem(eI) || (LI = eI)
          } catch (AI) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", AI)
          }
          if (null === LI) return void await (0, CX.k)("dailyDrop");
          const eI = LI;
          await (0, CX.k)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              mI.g.setItem(eI, !0), WX(null)
            }
          })
        }(SI)) : ((0, CX.h)(), wI(II), yI("remind")))
      }

      function FI(II) {
        null !== CI && function(II, LI) {
          mI.g.setItem(II.askedKey, !0), (0, hX.i)(), (0, dX.q)("daily_drop.remind", LI ? "yes" : "no"), LI && WX(II.requester)
        }(CI, II), eI()
      }(0, AI.useEffect)((() => {
        (0, dX.q)("daily_drop.reveal_step", uI)
      }), [uI]), (0, AI.useEffect)((() => {
        const II = dH[uI];
        if (void 0 === II) return;
        const LI = setTimeout((() => {
          yI(zH[uI])
        }), II);
        return () => {
          clearTimeout(LI)
        }
      }), [uI]);
      const lI = XI(`dailyDrop:kind_${cI.rI}`),
        nI = SI && XI("dailyDrop:collected", {
          count: SI.collected.length,
          total: SI.total
        }),
        DI = "revealed" === uI || "shrinking" === uI,
        OI = "equip" !== uI && "remind" !== uI;
      return (0, Se.jsx)(bK.b, {
        className: "DailyDropRevealScreen",
        close: "remind" === uI ? () => {
          FI(!1)
        } : eI,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, Se.jsxs)(TA.b, {
          level: 3,
          size: "large",
          surface: "panel",
          className: uA()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === uI,
            DailyDropRevealShrinking: "shrinking" === uI,
            DailyDropRevealFiguresShown: "shrinking" === uI || "equip" === uI || "remind" === uI
          }),
          children: [(0, Se.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, Se.jsx)(pH, {
              className: "DailyDropRevealStageFigures",
              worn: TI,
              rI: cI.rI,
              RI: cI.RI,
              prompting: !OI
            }), ("closed" === uI || "opening" === uI) && (0, Se.jsx)(aH.c, {
              className: "DailyDropRevealBlock",
              open: "opening" === uI
            }), DI && (0, Se.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, Se.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,SH.j)(cI.rI,cI.RI).previewTex}.png`,
                alt: lI,
                draggable: !1
              })
            })]
          }), OI && (0, Se.jsxs)(Se.Fragment, {
            children: [(0, Se.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, Se.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: DI ? lI : XI("dailyDrop:name")
              }), "closed" === uI && (0, Se.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: XI("dailyDrop:tapToOpen")
              }), "revealed" === uI && (0, Se.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: XI("dailyDrop:tapToContinue")
              })]
            }), (0, Se.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": XI("closed" === uI ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                yI(zH[uI])
              }
            })]
          }), "equip" === uI && (0, Se.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, Se.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: lI
            }), (0, Se.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: XI("dailyDrop:equipQuestion")
            }), (0, Se.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, Se.jsx)(Ie.f, {
                className: "DailyDropRevealButton",
                disabled: JI,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, dX.q)("daily_drop.not_now", LI), WI()
                },
                children: XI("dailyDrop:notNow")
              }), (0, Se.jsx)(Ie.f, {
                className: "DailyDropRevealButton",
                loading: JI,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, dX.q)("daily_drop.equip", LI), hI(!0), zI(!1);
                    try {
                      await (0, dX.f)(KI, cI.rI, cI.RI)
                    } catch (II) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", II), hI(!1), void zI(!0)
                    }
                    await WI()
                  }()
                },
                children: XI("dailyDrop:equip")
              })]
            }), pI && (0, Se.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: XI("dailyDrop:equipFailed")
            }), !(0, HI.i)(sI) && (0, Se.jsxs)(lA.b, {
              disabled: JI,
              onClick: () => {
                var II;
                (0, dX.q)("daily_drop.customise", LI), II = cI.rI, (0, rK.c)(), QX.i.zy(tK, II), vI.h.openPage(BI.r.CUSTOMISATION), eI()
              },
              children: [XI("dailyDrop:customise"), " ", (0, Se.jsx)(Le.d, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), nI && (0, Se.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [nI, "waiting" === (null === fI || void 0 === fI ? void 0 : fI.kind) && ` \xb7 ${XI("dailyDrop:nextInInline",{count:fI.hours})}`]
            })]
          }), "remind" === uI && (0, Se.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, Se.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: XI("dailyDrop:remindTitle")
            }), (0, Se.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: XI("dailyDrop:remindSubtitle")
            }), (0, Se.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, Se.jsx)(Ie.f, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  FI(!1)
                },
                children: XI("dailyDrop:remindNo")
              }), (0, Se.jsx)(Ie.k, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  FI(!0)
                },
                children: XI("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function wH() {
      return (0, ie.c)(DL._, null !== vL.appBridge.appHello && null === (0, oe.appHelloStore)())
    }

    function mH() {
      const {
        t: II
      } = (0, GI.C)();
      return wH() ? (0, Se.jsx)("div", {
        className: "StoreAppUpdateLine SmallTextLight",
        children: II("dailyDrop:updateAppToBuy")
      }) : null
    }

    function UH(II, LI) {
      const {
        t: eI
      } = (0, GI.C)(), XI = function(II, LI) {
        const {
          state: eI,
          view: XI
        } = (0, dX.v)(), [aI, KI] = (0, AI.useState)(!1), [SI, fI] = (0, AI.useState)(!1), [GI, uI] = (0, AI.useState)(null), yI = (0, AI.useRef)(null), TI = (0, AI.useRef)(!1), HI = LI && "ready" === (null === XI || void 0 === XI ? void 0 : XI.kind);
        (0, AI.useEffect)((() => {
          II ? HI && !TI.current && (TI.current = !0, (0, dX.q)("daily_drop.shown", "tile")) : TI.current = !1
        }), [II, HI]), (0, AI.useEffect)((() => {
          II || (pI(), fI(!1))
        }), [II]);
        const cI = II && null === GI && !(0, dX.p)(XI);
        (0, AI.useEffect)((() => {
          cI && vI.h.openPage(BI.r.CUSTOMISATION)
        }), [cI]);
        const JI = (0, AI.useRef)(!1),
          hI = (0, AI.useRef)(II);

        function pI() {
          null !== yI.current && (yI.current = null, uI(null))
        }
        return hI.current = II, {
          state: eI,
          view: XI,
          claiming: aI,
          claimFailed: SI,
          reveal: GI,
          open: async function() {
            if (!JI.current) {
              JI.current = !0, KI(!0), fI(!1);
              try {
                const {
                  state: II,
                  drop: LI
                } = await (0, dX.d)();
                if (null === II || null === LI) return;
                if (!hI.current) return;
                (0, dX.q)("daily_drop.open", LI), yI.current = {
                  state: II,
                  drop: LI
                }, uI(yI.current)
              } catch (II) {
                console.error("Failed to claim the Lucky Skin Block", II), hI.current && fI(!0)
              } finally {
                JI.current = !1, KI(!1)
              }
            }
          },
          closeReveal: pI
        }
      }(II, LI);
      return {
        shown: (0, dX.p)(XI.view) || null !== XI.reveal,
        tile: XI.state && XI.view && (0, Se.jsx)(KH, {
          state: XI.state,
          view: XI.view,
          claiming: XI.claiming,
          onOpen: XI.open
        }),
        claimFailed: XI.claimFailed && (0, Se.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: eI("dailyDrop:claimFailed")
        }),
        reveal: XI.reveal && (0, Se.jsx)(CH, {
          drop: XI.reveal.drop,
          onClose: XI.closeReveal
        })
      }
    }

    function sH(II) {
      let {
        show: LI
      } = II;
      const eI = UH(LI, LI);
      return (0, be.G)(LI && eI.shown, (0, be.I)(), (II => {
        (0, dX.q)("daily_drop.store_only_open", II)
      })), LI && eI.shown ? (0, Se.jsx)(oL.b, {
        className: "Store",
        children: (0, Se.jsxs)("div", {
          className: "StoreScroller StoreDailyDropOnly",
          children: [eI.claimFailed, eI.tile && (0, Se.jsxs)("div", {
            className: "StoreDailyDropOnlyTile",
            children: [eI.tile, (0, Se.jsx)(mH, {})]
          }), eI.reveal]
        })
      }) : null
    }
    var WH = eI(2031),
      FH = eI(5314),
      lH = eI(6636),
      nH = eI(1559);

    function DH(II) {
      let {
        close: LI
      } = II;
      const {
        t: eI
      } = (0, GI.C)(), [XI, aI] = (0, AI.useState)(!1), KI = (SI = window.location.origin, fI = eI("giftCard:heading"), {
        link: `${SI}${WH.e}`,
        text: fI
      });
      var SI, fI;
      return (0, Se.jsxs)("div", {
        className: "GiftCardExitPrompt",
        children: [(0, Se.jsx)(nH.c, {
          children: eI("giftCardExitPrompt:title")
        }), (0, Se.jsx)("div", {
          className: "GiftCardExitPromptText",
          children: eI("giftCardExitPrompt:text")
        }), (0, Se.jsxs)("div", {
          className: "GiftCardExitPromptActions",
          children: [(0, Se.jsxs)(Ie.k, {
            className: "GiftCardExitPromptView",
            padDefaultFocus: !0,
            onClick: () => {
              (0, QT.e)(), LI()
            },
            children: [eI("giftCardExitPrompt:view"), " ", (0, Se.jsx)(Le.d, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, Se.jsx)(FH.b, {
            getLink: () => KI.link,
            shareText: KI.text,
            label: II => II ? (0, Se.jsxs)(Se.Fragment, {
              children: [(0, Se.jsx)(Le.d, {
                name: "up-from-bracket"
              }), " ", eI("giftCardExitPrompt:share")]
            }) : (0, Se.jsxs)(Se.Fragment, {
              children: [(0, Se.jsx)(Le.d, {
                name: "copy"
              }), " ", eI("giftCardExitPrompt:copyLink")]
            })
          })]
        }), (0, Se.jsxs)("label", {
          className: "GiftCardExitPromptNever SmallTextLight",
          children: [(0, Se.jsx)(lH.e, {
            checked: XI,
            onChange: II => {
              var LI;
              LI = II.target.checked, aI(LI), (0, iT.o)(LI)
            }
          }), eI("giftCardExitPrompt:neverAgain")]
        }), (0, Se.jsx)(Ie.N, {
          className: "GiftCardExitPromptCancel",
          onClick: LI,
          children: eI("general:cancel")
        })]
      })
    }

    function OH(II) {
      const LI = (0, ZT.l)(),
        eI = (0, AI.useRef)(null);
      (0, AI.useEffect)((() => {
        if (II) return void(eI.current = (0, iT.f)());
        const AI = eI.current;
        if (null === AI) return;
        eI.current = null;
        const XI = () => {
            var II, LI;
            return "pause" === (null !== (II = null === (LI = (0, cI.D)(HI.e.get("menuStack"))) || void 0 === LI ? void 0 : LI.kind) && void 0 !== II ? II : "pause")
          },
          aI = () => (0, HI.i)(HI.e.get("gameState")),
          KI = (0, iT.q)(Date.now());
        (0, iT.b)({
          giftCardsInStore: LI,
          menuClosed: XI(),
          inGame: aI(),
          idleVisit: (0, iT.r)(AI) && "giftCardRedeem" !== (0, be.f)(),
          ...(0, iT.k)(),
          today: KI
        }) && function(II) {
          if (!(0, IT.g)(window.location.pathname)) return void II();
          let LI = 0;
          const eI = () => {
            LI++, (0, IT.g)(window.location.pathname) && LI < 60 ? requestAnimationFrame(eI) : ((0, IT.g)(window.location.pathname) && console.warn("Store: its URL stayed after it closed"), requestAnimationFrame(II))
          };
          requestAnimationFrame(eI)
        }((() => {
          XI() && !aI() && (0, iT.k)().lastShownDay !== KI && ((0, iT.p)(KI), De.NotificationProvider.showCustomPopup({
            body: II => (0, Se.jsx)(DH, {
              close: II
            }),
            disableExitButton: !0,
            unlockPointerKey: "GiftCardExitPrompt"
          }))
        }))
      }), [II])
    }
    var MH = eI(4518),
      NH = eI(4938),
      ZH = eI(39327),
      jH = eI(39336);

    function QH(II) {
      let {
        view: LI,
        highlight: eI,
        scrollSignal: XI,
        onScrolledIntoView: aI
      } = II;
      const {
        t: KI
      } = (0, GI.C)(), {
        purchaseUnderWay: SI,
        notice: fI,
        needsLogin: uI,
        buyPack: yI
      } = (0, jH.i)("banner");
      (0, MH.U)(LI.arm, "banner");
      const TI = (0, AI.useRef)(null);
      return (0, AI.useEffect)((() => {
        var II;
        XI > 0 && (null === (II = TI.current) || void 0 === II || II.scrollIntoView({
          block: "nearest"
        }), aI())
      }), [XI]), (0, Se.jsxs)(TA.b, {
        level: 3,
        size: "medium",
        ref: TI,
        className: "NewPlayerDealBanner",
        children: [(0, Se.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, Se.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: KI("newPlayerDeal:title")
          }), (0, Se.jsx)(ZH.e, {
            endsAt: LI.endsAt
          })]
        }), (0, Se.jsx)(ZH.h, {
          view: LI,
          needsLogin: uI,
          busy: SI,
          highlight: eI,
          onBuy: II => {
            yI(LI, II)
          }
        }), (0, Se.jsx)(NH.d, {
          notice: fI,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
    eI(39333);
    var iH = eI(4525);

    function VH(II) {
      let {
        wallet: LI,
        close: eI
      } = II;
      const {
        t: AI
      } = (0, GI.C)();
      return (0, Se.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, Se.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, Se.jsx)("span", {
            children: AI("newPlayerDeal:giftable")
          }), (0, Se.jsx)(UA.k, {
            amount: (0, Oe.getGiftableBalance)(LI)
          }), (0, Se.jsx)("span", {
            children: AI("newPlayerDeal:ungiftable")
          }), (0, Se.jsx)(UA.k, {
            amount: LI.ungiftable
          })]
        }), (0, Se.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: AI("newPlayerDeal:ungiftableWhy")
        }), (0, Se.jsx)(Ie.k, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: eI,
          children: AI("general:ok")
        })]
      })
    }

    function EH(II) {
      De.NotificationProvider.showCustomPopup({
        body: LI => (0, Se.jsx)(VH, {
          wallet: II,
          close: LI
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const xH = {
        kind: "board"
      },
      YH = {
        display: "none"
      };
    let rH = !1;
    (0, be.z)(kT.prefetchStoreOffers);
    const RH = (0, AI.memo)((function(II) {
      var LI, eI;
      let {
        show: XI
      } = II;
      const {
        t: KI
      } = (0, GI.C)(), {
        userContext: SI
      } = (0, aI.d)(), fI = (0, oe.usePurchasesAllowed)(), uI = SI !== KL.NULL_USER_CONTEXT, yI = (0, zy.m)(SI, XI), [TI, cI] = (0, yy.e)(), {
        pageTabs: JI
      } = (0, AI.useContext)(kL.h), {
        page: BI,
        urlMode: hI,
        goTo: pI
      } = (0, dy.h)(), zI = function(II) {
        return "superRank" === II.kind ? "superRank" : "pack" === II.kind ? II.pack : null
      }(BI), {
        gameState: dI
      } = (0, HI.n)(["gameState"]), CI = (0, vI.k)(), wI = "landingPage" === dI;
      sy(XI && CI && wI, "pack" === BI.kind), (0, Ye.j)(XI), OH(XI);
      const mI = (0, ZT.l)();
      (0, AI.useEffect)((() => {
        CI && (0, kT.prefetchStoreOffers)(wI)
      }), [CI, wI]), (0, AI.useEffect)((() => {
        CI && !XI && wI && (0, Wy.w)()
      }), [CI, XI, wI]);
      const [UI, sI] = (0, AI.useState)(0), WI = (0, AI.useRef)(0), [FI, lI] = (0, AI.useState)(null), [nI, DI] = (0, AI.useState)(null), [OI, MI] = (0, AI.useState)(null), [ZI, jI] = (0, AI.useState)(null), [QI, iI] = (0, AI.useState)(0), VI = (0, AI.useRef)(null), EI = (0, AI.useRef)(null), [xI, YI] = (0, AI.useState)(!1), rI = (0, AI.useRef)(null), RI = (0, AI.useRef)(null), qI = (0, AI.useRef)(null), tI = (0, AI.useRef)(null), gI = (0, AI.useRef)(!1), PI = (0, be.I)(), bI = (0, AI.useRef)(0);

      function kI() {
        sI((II => II + 1))
      }(0, AI.useEffect)((() => {
        if (XI) {
          if (rH = !0, (0, be.n)(), PI && PI.seq !== bI.current) {
            var II;
            bI.current = PI.seq, "loginResume" !== PI.source && (0, be.E)();
            const LI = (0, be.b)(PI);
            hI || pI(LI), jI(null !== (II = PI.highlight) && void 0 !== II ? II : null);
            const eI = "newPlayerDeal" === PI.source || "loginResume" === PI.source && void 0 !== PI.highlight && (0, MH.d)(SI).includes(PI.highlight);
            iI((II => eI ? II + 1 : 0)), DI(null), "gift" === PI.mode && PI.giftRecipientName ? yI.choose(PI.giftRecipientName, "prefilled") : yI.clear(), "gift" !== PI.mode || PI.giftRecipientName || kI()
          }
        } else iI(0)
      }), [XI, PI]), (0, be.G)(XI, PI, (II => {
        (0, NI.reportAnalyticsClick)({
          id: "store.open",
          value: II
        })
      }));
      const oI = (0, MH.R)(),
        IL = null !== ZI && null === oI && null === (0, MH.f)((0, MH.b)(SI)) && (0, MH.d)(SI).includes(ZI);
      (0, AI.useEffect)((() => {
        if (!ZI) return;
        const II = setTimeout((() => {
          jI(null)
        }), IL ? 15e3 : 4e3);
        return () => {
          clearTimeout(II)
        }
      }), [ZI, IL]), (0, AI.useLayoutEffect)((() => {
        if (!XI) return qI.current = null, void(tI.current = null);
        var II, LI;
        if (zI) return qI.current = zI, void(null === (II = EI.current) || void 0 === II || null === (LI = II.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === LI || LI.focus());
        const eI = VI.current;
        if (eI && qI.current) {
          const II = tI.current;
          null !== II && (eI.scrollTop = II);
          const LI = eI.querySelector(`[data-store-item="${qI.current}"]`);
          if (LI) {
            const AI = LI.getBoundingClientRect(),
              XI = eI.getBoundingClientRect();
            LI.focus({
              preventScroll: null !== II && AI.bottom > XI.top && AI.top < XI.bottom
            })
          }
          qI.current = null
        }
      }), [zI, XI]), (0, AI.useEffect)((() => {
        DI(null)
      }), [yI.query, zI]), (0, AI.useEffect)((() => {
        if (!OI) return;
        const II = setTimeout((() => {
          MI(null)
        }), 8e3);
        return () => {
          clearTimeout(II)
        }
      }), [OI]);
      const LL = SI.superRankInfo,
        eL = SI.getOwnedCosmeticPacks(),
        AL = (0, py.p)(yI.query),
        XL = (0, py.h)({
          mode: AL,
          playerKnown: uI,
          superRankInfo: LL,
          soldTierId: (0, se.q)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: eL,
          packs: Ty.q,
          recipient: yI.recipient
        }),
        aL = SI.isLoggedIn();
      (0, AI.useEffect)((() => {
        if (!aL || !XI) return;
        const II = (0, MH.d)(SI),
          LI = (0, be.E)((LI => !0 !== LI.newPlayerDeal && !II.includes(LI.item))),
          eI = LI && (0, py.l)(LI, Ty.q);
        LI && eI && ((0, NI.reportAnalyticsClick)({
          id: "store.login_resume",
          value: LI.item
        }), (0, be.r)(eI))
      }), [aL, XI]);
      const SL = XI && "gift" === AL,
        fL = (0, AI.useRef)(SL);
      fL.current = SL;
      const GL = "none" !== yI.recipient.status,
        uL = (0, AI.useRef)(!1);
      (0, AI.useEffect)((() => {
        SL ? GL && !uL.current && (uL.current = !0, async function(II) {
          var LI;
          if ("gift" === (null === (LI = (0, iH.h)()) || void 0 === LI ? void 0 : LI.show)) return void EH(iH.b);
          const eI = await (0, Oe.getPremiumCurrencyWallet)();
          null !== eI && eI.ungiftable > 0 && II() && EH(eI)
        }((() => fL.current))) : uL.current = !1
      }), [SL, GL]);
      const yL = (0, py.q)({
        superRankDaysLeft: XL.superRankDaysLeft,
        openedThisSession: rH || XI,
        seenNewItems: (0, be.j)()
      });
      (0, AI.useEffect)((() => {
        (0, be.A)(yL)
      }), [yL]);
      const TL = "self" === AL,
        HL = UH(XI, XI && TL && "board" === BI.kind);
      if (!XI || !fI) return xI && YI(!1), null;
      const vL = cI > TI,
        cL = vL && TI <= 700,
        JL = !cL && cI <= 420,
        BL = "gift" === AL ? (0, py.j)(yI.recipient) : null,
        hL = null !== FI,
        pL = "gift" === AL ? {
          name: BL,
          cosmetics: yI.recipientCosmetics,
          gift: !0
        } : {
          name: uI && SI.getPlayerName() || null,
          cosmetics: SI.getPlayerCosmetics(),
          gift: !1
        };

      function zL(II, LI) {
        (0, NI.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${LI?"gift":"self"}:${II}`
        }), LI && (yI.recordGift(LI.name, II), dL(LI))
      }

      function dL(II) {
        (0, zy.j)({
          name: II.name,
          cosmetics: II.cosmetics
        }), pI(xH), MI((LI => {
          var eI;
          return {
            name: II.name,
            seq: (null !== (eI = null === LI || void 0 === LI ? void 0 : LI.seq) && void 0 !== eI ? eI : 0) + 1
          }
        }))
      }
      async function CL(II) {
        var LI, eI;
        if (gI.current) return;
        DI(null), jI(null);
        const AI = "gift" === AL ? {
          name: (0, py.j)(yI.recipient),
          cosmetics: yI.recipientCosmetics
        } : null;
        if (AI && !AI.name) return void kI();
        const XI = "superRank" === II ? (0, se.q)(Date.now()).id : (0, Hy.b)(II),
          aI = (0, be.f)();
        gI.current = !0;
        const KI = await (0, By.f)(XI, null !== (LI = null === AI || void 0 === AI ? void 0 : AI.name) && void 0 !== LI ? LI : null, He.h, aI);
        if (gI.current = !1, !KI) return;
        lI(II);
        const SI = await Oe.premiumCurrencyWalletStore.purchase(XI, null !== (eI = null === AI || void 0 === AI ? void 0 : AI.name) && void 0 !== eI ? eI : null, KI, aI);
        if (lI(null), SI) return SI === vy.f.rankTierNotSold && (0, Ye.c)(XI), void DI(SI);
        zL(II, AI), AI ? (0, hy.g)(KI) : (0, XH.b)(XI)
      }
      const wL = uA()("Store", {
        StoreGift: "gift" === AL,
        StorePortrait: cL,
        StoreCompact: JL
      });
      let mL = null;
      if ("pack" === BI.kind) {
        const II = BI.pack,
          LI = XL.packs.find((LI => LI.pack === II)),
          eI = "error" === yI.recipient.status ? yI.recipient.error : null,
          AI = null !== nI && void 0 !== nI ? nI : eI;
        mL = (0, Se.jsx)(oL.b, {
          ref: EI,
          className: "CosmeticShopContainer",
          clearFoot: !0,
          children: (0, Se.jsx)(Jy.b, {
            pack: II,
            onBack: () => {
              pI(xH)
            },
            onPurchased: () => {
              zL(II, null)
            },
            giftCta: LI && (0, Se.jsx)(My.g, {
              state: "gift" === AL ? LI.state : "needsRecipient",
              item: II,
              price: (UL = II, "superRank" === UL ? (0, se.q)(Date.now()).price : (0, Hy.f)(UL)),
              busy: hL,
              onAct: () => {
                CL(II)
              },
              onNeedRecipient: () => {
                rI.current ? rI.current.focus() : RI.current ? RI.current.open() : (pI(xH), kI())
              },
              highlight: ZI === II
            }),
            giftNote: AI && KI(AI),
            recipientInput: (0, Se.jsx)(Oy, {
              giftRecipient: yI,
              selfName: uI ? SI.getPlayerName() : "",
              inputRef: rI,
              pickerRef: RI
            }),
            onBuyForYourself: yI.clear,
            ownedPacks: eL,
            startAsGift: "gift" === AL,
            highlightCta: ZI === II
          }, II)
        })
      }
      var UL;
      "superRank" === BI.kind && null !== XL.superRank && (mL = (0, Se.jsx)(oL.b, {
        ref: EI,
        className: uA()(wL, "StoreDetailView"),
        clearFoot: !0,
        children: (0, Se.jsx)(LH, {
          state: XL.superRank.state,
          daysLeft: XL.superRankDaysLeft,
          wearer: pL,
          mode: AL,
          giftName: BL,
          busy: hL,
          highlight: "superRank" === ZI,
          purchaseError: nI,
          onBack: () => {
            pI(xH)
          },
          onChooseRecipient: () => {
            pI(xH), kI()
          },
          onAct: () => {
            CL("superRank")
          }
        })
      }));
      const sL = null === mL;
      if (sL && !xI && YI(!0), !sL && !xI) return mL;
      const WL = (0, Se.jsx)(Fy.e, {
        selfName: uI ? SI.getPlayerName() : "",
        giftRecipient: yI,
        suggestionsVersion: null !== (LI = null === OI || void 0 === OI ? void 0 : OI.seq) && void 0 !== LI ? LI : 0,
        pulseSignal: sL ? UI : 0,
        focusedSignalRef: WI,
        disabled: hL || !uI,
        self: mI ? "menu" : "radio",
        onAskForName: kI
      });
      return (0, Se.jsxs)(Se.Fragment, {
        children: [mL, (0, Se.jsx)(oL.b, {
          className: wL,
          style: sL ? void 0 : YH,
          children: (0, Se.jsxs)("div", {
            ref: VI,
            className: "StoreScroller",
            onScroll: II => {
              sL && (tI.current = II.currentTarget.scrollTop)
            },
            children: [(vL || JI) && WL, !vL && !JI && sL && (0, Se.jsx)(kL.f, {
              children: (0, Se.jsx)("div", {
                className: uA()("StoreBarControls", {
                  StoreCompact: JL
                }),
                children: WL
              })
            }), OI && (0, Se.jsxs)(TA.b, {
              level: 3,
              className: "StoreNotice StoreNoticeGiftSent",
              onClick: () => {
                MI(null)
              },
              children: [(0, Se.jsx)(cy.b, {
                showSignal: OI.seq
              }), py.d, " ", KI("store:giftSent", {
                name: OI.name
              })]
            }, OI.seq), !OI && nI && (0, Se.jsx)("div", {
              className: "StoreNotice StoreNoticeError",
              children: KI(nI)
            }), TL && HL.claimFailed, (0, Se.jsx)(RT, {
              layout: XL,
              hidden: !sL,
              mountAtOnce: null !== qI.current,
              bundleGift: "gift" === AL ? {
                recipientName: BL,
                lookingUp: "pending" === yI.recipient.status,
                busy: hL,
                onNeedRecipient: kI,
                onSent: II => {
                  (0, NI.reportAnalyticsClick)({
                    id: "store.purchase_done",
                    value: "gift:superGems"
                  }), dL({
                    name: II,
                    cosmetics: yI.recipientCosmetics
                  })
                }
              } : null,
              superRankTotalDays: (0, py.s)(LL),
              busy: hL,
              highlightItem: ZI,
              onOpen: function(II) {
                (0, NI.reportAnalyticsClick)({
                  id: "store.item_open",
                  value: II
                }), pI((0, be.c)(II))
              },
              onAct: CL,
              onNeedRecipient: kI,
              dailyDropTile: TL && HL.tile,
              rankWearer: pL,
              portrait: cL,
              memberCoresShown: "self" === AL && wI,
              dealPackCount: null !== (eI = null === oI || void 0 === oI ? void 0 : oI.packs.length) && void 0 !== eI ? eI : 0,
              dealBanner: "self" === AL && null !== oI && (0, Se.jsx)(QH, {
                view: oI,
                highlight: ZI,
                scrollSignal: QI,
                onScrolledIntoView: () => {
                  iI(0)
                }
              })
            }), HL.reveal]
          })
        })]
      })
    }));
    var qH = eI(12526),
      tH = eI(5590),
      gH = eI(3036),
      PH = eI(4846),
      bH = eI(1745),
      kH = eI(5269),
      oH = eI(5525),
      Iv = eI(5416);

    function Lv(II) {
      let {
        children: LI
      } = II;
      const {
        t: eI
      } = (0, GI.C)();
      return (0, Se.jsxs)(oH.e, {
        className: "SocialMenuBox SocialMenuParty",
        children: [(0, Se.jsx)(Iv.e, {
          label: (0, Se.jsxs)(Se.Fragment, {
            children: [(0, Se.jsx)(Le.d, {
              name: "user-group"
            }), " ", eI("socialBar:party")]
          })
        }), (0, Se.jsx)(kH.e, {}), LI]
      })
    }
    var ev = eI(5408),
      Av = eI(5274),
      Xv = eI(5434),
      av = eI(5518),
      Kv = eI(5457),
      Sv = eI(5290),
      fv = eI(4067),
      Gv = eI(2994),
      uv = eI(3072),
      yv = eI(2602),
      Tv = eI(5400),
      Hv = eI(5394),
      vv = eI(3123),
      cv = eI(1241);

    function Jv(II) {
      eA.d.removeFriendFromState(II)
    }

    function Bv(II) {
      let {
        friends: LI,
        loading: eI,
        followsLeader: AI,
        showHiddenLocationWarning: XI
      } = II;
      const {
        t: KI
      } = (0, GI.C)(), {
        userContext: SI
      } = (0, aI.d)();
      return (0, Se.jsxs)(oH.e, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [(0, Se.jsx)(Iv.e, {
          label: (0, Se.jsxs)(Se.Fragment, {
            children: [(0, Se.jsx)(Le.d, {
              name: yv.b
            }), " ", KI("socialBar:friends")]
          }),
          meta: (0, Se.jsxs)(Se.Fragment, {
            children: [(0, Se.jsx)(Iv.c, {
              count: LI.length
            }), LI.length >= (0, le.e)(SI.getPlayerRanks()) && (0, Se.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: KI("socialBar:limitReached")
            })]
          })
        }), XI && (0, Se.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, Se.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, Se.jsx)(Le.d, {
              name: "info-circle"
            })
          }), (0, Se.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: KI("socialBar:locationIsHidden")
          })]
        }), eI && (0, Se.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, Se.jsx)(ee.e, {})
        }), !eI && 0 === LI.length && (0, Se.jsx)(av.b, {
          icon: "user-plus",
          children: KI("socialBar:noFriends")
        }), !eI && LI.length > 0 && (0, Se.jsx)("div", {
          className: "PlayerRows",
          children: (0, Se.jsx)(oS.b, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [LI],
            observerRoot: "SocialMenu",
            rootMargin: "300% 0px 300% 0px",
            settleScrolls: !0,
            widenAfterPaint: !0,
            children: LI.map(((II, eI) => (0, Se.jsx)(Av.c, {
              playerSocialPreview: II,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: Jv,
              zIndex: LI.length - eI,
              children: (0, Se.jsx)(Av.b, {
                friend: II,
                followsLeader: AI,
                analyticsSurface: "social_menu"
              })
            }, `${II.name}_${II.isError}`)))
          })
        })]
      })
    }
    var hv = eI(5372);

    function pv(II) {
      let {
        show: LI
      } = II;
      return LI ? (0, Se.jsx)(zv, {}) : null
    }

    function zv() {
      const {
        t: II
      } = (0, GI.C)(), {
        followsLeader: LI,
        partyInformation: eI
      } = (0, gH.h)(), {
        loading: XI,
        friends: aI,
        requests: KI,
        invites: SI,
        sameNetwork: fI
      } = (0, eA.i)(), {
        hideSocialLocationFrom: uI
      } = (0, HI.n)(["hideSocialLocationFrom"]), yI = cv.k && (0, le.q)(uI), [TI, vI] = (0, AI.useState)(vv.k);
      (0, AI.useEffect)((() => {
        (0, vv.b)()
      }), []);
      const cI = (0, PH.e)(),
        JI = KI.map((II => II.name)),
        {
          state: BI,
          recentRequesters: hI
        } = (0, Sv.j)(),
        pI = new Map([...("loaded" === BI.status ? BI.recentPlayers : []).map((II => [II.preview.name, II])), ...hI.map((II => [II.name, II]))]);
      return (0, Se.jsx)(oL.b, {
        children: (0, Se.jsx)("div", {
          className: "SocialMenu",
          ref: cI,
          children: (0, Se.jsxs)("div", {
            className: "SocialMenuColumns",
            children: [(0, Se.jsxs)("div", {
              className: "SocialMenuSide",
              children: [(0, Se.jsx)(Lv, {
                children: !(0, hv.b)() && (0, Se.jsx)(ev.e, {
                  title: II("socialBar:inviteFriendsToParty"),
                  players: (0, ev.h)(aI, eI),
                  areFriends: !0,
                  surface: "party_box",
                  shownBeforeMore: 3
                })
              }), (0, Se.jsxs)(oH.e, {
                className: "SocialMenuBox SocialMenuAddFriend",
                children: [(0, Se.jsx)(Iv.e, {
                  label: (0, Se.jsxs)(Se.Fragment, {
                    children: [(0, Se.jsx)(Le.d, {
                      name: "user-plus"
                    }), " ", II("socialBar:addFriend")]
                  })
                }), (0, Se.jsx)(Hv.b, {
                  analyticsValue: "social_menu"
                }), (0, Se.jsx)(Tv.d, {
                  surface: "social_menu",
                  prefetchOnMount: !0
                })]
              }), SI.length > 0 && (0, Se.jsxs)(oH.e, {
                className: "SocialMenuBox SocialMenuInvites",
                children: [(0, Se.jsx)(Iv.e, {
                  label: (0, Se.jsxs)(Se.Fragment, {
                    children: [(0, Se.jsx)(Le.d, {
                      name: "bell"
                    }), " ", II("socialBar:invites")]
                  }),
                  meta: (0, Se.jsx)(Iv.c, {
                    count: SI.length
                  })
                }), SI.map((LI => (0, Se.jsxs)("div", {
                  className: "SocialMenuInvite",
                  children: [(0, Se.jsx)("div", {
                    className: "SocialMenuInviteIcon",
                    children: (0, Se.jsx)(fv.d, {
                      invite: LI
                    })
                  }), (0, Se.jsx)("div", {
                    className: "SocialMenuInviteText",
                    children: (0, Se.jsx)(fv.h, {
                      invite: LI
                    })
                  }), (0, Se.jsx)(Ie.k, {
                    className: "SocialMenuInviteJoin SmallTextLight",
                    onClick: () => {
                      (0, Gv.d)(LI)
                    },
                    analyticsClick: (0, Gv.f)(LI, !0, "social_menu"),
                    children: "playRequest" === LI.destination.kind ? II("general:accept") : II("general:join")
                  }), (0, Se.jsx)(bH.c, {
                    tooltipInner: (0, Se.jsx)(Se.Fragment, {
                      children: II("general:decline")
                    }),
                    delayShow: 0,
                    children: (0, Se.jsx)(Ie.g, {
                      className: "SocialMenuInviteDecline",
                      padDefaultFocus: "invite" === (null === TI || void 0 === TI ? void 0 : TI.kind) && TI.inviteId === LI.id,
                      onClick: () => {
                        eA.d.declineInvite(LI.id)
                      },
                      analyticsClick: (0, Gv.f)(LI, !1, "social_menu"),
                      children: (0, Se.jsx)(Le.d, {
                        name: "xmark"
                      })
                    })
                  })]
                }, LI.id)))]
              }), (0, Se.jsxs)(oH.e, {
                className: "SocialMenuBox SocialMenuRequests",
                children: [(0, Se.jsx)(Iv.e, {
                  label: (0, Se.jsxs)(Se.Fragment, {
                    children: [(0, Se.jsx)(Le.d, {
                      name: yv.f
                    }), " ", II("socialBar:requests")]
                  }),
                  meta: (0, Se.jsxs)(Se.Fragment, {
                    children: [(0, Se.jsx)(Iv.c, {
                      count: KI.length
                    }), KI.length === le.w && (0, Se.jsx)("span", {
                      className: "SocialSectionTitleLimit",
                      children: II("socialBar:limitReached")
                    })]
                  })
                }), XI && (0, Se.jsx)("div", {
                  className: "SocialMenuLoading",
                  children: (0, Se.jsx)(ee.e, {})
                }), !XI && 0 === KI.length && (0, Se.jsx)(av.b, {
                  icon: "user-check",
                  children: II("socialBar:noFriendRequests")
                }), !XI && KI.length > 0 && (0, Se.jsx)("div", {
                  className: "PlayerRows",
                  children: (0, Se.jsx)(oS.b, {
                    lazyLoadedClassName: "SocialMenuRequestsLazy",
                    observerRoot: "PlayerRows",
                    observerUpdateDeps: [KI],
                    children: KI.map(((LI, eI) => {
                      const AI = pI.get(LI.name);
                      return (0, Se.jsxs)(Av.c, {
                        playerSocialPreview: LI,
                        zIndex: KI.length - eI,
                        padDefaultFocus: (0, vv.g)(TI, LI.name, eI),
                        status: AI && (0, Se.jsx)(Kv.d, {
                          gameNameWithVariation: AI.gameNameWithVariation,
                          isPrivateLobby: AI.isPrivateLobby
                        }),
                        children: [(0, Se.jsx)(bH.c, {
                          tooltipInner: (0, Se.jsx)(Se.Fragment, {
                            children: II("general:accept")
                          }),
                          delayShow: 0,
                          children: (0, Se.jsx)(Ie.f, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              vI((0, vv.d)(JI, eI)), (0, uv.f)(LI.name, !0, {
                                source: "social_menu",
                                announceFriend: !1
                              })
                            },
                            analyticsClick: {
                              id: "social.accept_friend_request",
                              value: "social_menu"
                            },
                            children: (0, Se.jsx)(Le.d, {
                              name: "check"
                            })
                          })
                        }), (0, Se.jsx)(bH.c, {
                          tooltipInner: (0, Se.jsx)(Se.Fragment, {
                            children: II("general:decline")
                          }),
                          delayShow: 0,
                          children: (0, Se.jsx)(Ie.g, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              vI((0, vv.d)(JI, eI)), (0, uv.f)(LI.name, !1, {
                                source: "social_menu"
                              })
                            },
                            analyticsClick: {
                              id: "social.decline_friend_request",
                              value: "social_menu"
                            },
                            children: (0, Se.jsx)(Le.d, {
                              name: "xmark"
                            })
                          })
                        })]
                      }, `${LI.name}_${LI.isError}`)
                    }))
                  })
                })]
              }), (0, Se.jsx)(Kv.h, {}), cv.k && !XI && fI.length > 0 && (0, Se.jsxs)(oH.e, {
                className: "SocialMenuBox SocialMenuSameNetwork",
                children: [(0, Se.jsx)(Iv.e, {
                  label: (0, Se.jsxs)(Se.Fragment, {
                    children: [(0, Se.jsx)(Le.d, {
                      name: "wifi"
                    }), " ", II("socialBar:sameNetwork")]
                  }),
                  meta: (0, Se.jsx)(Iv.c, {
                    count: fI.length
                  })
                }), (0, Se.jsx)(Xv.d, {
                  players: fI,
                  friends: aI,
                  followsLeader: LI
                })]
              })]
            }), (0, Se.jsx)("div", {
              className: "SocialMenuSide",
              children: (0, Se.jsx)(Bv, {
                friends: aI,
                loading: XI,
                followsLeader: LI,
                showHiddenLocationWarning: yI
              })
            })]
          })
        })
      })
    }
    var dv = eI(5062),
      Cv = eI(3129),
      wv = eI(5213),
      mv = eI(1991);
    let Uv = null,
      sv = 0;
    var Wv = eI(39339),
      Fv = eI(1160),
      lv = eI(5036);

    function nv(II) {
      let {
        count: LI,
        claiming: eI
      } = II;
      const {
        t: AI
      } = (0, GI.C)();
      return 0 === LI ? null : (0, Se.jsx)(Ie.k, {
        className: "SeasonPassClaimAllButton",
        loading: eI,
        onClick: () => {
          RK.c.claimAll().catch((II => {
            console.error("Failed to claim all season pass rewards", II)
          }))
        },
        children: AI("seasonPass:claimAll", {
          count: LI
        })
      })
    }

    function Dv(II) {
      let {
        view: LI,
        claiming: eI
      } = II;
      const {
        t: AI
      } = (0, GI.C)(), {
        userContext: XI
      } = (0, aI.d)(), {
        config: KI,
        state: SI,
        tier: fI,
        xpIntoTier: uI,
        xpForNextTier: yI,
        placeholder: TI
      } = LI, HI = Date.now(), vI = (0, wv.l)(LI, HI), cI = fI >= KI.tierCount, JI = !TI && vI && !cI && yI > 0, BI = yI > 0 && !cI ? Math.min(100, uI / yI * 100) : 100, hI = (0, wv.i)(LI, HI);
      return (0, Se.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, Se.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, Se.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, Se.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: AI("seasonPass:titleSeason", {
                season: (0, eT.L)(AI, SI.seasonId)
              })
            }), (0, Se.jsx)(bH.b, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, Se.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, Se.jsx)("li", {
                  children: AI("seasonPass:infoEarnXp", {
                    xp: Wv.d
                  })
                }), (0, Se.jsx)("li", {
                  children: AI("seasonPass:infoTiers", {
                    xp: KI.xpPerTier,
                    tiers: KI.tierCount
                  })
                }), (0, Se.jsx)("li", {
                  children: AI("seasonPass:infoTracks")
                }), (0, Se.jsx)("li", {
                  children: AI("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, Se.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, Se.jsx)(Le.d, {
              name: "hourglass"
            }), " ", vI ? AI("seasonPass:endsIn", {
              time: (0, lv.d)((LI.endsAtMs - HI) / 6e4)
            }) : (0, eT.c)(LI.claimEndsAtMs, AI, HI)]
          })]
        }), (0, Se.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, Se.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, Se.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: AI("seasonPass:tier"),
              "aria-label": TI ? void 0 : `${AI("seasonPass:tier")} ${fI}`,
              children: !TI && fI
            }), (0, Se.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": TI ? void 0 : Math.round(BI),
              "aria-busy": TI,
              children: [(0, Se.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${BI}%`
                }
              }), (0, Se.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!TI && cI && AI("seasonPass:passComplete"), JI && AI("seasonPass:xpProgress", {
                  xp: uI,
                  xpForNextTier: yI
                })]
              })]
            }), JI && (0, Se.jsxs)(Se.Fragment, {
              children: [(0, Se.jsx)(Le.d, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, Se.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: fI + 1
              })]
            })]
          }), (0, Se.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [vI && !cI && hI && (0, Se.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, Se.jsx)(Le.d, {
                name: "angles-up"
              }), " ", AI("seasonPass:xpBoostActive", {
                multiplier: hI.multiplier,
                time: (0, lv.d)(Math.ceil((hI.endsAtMs - HI) / 6e4))
              })]
            }), vI && !cI && !hI && (0, Se.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: AI("seasonPass:playToEarn")
            }), XI.type === Fv.b.ANONYMOUS && (0, Se.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: AI("seasonPass:logInToKeep")
            })]
          })]
        }), (0, Se.jsx)(nv, {
          count: LI.claimable.length,
          claiming: eI
        })]
      })
    }
    var Ov = eI(5076),
      Mv = eI(4935),
      Nv = eI(39342),
      Zv = eI(39354),
      jv = eI(39351);

    function Qv(II) {
      let {
        view: LI
      } = II;
      const {
        t: eI,
        selectedLanguage: XI
      } = (0, GI.C)(), {
        config: aI,
        state: KI
      } = LI, SI = aI.tierCount, fI = (0, wv.l)(LI) ? (0, dv.e)(aI, KI.xp, SI) : null, [uI, yI] = (0, AI.useState)(null), TI = (0, AI.useRef)(!0);
      if ((0, AI.useEffect)((() => (TI.current = !0, () => {
          TI.current = !1
        })), []), null === fI && null === uI) return null;
      return (0, Se.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, Se.jsx)(bH.c, {
          tooltipInner: (0, Se.jsx)("div", {
            className: "CircleInfoTooltip",
            children: eI(KI.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, Se.jsx)(Ie.k, {
            loading: null !== uI,
            onClick: () => {
              null !== fI && null === uI && (async II => {
                const LI = (0, dv.d)(aI, {
                  tier: SI,
                  track: KI.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, jv.b)(eI, XI.code, LI, SI, II)) return;
                yI(II);
                const AI = await (0, jv.d)(SI, II);
                TI.current && yI(null), null !== AI && wX.i.showMessage({
                  translationKey: AI
                })
              })(fI)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${SI}:${fI}`
            },
            children: (0, Se.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [eI("seasonPass:unlockAll"), (0, Se.jsx)("span", {
                children: "\xb7"
              }), (0, Se.jsx)(UA.k, {
                amount: null !== fI && void 0 !== fI ? fI : uI
              })]
            })
          })
        })
      })
    }
    var iv = eI(39362),
      Vv = eI(39018),
      Ev = eI(6997);
    const xv = {
      display: "none"
    };

    function Yv(II) {
      const [LI, eI] = (0, AI.useState)({
        show: II,
        key: 0,
        hiddenKeys: []
      });
      LI.show !== II && eI(II ? {
        ...LI,
        show: II
      } : {
        show: II,
        key: LI.key + 1,
        hiddenKeys: [...LI.hiddenKeys, LI.key]
      });
      const XI = LI.hiddenKeys.length > 0;
      return (0, AI.useEffect)((() => {
        if (XI) return (0, Iu.f)((() => {
          eI((II => ({
            ...II,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: 2e3
        })
      }), [XI]), II ? {
        keys: [...LI.hiddenKeys, LI.key],
        shownKey: LI.key
      } : {
        keys: LI.hiddenKeys,
        shownKey: null
      }
    }
    const rv = {
        left: 1,
        right: 1
      },
      Rv = {
        left: 0,
        right: 0
      };

    function qv(II) {
      var LI, eI;
      let {
        view: XI,
        claimingKeys: KI,
        hyperWaitingCount: SI,
        onClaim: fI,
        hidden: uI = !1
      } = II;
      const {
        t: yI
      } = (0, GI.C)(), TI = (0, AI.useRef)(null), HI = (0, AI.useRef)(null);
      (0, AT.e)(HI);
      const {
        config: vI,
        tier: cI,
        xpIntoTier: JI,
        xpForNextTier: BI,
        state: hI
      } = XI, pI = (0, aI.d)().userContext.getOwnedCosmeticPacks(), zI = (0, wv.l)(XI), dI = (0, Zv.k)(hI.hasHyperRank, zI), CI = (0, AI.useRef)(!1);
      (0, AI.useLayoutEffect)((() => {
        XI.placeholder || (CI.current = !1)
      }), [XI.placeholder]);
      const wI = null !== (LI = null === (eI = XI.claimable[0]) || void 0 === eI ? void 0 : eI.tier) && void 0 !== LI ? LI : Math.min(cI + 1, vI.tierCount),
        {
          drawn: mI,
          allDrawn: UI,
          show: sI,
          showAll: WI
        } = (0, Ev.k)(vI.tierCount, tv, uI),
        FI = (0, AI.useRef)(null);
      (0, AI.useLayoutEffect)((() => {
        const II = TI.current;
        if (!CI.current) {
          const LI = II.querySelector(`[data-tier="${wI}"]`).getBoundingClientRect(),
            eI = II.getBoundingClientRect();
          II.scrollLeft += LI.left - eI.left - .3 * II.clientWidth, II.scrollTop += LI.top - eI.top - .3 * II.clientHeight, FI.current = {
            left: II.scrollLeft,
            top: II.scrollTop
          }
        }
        UI || sI((0, Ev.e)(II, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [wI, XI.placeholder]), (0, AI.useLayoutEffect)((() => {
        if (UI) return;
        const II = TI.current;
        return (0, Ev.h)(II, (() => {
          sI((0, Ev.e)(II, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [UI, sI]), (0, Vv.d)(TI, {
        onWheel: () => {
          CI.current = !0
        }
      });
      const lI = BI > 0 ? JI / BI : 1;
      return (0, Se.jsxs)("div", {
        className: uA()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !hI.hasHyperRank
        }),
        style: uI ? xv : void 0,
        children: [(0, Se.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, Se.jsxs)("div", {
            className: uA()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !hI.hasHyperRank || dI
            }),
            ref: HI,
            children: [(0, Se.jsx)(Mv.c, {
              track: "hyper",
              name: yI("seasonPass:hyperTrack"),
              locked: !hI.hasHyperRank
            }), (0, Se.jsx)(Zv.e, {
              waitingCount: SI,
              hasHyperRank: hI.hasHyperRank,
              accruing: zI
            })]
          }), (0, Se.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, Se.jsx)(Mv.c, {
              track: "free",
              name: yI("seasonPass:freeTrack")
            })
          })]
        }), (0, Se.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: TI,
          onPointerDown: () => {
            CI.current = !0
          },
          onScroll: II => {
            const LI = FI.current,
              {
                scrollLeft: eI,
                scrollTop: AI
              } = II.currentTarget;
            UI || (null === LI || void 0 === LI ? void 0 : LI.left) === eI && LI.top === AI || WI()
          },
          children: (0, Se.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [vI.tiers.map((II => {
              const LI = II.tier,
                eI = function(II, LI, eI) {
                  if (II <= LI) return "reached";
                  return eI && II === LI + 1 ? "earning" : "locked"
                }(LI, cI, zI),
                AI = "earning" === eI,
                aI = LI === vI.tierCount,
                SI = function(II, LI, eI, AI, XI) {
                  const aI = Math.max(0, Math.min(1, XI));
                  if (II < LI) return rv;
                  const KI = AI && LI < eI;
                  return II === LI ? KI ? {
                    left: 1,
                    right: Math.min(1, 2 * aI)
                  } : rv : KI && II === LI + 1 ? {
                    left: 0 === LI ? aI : Math.max(0, 2 * aI - 1),
                    right: 0
                  } : Rv
                }(LI, cI, vI.tierCount, zI, lI);
              return (0, Se.jsx)(gv, {
                tierRewards: II,
                final: aI,
                drawTiles: aI || LI >= mI.from && LI <= mI.to,
                nodeState: eI,
                roadFillLeft: SI.left,
                roadFillRight: SI.right,
                progress: AI ? lI : 0,
                freeState: XI.tileState({
                  tier: LI,
                  track: "free"
                }),
                hyperState: XI.tileState({
                  tier: LI,
                  track: "hyper"
                }),
                freeClaiming: KI.has((0, wv.t)({
                  tier: LI,
                  track: "free"
                })),
                hyperClaiming: KI.has((0, wv.t)({
                  tier: LI,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, eT.f)(vI, {
                  tier: LI,
                  track: "free"
                }, pI),
                hyperOwnedSuperGems: (0, eT.f)(vI, {
                  tier: LI,
                  track: "hyper"
                }, pI),
                hasHyperRank: hI.hasHyperRank,
                onClaim: fI
              }, LI)
            })), !XI.placeholder && (0, Se.jsx)(Qv, {
              view: XI
            })]
          })
        })]
      })
    }
    const tv = 2;
    const gv = (0, AI.memo)((function(II) {
      let {
        tierRewards: LI,
        final: eI,
        drawTiles: AI,
        nodeState: XI,
        roadFillLeft: aI,
        roadFillRight: KI,
        progress: SI,
        freeState: fI,
        hyperState: GI,
        freeClaiming: uI,
        hyperClaiming: yI,
        freeOwnedSuperGems: TI,
        hyperOwnedSuperGems: HI,
        hasHyperRank: vI,
        onClaim: cI
      } = II;
      const {
        tier: JI
      } = LI;
      return (0, Se.jsxs)("div", {
        className: uA()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: eI
        }),
        "data-tier": JI,
        children: [(0, Se.jsx)(kv, {
          tier: JI,
          track: "hyper",
          reward: AI ? LI.hyper : null,
          tileState: GI,
          claiming: yI,
          ownedSuperGems: HI,
          hyperMark: bv(vI, GI),
          final: eI,
          onClaim: cI
        }), (0, Se.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, Se.jsx)(Pv, {
            side: "left",
            fill: aI
          }), (0, Se.jsx)(Pv, {
            side: "right",
            fill: KI
          }), (0, Se.jsx)(iv.b, {
            tier: JI,
            state: XI,
            progress: SI
          })]
        }), (0, Se.jsx)(kv, {
          tier: JI,
          track: "free",
          reward: AI ? LI.free : null,
          tileState: fI,
          claiming: uI,
          ownedSuperGems: TI,
          hyperMark: null,
          final: eI,
          onClaim: cI
        })]
      })
    }));

    function Pv(II) {
      let {
        side: LI,
        fill: eI
      } = II;
      return (0, Se.jsx)("span", {
        className: uA()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === LI,
          SeasonPassTrackRoadRight: "right" === LI,
          SeasonPassTrackRoadFilled: eI >= 1
        }),
        children: eI > 0 && eI < 1 && (0, Se.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": eI
          }
        })
      })
    }

    function bv(II, LI) {
      return II ? null : "claimed" === LI ? "bolt" : "padlock"
    }

    function kv(II) {
      let {
        tier: LI,
        track: eI,
        reward: AI,
        tileState: XI,
        claiming: aI,
        ownedSuperGems: KI,
        hyperMark: SI,
        final: fI,
        onClaim: uI
      } = II;
      const {
        t: yI
      } = (0, GI.C)();
      return AI ? (0, Se.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${eI}`,
        children: (0, Se.jsx)(Ov.e, {
          reward: AI,
          tileState: XI,
          track: eI,
          size: "large",
          onClaim: () => {
            uI({
              tier: LI,
              track: eI
            })
          },
          claiming: aI,
          hyperMark: SI,
          ownedSuperGems: KI,
          onPreview: () => {
            (0, Nv.k)(AI, {
              tier: LI,
              track: eI
            })
          },
          children: fI && (0, Se.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: yI("seasonPass:finalReward")
          })
        })
      }) : (0, Se.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${eI}`
      })
    }
    var ov = eI(5231),
      Ic = (eI(39364), eI(6965)),
      Lc = eI(4895);

    function ec(II, LI) {
      return null === II ? {
        name: LI("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : Ac(II)
    }

    function Ac(II) {
      var LI;
      return {
        name: null !== (LI = Ty.e[II].displayName) && void 0 !== LI ? LI : II,
        previewUrl: (0, Lc.d)(II)
      }
    }

    function Xc(II) {
      let {
        className: LI,
        onBeforeOpen: eI
      } = II;
      const {
        t: AI
      } = (0, GI.C)();
      return (0, oe.usePurchasesAllowed)() ? (0, Se.jsxs)(Ie.k, {
        className: LI,
        onClick: () => {
          null === eI || void 0 === eI || eI(), (0, be.r)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, Se.jsx)(Le.d, {
          name: "gift"
        }), " ", AI("store:sendGift")]
      }) : null
    }

    function ac(II, LI, eI) {
      let AI = null;
      return null !== eI && (AI = eI.unlocked[LI] ? 0 : II.superGems - eI.superGems), {
        pack: II.pack,
        earnedBy: (0, Se.jsx)(UA.k, {
          amount: II.superGems
        }),
        toGo: AI
      }
    }

    function Kc(II, LI) {
      (0, Nv.j)((0, Se.jsx)(Sc, {
        prize: II,
        accruing: LI
      }))
    }

    function Sc(II) {
      let {
        prize: {
          pack: LI,
          earnedBy: eI,
          toGo: XI,
          topPlaces: aI
        },
        accruing: KI
      } = II;
      const {
        t: SI
      } = (0, GI.C)(), fI = ec(LI, SI), uI = (0, AI.useMemo)((() => null === LI ? null : (0, eT.i)(LI)), [LI]), yI = function(II, LI, eI) {
        if (null === LI) return null;
        if (0 === LI) return II("seasonPass:giftingUnlocked");
        return eI ? II("seasonPass:giftingPreviewLocked", {
          superGems: LI.toLocaleString()
        }) : II("seasonPass:seasonOver")
      }(SI, XI, KI);
      return (0, Se.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, Se.jsx)(nH.c, {
          children: fI.name
        }), (0, Se.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, Se.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: eI
          }), (0, Se.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, Se.jsx)(Le.d, {
              name: "gift"
            }), SI("seasonPass:giftingTab")]
          })]
        }), (0, Se.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== uI && (0, Se.jsx)(Nv.c, {
            outfit: uI
          }), null === uI && (0, Se.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, Se.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== fI.previewUrl && (0, Se.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: fI.previewUrl,
                alt: "",
                draggable: !1
              }), null === fI.previewUrl && (0, Se.jsx)(Le.d, {
                name: "crown"
              })]
            })
          })]
        }), null === LI && (0, Se.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: SI("seasonPass:giftingUltraCharacterText")
        }), null !== LI && void 0 !== aI && (0, Se.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, Se.jsx)(ST.e, {
            tier: Ty.e[LI].tier
          }), SI("seasonPass:giftingTopPrizeText", {
            places: aI
          })]
        }), null !== yI && (0, Se.jsxs)("div", {
          className: uA()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === XI
          }),
          children: [(0, Se.jsx)(Le.d, {
            name: 0 === XI ? "check" : "lock"
          }), yI]
        }), 0 !== XI && KI && (0, Se.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, Se.jsx)(Xc, {
            onBeforeOpen: Nv.g
          })
        })]
      })
    }
    var fc = eI(5203);

    function Gc(II) {
      let {
        config: LI,
        own: eI,
        accruing: AI
      } = II;
      const {
        t: XI
      } = (0, GI.C)(), aI = (0, oe.usePurchasesAllowed)(), KI = (0, fc.f)(AI && aI);
      return (0, Se.jsxs)(TA.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, Se.jsxs)("div", {
          children: [(0, Se.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, Se.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: XI("seasonPass:giftingExplainerTitle")
            }), (0, Se.jsx)(bH.b, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, Se.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, Se.jsx)("li", {
                  children: XI("seasonPass:giftingUltraCharacterText")
                }), (0, Se.jsx)("li", {
                  children: XI("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, Se.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: XI("seasonPass:giftingExplainerText")
          })]
        }), (0, Se.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [LI.tiers.map(((II, LI) => (0, Se.jsx)(uc, {
            prize: ac(II, LI, eI),
            accruing: AI
          }, II.pack))), (0, Se.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), LI.topPacks.map(((II, LI) => {
            let {
              pack: aI,
              places: KI
            } = II;
            return (0, Se.jsx)(uc, {
              prize: {
                pack: aI,
                earnedBy: XI("seasonPass:giftingTopPlaces", {
                  places: KI
                }),
                toGo: null !== eI && void 0 !== eI && eI.topPacksOwned[LI] ? 0 : null,
                topPlaces: KI
              },
              accruing: AI
            }, aI)
          })), (0, Se.jsx)(uc, {
            prize: {
              pack: null,
              earnedBy: XI("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: AI
          })]
        }), AI && (0, Se.jsx)(Xc, {
          className: "SeasonGiftingExplainerCta"
        }), KI && (0, Se.jsx)(fc.d, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function uc(II) {
      let {
        prize: LI,
        accruing: eI
      } = II;
      const {
        t: AI
      } = (0, GI.C)(), XI = ec(LI.pack, AI);
      return (0, Se.jsxs)("button", {
        type: "button",
        className: uA()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === LI.pack
        }),
        onClick: () => {
          Kc(LI, eI)
        },
        children: [(0, Se.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== XI.previewUrl && (0, Se.jsx)("img", {
            src: XI.previewUrl,
            alt: "",
            draggable: !1
          }), null === XI.previewUrl && (0, Se.jsx)(Le.d, {
            name: "crown"
          })]
        }), (0, Se.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: XI.name
        }), (0, Se.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: LI.earnedBy
        })]
      })
    }
    eI(39366);
    var yc = eI(6970),
      Tc = eI(5059),
      Hc = eI(4810);

    function vc(II) {
      var LI, eI;
      let {
        leaderboard: AI,
        config: XI,
        accruing: KI
      } = II;
      const {
        t: SI
      } = (0, GI.C)(), fI = (0, Ic.d)(AI), uI = (0, Lc.d)((0, yc.d)(XI).pack), {
        userContext: yI
      } = (0, aI.d)(), TI = (0, yc.h)(XI.tiers, AI.own.superGems, yI.playerHasRank("developer"), !0 === AI.totalsForAll) ? AI.own.superGems : null, HI = XI.tiers.length, vI = void 0 !== AI.around && AI.around.length > 0 ? AI.around : null, cI = null !== vI && vI[0].rank > (null !== (LI = null === (eI = AI.entries.at(-1)) || void 0 === eI ? void 0 : eI.rank) && void 0 !== LI ? LI : 0) + 1;
      return (0, Se.jsxs)(TA.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, Se.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: SI("seasonPass:giftingLeaderboard")
        }), 0 === AI.entries.length && (0, Se.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: SI("seasonPass:giftingEmpty")
        }), AI.entries.length > 0 && (0, Se.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: AI.entries.map((II => (0, Se.jsx)(cc, {
            entry: II,
            totalsForAll: !0 === AI.totalsForAll,
            config: XI,
            accruing: KI,
            topPackUrl: uI,
            lastTier: HI
          }, II.player.name)))
        }), null !== vI && (0, Se.jsxs)("div", {
          className: uA()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === AI.totalsForAll
          }),
          children: [cI && (0, Se.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, Se.jsx)(Le.d, {
              name: "ellipsis"
            })
          }), (0, Se.jsx)("ol", {
            className: uA()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !cI
            }),
            role: "list",
            children: vI.map((II => (0, Se.jsx)(cc, {
              entry: II,
              totalsForAll: !0 === AI.totalsForAll,
              config: XI,
              accruing: KI,
              topPackUrl: uI,
              lastTier: HI
            }, II.player.name)))
          })]
        }), null === vI && null !== fI && (0, Se.jsxs)("div", {
          className: uA()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === AI.totalsForAll
          }),
          children: ["number" === typeof fI && (0, Se.jsxs)(Se.Fragment, {
            children: [(0, Se.jsx)("span", {
              className: "SeasonGiftingRank",
              children: fI.toLocaleString()
            }), (0, Se.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: SI("seasonPass:giftingYou")
            })]
          }), "unnumbered" === fI && (0, Se.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: SI("seasonPass:giftingYou")
          }), "unranked" === fI && (0, Se.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: SI("seasonPass:giftingNotRanked", {
              places: Tc.g.toLocaleString()
            })
          }), (0, Se.jsx)(hc, {
            superGems: TI,
            lastTier: HI
          })]
        })]
      })
    }

    function cc(II) {
      let {
        entry: LI,
        totalsForAll: eI,
        config: AI,
        accruing: XI,
        topPackUrl: aI,
        lastTier: KI
      } = II;
      const {
        t: SI
      } = (0, GI.C)();
      return (0, Se.jsxs)("li", {
        className: uA()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: LI.isOwn,
          SeasonGiftingRowTop: null !== LI.topPlace
        }),
        children: [(0, Se.jsx)("span", {
          className: "SeasonGiftingRank",
          children: LI.rank.toLocaleString()
        }), (0, Se.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, Se.jsx)(Hc.h, {
            playerSocialPreview: {
              ...LI.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), eI && (0, Se.jsx)(Bc, {
          topPlace: LI.topPlace,
          config: AI,
          accruing: XI
        }), !eI && (0, Se.jsxs)(Se.Fragment, {
          children: [1 === LI.topPlace && (0, Se.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: SI("seasonPass:giftingWinsCharacter"),
            "aria-label": SI("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, Se.jsx)(Le.d, {
              name: "crown"
            })
          }), null !== LI.topPlace && null !== aI && (0, Se.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: aI,
            alt: SI("seasonPass:giftingWinsCape"),
            title: SI("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, Se.jsx)(hc, {
          superGems: LI.superGems,
          lastTier: KI
        })]
      })
    }
    const Jc = {
      seasonGifting1GiftBot: "robot"
    };

    function Bc(II) {
      let {
        topPlace: LI,
        config: eI,
        accruing: AI
      } = II;
      const {
        t: XI
      } = (0, GI.C)(), KI = (0, aI.d)().userContext.getOwnedCosmeticPacks();
      if (null === LI) return null;
      const SI = [];
      1 === LI && SI.push({
        key: "ultra",
        name: XI("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: XI("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const fI = [...eI.topPacks].sort(((II, LI) => II.places - LI.places));
      for (const {
          pack: aI,
          places: GI
        }
        of fI)
        if (LI <= GI) {
          var uI;
          const II = Ac(aI);
          SI.push({
            key: aI,
            name: II.name,
            previewUrl: II.previewUrl,
            icon: null !== (uI = Jc[aI]) && void 0 !== uI ? uI : null,
            prize: {
              pack: aI,
              earnedBy: XI("seasonPass:giftingTopPlaces", {
                places: GI
              }),
              toGo: KI.includes(aI) ? 0 : null,
              topPlaces: GI
            }
          })
        } return (0, Se.jsx)(Se.Fragment, {
        children: SI.map((II => {
          let {
            key: LI,
            name: eI,
            previewUrl: XI,
            icon: aI,
            prize: KI
          } = II;
          return (0, Se.jsxs)("button", {
            type: "button",
            className: uA()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === aI
            }),
            title: eI,
            "aria-label": eI,
            onClick: () => {
              Kc(KI, AI)
            },
            children: [null !== aI && (0, Se.jsx)(Le.d, {
              name: aI
            }), null === aI && null !== XI && (0, Se.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: XI,
              alt: "",
              draggable: !1
            })]
          }, LI)
        }))
      })
    }

    function hc(II) {
      let {
        superGems: LI,
        lastTier: eI
      } = II;
      const {
        t: AI
      } = (0, GI.C)();
      return null === LI ? (0, Se.jsx)(bH.b, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: AI("seasonPass:giftingTotalsHidden", {
          tier: eI
        })
      }) : (0, Se.jsx)(UA.k, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: LI
      })
    }

    function pc(II) {
      var LI, eI;
      let {
        config: XI,
        own: aI,
        accruing: KI
      } = II;
      const {
        t: SI
      } = (0, GI.C)(), fI = null !== (LI = null === aI || void 0 === aI ? void 0 : aI.superGems) && void 0 !== LI ? LI : 0, uI = null !== (eI = null === aI || void 0 === aI ? void 0 : aI.unlocked) && void 0 !== eI ? eI : [], yI = XI.tiers[XI.tiers.length - 1], TI = null !== aI && uI.every(Boolean), HI = Math.min((0, yc.b)(XI.tiers, fI), XI.tiers.length - 1);
      return (0, Se.jsxs)(TA.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, Se.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, Se.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: SI("seasonPass:giftingYourGifts")
          }), TI && KI && (0, Se.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: SI("seasonPass:giftingAllUnlocked")
          }), !KI && (0, Se.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: SI("seasonPass:seasonOver")
          })]
        }), null !== aI && (0, Se.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": SI("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": yI.superGems,
          "aria-valuenow": Math.min(fI, yI.superGems),
          "aria-valuetext": SI("seasonPass:giftingTotalA11y", {
            superGems: fI.toLocaleString()
          })
        }), (0, Se.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: XI.tiers.map(((II, LI) => {
            const eI = Ac(II.pack),
              GI = (0, Ic.b)(XI.tiers, LI, fI);
            return (0, Se.jsxs)(AI.Fragment, {
              children: [(0, Se.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, Se.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * GI + "%"
                  }
                }), null !== aI && LI === HI && (0, Se.jsx)(TA.b, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": GI
                  },
                  children: (0, Se.jsx)(UA.k, {
                    amount: fI
                  })
                })]
              }), (0, Se.jsxs)("button", {
                type: "button",
                className: uA()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: uI[LI]
                }),
                onClick: () => {
                  Kc(ac(II, LI, aI), KI)
                },
                children: [(0, Se.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, Se.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: SI("seasonPass:previewTier", {
                      tier: LI + 1
                    })
                  }), null !== eI.previewUrl && (0, Se.jsx)("img", {
                    src: eI.previewUrl,
                    alt: "",
                    draggable: !1
                  }), uI[LI] && (0, Se.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: SI("seasonPass:giftingUnlocked"),
                    children: (0, Se.jsx)(Le.d, {
                      name: "check"
                    })
                  })]
                }), (0, Se.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: eI.name
                }), (0, Se.jsx)(UA.k, {
                  className: "SeasonGiftingRoadAmount",
                  amount: II.superGems
                })]
              })]
            }, II.pack)
          }))
        })]
      })
    }

    function zc(II) {
      let {
        message: LI,
        onRetry: eI
      } = II;
      const {
        t: AI
      } = (0, GI.C)();
      return (0, Se.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, Se.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: LI
        }), (0, Se.jsx)(Ie.f, {
          className: "SeasonPassScreenRetry",
          onClick: eI,
          children: AI("seasonPass:retry")
        })]
      })
    }
    var dc = eI(6977);

    function Cc(II) {
      let {
        seasonId: LI,
        config: eI,
        accruing: AI
      } = II;
      const {
        t: XI
      } = (0, GI.C)(), {
        state: KI,
        retry: SI
      } = (0, dc.d)(LI, !0), fI = (0, aI.d)().userContext.getOwnedCosmeticPacks(), uI = "loaded" === KI.status ? {
        superGems: KI.leaderboard.own.superGems,
        unlocked: (0, Ic.h)(eI.tiers, KI.leaderboard.own.superGems, fI),
        topPacksOwned: eI.topPacks.map((II => {
          let {
            pack: LI
          } = II;
          return fI.includes(LI)
        }))
      } : null;
      return (0, Se.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, Se.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === KI.status && (0, Se.jsxs)(Se.Fragment, {
            children: [(0, Se.jsx)(pc, {
              config: eI,
              own: null,
              accruing: AI
            }), (0, Se.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, Se.jsx)(ee.e, {})
            })]
          }), "error" === KI.status && (0, Se.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, Se.jsx)(zc, {
              message: XI("seasonPass:errorLoadGifting"),
              onRetry: SI
            })
          }), "loaded" === KI.status && null !== uI && (0, Se.jsxs)(Se.Fragment, {
            children: [(0, Se.jsx)(pc, {
              config: eI,
              own: uI,
              accruing: AI
            }), (0, Se.jsx)(vc, {
              leaderboard: KI.leaderboard,
              config: eI,
              accruing: AI
            })]
          })]
        }), (0, Se.jsx)(Gc, {
          config: eI,
          own: uI,
          accruing: AI
        })]
      })
    }
    var wc = eI(10203);

    function mc(II) {
      let {
        show: LI
      } = II;
      const {
        keys: eI,
        shownKey: AI
      } = Yv(LI);
      return (0, Se.jsx)(Se.Fragment, {
        children: eI.map((II => (0, Se.jsx)(Uc, {
          show: II === AI
        }, II)))
      })
    }

    function Uc(II) {
      let {
        show: LI
      } = II;
      const {
        t: eI
      } = (0, GI.C)(), XI = (0, RK.d)();
      (0, AI.useEffect)((() => LI ? Nv.g : void 0), [LI]);
      const [KI, SI] = (0, Cv.f)(LI, (II => {
        (0, NI.reportAnalyticsClick)({
          id: "season_pass.open",
          value: II
        })
      })), {
        userContext: fI
      } = (0, aI.d)(), uI = "loaded" === XI.status ? XI.view : "noSeason" === XI.status ? null : function(II) {
        var LI;
        let eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const AI = (0, GT.r)(eI),
          XI = (0, mv.i)(AI);
        if (null === XI) return null;
        if ((null === (LI = Uv) || void 0 === LI ? void 0 : LI.config) !== XI || Uv.state.hasHyperRank !== II || sv !== (0, GT.c)()) {
          sv = (0, GT.c)();
          const LI = {
            seasonId: XI.seasonId,
            seasonNumber: XI.seasonNumber,
            xp: 0,
            endsInMs: XI.endsAtMs - AI,
            claimEndsInMs: XI.endsAtMs + XI.claimGraceMs - AI,
            hasHyperRank: II,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          Uv = {
            ...(0, wv.e)(XI, LI, eI),
            claimable: [],
            placeholder: !0
          }
        }
        return Uv
      }(fI.getPlayerRanks().includes("hyper"));
      return (0, Se.jsxs)(oL.b, {
        className: "SeasonPassScreen",
        style: LI ? void 0 : xv,
        bleed: !0,
        children: [null === uI && "loading" === XI.status && (0, Se.jsx)(ee.e, {}), null === uI && "error" === XI.status && (0, Se.jsx)(sc, {}), "noSeason" === XI.status && (0, Se.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, Se.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, eT.e)(eI)
          })
        }), null !== uI && (0, Se.jsx)(Fc, {
          show: LI,
          view: uI,
          claimingKeys: "loaded" === XI.status ? XI.claimingKeys : Wc,
          loadFailed: "error" === XI.status,
          tab: KI,
          onTabChange: SI
        })]
      })
    }

    function sc() {
      const {
        t: II
      } = (0, GI.C)();
      return (0, Se.jsx)(zc, {
        message: II("seasonPass:errorLoad"),
        onRetry: () => {
          RK.c.retry()
        }
      })
    }
    const Wc = new Set;

    function Fc(II) {
      let {
        show: LI,
        view: eI,
        claimingKeys: XI,
        loadFailed: aI,
        tab: KI,
        onTabChange: SI
      } = II;
      const {
        t: fI
      } = (0, GI.C)(), uI = eI.config.gifting, yI = null !== uI && "gifting" === KI, TI = eI.config.tiers.filter((II => "needsHyper" === eI.tileState({
        tier: II.tier,
        track: "hyper"
      }))).length, HI = XI.size > 0, vI = (0, ov.w)(), cI = (0, AI.useRef)({
        view: eI,
        itemsEnabled: vI
      });
      cI.current = {
        view: eI,
        itemsEnabled: vI
      };
      const JI = (0, AI.useCallback)((II => {
          const {
            view: LI,
            itemsEnabled: eI
          } = cI.current, AI = (0, dv.d)(LI.config, II);
          null !== AI && (0, wv.p)(AI, LI, eI) ? (0, Nv.k)(AI, II) : function(II) {
            RK.c.claim(II).catch((II => {
              console.error("Failed to claim season pass reward", II)
            }))
          }(II)
        }), []),
        {
          body: BI,
          pageTabs: hI
        } = (0, AI.useContext)(kL.h);
      (0, wc.d)(BI, LI && null !== uI && hI, (II => {
        SI(1 === II ? "gifting" : "pass")
      }));
      const {
        keys: pI,
        shownKey: zI
      } = Yv(!yI && !aI);
      return (0, Se.jsxs)("div", {
        className: uA()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: yI,
          SeasonPassScreenPlaceholder: eI.placeholder
        }),
        children: [(0, Se.jsx)(Dv, {
          view: eI,
          claiming: HI
        }), LI && null !== uI && !hI && (0, Se.jsx)(fu.e, {
          tabs: [{
            value: "pass",
            icon: "ticket-perforated",
            label: fI("seasonPass:passTab")
          }, {
            value: "gifting",
            icon: "gift",
            label: fI("seasonPass:giftingTab")
          }],
          value: KI,
          ariaLabel: fI("seasonPass:title"),
          onChange: SI,
          swipeable: !0
        }), yI && (0, Se.jsx)(Cc, {
          seasonId: eI.state.seasonId,
          config: uI,
          accruing: (0, wv.l)(eI)
        }, eI.state.seasonId), !yI && aI && (0, Se.jsx)(sc, {}), pI.map((II => {
          const aI = !LI || II !== zI;
          return (0, Se.jsxs)(AI.Fragment, {
            children: [(0, Se.jsx)(qv, {
              view: eI,
              claimingKeys: XI,
              hyperWaitingCount: TI,
              onClaim: JI,
              hidden: aI
            }), (0, Se.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: aI ? xv : void 0,
              children: [(0, Se.jsx)(nv, {
                count: eI.claimable.length,
                claiming: HI
              }), (0, Se.jsx)(Zv.e, {
                waitingCount: TI,
                hasHyperRank: eI.state.hasHyperRank,
                accruing: (0, wv.l)(eI)
              })]
            })]
          }, II)
        }))]
      })
    }
    var lc = eI(4553);

    function nc() {
      return (0, Se.jsx)(lc.c, {
        source: "menuWallet",
        className: "MenuBarWallet"
      })
    }
    var Dc = eI(1541);

    function Oc(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return eI => (0, Se.jsxs)(Se.Fragment, {
        children: [(0, Se.jsx)("span", {
          className: eI,
          children: II
        }), LI]
      })
    }

    function Mc(II) {
      return (0, cI.q)((0, cI.x)(II))
    }

    function Nc() {
      const {
        t: II
      } = (0, GI.C)(), {
        gameState: LI
      } = (0, HI.n)(["gameState"]), eI = (0, RK.h)(), AI = xu(), XI = !!(0, SI.j)("canCustomiseChar"), aI = (0, Ru.d)(), KI = "inGame" === LI, uI = II => () => {
        vI.h.openPage(II)
      }, yI = [{
        key: Mc(BI.r.SETTINGS),
        page: BI.r.SETTINGS,
        seasonPassTab: null,
        icon: "gear",
        title: II("general:settings"),
        name: Oc(II("general:settings")),
        open: uI(BI.r.SETTINGS),
        Shown: null
      }];
      if (KI && !XI || yI.push({
          key: Mc(BI.r.CUSTOMISATION),
          page: BI.r.CUSTOMISATION,
          seasonPassTab: null,
          icon: "shirt",
          title: II("general:customize"),
          name: Oc(II("general:customize")),
          open: uI(BI.r.CUSTOMISATION),
          Shown: null
        }), fI.featureFlags.useSocialFeatures && yI.push({
          key: Mc(BI.r.SOCIAL),
          page: BI.r.SOCIAL,
          seasonPassTab: null,
          icon: "user-group",
          title: II("socialBar:social"),
          name: Oc(II("socialBar:social"), (0, Se.jsx)(Sy.c, {})),
          open: () => {
            (0, NI.reportAnalyticsClick)({
              id: "social.open_menu",
              value: "menu_tab"
            }), vI.h.openPage(BI.r.SOCIAL)
          },
          Shown: null
        }), eI) {
        const LI = null !== eI.gifting;
        yI.push({
          key: Mc(BI.r.SEASON_PASS),
          page: BI.r.SEASON_PASS,
          seasonPassTab: LI ? "pass" : null,
          icon: "ticket-perforated",
          title: II("seasonPass:title"),
          name: Oc(II("seasonPass:title")),
          open: () => {
            (0, Cv.e)("menuTab")
          },
          Shown: null
        }), LI && yI.push({
          key: `${Mc(BI.r.SEASON_PASS)}_gifting`,
          page: BI.r.SEASON_PASS,
          seasonPassTab: "gifting",
          icon: "gift",
          title: II("seasonPass:giftingTab"),
          name: Oc(II("seasonPass:giftingTab")),
          open: () => {
            (0, Cv.e)("menuTab", "gifting")
          },
          Shown: null
        })
      }
      if (Ju) {
        const {
          Label: II,
          Shown: LI
        } = Ju;
        yI.push({
          key: Mc(BI.G),
          page: BI.G,
          seasonPassTab: null,
          icon: "trophy",
          title: null,
          name: LI => (0, Se.jsx)(II, {
            nameClassName: LI
          }),
          open: uI(BI.G),
          Shown: LI
        })
      }
      return AI.shown && yI.push({
        key: Mc(BI.r.COSMETIC_SHOP),
        page: BI.r.COSMETIC_SHOP,
        seasonPassTab: null,
        icon: "store",
        title: II("store:title"),
        name: Oc(II("store:title"), (0, Se.jsx)(Yu, {
          badge: AI.badge
        })),
        open: uI(BI.r.COSMETIC_SHOP),
        Shown: null
      }), aI && yI.push({
        key: Mc(BI.r.LOBBY_LEADERBOARD),
        page: BI.r.LOBBY_LEADERBOARD,
        seasonPassTab: null,
        icon: ru.i.icon,
        title: II("general:lobby"),
        name: Oc(II("general:lobby")),
        open: ru.i.open,
        Shown: null
      }), yI
    }

    function Zc(II) {
      let {
        entry: LI,
        children: eI
      } = II;
      const {
        Shown: AI
      } = LI;
      return null === AI ? (0, Se.jsx)(Se.Fragment, {
        children: eI
      }) : (0, Se.jsx)(AI, {
        children: eI
      })
    }

    function jc(II, LI, eI) {
      return II.page === LI && (null === II.seasonPassTab || II.seasonPassTab === eI)
    }
    var Qc = eI(1360);
    const ic = ["full", "named", "compact", "icons"];

    function Vc(II) {
      var LI;
      let {
        entry: eI,
        open: AI,
        joined: XI,
        inGame: aI
      } = II;
      const KI = {
          ...aI ? {
            role: "button"
          } : (0, Ie.fb)({
            focusOnClick: !1
          }),
          ...Dc.f
        },
        SI = (0, hG.c)((II => {
          (0, Ie.$)(II.currentTarget), AI || eI.open()
        }), "pointerup");
      return (0, Se.jsxs)("div", {
        ...KI,
        ...(0, NI.getAnalyticsClickAttributes)({
          id: "menu.page_tab",
          value: eI.key
        }, AI),
        onPointerDown: II => {
          KI.onPointerDown(II), SI.onPointerDown(II)
        },
        onPointerUp: II => {
          KI.onPointerUp(II), SI.onPointerUp(II)
        },
        onClick: SI.onClick,
        title: null !== (LI = eI.title) && void 0 !== LI ? LI : void 0,
        "aria-current": AI ? "page" : void 0,
        "data-pad-tab": !0,
        "data-pad-selected": AI ? "true" : void 0,
        className: uA()("MenuPageTab", {
          MenuPageTabOpen: AI,
          MenuPageTabJoined: XI
        }),
        children: [(0, Se.jsx)(Le.d, {
          name: eI.icon,
          fixedWidth: !0
        }), eI.name("MenuPageTabName")]
      })
    }

    function Ec(II) {
      let {
        page: LI
      } = II;
      const {
        t: eI
      } = (0, GI.C)(), {
        gameState: XI
      } = (0, HI.n)(["gameState"]), aI = Nc(), KI = (0, Cv.g)(), [SI, fI] = (0, AI.useState)(null), [uI, yI] = (0, AI.useState)(null);
      ! function(II, LI) {
        (0, AI.useLayoutEffect)((() => {
          if (!II || !LI) return;
          const eI = II.parentElement,
            AI = () => LI.offsetWidth <= II.clientWidth + 1,
            XI = new ResizeObserver((() => {
              var II;
              if ((0, Qc.q)(window.innerWidth, window.innerHeight)) return void(eI.dataset.pageTabs = "dropdown");
              let LI = ic.indexOf(null !== (II = eI.dataset.pageTabs) && void 0 !== II ? II : "");
              if (-1 === LI && (LI = void 0 === eI.dataset.pageTabs ? 0 : ic.length - 1, eI.dataset.pageTabs = ic[LI]), AI()) {
                for (; LI > 0; LI--)
                  if (eI.dataset.pageTabs = ic[LI - 1], !AI()) return void(eI.dataset.pageTabs = ic[LI])
              } else {
                for (LI++; LI < ic.length; LI++)
                  if (eI.dataset.pageTabs = ic[LI], AI()) return;
                eI.dataset.pageTabs = "dropdown"
              }
            }));
          XI.observe(eI), XI.observe(II), XI.observe(LI);
          for (const LI of eI.children)
            if (LI !== II) {
              XI.observe(LI);
              for (const II of LI.children) XI.observe(II)
            } return () => {
            XI.disconnect(), delete eI.dataset.pageTabs
          }
        }), [II, LI])
      }(SI, uI);
      const TI = "inGame" === XI;
      return (0, Se.jsx)("div", {
        ref: fI,
        className: "MenuPageTabs",
        children: (0, Se.jsx)("div", {
          ref: yI,
          className: "MenuPageTabsRow",
          role: "group",
          "aria-label": eI("settingsMenu:menuPages"),
          "data-pad-tabs": "1",
          children: aI.map(((II, eI) => (0, Se.jsx)(Zc, {
            entry: II,
            children: (0, Se.jsx)(Vc, {
              entry: II,
              open: jc(II, LI, KI),
              joined: eI > 0 && aI[eI - 1].page === II.page,
              inGame: TI
            })
          }, II.key)))
        })
      })
    }
    var xc = eI(2089);

    function Yc(II) {
      let {
        entryKey: LI,
        onCount: eI
      } = II;
      return (0, AI.useEffect)((() => (eI(LI, 1), () => {
        eI(LI, -1)
      })), [LI, eI]), null
    }

    function rc(II) {
      let {
        entry: LI,
        onTouchPick: eI
      } = II;
      const AI = (0, hG.c)((() => {
        eI(LI)
      }), "pointerup");
      return (0, Se.jsxs)("div", {
        ...Dc.f,
        onPointerDown: II => {
          Dc.f.onPointerDown(II), AI.onPointerDown(II)
        },
        onPointerUp: II => {
          Dc.f.onPointerUp(II), AI.onPointerUp(II)
        },
        className: "MenuPageTabsDropdownRow",
        children: [(0, Se.jsx)(Le.d, {
          name: LI.icon,
          fixedWidth: !0
        }), LI.name("MenuPageTabsDropdownRowName")]
      })
    }

    function Rc(II) {
      var LI, eI;
      let {
        page: XI
      } = II;
      const {
        t: aI
      } = (0, GI.C)(), {
        gameState: KI
      } = (0, HI.n)(["gameState"]), SI = Nc(), fI = (0, Cv.g)(), uI = (0, AI.useRef)(null), [yI, TI] = (0, AI.useState)((() => new Map)), vI = (0, AI.useCallback)(((II, LI) => {
        TI((eI => {
          var AI;
          return new Map(eI).set(II, (null !== (AI = eI.get(II)) && void 0 !== AI ? AI : 0) + LI)
        }))
      }), []);
      (0, AI.useEffect)((() => {
        const II = uI.current;
        return (0, xc.e)((() => (0, xc.z)() && (0, AX.f)(II)))
      }), []), (0, AI.useEffect)((() => {
        const II = uI.current,
          LI = new ResizeObserver((LI => {
            let [eI] = LI;
            0 === eI.contentRect.height && (0, AX.f)(II)
          }));
        return LI.observe(II), () => {
          LI.disconnect()
        }
      }), []);
      const cI = SI.filter((II => null !== II.Shown)),
        JI = SI.filter((II => {
          var LI;
          return null === II.Shown || (null !== (LI = yI.get(II.key)) && void 0 !== LI ? LI : 0) > 0
        })),
        BI = SI.find((II => jc(II, XI, fI))),
        hI = II => {
          II !== BI && ((0, NI.reportAnalyticsClick)({
            id: "menu.page_tab",
            value: II.key
          }), II.open())
        },
        pI = II => {
          (0, AX.f)(uI.current), hI(II)
        };
      return (0, Se.jsxs)("div", {
        ref: uI,
        className: "MenuPageTabsDropdown",
        onPointerDownCapture: II => {
          (0, Ie.$)(II.currentTarget)
        },
        children: [cI.map((II => (0, Se.jsx)(Zc, {
          entry: II,
          children: (0, Se.jsx)(Yc, {
            entryKey: II.key,
            onCount: vI
          })
        }, II.key))), (0, Se.jsx)(AX.c, {
          options: JI.map((II => ({
            value: II.key,
            label: (0, Se.jsx)(rc, {
              entry: II,
              onTouchPick: pI
            })
          }))),
          value: null !== (LI = null === BI || void 0 === BI ? void 0 : BI.key) && void 0 !== LI ? LI : "",
          label: (0, Se.jsxs)(Se.Fragment, {
            children: [(0, Se.jsx)(Le.d, {
              name: null !== (eI = null === BI || void 0 === BI ? void 0 : BI.icon) && void 0 !== eI ? eI : "layer-group",
              fixedWidth: !0
            }), (0, Se.jsxs)("span", {
              className: "MenuPageTabsDropdownCurrent",
              children: [null === BI || void 0 === BI ? void 0 : BI.name("MenuPageTabsDropdownName"), void 0 === BI && (0, Se.jsx)("span", {
                className: "MenuPageTabsDropdownName",
                children: aI("settingsMenu:menuPages")
              })]
            })]
          }),
          keyboard: "inGame" !== KI,
          controlClassName: "MenuPageTabsDropdownControl",
          menuClassName: "MenuPageTabsDropdownMenu",
          onChange: II => {
            const LI = JI.find((LI => LI.key === II.value));
            hI(LI)
          }
        })]
      })
    }
    var qc = eI(39373),
      tc = eI(4014),
      gc = eI(39378),
      Pc = eI(39380),
      bc = eI(5794),
      kc = eI(39383),
      oc = eI(1332);
    const IJ = (0, AI.lazy)((() => Promise.all([eI.e(147), eI.e(263), eI.e(265)]).then((() => eI(42499))).then((II => ({
      default: II.CodeEditor
    })))));

    function LJ() {
      vI.h.openPage(BI.r.WORLD_CODE)
    }

    function eJ() {
      null === vI.h.topDialog() ? vI.h.close() : vI.h.closePage(BI.r.WORLD_CODE)
    }
    const AJ = (0, AI.memo)((function(II) {
        let {
          show: LI
        } = II;
        const {
          gameState: eI
        } = (0, HI.n)(["gameState"]);
        return "inGame" === eI && (0, Se.jsx)(AI.Suspense, {
          fallback: null,
          children: (0, Se.jsx)(IJ, {
            show: LI,
            onOpen: LJ,
            onClose: eJ,
            isLobbyCode: !0
          })
        })
      })),
      XJ = (0, vu.d)() ? (0, AI.lazy)((() => Promise.all([eI.e(314), eI.e(308), eI.e(312), eI.e(316), eI.e(349), eI.e(350)]).then((() => eI(44486))))) : null,
      aJ = (0, AI.memo)((function() {
        const {
          t: II
        } = (0, GI.C)(), {
          gameState: LI,
          crosshairGameView: eI,
          everythingMenuOverLoadingScreen: KI,
          worldPanelHud: SI
        } = (0, HI.n)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), uI = (0, qc.d)("legacyNavigationBar"), yI = (0, vI.l)(), TI = (0, oc.d)(yI), JI = (0, cI.u)(TI), hI = (0, cI.m)(TI), zI = (0, cI.k)(yI), dI = (0, cI.f)(yI), CI = "inGame" === LI, {
          userContext: wI
        } = (0, aI.d)(), mI = (0, oe.usePurchasesAllowed)(), [UI, sI] = (0, AI.useState)(null), WI = (0, AI.useRef)(null), FI = (0, cI.i)(yI, BI.r.CUSTOMISATION);
        (0, AI.useEffect)((() => {
          FI && (0, NI.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, tc.g)()
          })
        }), [FI]), (0, AI.useEffect)((() => {
          !dI && HI.e.get("everythingMenuOverLoadingScreen") && HI.e.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [dI]);
        const lI = JI === BI.r.SHOP,
          nI = (0, AI.useRef)(null),
          DI = (0, AI.useCallback)((() => null !== nI.current && (0, qH.f)(nI.current)), []);
        (0, AI.useEffect)((() => vI.h.registerStepBack(DI)), [DI]);
        const OI = dI && !eI && null === (0, cI.C)(yI),
          MI = !(0, fI.isMobileApp)() && (0, bc.i)() && (0, oK.c)(wI.getPlayerRanks()),
          ZI = MI && OI && JI !== BI.r.COSMETIC_SHOP && JI !== BI.r.WORLD_CODE,
          jI = !CI,
          QI = OI && jI;
        let iI = jI || JI === BI.G ? "1" : "0.85";
        null !== SI && (iI = "0"), (0, AI.useLayoutEffect)((() => {
          if (QI) return HI.e.set({
            menuCoversPage: !0
          }), () => {
            HI.e.set({
              menuCoversPage: !1
            })
          }
        }), [QI]), (0, Pc.b)("EverythingMenuShown", OI), (0, Pc.b)("EverythingMenuCoversPage", QI);
        const VI = (0, AI.useRef)(null),
          EI = OI && CI;
        (0, gc.i)(VI, EI && hI, ".PauseMenuLeave", "leave"), (0, gc.i)(VI, EI, ".EverythingMenuBody", "menu");
        const xI = null !== JI && !lI,
          YI = xI && JI !== BI.r.WORLD_CODE && uI,
          [rI, RI] = (0, AI.useState)(null),
          [qI, tI] = (0, AI.useState)(null),
          gI = (0, AI.useMemo)((() => ({
            page: rI,
            tabs: qI,
            body: nI,
            pageTabs: YI
          })), [rI, qI, YI]),
          [PI, bI] = (0, AI.useState)(0),
          kI = PI > 0;
        (0, gc.i)(VI, EI && xI, kI ? ".MenuPageLeaveOnTabs" : ".MenuPageLeaveInBar", "pageLeave");
        const oI = (0, Se.jsx)("div", {
            className: "EverythingMenuBarTabs",
            ref: tI
          }),
          IL = (0, Se.jsx)("div", {
            className: uA()("EverythingMenuCloseButtonClickZone", {
              EverythingMenuCloseButtonInSlot: null !== UI,
              EverythingMenuCloseButtonInBar: xI
            }),
            onClick: () => {
              vI.h.closeTop()
            },
            children: (0, Se.jsx)(Ie.i, {
              className: "EverythingMenuCloseButton",
              padBack: null === UI
            })
          });
        return (0, Se.jsx)(PK.e, {
          showing: dI,
          globallyUniqueKey: Hu.b,
          alwaysMountChildren: !0,
          keepsMovement: lI,
          doGameplayStartStopOnShow: CI && JI !== BI.r.WORLD_CODE,
          children: (0, Se.jsx)(kK.b, {
            className: uA()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: KI,
              EverythingMenuWorldTouchControl: "touchControls" === SI
            }),
            show: OI,
            children: (0, Se.jsx)(bK.b, {
              close: () => {
                vI.h.back()
              },
              escDoesExit: JI !== BI.r.WORLD_CODE,
              togglePointerLock: !1,
              closeClassnameList: null !== UI ? VG : void 0,
              closeOnPressBackground: xG,
              children: (0, Se.jsxs)("div", {
                className: uA()("EverythingMenu", {
                  EverythingMenuWithBar: xI && !kI,
                  EverythingMenuWithAd: ZI
                }),
                ref: VI,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": iI
                },
                children: [(null !== JI && !xI || hI && !CI) && null === UI && IL, null !== JI && null !== UI && (0, XI.createPortal)(IL, UI), (0, Se.jsx)("div", {
                  ref: nI,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  "data-pad-tab-panel": !0,
                  children: (0, Se.jsx)(kL.h.Provider, {
                    value: gI,
                    children: (0, Se.jsxs)(kL.b.Provider, {
                      value: bI,
                      children: [(zI || CI) && (0, Se.jsx)(uy, {
                        open: zI,
                        show: hI
                      }), (0, Se.jsx)(iK, {
                        show: JI === BI.r.SETTINGS
                      }), (0, Se.jsx)(gK, {
                        show: JI === BI.r.CUSTOMISATION
                      }), (0, Se.jsx)(uG.Provider, {
                        value: sI,
                        children: (0, Se.jsx)(AI.Suspense, {
                          fallback: null,
                          children: (0, Se.jsx)(Lu, {
                            show: lI
                          })
                        })
                      }), (0, Se.jsx)(yu, {
                        show: JI === BI.r.LOBBY_LEADERBOARD
                      }), mI && (0, Se.jsx)(RH, {
                        show: JI === BI.r.COSMETIC_SHOP
                      }), !mI && (0, Se.jsx)(sH, {
                        show: JI === BI.r.COSMETIC_SHOP
                      }), (0, Se.jsx)(pv, {
                        show: JI === BI.r.SOCIAL
                      }), (0, Se.jsx)(mc, {
                        show: JI === BI.r.SEASON_PASS
                      }), (0, Se.jsx)(AJ, {
                        show: JI === BI.r.WORLD_CODE
                      }), XJ && JI === BI.G && (0, Se.jsx)(AI.Suspense, {
                        fallback: null,
                        children: (0, Se.jsx)(XJ, {})
                      })]
                    })
                  })
                }), xI && (0, Se.jsxs)("div", {
                  className: uA()("EverythingMenuBar", {
                    EverythingMenuBarCornerOnly: kI,
                    EverythingMenuBarWithPageTabs: YI
                  }),
                  "data-taps-while-playing": "touchControls" === SI ? "" : void 0,
                  children: [(0, Se.jsxs)("div", {
                    className: "EverythingMenuBarStart",
                    children: [!kI && (0, Se.jsx)(hu.e, {
                      place: "bar"
                    }), YI && (0, Se.jsx)(Rc, {
                      page: JI
                    }), YI && oI, (0, Se.jsx)("div", {
                      className: "EverythingMenuBarPage",
                      ref: RI
                    })]
                  }), !YI && oI, YI && (0, Se.jsx)(Ec, {
                    page: JI
                  }), (0, Se.jsxs)("div", {
                    className: "EverythingMenuBarControls",
                    children: [!CI && (0, pI.isDiscordClient)() && (0, Se.jsx)(Ie.N, {
                      className: "EverythingMenuDiscordExit",
                      onClick: () => {
                        (0, iA.t)()
                      },
                      children: II("settingsMenu:exitGame")
                    }), mI && (0, Se.jsx)(nc, {}), null === UI && IL]
                  })]
                }), (0, Se.jsx)(AI.Suspense, {
                  fallback: null,
                  children: (0, Se.jsx)(kc.b, {})
                }), MI && (0, Se.jsx)(kK.b, {
                  ref: WI,
                  className: uA()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: lI
                  }),
                  show: ZI,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, Se.jsx)(tH.c, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: WI
                    },
                    showing: ZI,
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
  39292: (II, LI, eI) => {
    eI.d(LI, {
      b: () => GI,
      e: () => uI
    });
    const AI = eI.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      XI = eI.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      aI = eI.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      KI = eI.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      SI = eI.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      fI = new Map([
        [2100, AI],
        [5250, aI],
        [11e3, KI],
        [22e3, SI]
      ]);

    function GI(II) {
      return fI.get(II)
    }
    const uI = XI
  },
  39327: (II, LI, eI) => {
    eI.d(LI, {
      e: () => cI,
      h: () => BI
    });
    eI(39333);
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(1438),
      SI = eI(1533),
      fI = eI(1853),
      GI = eI(4546),
      uI = eI(1771),
      yI = eI(4089),
      TI = eI(4917),
      HI = eI(3143),
      vI = eI(1336);

    function cI(II) {
      let {
        endsAt: LI,
        className: eI,
        children: AI
      } = II;
      return (0, vI.jsxs)(SI.b, {
        level: 2,
        as: "span",
        className: aI()("NewPlayerDealClock", eI),
        children: [(0, vI.jsx)(uI.d, {
          name: "hourglass"
        }), (0, vI.jsx)(GI.d, {
          toTime: LI
        }), AI]
      })
    }

    function JI(II) {
      let {
        offered: LI,
        needsLogin: eI,
        busy: AI,
        highlight: XI,
        lit: GI,
        onBuy: uI
      } = II;
      const {
        t: cI
      } = (0, KI.C)(), {
        pack: JI
      } = LI, BI = (0, TI.g)(LI.package), hI = cI("newPlayerDeal:split", {
        usual: JI.usualGems.toLocaleString(),
        bonus: (JI.gems - JI.usualGems).toLocaleString()
      });
      return (0, vI.jsxs)(SI.b, {
        level: 2,
        className: aI()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: XI
        }),
        children: [(0, vI.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [GI && (0, vI.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, vI.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, vI.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, vI.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, vI.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, vI.jsx)("img", {
            src: HI.c[LI.tier],
            alt: "",
            draggable: !1
          }), (0, vI.jsx)(SI.b, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: cI("newPlayerDeal:tag")
          })]
        }), (0, vI.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, vI.jsx)(yI.k, {
            className: "NewPlayerDealPackAmount",
            amount: JI.gems
          }), GI && (0, vI.jsx)(SI.b, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: hI
          }), !GI && (0, vI.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: hI
          })]
        }), (0, vI.jsx)(fI.k, {
          className: "NewPlayerDealBuy",
          loading: AI,
          onClick: uI,
          ariaLabel: cI("newPlayerDeal:buyLabel", {
            amount: JI.gems.toLocaleString(),
            price: BI
          }),
          children: cI(eI ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: BI
          })
        })]
      })
    }

    function BI(II) {
      let {
        view: LI,
        needsLogin: eI,
        busy: XI,
        highlight: fI,
        lit: GI = !1,
        limitBelow: uI = !0,
        onBuy: yI
      } = II;
      const {
        t: TI
      } = (0, KI.C)();
      return (0, vI.jsxs)("div", {
        className: aI()("NewPlayerDealPacks", LI.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [LI.packs.map(((II, LI) => (0, vI.jsxs)(AI.Fragment, {
          children: [LI > 0 && (0, vI.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, vI.jsx)("i", {})
          }), (0, vI.jsx)(JI, {
            offered: II,
            needsLogin: eI,
            busy: XI,
            highlight: fI === II.pack.packageId,
            lit: GI,
            onBuy: () => {
              yI(II)
            }
          })]
        }, II.pack.packageId))), uI && (0, vI.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, vI.jsx)(SI.b, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: TI("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39336: (II, LI, eI) => {
    eI.d(LI, {
      e: () => WI,
      i: () => lI,
      k: () => sI
    });
    eI(39333);
    var AI = eI(4616),
      XI = eI(1887),
      aI = eI(4605),
      KI = eI(4665),
      SI = eI(4753),
      fI = eI(4734),
      GI = eI(4640),
      uI = eI(1438),
      yI = eI(1736),
      TI = eI(1367),
      HI = eI(1853),
      vI = eI(1771),
      cI = eI(4089),
      JI = eI(4558),
      BI = eI(4680),
      hI = eI(4518),
      pI = eI(4525),
      zI = eI(4530),
      dI = eI(1336);
    const CI = new SI.e(GI.getBillingClient, GI.addPurchaseRecordListener);

    function wI(II, LI) {
      return (null === II || !(0, hI.p)(II)) && ((0, XI.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${LI.pack.packageId}`
      }), null !== II && (0, hI.w)(II), (0, BI.x)() || WI(LI.pack.gems), !0)
    }
    const mI = "newPlayerDeal";

    function UI(II, LI) {
      const eI = II.packs[LI];
      return void 0 === eI ? null : {
        pkg: eI.package,
        hostInput: (0, fI.c)(mI, null)
      }
    }

    function sI(II, LI) {
      const eI = null === (0, pI.h)() && !LI;
      (0, fI.k)(eI ? UI(II, 0) : null), (0, fI.k)(eI ? UI(II, 1) : null)
    }

    function WI(II) {
      yI.NotificationProvider.showCustomPopup({
        body: LI => (0, dI.jsx)(FI, {
          gems: II,
          close: LI
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function FI(II) {
      let {
        gems: LI,
        close: eI
      } = II;
      const {
        t: AI
      } = (0, uI.C)();
      return (0, dI.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, dI.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, dI.jsx)(vI.d, {
            name: "circle-check"
          }), (0, dI.jsx)(cI.k, {
            amount: LI
          }), (0, dI.jsx)("span", {
            children: AI("newPlayerDeal:added")
          })]
        }), (0, dI.jsx)(HI.k, {
          className: "NewPlayerDealAddedOk",
          onClick: eI,
          children: AI("general:ok")
        })]
      })
    }

    function lI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: eI
      } = (0, TI.d)(), XI = (II, eI) => {
        LI(), (0, aI.d)(II, eI, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: SI,
        notice: fI,
        buy: uI
      } = (0, KI.b)(XI), yI = (0, GI.usePageBillingEligible)(eI), HI = (0, pI.h)(), vI = null === HI ? !yI : HI.guest && !eI.isLoggedIn();
      return {
        purchaseUnderWay: SI,
        notice: fI,
        needsLogin: vI,
        buyPack: function(LI, aI) {
          (0, hI.E)("new_player_deal.buy", (0, zI.d)(LI.arm, II, aI.pack.packageId)), null === HI ? uI(function(II) {
            return {
              sku: II.pack.packageId,
              tier: II.tier,
              amount: II.pack.gems,
              bonusPercent: 0,
              package: II.package
            }
          }(aI), null, mI, {
            followPending: !1
          }).then((II => {
            ! function(II, LI, eI) {
              const XI = (0, hI.b)(LI);
              switch (II.kind) {
                case "completed":
                  wI(XI, eI);
                  break;
                case "pending":
                case "blocked":
                  CI.followForPage(II.intentId, (() => {
                    JI.premiumCurrencyWalletStore.refresh(), wI(XI, eI)
                  }));
                  break;
                case "unknownPackage":
                  (0, hI.N)(LI, null);
                  break;
                case "failed":
                  II.errorKey === AI.f.newPlayerDealUnavailable && (0, hI.N)(LI, null)
              }
            }(II, eI, aI)
          })) : vI ? XI(aI.pack.packageId, null) : wI((0, hI.b)(eI), aI) && (0, BI.x)() && (0, BI.L)({
            amount: aI.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: aI.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39383: (II, LI, eI) => {
    eI.d(LI, {
      b: () => CI,
      f: () => mI,
      j: () => wI
    });
    var AI = eI(73),
      XI = eI(435),
      aI = eI(4126),
      KI = eI(1533),
      SI = eI(1853),
      fI = eI(1771),
      GI = eI(1438),
      uI = eI(26),
      yI = eI(1326),
      TI = eI(39386),
      HI = eI(9928),
      vI = eI(39389);
    const cI = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function JI(II, LI) {
      const eI = 0 === II.kills ? null : LI(1 === II.kills && II.finalKill ? "postMatch:potgFinalKill" : cI[Math.min(II.kills, cI.length - 1)]);
      if (0 === II.beds) return null !== eI && void 0 !== eI ? eI : "";
      if (null === eI) return 1 === II.beds ? LI("postMatch:potgBedBreak") : LI("postMatch:potgBedBreaks", {
        count: String(II.beds)
      });
      const AI = 1 === II.beds ? LI("postMatch:potgBedBreakJoined") : LI("postMatch:potgBedBreaks", {
        count: String(II.beds)
      });
      return LI("postMatch:potgKillsAndBeds", {
        kills: eI,
        beds: AI
      })
    }
    var BI = eI(39397),
      hI = eI(1336);
    let pI = null;
    const zI = new Set;

    function dI() {
      const II = wI(),
        LI = function() {
          const [II, LI] = (0, AI.useState)(pI);
          return (0, AI.useEffect)((() => {
            const II = () => {
              LI(pI)
            };
            return zI.add(II), II(), () => {
              zI.delete(II)
            }
          }), []), II
        }(),
        eI = (0, BI.l)(),
        XI = (0, TI.b)(),
        {
          isUiHidden: aI
        } = (0, uI.n)(["isUiHidden"]);
      return null === II || LI === II.key || eI || XI || aI ? null : II
    }

    function CI() {
      const II = dI(),
        LI = function() {
          const {
            isTouchScreen: II,
            menuStack: LI
          } = (0, uI.n)(["isTouchScreen", "menuStack"]);
          return !II && (0, yI.f)(LI) && !(0, yI.i)(LI, XI.r.SHOP) && !(0, yI.i)(LI, XI.r.WORLD_CODE)
        }(),
        {
          crosshairGameView: eI
        } = (0, uI.n)(["crosshairGameView"]);
      return null === II || !LI || eI ? null : (0, hI.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, hI.jsx)(mI, {
          offer: II,
          close: () => {
            ! function(II) {
              pI = II;
              for (const LI of zI) LI()
            }(II.key)
          }
        })
      })
    }

    function wI() {
      const II = (0, aI.j)("matchReplay");
      return null !== II && (0, HI.f)(II.key) ? null : II
    }

    function mI(II) {
      let {
        offer: LI,
        close: eI
      } = II;
      const {
        t: AI
      } = (0, GI.C)();
      return (0, hI.jsxs)(KI.b, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== LI.play && (0, hI.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, hI.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: AI("postMatch:playOfTheGame", {
              name: LI.play.name
            })
          }), (0, hI.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: JI(LI.play, AI)
          })]
        }), (0, hI.jsxs)(SI.g, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var II, eI;
            (0, HI.m)(LI.key, null !== (II = null === (eI = LI.play) || void 0 === eI ? void 0 : eI.playerEntityId) && void 0 !== II ? II : null).catch(vI.c)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, hI.jsx)(fI.d, {
            name: "play"
          }), " ", null !== LI.play ? AI("postMatch:watch") : AI("postMatch:watchMatch")]
        }), void 0 !== eI && (0, hI.jsx)(SI.i, {
          className: "MatchReplayCardClose",
          onClick: eI,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  38849: (II, LI, eI) => {
    eI.d(LI, {
      e: () => HI
    });
    var AI = eI(73),
      XI = eI(1518),
      aI = eI(1438),
      KI = eI(121),
      SI = eI(38855),
      fI = eI(1367),
      GI = eI(1853),
      uI = eI(2203),
      yI = eI(1771),
      TI = eI(1336);

    function HI(II) {
      var LI;
      let {
        onRenamed: eI,
        passEscape: HI = !1,
        autoFocus: vI = !1
      } = II;
      const {
        t: cI
      } = (0, aI.C)(), {
        userContext: JI
      } = (0, fI.d)(), [BI, hI] = (0, AI.useState)(null !== (LI = JI.getPlayerName()) && void 0 !== LI ? LI : ""), [pI, zI] = (0, AI.useState)(null), [dI, CI] = (0, AI.useState)(!1), wI = (0, AI.useRef)(null), mI = (0, AI.useRef)(eI);
      mI.current = eI;
      const UI = (0, AI.useRef)(!0);

      function sI(II) {
        II !== BI && ((0, XI.n)(II) ? (II = (0, XI.r)(II), zI(cI("homePage:nameCharacters"))) : zI(null), wI.current && (wI.current.value = II), hI(II))
      }
      return (0, AI.useEffect)((() => (UI.current = !0, () => {
        UI.current = !1
      })), []), (0, AI.useEffect)((() => {
        var II;
        hI(null !== (II = JI.getPlayerName()) && void 0 !== II ? II : "")
      }), [JI]), (0, AI.useEffect)((() => {
        const II = wI.current;
        vI && II && (II.focus(), II.setSelectionRange(II.value.length, II.value.length))
      }), []), (0, TI.jsxs)(TI.Fragment, {
        children: [(0, TI.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, TI.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [KI.featureFlags.canChangeName && (0, TI.jsx)(uI.c, {
              className: "EnterName",
              placeholderText: cI("homePage:enterName"),
              maxLength: XI.g,
              defaultValue: BI,
              onValueChange: II => {
                sI(II)
              },
              forcedText: dI || !KI.featureFlags.canChangeName ? BI : null,
              blurOnEnter: !0,
              passEscape: HI,
              domRef: wI
            }), (0, TI.jsx)(GI.f, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                sI((0, XI.f)())
              },
              children: (0, TI.jsx)(yI.d, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !KI.featureFlags.canChangeName && (0, TI.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, XI.d)(BI, !KI.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, TI.jsx)(GI.f, {
            className: "ChooseNameButton",
            disabled: dI || BI === JI.getPlayerName(),
            onClick: () => {
              BI.length < XI.j ? zI(cI("homePage:changeNameMinLengthError", {
                length: XI.j
              })) : BI.length > XI.g ? zI(cI("homePage:changeNameMaxLengthError", {
                length: XI.g
              })) : (CI(!0), zI(null), (0, SI.h)(JI, BI).then((II => {
                var LI;
                "changed" === II.outcome && (null === (LI = mI.current) || void 0 === LI || LI.call(mI, II.name));
                UI.current && (CI(!1), "taken" === II.outcome ? zI(cI("homePage:nameTaken")) : "refused" === II.outcome ? zI(II.message) : "failed" === II.outcome && zI(cI((0, SI.f)(II.failure))))
              })))
            },
            children: cI("general:choose")
          })]
        }), pI && (0, TI.jsx)("div", {
          className: "ChooseAccNameError",
          children: pI
        })]
      })
    }
  },
  39203: (II, LI, eI) => {
    eI.d(LI, {
      d: () => TI
    });
    var AI = eI(1533),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(1887),
      SI = eI(1880),
      fI = eI(2734),
      GI = eI(2492),
      uI = eI(1336);

    function yI(II) {
      return Array.isArray(II) ? II.map((II => "object" === typeof II && "style" in II && II.style ? {
        ...II,
        style: {
          ...II.style,
          colour: void 0,
          color: void 0
        }
      } : II)) : II
    }

    function TI(II) {
      var LI, eI;
      let {
        title: XI,
        buttonText: TI,
        onClick: HI,
        analyticsClick: vI,
        touchPressOn: cI,
        compact: JI = !1
      } = II;
      return (0, uI.jsxs)(AI.b, {
        level: 2,
        className: aI()("ShopHyperOffer", {
          Compact: JI
        }),
        "data-pad-focusable": !0,
        ...(0, KI.getAnalyticsClickAttributes)(vI),
        ...cI ? (0, SI.c)(HI, cI) : {
          onClick: HI
        },
        children: [(0, uI.jsx)(fI.b, {
          className: "ShopHyperOfferLogo"
        }), (0, uI.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, uI.jsx)(GI.b, {
            text: null !== (LI = yI(XI)) && void 0 !== LI ? LI : ""
          })
        }), !JI && void 0 !== TI && (0, uI.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, uI.jsx)(GI.b, {
            text: null !== (eI = yI(TI)) && void 0 !== eI ? eI : ""
          })
        })]
      })
    }
  },
  38866: (II, LI, eI) => {
    eI.d(LI, {
      c: () => yI,
      e: () => uI
    });
    var AI = eI(1438),
      XI = eI(121),
      aI = eI(7074),
      KI = eI(1367),
      SI = eI(1853),
      fI = eI(1771),
      GI = eI(1336);

    function uI(II) {
      return XI.featureFlags.useLogin && (null !== II.loggedInInfo || II.isLoggedIn())
    }

    function yI(II) {
      let {
        className: LI
      } = II;
      const {
        t: eI
      } = (0, AI.C)(), {
        userContext: XI
      } = (0, KI.d)();
      return uI(XI) ? (0, GI.jsxs)(SI.N, {
        onClick: () => {
          (0, aI.f)(XI.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: XI.type
        },
        className: LI,
        children: [(0, GI.jsx)(fI.d, {
          name: "right-from-bracket"
        }), eI("auth:signOut")]
      }) : null
    }
  },
  38871: (II, LI, eI) => {
    eI.d(LI, {
      c: () => BI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(6928),
      KI = eI(1438),
      SI = eI(1771),
      fI = eI(1853),
      GI = eI(1905),
      uI = eI(1736),
      yI = eI(4307),
      TI = eI(1533),
      HI = eI(1336);
    const vI = {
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

    function cI(II) {
      let {
        platform: LI
      } = II;
      const eI = "youtube" === LI;
      return (0, HI.jsxs)("span", {
        className: XI()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: eI
        }),
        children: [eI && (0, HI.jsx)(yI.b, {
          variant: "white"
        }), !eI && (0, HI.jsx)(SI.d, {
          name: vI[LI].icon,
          kit: "brands"
        })]
      })
    }

    function JI(II) {
      let {
        platform: LI,
        link: eI,
        editable: AI,
        userContext: XI,
        onLinksUpdated: yI
      } = II;
      const {
        t: JI
      } = (0, KI.C)(), BI = vI[LI];
      if (!eI && !AI) return null;

      function hI() {
        var II;
        if (!XI || !yI) return;
        uI.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: BI.name
            }
          },
          prefixText: aI.t[LI],
          placeholderText: "playBloxd",
          initialValue: null !== (II = null === eI || void 0 === eI ? void 0 : eI.handle) && void 0 !== II ? II : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: eI ? "general:remove" : void 0
        }).getResult().then((async II => {
          if ("notificationTornDown" !== II && null !== II) try {
            "submit" === II.type ? await GI.b.setSocialLink(XI, LI, II.value) : await GI.b.clearSocialLink(XI, LI), yI()
          } catch (eI) {
            console.error("Failed to update social link", eI), uI.NotificationProvider.showAlertPopup({
              title: eI.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (eI) {
        const II = `@${eI.handle}`;
        return (0, HI.jsxs)(TI.b, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": BI.color
          },
          href: eI.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, HI.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, HI.jsx)(cI, {
              platform: LI
            }), (0, HI.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, HI.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: II
              })
            })]
          }), AI && (0, HI.jsx)(TI.b, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, fI.fb)({
              stopPropagation: !0
            }),
            onClick: II => {
              II.stopPropagation(), II.preventDefault(), hI()
            },
            children: (0, HI.jsx)(SI.d, {
              name: "pen-to-square"
            })
          }), !AI && (0, HI.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, HI.jsx)(SI.d, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, HI.jsxs)(TI.b, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": BI.color
        },
        ...(0, fI.fb)(),
        onClick: () => {
          hI()
        },
        children: [(0, HI.jsx)(cI, {
          platform: LI
        }), (0, HI.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, HI.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: BI.name
          }), (0, HI.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: JI("homePage:profileSocialLinkAdd")
          })]
        }), (0, HI.jsx)(TI.b, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, HI.jsx)(SI.d, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function BI(II) {
      let {
        socialLinks: LI,
        editable: eI = !1,
        userContext: AI,
        onLinksUpdated: XI
      } = II;
      if (!eI && 0 === LI.length) return null;
      const KI = new Map(LI.map((II => [II.platform, II]))),
        SI = eI ? aI.r : LI.map((II => II.platform));
      return (0, HI.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, HI.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: SI.map((II => (0, HI.jsx)(JI, {
            platform: II,
            link: KI.get(II),
            editable: eI,
            userContext: AI,
            onLinksUpdated: XI
          }, II)))
        })
      })
    }
  },
  39284: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI
    });
    var AI = eI(1336);

    function XI(II) {
      let {
        title: LI
      } = II;
      return (0, AI.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, AI.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: LI
        })
      })
    }
  },
  38806: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      prefetchStoreOffers: () => SI
    });
    var AI = eI(26),
      XI = eI(4638),
      aI = eI(2309),
      KI = eI(9826);

    function SI(II) {
      let LI = !1;
      (0, aI.c)((() => {
        (0, XI.o)();
        (LI || void 0 === II ? "landingPage" === AI.e.get("gameState") : II) && (0, KI.d)()
      })), LI = !0
    }
  },
  39175: (II, LI, eI) => {
    eI.d(LI, {
      e: () => aI
    });
    var AI = eI(6834),
      XI = eI(6826);

    function aI(II) {
      let {
        children: LI,
        showing: eI,
        globallyUniqueKey: aI,
        alwaysMountChildren: KI = !1,
        doGameplayStartStopOnShow: SI = !0,
        keepsMovement: fI = !1
      } = II;
      return (0, XI.d)(!0, eI, aI, fI), (0, AI.c)(SI, eI), eI || KI ? LI : null
    }
  },
  39228: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(1336);

    function KI(II) {
      let {
        owned: LI,
        total: eI
      } = II;
      return eI <= 1 ? null : (0, aI.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: eI
        }, ((II, eI) => (0, aI.jsx)("span", {
          className: XI()("TierPip", {
            Filled: eI < LI
          })
        }, eI)))
      })
    }
  },
  39168: (II, LI, eI) => {
    eI.d(LI, {
      c: () => yI,
      e: () => cI,
      i: () => JI
    });
    var AI = eI(73),
      XI = eI(435),
      aI = eI(26),
      KI = eI(1326),
      SI = eI(4473),
      fI = eI(4482),
      GI = eI(29);
    let uI = null;

    function yI() {
      uI = null
    }

    function TI(II) {
      const LI = II.getOwnedCosmeticPacks(),
        eI = (0, fI.b)(II.dailyDrop, LI);
      return (II, AI) => (0, SI.v)(II, AI, LI) || (0, fI.f)(eI, II, AI)
    }

    function HI(II, LI) {
      const eI = {};
      for (const AI of Object.keys(II)) {
        const XI = II[AI];
        void 0 !== XI && LI(AI, XI) && (eI[AI] = XI)
      }
      return eI
    }

    function vI(II, LI) {
      return null === uI || (0, KI.u)(II) !== XI.r.CUSTOMISATION || uI.account !== LI ? null : uI
    }

    function cI(II) {
      (0, AI.useEffect)((() => {
        yI()
      }), []);
      const [LI] = (0, AI.useState)((() => {
        const LI = vI(aI.e.get("menuStack"), II.whamm);
        if (null === LI) return null;
        const eI = function(II, LI, eI, AI, XI) {
          const aI = {},
            KI = {};
          let SI = !1,
            fI = !1;
          for (const uI of Object.keys(II)) {
            const GI = II[uI];
            if (void 0 === GI || eI[uI] !== AI[uI]) continue;
            const yI = XI(uI, GI);
            LI[uI] !== GI || yI ? (aI[uI] = GI, KI[uI] = yI, SI ||= yI) : fI = !0
          }
          if (!SI) return {};
          if (!fI) return aI;
          const GI = {};
          for (const uI of Object.keys(aI)) KI[uI] && (GI[uI] = aI[uI]);
          return GI
        }(LI.triedOn, LI.lockedThen, LI.worn, II.getPlayerCosmetics(), TI(II));
        return {
          ...LI,
          triedOn: eI
        }
      }));
      return LI
    }

    function JI(II, LI, eI) {
      const SI = (0, AI.useRef)({
        userContext: II,
        state: LI,
        scrollTop: eI
      });
      SI.current = {
        userContext: II,
        state: LI,
        scrollTop: eI
      }, (0, AI.useEffect)((() => () => {
        const II = SI.current;
        ! function(II, LI) {
          const eI = (0, KI.i)(II, XI.r.CUSTOMISATION) && (0, KI.u)(II) !== XI.r.CUSTOMISATION;
          uI = eI ? LI : null
        }(aI.e.get("menuStack"), function(II, LI, eI, AI) {
          return {
            ...LI,
            account: II.whamm,
            scrollTop: eI,
            worn: {
              ...II.getPlayerCosmetics()
            },
            lockedThen: HI(LI.triedOn, AI)
          }
        }(II.userContext, II.state, II.scrollTop(), TI(II.userContext)))
      }), [])
    }
    GI.i.subscribe("appManagerUpdated|menuStack", (II => {
      ! function(II) {
        null === uI || (0, KI.i)(II, XI.r.CUSTOMISATION) || (uI = null)
      }(II)
    }))
  },
  39243: (II, LI, eI) => {
    eI.d(LI, {
      c: () => GI,
      f: () => fI,
      h: () => SI
    });
    var AI = eI(162);
    const XI = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let aI = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      KI = XI;
    new Map, new Map, new Map;

    function SI(II) {
      var LI;
      return null !== (LI = (0, AI.b)(aI, II)) && void 0 !== LI ? LI : null
    }

    function fI(II) {
      var LI;
      return null !== (LI = (0, AI.b)(KI, II)) && void 0 !== LI ? LI : null
    }

    function GI(II, LI) {
      const eI = II[LI];
      return void 0 === eI || null === ("pet" === LI ? SI(eI) : fI(eI)) ? null : eI
    }
  },
  39161: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      g: () => KI,
      i: () => fI,
      l: () => GI,
      o: () => SI
    });
    var AI = eI(121),
      XI = eI(2303);
    const aI = ".bloxdreplay",
      KI = "application/octet-stream";

    function SI() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${aI}`
    }

    function fI() {
      return !(0, AI.isMobileApp)()
    }

    function GI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SI();
      return (0, XI.e)(new Blob([II], {
        type: KI
      }), LI), LI
    }
  },
  9960: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      e: () => aI
    });
    var AI = eI(9938);
    let XI = {
      open: async () => {
        throw new Error(AI.b.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function aI(II) {
      XI = II
    }

    function KI() {
      return XI
    }
  },
  9938: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      e: () => GI,
      f: () => uI,
      h: () => fI
    });
    var AI = eI(29);
    const XI = 1500,
      aI = 1e3,
      KI = {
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
      SI = new Set(Object.values(KI).filter((II => "Error" === II.type)).map((II => II.text)));

    function fI(II) {
      return II instanceof Error && SI.has(II.message) ? II.message : void 0
    }

    function GI(II) {
      AI.i.zy("hideBottomMessage", II.text)
    }

    function uI(II) {
      var LI;
      const eI = null !== (LI = II.timeoutMs) && void 0 !== LI ? LI : "Error" === II.type ? XI : aI;
      AI.i.zy("showBottomMessage", {
        message: II.text,
        timeoutLength: eI,
        type: II.type
      })
    }
  },
  39131: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      g: () => XI
    });
    var AI = eI(26);

    function XI(II, LI) {
      return II && !LI
    }

    function aI() {
      return XI(AI.e.get("isTouchScreen"), AI.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  39236: (II, LI, eI) => {
    eI.d(LI, {
      d: () => AI
    });
    const AI = (0, eI(1794).l)((II => II.PadLobbyShortcuts))
  },
  39230: (II, LI, eI) => {
    eI.d(LI, {
      A: () => TI,
      E: () => fI,
      H: () => uI,
      I: () => hI,
      b: () => aI,
      c: () => XI,
      f: () => SI,
      h: () => yI,
      l: () => GI,
      o: () => KI,
      p: () => cI,
      s: () => JI,
      w: () => pI,
      z: () => HI
    });
    var AI = eI(441);
    const XI = "bedwarsHud:",
      aI = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function KI(II) {
      if ("" !== II) return {
        "--team": (0, AI.N)(II),
        "--teamText": (0, AI.P)(II)
      }
    }

    function SI(II) {
      return `${(0,AI.J)(II)} Bed`
    }

    function fI(II) {
      const LI = /^_?(\w+) Bed$/.exec(II);
      return LI ? (0, AI.F)(LI[1]) : null
    }

    function GI(II, LI) {
      return II(`${XI}team_${LI}`)
    }

    function uI(II, LI) {
      return [...II.filter((II => {
        let [eI] = II;
        return eI === LI
      })), ...II.filter((II => {
        let [eI] = II;
        return eI !== LI
      }))]
    }

    function yI(II, LI) {
      return II(`${XI}phase_${LI}`)
    }

    function TI(II) {
      switch (II) {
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

    function HI(II) {
      return "slowerRespawns" === II ? "hourglass" : "shield-halved"
    }
    const vI = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function cI(II, LI, eI) {
      return vI.has(LI) ? II(`${XI}upgrade_${LI}`, {
        level: (0, AI.G)(eI)
      }) : II("alarm" === LI && eI >= 2 ? `${XI}upgrade_recallAlarm` : `${XI}upgrade_${LI}`)
    }

    function JI(II) {
      return II.chest ? null : aI.map((LI => {
        let eI = 0;
        for (const XI of II.player) {
          var AI;
          if ((null === XI || void 0 === XI ? void 0 : XI.name) === LI) eI += null !== (AI = XI.amount) && void 0 !== AI ? AI : 1
        }
        return eI
      })).join(",")
    }

    function BI(II) {
      return II.split(",").map(Number)
    }

    function hI(II, LI) {
      const eI = null === LI ? void 0 : BI(LI);
      return Object.fromEntries(aI.map(((LI, AI) => {
        var XI;
        const aI = II[LI],
          KI = null !== (XI = null === aI || void 0 === aI ? void 0 : aI.amount) && void 0 !== XI ? XI : 0,
          SI = null === aI || void 0 === aI ? void 0 : aI.inventoryAmount;
        return [LI, eI && void 0 !== SI ? Math.max(0, KI + eI[AI] - SI) : KI]
      })))
    }

    function pI(II, LI) {
      const eI = BI(LI);
      return aI.every(((LI, AI) => {
        var XI;
        return (null === (XI = II[LI]) || void 0 === XI ? void 0 : XI.inventoryAmount) === eI[AI]
      }))
    }
  },
  7926: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI.g,
      f: () => XI,
      i: () => AI.k
    });
    var AI = eI(7931);
    const XI = [!1, !0].flatMap((II => ["terrain", "liquid", "model", "sky"].map((LI => ({
      strict: II,
      program: LI
    })))))
  },
  10150: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI,
      g: () => aI
    });
    var AI = eI(42);
    const XI = "shaderPack";
    async function aI() {
      var II;
      let LI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (II = await AI.d.getItem(XI, LI)) && void 0 !== II ? II : null
    }
  },
  38855: (II, LI, eI) => {
    eI.d(LI, {
      c: () => hI,
      f: () => GI,
      h: () => cI,
      k: () => vI
    });
    var AI = eI(707),
      XI = eI(1518),
      aI = eI(1451),
      KI = eI(1374),
      SI = eI(2290);
    const fI = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function GI(II) {
      return fI[II]
    }

    function uI(II) {
      return (0, SI.d)(II) ? "outdated" : II instanceof AI.d ? 429 === II.httpCode ? "busy" : "server" : "offline"
    }

    function yI(II, LI, eI) {
      return (0, KI.postJsonWithMetricsCookiesAndJsonResponse)(`${aI.clientSideServerUrls.indexUrl}${LI}`, eI, {
        retries: 3
      }, II.getMetricsCookies()).catch((II => (console.error("Bad response from the server when trying to change name:", LI, II), {
        outcome: "failed",
        failure: uI(II)
      })))
    }

    function TI(II) {
      return "outcome" in II && "failed" === II.outcome
    }

    function HI(II) {
      return console.error("Error when trying to get with new name from DB", II), {
        outcome: "refused",
        message: II
      }
    }
    async function vI(II) {
      const LI = await yI(II, "/index/name/random", {});
      return TI(LI) ? LI : "err" in LI ? HI(LI.err) : (II.setPlayerName(LI.name), {
        outcome: "changed",
        name: LI.name
      })
    }
    async function cI(II, LI) {
      const eI = await yI(II, "/index/name/update", {
        name: LI
      });
      return TI(eI) ? eI : "err" in eI ? HI(eI.err) : eI.nameExists ? {
        outcome: "taken"
      } : (II.setPlayerName(LI), {
        outcome: "changed",
        name: LI
      })
    }

    function JI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const AI = 1 === LI ? 1 : 10 ** (LI - 1),
        aI = String(AI + Math.floor(eI() * (10 ** LI - AI)));
      return `${II.slice(0,XI.g-LI)}${aI}`
    }
    const BI = [1, 2, 3, 4];
    async function hI(II, LI) {
      const eI = await cI(II, LI);
      if ("taken" !== eI.outcome) return eI;
      for (const AI of BI) {
        const eI = JI(LI, AI),
          XI = await cI(II, eI);
        if ("taken" !== XI.outcome) return XI
      }
      return {
        outcome: "taken"
      }
    }
  },
  39122: (II, LI, eI) => {
    eI.d(LI, {
      c: () => SI,
      e: () => aI,
      g: () => KI
    });
    var AI = eI(38975);
    let XI = null;

    function aI(II) {
      XI = null === II ? null : {
        ...II
      }
    }

    function KI(II) {
      return null === XI ? II : {
        horizontal: Math.min(II.horizontal, XI.horizontal),
        vertical: Math.min(II.vertical, XI.vertical)
      }
    }

    function SI(II) {
      const [LI, eI] = (0, AI.b)(II);
      return null === XI ? [LI, eI] : [Math.max(II[0], Math.min(LI, XI.horizontal)), Math.max(II[1], Math.min(eI, XI.vertical))]
    }
  },
  39115: (II, LI, eI) => {
    eI.d(LI, {
      e: () => SI,
      i: () => fI
    });
    var AI = eI(26);
    const XI = 24,
      aI = "farNametags",
      KI = 1e5;

    function SI() {
      var II;
      return null === (II = AI.e.get("showDistantNametags")) || void 0 === II || II
    }

    function fI() {
      var II;
      return null !== (II = function() {
        const II = new URLSearchParams(window.location.search).get(aI),
          LI = null === II || "" === II ? NaN : Number(II);
        return Number.isFinite(LI) && LI >= 0 ? Math.min(LI, KI) : null
      }()) && void 0 !== II ? II : SI() ? 0 : XI
    }
  },
  39129: (II, LI, eI) => {
    eI.d(LI, {
      b: () => GI,
      f: () => TI,
      h: () => yI
    });
    var AI = eI(936),
      XI = eI(5786),
      aI = eI(121),
      KI = eI(775),
      SI = eI(1018);
    const fI = new Set;

    function GI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fI;
      if (SI.e) return;
      const LI = (0, aI.pageOperatingSystem)();
      if ("android" !== LI && "windows" !== LI) return;
      if ("windows" === LI) {
        if ((0, SI.d)("webgl_default")) return;
        return II => "qualcomm" === (0, aI.normaliseGpuVendor)((0, KI.b)(II).vendor)
      }
      const eI = (0, AI.t)();
      return null !== eI && II.has(eI) ? II => (0, AI.r)((0, KI.b)(II).vendor, eI) : "compat" === (0, XI.g)() ? function(II) {
        if (null !== II && XI.d.has(II)) return;
        return LI => {
          const {
            vendor: eI,
            architecture: SI
          } = (0, KI.b)(LI);
          return null !== II ? function(II, LI) {
            return (0, AI.r)(II, LI) || (0, AI.k)(II, "") === LI
          }(eI, II) : !uI.has((0, aI.normaliseGpuVendor)(eI)) && !XI.d.has((0, AI.k)(eI, SI))
        }
      }(eI) : void 0
    }
    const uI = new Set(["arm", "powervr"]);

    function yI(II, LI) {
      return "override" === II ? () => !0 : LI()
    }
    async function TI() {
      try {
        const II = GI(),
          LI = navigator.gpu;
        if (void 0 === II || void 0 === LI) return !1;
        const eI = await (0, KI.n)(LI, {
          seed: !1,
          compatibility: II
        });
        return "string" !== typeof eI && eI.compatibility && !(0, KI.i)(eI.adapter)
      } catch (II) {
        return console.error("WebGPU compatibility-mode adapter request failed.", II), !1
      }
    }
  },
  9533: (II, LI, eI) => {
    function AI(II) {
      let LI = aI[II];
      const eI = II.split(" ");
      if (eI.splice(eI.length - 2, 2), eI.length > 0) {
        const II = eI.join(" "),
          AI = XI[II];
        AI && (LI = AI)
      }
      return LI
    }
    eI.d(LI, {
      b: () => aI,
      f: () => AI
    });
    const XI = {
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
      aI = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  9678: (II, LI, eI) => {
    eI.d(LI, {
      e: () => AI
    });
    const AI = {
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
  9698: (II, LI, eI) => {
    eI.d(LI, {
      e: () => XI,
      i: () => KI
    });
    const AI = [{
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

    function XI(II) {
      let LI, eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof II) {
        if (!Number.isFinite(II)) return "0";
        if (Math.abs(II) < 100) {
          const LI = II < 0 ? "-" : "",
            eI = Math.abs(II);
          return eI >= 10 ? `${LI}${eI.toFixed(1).replace(/\.0$/,"")}` : `${LI}${eI.toFixed(2).replace(/\.?0+$/,"")}`
        }
        LI = BigInt(Math.floor(II))
      } else LI = II;
      const XI = LI < 0n ? -LI : LI,
        aI = LI < 0n ? "-" : "",
        KI = XI.toString();
      if (KI.length <= eI) return `${aI}${KI}`;
      const SI = 3 * Math.floor((KI.length - 1) / 3);
      if (SI < 3) return `${aI}${KI}`;
      if (SI > 3 * AI.length) {
        const II = KI[0],
          LI = KI.slice(1, 3).replace(/0+$/, "");
        return `${aI}${LI?`${II}.${LI}`:II}e${KI.length-1}`
      }
      const {
        threshold: fI,
        suffix: GI
      } = AI[AI.length - SI / 3], uI = XI / fI, yI = Number(1000n * (XI % fI) / fI), TI = Number(uI) + yI / 1e3;
      let HI;
      return HI = TI >= 100 ? Math.floor(TI).toString() : TI >= 10 ? TI.toFixed(1).replace(/\.0$/, "") : TI.toFixed(2).replace(/\.?0+$/, ""), `${aI}${HI}${GI}`
    }
    const aI = AI.map((II => {
      let {
        threshold: LI,
        suffix: eI
      } = II;
      return {
        threshold: Number(LI),
        suffix: eI
      }
    })).filter((II => {
      let {
        threshold: LI
      } = II;
      return Number.isFinite(LI)
    }));

    function KI(II) {
      const LI = Math.abs(II),
        eI = II < 0 ? "-" : "";
      for (const {
          threshold: AI,
          suffix: XI
        }
        of aI)
        if (LI >= AI) {
          const II = LI / AI;
          if (II >= 1e3) return `${eI}${LI.toExponential(2).replace("e+","e")}`;
          let aI;
          return aI = II >= 100 ? Math.floor(II).toString() : II >= 10 ? II.toFixed(1).replace(/\.0$/, "") : II.toFixed(2).replace(/\.?0+$/, ""), `${eI}${aI}${XI}`
        } return `${eI}${LI}`
    }
  },
  38975: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI
    });
    var AI = eI(896);

    function XI(II) {
      return [Math.max(AI.i.maxChunkHorizAddDistance, II[0]), Math.max(AI.i.maxChunkVertAddDistance, II[1])]
    }
  },
  9522: (II, LI, eI) => {
    eI.d(LI, {
      d: () => JI,
      g: () => BI,
      k: () => vI,
      o: () => yI,
      s: () => TI
    });
    var AI = eI(9528),
      XI = eI(9537),
      aI = eI(9533),
      KI = eI(162);
    const SI = new Set(["Air", "Unloaded", "temp"]),
      fI = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      GI = new Set(AI.g);

    function uI(II) {
      var LI;
      return !SI.has(II) && !fI.test(II) && (null === (LI = (0, KI.b)(XI.h, II)) || void 0 === LI ? void 0 : LI.name) === II
    }

    function yI(II) {
      return GI.has(II)
    }

    function TI(II) {
      return uI(II) || yI(II)
    }
    const HI = ["SuperGem", "MemberCore"];

    function vI(II) {
      return HI.includes(II)
    }
    let cI = null;

    function JI() {
      return cI ??= Object.keys(XI.h).filter(uI).sort(((II, LI) => Number(void 0 === XI.h[II].type) - Number(void 0 === XI.h[LI].type))), cI
    }

    function BI(II) {
      var LI, eI;
      return ("GrayscaleArmour" === (null === (LI = (0, KI.b)(XI.h, II)) || void 0 === LI ? void 0 : LI.type) || Object.hasOwn(aI.b, II)) && null !== (eI = (0, aI.f)(II)) && void 0 !== eI ? eI : null
    }
  },
  39186: (II, LI, eI) => {
    eI.d(LI, {
      b: () => yI,
      d: () => KI,
      f: () => GI,
      i: () => fI
    });
    var AI = eI(441);
    const XI = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      aI = {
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

    function KI(II) {
      var LI;
      return null !== (LI = aI[II]) && void 0 !== LI ? LI : {
        translationKey: ""
      }
    }
    const SI = {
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

    function fI(II) {
      return XI.includes(II)
    }

    function GI(II) {
      var LI;
      return !0 === (null === II || void 0 === II || null === (LI = II.customAttributes) || void 0 === LI ? void 0 : LI.cannotEnchant)
    }

    function uI(II) {
      const LI = Math.sin(II / 80),
        eI = II => {
          if (II <= 0) return 0;
          if (II > 1) return 1;
          let LI = 0;
          const eI = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let AI = 0; AI < eI.length; AI++) {
            LI += (AI % 2 === 0 ? 1 : -1) * eI[AI] * Math.pow(II, 2 + AI) / (2 + AI)
          }
          return 72 * LI
        },
        AI = .3 - .78 * LI,
        XI = .5 - .78 * LI,
        aI = .6 - .7 * LI,
        KI = .8 - .6 * LI;
      let SI = eI(AI),
        fI = eI(XI) - SI,
        GI = eI(aI) - fI - SI,
        uI = eI(KI) - GI - fI - SI;
      AI < .041 && (fI /= 1 - SI, GI /= 1 - SI, uI /= 1 - SI, SI = 0), XI < .041 && (SI /= 1 - fI, GI /= 1 - fI, uI /= 1 - fI, fI = 0), aI < .041 && (SI /= 1 - GI, fI /= 1 - GI, uI /= 1 - GI, GI = 0), KI < .041 && (SI /= 1 - uI, fI /= 1 - uI, GI /= 1 - uI, uI = 0);
      return {
        commonProb: SI,
        uncommonProb: fI,
        rareProb: GI,
        epicProb: uI,
        legendaryProb: 1 - (uI + GI + fI + SI)
      }
    }

    function yI(II, LI) {
      const {
        min: eI,
        max: XI
      } = SI[II][LI], aI = AI.d.sampleUniformIntDistribution(eI, XI, "includeMax");
      return {
        ...uI(aI),
        level: aI
      }
    }
  },
  9528: (II, LI, eI) => {
    eI.d(LI, {
      e: () => AI,
      g: () => XI
    });
    const AI = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      XI = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  9662: (II, LI, eI) => {
    eI.d(LI, {
      e: () => XI,
      g: () => aI
    });
    var AI = eI(9580);
    const XI = "Air",
      aI = Object.freeze(new AI.g(XI, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  39339: (II, LI, eI) => {
    eI.d(LI, {
      d: () => AI
    });
    const AI = 10
  },
  38986: (II, LI, eI) => {
    eI.d(LI, {
      d: () => AI,
      g: () => XI,
      j: () => SI,
      k: () => aI,
      l: () => KI
    });
    const AI = 4194304,
      XI = 16777216,
      aI = 25,
      KI = 4096,
      SI = 8192
  },
  38984: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      h: () => fI,
      j: () => XI,
      m: () => SI,
      o: () => KI,
      s: () => uI,
      w: () => GI,
      x: () => yI
    });
    var AI = eI(38986);
    const XI = "/v1/part",
      aI = "/v1/finish",
      KI = "/v1/release",
      SI = "/v1/relay",
      fI = AI.d,
      GI = 6e4,
      uI = 15e3;

    function yI(II) {
      return Math.ceil(II / 16384 * 1e3)
    }
  },
  39333: () => {},
  7931: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI,
      f: () => KI,
      g: () => AI,
      h: () => cI,
      i: () => yI,
      k: () => XI,
      l: () => aI,
      m: () => GI,
      p: () => uI,
      r: () => TI
    });
    const AI = 5;

    function XI(II) {
      return II === AI
    }

    function aI(II) {
      return [...II.features]
    }
    const KI = 262144,
      SI = 256,
      fI = 256;

    function GI(II) {
      if ("object" !== typeof II || null === II || Array.isArray(II)) return "The pack has no files.";
      const LI = [];
      for (const [eI, AI] of Object.entries(II)) {
        if ("string" !== typeof AI) return `${eI} isn't text.`;
        LI.push({
          path: eI,
          source: AI
        })
      }
      return LI.sort(((II, LI) => yI(II.path, LI.path))),
        function(II) {
          if (0 === II.length) return "The pack has no .wgsl files.";
          if (II.length > SI) return `The pack has more than ${SI} .wgsl files.`;
          const LI = new Set;
          for (const {
              path: eI
            }
            of II) {
            const II = HI(eI);
            if (null !== II) return II;
            if (LI.has(eI)) return `The pack has two files at ${eI}.`;
            LI.add(eI)
          }
          return TI(II) > KI ? `The pack's .wgsl files are over ${KI/1024} KB in total.` : null
        }(LI) ?? LI
    }

    function uI(II) {
      const LI = {};
      for (const eI of II) LI[eI.path] = eI.source;
      return LI
    }

    function yI(II, LI) {
      return II < LI ? -1 : II > LI ? 1 : 0
    }

    function TI(II) {
      const LI = new TextEncoder;
      let eI = 0;
      for (const {
          source: AI
        }
        of II) eI += LI.encode(AI).byteLength;
      return eI
    }

    function HI(II) {
      if (!II.toLowerCase().endsWith(".wgsl")) return `${II} isn't a .wgsl file.`;
      if (II.length > fI) return `A file path is over ${fI} characters.`;
      if (II.includes("\\") || /[\u0000-\u001f]/.test(II)) return `${II} isn't a valid file path.`;
      return II.split("/").some((II => "" === II || "." === II || ".." === II)) ? `${II} isn't a valid file path.` : null
    }
    const vI = /^(.*)\[rot\[([1-4])$/;

    function cI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const AI = new Map;
      LI.forEach(((II, LI) => {
        let {
          numAnimStates: eI,
          animStartIdx: XI
        } = II;
        for (let aI = 1; aI < eI; aI++) AI.set(XI + aI - 1, LI)
      }));
      const XI = Object.entries(II),
        aI = new Map;
      for (const [cI, JI] of XI) {
        const II = vI.exec(cI);
        "1" === II?.[2] && aI.set(II[1], JI + 1)
      }
      const KI = II => {
          const LI = vI.exec(II);
          return LI && aI.has(LI[1]) ? {
            root: LI[1],
            rotation: Number(LI[2]) - 1
          } : null
        },
        SI = new Set(XI.map((II => {
          let [LI] = II;
          return KI(LI)?.root ?? LI
        }))),
        fI = (II, eI) => {
          const AI = II.replace(/_?0$/, "");
          return (LI[eI]?.numAnimStates ?? 0) > 1 && !SI.has(AI) ? AI : II
        },
        GI = new Map;
      for (const [vI, cI] of XI) GI.set(cI, fI(KI(vI)?.root ?? vI, cI));
      const uI = XI.reduce(((II, LI) => {
          let [, eI] = LI;
          return Math.max(II, eI + 1)
        }), 0),
        yI = Array.from({
          length: uI
        }, ((II, LI) => ({
          id: LI + 1,
          rotation: 0
        }))),
        TI = new Map,
        HI = new Map;
      for (const [vI, cI] of XI) {
        const II = KI(vI),
          LI = AI.get(cI);
        if (void 0 !== LI) {
          const eI = GI.get(LI);
          HI.set(vI, {
            name: vI,
            texture: eI,
            kind: "frame"
          }), II && !HI.has(II.root) && HI.set(II.root, {
            name: II.root,
            texture: eI,
            kind: "frame"
          });
          continue
        }
        const eI = GI.get(cI),
          XI = II?.root ?? vI;
        if (eI !== XI && HI.set(XI, {
            name: XI,
            texture: eI,
            kind: "frame"
          }), II) {
          const LI = aI.get(II.root);
          yI[cI] = {
            id: LI,
            rotation: II.rotation
          }, TI.set(eI, LI), HI.set(vI, {
            name: vI,
            texture: eI,
            kind: "rotation"
          })
        } else TI.set(eI, cI + 1)
      }
      for (const vI of TI.keys()) HI.delete(vI);
      for (const [vI, cI] of eI) {
        const II = TI.get(cI);
        void 0 === II || TI.has(vI) || (TI.set(vI, II), HI.delete(vI))
      }
      return {
        named: [...TI].sort(((II, LI) => {
          let [eI] = II, [AI] = LI;
          return eI < AI ? -1 : eI > AI ? 1 : 0
        })).map((II => {
          let [LI, eI] = II;
          return {
            name: LI,
            id: eI
          }
        })),
        aliases: [...HI.values()],
        layers: yI
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);