export const id = 166;
export const ids = [166, 287];
export const modules = {
  38571: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      EverythingMenu: () => ge
    });
    var uE = XE(86),
      OE = XE(105),
      pE = XE(1441),
      lE = XE(1222),
      UE = XE(4247),
      DE = XE(129),
      qE = XE(1530),
      CE = XE(2630),
      IE = XE(6951),
      cE = XE(1922),
      LE = XE(25),
      ME = XE(1394),
      eE = XE(1401),
      AE = XE(1979),
      PE = XE(452),
      oE = XE(756),
      JE = XE(848),
      TE = XE(38573),
      yE = XE(2595),
      bE = XE(5128),
      HE = XE(1912),
      hE = XE(51),
      jE = XE(6832);
    const zE = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function QE(EE) {
      return zE.has(EE) ? CE.gameBridge.lookup("DH", null) : null
    }

    function SE(EE) {
      if (!(0, oE.H)(LE.e.get("clientEscMenuOptions")[EE])) return LE.e.get("clientEscMenuOptions")[EE];
      const mE = QE(EE);
      return null !== mE ? mE[zE.get(EE)] : hE.f.getItem(EE)
    }

    function iE(EE, mE, XE) {
      return null !== XE && EE >= mE && XE > EE
    }

    function sE(EE) {
      let mE, XE = null;
      const uE = {
        own(uE) {
          const OE = function(EE, mE) {
            if ((0, oE.H)(hE.f.getItem(EE))) return null;
            const XE = "vertical" === zE.get(EE) ? 1 : 0;
            return (0, yE.e)((0, IE.g)()[XE], mE[XE], (0, TE.d)(mE)[XE])
          }(EE, uE);
          return void 0 !== mE && OE === mE || (XE = OE), XE
        },
        toSave(EE, XE, OE) {
          const pE = uE.own(OE);
          return mE = iE(EE, XE, pE) ? pE : EE, mE
        }
      };
      return uE
    }

    function RE(EE, mE, XE) {
      return uE => {
        const OE = mE.own(XE);
        return iE(uE, EE, OE) ? `\u2066${`${OE}\xa0\u2192\xa0${uE}`}\u2069` : String(uE)
      }
    }

    function BE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mE;
      if ("useTouchControls" === EE) return void(0, jE.c)(mE);
      EE in LE.e.get("clientEscMenuOptions") && LE.e.setClientEscMenuOptions({
        [EE]: mE
      });
      const uE = QE(EE);
      null !== uE && CE.gameBridge.send("setChunkAddDistance", {
        ...uE,
        [zE.get(EE)]: mE
      }), hE.f.setItem(EE, XE)
    }
    var fE = XE(937),
      KE = XE(2018);
    const gE = /party\s*voice/i;
    let WE = !1;

    function xE(EE) {
      return Object.keys(EE).some((EE => EE.startsWith("__reactFiber$")))
    }
    const NE = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";

    function FE(EE) {
      var mE;
      return (null !== (mE = EE.textContent) && void 0 !== mE ? mE : "").replace(/\s+/g, " ").trim()
    }

    function wE(EE) {
      for (const mE of function(EE) {
          const mE = new Set;
          for (const XE of EE.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) mE.add(XE);
          for (const XE of [EE, ...EE.querySelectorAll(NE)])
            for (const EE of XE.children) mE.add(EE);
          return [...mE]
        }(EE))
        if (!xE(mE) || !mE.matches(NE) && gE.test(FE(mE))) return mE;
      return null
    }

    function GE(EE) {
      return EE.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const vE = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function nE(EE) {
      const mE = document.createTreeWalker(EE, NodeFilter.SHOW_TEXT, {
        acceptNode: EE => {
          var mE, XE;
          return vE.has(null !== (mE = null === (XE = EE.parentElement) || void 0 === XE ? void 0 : XE.tagName.toUpperCase()) && void 0 !== mE ? mE : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let pE = mE.nextNode(); null !== pE; pE = mE.nextNode()) {
        var XE;
        const EE = (null !== (XE = pE.textContent) && void 0 !== XE ? XE : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== EE) {
          var uE, OE;
          return (null !== (uE = null === (OE = EE.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === OE ? void 0 : OE[0]) && void 0 !== uE ? uE : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function VE(EE, mE) {
      const XE = GE(mE).slice(0, 40) || "blank";
      return `${(GE(EE.toLowerCase())||"none").slice(0,Math.max(23,fE.lb-1-XE.length))}:${XE}`.slice(0, fE.lb)
    }
    const YE = ["bug", "feedback"],
      kE = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      rE = ["idea", "balance", "like", "dislike", "other"],
      ZE = {
        bug: kE,
        feedback: rE
      },
      dE = ["minor", "moderate", "urgent"];
    const aE = ["image/png", "image/jpeg", "image/webp"],
      tE = [...aE, "video/mp4", "video/webm"];
    const Em = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      mm = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var Xm = XE(38576),
      um = XE(739),
      Om = XE(1562),
      pm = XE(1547),
      lm = XE(1448);
    const Um = 1024 * Number.parseInt("32KB", 10),
      Dm = ["recentErrors", "deviceLines"];

    function qm(EE) {
      var mE;
      return (new TextEncoder).encode(null !== (mE = JSON.stringify(EE)) && void 0 !== mE ? mE : "").length
    }

    function Cm(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var EE, mE;
          const XE = null !== (EE = null === (mE = lm.userContextManager.peekCurrentUserContext()) || void 0 === mE ? void 0 : mE.getMetricsCookies()) && void 0 !== EE ? EE : null;
          return Um - (null === XE ? 4096 : qm(XE) + 512)
        }(),
        XE = EE;
      for (const uE of Dm) {
        if (qm(XE) <= mE) break;
        const EE = {
          ...XE.context
        };
        delete EE[uE], XE = {
          ...XE,
          context: EE
        }
      }
      return XE
    }
    var Im = XE(765),
      cm = XE(441),
      Lm = XE(2021),
      Mm = XE(2322),
      em = XE(6082),
      Am = XE(2501),
      Pm = XE(1817),
      om = XE(1263),
      Jm = XE(1580),
      Tm = XE(2380),
      ym = XE(1246),
      bm = XE(1824),
      Hm = XE(1968);

    function hm(EE, mE) {
      const XE = 10 ** mE;
      return Math.round(EE * XE) / XE
    }

    function jm(EE, mE) {
      return `${hm(EE,1)}x${hm(mE,1)}`
    }

    function zm(EE, mE, XE, uE) {
      return `${jm(EE,mE)}+${hm(XE,1)}+${hm(uE,1)}`
    }

    function Qm() {
      var EE, mE;
      const XE = [`inner ${jm(window.innerWidth,window.innerHeight)}`, `screen ${jm(window.screen.width,window.screen.height)}`],
        uE = window.visualViewport;
      uE && XE.push(`visual ${zm(uE.width,uE.height,uE.offsetLeft,uE.offsetTop)}@${hm(uE.scale,2)}`), XE.push(`dpr ${hm(window.devicePixelRatio,2)}`, "fullscreen " + ((0, Hm.s)() ? "yes" : "no"));
      const OE = null === (EE = window.screen.orientation) || void 0 === EE ? void 0 : EE.type;
      OE && XE.push(`orientation ${OE}`);
      const pE = null !== (mE = document.getElementById("wasm-game-canvas")) && void 0 !== mE ? mE : document.getElementById("noa-canvas");
      if (pE) {
        const EE = pE.getBoundingClientRect(),
          mE = "hidden" === getComputedStyle(pE).visibility ? " hidden" : "";
        XE.push(`canvas ${zm(EE.width,EE.height,EE.left,EE.top)}${mE}`)
      } else XE.push("canvas none");
      return XE.join(" ")
    }
    let Sm = null;
    var im = XE(2458);
    async function sm(EE) {
      const mE = Em,
        uE = (0, om.d)(),
        OE = {
          build: "" === uE ? String(Im.d) : `${Im.d}+${uE}`,
          client: Am.m.client,
          site: JE.siteUsed,
          userAgent: navigator.userAgent.slice(0, mE.userAgentLength),
          language: Jm.c.get().getCurrentLanguageCode()
        },
        pE = (0, ym.peekVisitSessionId)();
      null !== pE && (OE.visitSessionId = pE);
      const lE = (0, Lm.b)().route.slice(0, mE.routeLength);
      "" !== lE && (OE.route = lE), OE.viewport = function() {
        var EE;
        return null !== (EE = Sm) && void 0 !== EE ? EE : Qm()
      }().slice(0, mE.stringLength);
      const UE = (0, em.d)();
      null !== UE && (OE.replayRecordingId = UE);
      const DE = Mm.appBridge.appHello;
      if (DE) {
        OE.app = {
          platform: DE.platform
        };
        const EE = [DE.appVersion, "" === DE.build ? "" : `(${DE.build})`].filter(Boolean).join(" ");
        "" !== EE && (OE.app.version = EE.slice(0, mE.stringLength))
      }
      const qE = (0, bm.o)();
      null !== qE.renderBackend && (OE.renderBackend = qE.renderBackend.slice(0, mE.stringLength));
      const CE = (0, Pm.d)();
      if (null !== CE.gameNameWithVariation) {
        OE.game = CE.gameNameWithVariation, null !== CE.lobbyName && (OE.lobby = (0, cm.y)(CE.lobbyName) ? String(CE.lobbyName) : "private");
        const EE = function(EE) {
          if (null !== EE) try {
            return new URL(EE).host || void 0
          } catch {
            return
          }
        }(CE.websocketUrl);
        void 0 !== EE && (OE.serverId = EE.slice(0, mE.stringLength)), null !== qE.fps && (OE.fps = Math.round(10 * qE.fps) / 10), null !== qE.pingMs && (OE.pingMs = Math.round(qE.pingMs))
      } else void 0 !== EE && "" !== EE && (OE.game = EE.slice(0, mE.stringLength));
      const IE = function() {
        const EE = Em.recentErrorFieldLength;
        return (0, im.k)().slice(-Em.recentErrors).map((mE => {
          let {
            atMs: XE,
            kind: uE,
            code: OE,
            message: pE,
            fingerprint: lE
          } = mE;
          const UE = {
            atMs: Math.round(XE),
            kind: uE.slice(0, EE),
            code: OE.slice(0, EE),
            message: pE
          };
          return null !== lE && (UE.fingerprint = lE), UE
        }))
      }();
      IE.length > 0 && (OE.recentErrors = IE);
      const cE = await async function() {
        let EE;
        return await (0, Tm.b)((async () => {
          const mE = await XE.e(38).then((() => XE(10209)));
          await (0, Tm.b)(mE.clientHintsRead, 300), EE = mE.debugDeviceLines().slice(0, Em.deviceLines).map((EE => EE.slice(0, Em.deviceLineLength)))
        })().catch((EE => {
          console.warn("The player report's device lines didn't load", EE)
        })), 1500), EE
      }();
      return void 0 !== cE && (OE.deviceLines = cE), OE
    }
    var Rm = XE(1021),
      Bm = XE(1778);
    let fm = null,
      Km = null,
      gm = !1,
      Wm = null,
      xm = 0;
    const Nm = new Set;

    function Fm() {
      var EE;
      return !0 === (null !== (EE = fm) && void 0 !== EE ? EE : Km) && !gm
    }

    function wm() {
      for (const mE of [...Nm]) try {
        mE()
      } catch (EE) {
        console.warn("A player report listener threw", EE)
      }
    }

    function Gm() {
      return null !== Wm || null !== fm || performance.now() < xm || (Wm = (0, Bm.j)(Rm.L).catch((EE => (console.warn("The player reports flag couldn't be read", EE), null))).then((EE => {
        Wm = null;
        const mE = Fm();
        var XE;
        null === EE || EE.II ? (xm = performance.now() + 6e4, Km = null !== (XE = null === EE || void 0 === EE ? void 0 : EE.on) && void 0 !== XE ? XE : null) : fm = EE.on, Fm() !== mE && wm()
      }))), Fm()
    }

    function nm(EE) {
      const {
        maxAttachments: mE,
        contentTypes: XE
      } = function(EE) {
        return EE ? {
          maxAttachments: 2,
          contentTypes: aE
        } : {
          maxAttachments: 5,
          contentTypes: tE
        }
      }(EE);
      return {
        maxFiles: mE,
        contentTypes: XE,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function Vm() {
      return nm(function() {
        var EE;
        const mE = null === (EE = lm.userContextManager.peekCurrentUserContext()) || void 0 === EE ? void 0 : EE.signedInAccountId();
        return void 0 === mE || null === mE
      }())
    }

    function Ym(EE, mE) {
      let {
        kind: XE,
        category: uE,
        severity: OE,
        text: pE,
        files: lE
      } = EE;
      if (!(XE in ZE)) return "invalid";
      if (!ZE[XE].includes(uE)) return "badCategory";
      if (! function(EE, mE) {
          return void 0 === mE || null === mE ? "bug" !== EE : dE.includes(mE)
        }(XE, OE)) return "badSeverity";
      if (pE.length < mE.minTextLength) return "textTooShort";
      if (pE.length > mE.maxTextLength) return "textTooLong";
      if (lE.length > mE.maxFiles) return "tooManyAttachments";
      for (const UE of lE) {
        if (!mE.contentTypes.includes(UE.type)) return "attachmentTypeNotAllowed";
        if (UE.size < 1) return "invalid";
        if (UE.size > mE.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function km(EE, mE) {
      const XE = new Set,
        uE = new Set;
      return await Promise.all(EE.map((async EE => {
        const OE = mE[EE.index];
        void 0 === OE || uE.has(EE.index) || (uE.add(EE.index), await async function(EE, mE) {
          try {
            const XE = await fetch(EE.uploadUrl, {
                method: "PUT",
                headers: EE.headers,
                body: mE,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, Om.y)(Xm.u + (0, Xm.y)(mE.size))
              }),
              uE = XE.ok || 412 === XE.status;
            return uE || console.warn(`A player report attachment's upload was answered ${XE.status}`), uE
          } catch (XE) {
            return console.warn("A player report attachment didn't upload", XE instanceof Error ? XE.name : ""), !1
          }
        }(EE, OE) && XE.add(EE.index))
      }))), mE.flatMap(((EE, mE) => XE.has(mE) ? [] : [mE]))
    }

    function rm(EE) {
      if (!(EE instanceof um.d)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === EE.httpCode) {
        const mE = EE.responseBody,
          XE = function(EE) {
            return "string" === typeof EE && mm.includes(EE)
          }(null === mE || void 0 === mE ? void 0 : mE.reason) ? mE.reason : "invalid";
        return "disabled" === XE ? (function() {
          const EE = Fm();
          gm = !0, EE && wm()
        }(), {
          ok: !1,
          reason: XE
        }) : "rateLimited" === XE ? {
          ok: !1,
          reason: XE
        } : {
          ok: !1,
          reason: "refused",
          refusal: XE
        }
      }
      return 429 === EE.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === EE.httpCode || 400 === EE.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function Zm(EE) {
      return (0, lm.postJsonWithMetricsCookiesAndJsonResponse)(`${pm.clientSideServerUrls.indexUrl}/index/player-report/submit`, EE, {
        retries: 0
      })
    }
    async function dm(EE) {
      try {
        if (!1 === fm || gm) return {
          ok: !1,
          reason: "disabled"
        };
        const XE = {
            ...EE,
            text: EE.text.trim(),
            files: [...EE.files]
          },
          uE = Ym(XE, Vm());
        if (null !== uE) return {
          ok: !1,
          reason: "refused",
          refusal: uE
        };
        const OE = XE.files.map((EE => ({
            contentType: EE.type,
            byteLength: EE.size
          }))),
          pE = await sm(XE.game).catch((EE => (console.warn("A player report's context couldn't be read", EE), {}))),
          lE = {
            kind: XE.kind,
            category: XE.category,
            text: XE.text,
            attachments: OE,
            context: pE
          };
        let UE;
        void 0 !== XE.severity && (lE.severity = XE.severity);
        try {
          UE = await async function(EE) {
            const mE = Cm(EE);
            try {
              return await Zm(mE)
            } catch (XE) {
              const uE = Cm(EE, 0);
              if (!(XE instanceof um.d) || 413 !== XE.httpCode || JSON.stringify(uE) === JSON.stringify(mE)) throw XE;
              return await Zm(uE)
            }
          }(lE)
        } catch (mE) {
          return rm(mE)
        }
        const DE = !0 === UE.attachmentsRefused,
          qE = DE ? [] : await km(Array.isArray(UE.uploads) ? UE.uploads : [], XE.files);
        return {
          ok: !0,
          reportId: String(UE.reportId),
          attachmentsFailed: qE.length,
          attachmentsRefused: DE
        }
      } catch (XE) {
        return console.warn("A player report couldn't be sent", XE instanceof Error ? XE.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }

    function am() {
      const [EE, mE] = (0, uE.useState)(Gm);
      return (0, uE.useEffect)((() => {
        const EE = () => {
          mE(Gm())
        };
        return EE(), XE = EE, Nm.add(XE), () => {
          Nm.delete(XE)
        };
        var XE
      }), []), EE
    }
    var tm = XE(38587),
      EX = XE(38592),
      mX = XE(1991),
      XX = XE(1897),
      uX = XE(2001),
      OX = XE(2306),
      pX = XE(10156),
      lX = XE(38621),
      UX = XE(4464),
      DX = XE(1412);

    function qX(EE) {
      let {
        setApplySettingsCallback: mE
      } = EE;
      const {
        clientEscMenuOptions: XE
      } = (0, LE.m)(["clientEscMenuOptions"]), [OE, pE] = (0, uE.useState)(!1), [lE, UE] = (0, uE.useState)(!1), [DE, qE] = (0, uE.useState)(6400), [CE, IE] = (0, uE.useState)(3600), [cE, ME] = (0, uE.useState)(!1), [eE, AE] = (0, uE.useState)(!1);

      function PE(EE) {
        const mE = "screenshot" === EE ? UE : pE;
        mE(!0);
        const XE = cE ? "normals" : eE ? "depth" : null;
        lX.devTools.downloadScene(EE, {
          width: DE,
          height: CE,
          colouring: XE
        }).catch((EE => {
          console.error("Couldn't download the scene", EE)
        })).finally((() => {
          mE(!1)
        }))
      }
      return (0, DX.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, DX.jsxs)("div", {
          className: "SettingBox",
          children: [(0, DX.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, DX.jsx)(mX.f, {
            onClick: UX.d,
            children: "Open Console"
          })]
        }), (0, DX.jsx)(pX.d, {
          label: "Disable Ambient Occlusion",
          checked: XE.disableAmbientOcclusion,
          onClick: EE => {
            LE.e.setClientEscMenuOptions({
              disableAmbientOcclusion: EE
            }), mE(pX.m)
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), lX.devTools.supports("ambientLight") && (0, DX.jsx)(pX.j, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: XE.ambientLightIntensity,
          onChange: EE => {
            lX.devTools.setAmbientLightIntensity(EE).then((() => {
              LE.e.setClientEscMenuOptions({
                ambientLightIntensity: EE
              })
            })).catch((EE => {
              console.error("Couldn't set the ambient light", EE)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), lX.devTools.supports("weaponRaycasts") && (0, DX.jsx)(pX.d, {
          label: "Show Weapon Raycasts",
          checked: XE.showWeaponRaycasts,
          onClick: EE => {
            LE.e.setClientEscMenuOptions({
              showWeaponRaycasts: EE
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, DX.jsx)(pX.d, {
          label: "Hide Nametags",
          checked: XE.hideNametags,
          onClick: EE => {
            LE.e.setClientEscMenuOptions({
              hideNametags: EE
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), lX.devTools.supports("sceneDownload") && (0, DX.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, DX.jsx)(pX.d, {
            label: "Apply normal-based coloring",
            checked: cE,
            onClick: EE => {
              ME(EE), EE && AE(!1)
            },
            circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
          }), (0, DX.jsx)(pX.d, {
            label: "Apply depth-based coloring",
            checked: eE,
            onClick: EE => {
              AE(EE), EE && ME(!1)
            },
            circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
          }), (0, DX.jsxs)("div", {
            className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
            children: [(0, DX.jsx)("div", {
              className: "SettingLabel",
              children: "Screenshot size in pixels (width x height)"
            }), (0, DX.jsx)(OX.e, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (EE, mE) => {
                const XE = parseInt(EE) || 6400;
                qE(XE)
              },
              placeholderText: "width",
              maxLength: 10,
              defaultValue: DE.toString()
            }), (0, DX.jsx)("span", {
              children: "X"
            }), (0, DX.jsx)(OX.e, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (EE, mE) => {
                const XE = parseInt(EE) || 3600;
                IE(XE)
              },
              placeholderText: "height",
              maxLength: 10,
              defaultValue: CE.toString()
            }), (0, DX.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, DX.jsxs)(mX.f, {
                onClick: () => {
                  PE("screenshot")
                },
                disabled: lE,
                children: [lE && (0, DX.jsx)(uX.b, {}), "Download Screenshot"]
              }), (0, DX.jsxs)(mX.f, {
                onClick: () => {
                  PE("glb")
                },
                disabled: OE,
                children: [OE && (0, DX.jsx)(uX.b, {}), "Download GLB"]
              })]
            })]
          }), (0, DX.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var CX = XE(3951),
      IX = XE(5683),
      cX = XE(38382),
      LX = XE(4887),
      MX = XE(4904),
      eX = XE(1595),
      AX = XE(780);
    var PX = XE(2050),
      oX = XE(38355);

    function JX() {
      const {
        t: EE
      } = (0, qE.F)(), {
        userContext: mE
      } = (0, pE.d)(), XE = (0, PX.useNavigatePreserveSearch)();
      return (0, DX.jsxs)("div", {
        className: "AccountSettingsInGameNameRow",
        children: [(0, DX.jsx)("div", {
          className: "AccountSettingsInGameName",
          children: (0, eX.e)(mE.getPlayerName(), !DE.featureFlags.canSeeRealPlayerNames)
        }), (0, DX.jsxs)(mX.V, {
          className: "AccountSettingsEditName",
          title: EE("playerProfile:changeName"),
          onClick: () => {
            (0, DE.isMobile)() && DE.featureFlags.canChangeName && function() {
              let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 6e3;
              const mE = document.createElement("input");
              let XE;
              mE.type = "text", mE.tabIndex = -1, mE.setAttribute("aria-hidden", "true"), mE.className = "KeyboardStandIn", mE.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;border:0;padding:0;font-size:16px;pointer-events:none", document.body.appendChild(mE);
              const uE = () => {
                  document.removeEventListener("focusin", OE, !0), clearTimeout(XE), mE.remove()
                },
                OE = EE => {
                  EE.target !== mE && uE()
                };
              document.addEventListener("focusin", OE, !0), XE = setTimeout(uE, EE), mE.focus({
                preventScroll: !0
              })
            }(), XE((0, AX.i)({
              name: mE.getPlayerName()
            }), {
              state: oX.e
            })
          },
          children: [(0, DX.jsx)(XX.d, {
            name: "pen"
          }), " ", EE("general:edit")]
        })]
      })
    }
    var TX = XE(4485),
      yX = XE(2823),
      bX = XE(2930),
      HX = XE(38364),
      hX = XE(2032),
      jX = XE(460),
      zX = XE(728),
      QX = XE(4155),
      SX = XE(2752),
      iX = XE(6792),
      sX = XE(1565),
      RX = XE(4705),
      BX = XE(1850),
      fX = XE(4636),
      KX = XE(5117);

    function gX(EE) {
      let {
        preview: mE
      } = EE;
      const {
        t: XE
      } = (0, qE.F)(), uE = (0, KX.k)(mE, "store:retiredRankRefundText"), OE = mE.premiumCurrency.toLocaleString();
      return (0, DX.jsx)(DX.Fragment, {
        children: XE("store:retiredRankRefundText", {
          time: uE,
          amount: OE,
          superFriendLimit: (0, sX.b)([zX.r.rank]),
          friendLimit: (0, sX.b)([])
        })
      })
    }

    function WX(EE, mE) {
      BX.NotificationProvider.showAlertPopup({
        title: EE,
        textOpts: mE,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function xX(EE, mE, XE) {
      const uE = mE instanceof um.d ? mE.errorMessageForUser : null;
      null === uE && console.error(`Retired rank refund: ${EE} failed:`, mE), WX(null !== uE && void 0 !== uE ? uE : XE)
    }

    function NX(EE) {
      let {
        className: mE
      } = EE;
      const {
        t: XE
      } = (0, qE.F)(), [OE, pE] = (0, uE.useState)(!1);
      return (0, DX.jsx)(mX.j, {
        className: mE,
        loading: OE,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          pE(!0), async function() {
            let EE;
            try {
              EE = await (0, RX.i)()
            } catch (mE) {
              return void xX("loading the preview", mE, "store:rankCheckFailed")
            }
            if (!0 === await BX.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, DX.jsx)(gX, {
                  preview: EE
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const EE = await (0, RX.n)();
              (await lm.userContextManager.getCurrentUserContext()).setRanks(EE.ranks), fX.premiumCurrencyWalletStore.refresh(), WX("store:retiredRankRefunded", {
                title: {
                  amount: EE.premiumCurrency.toLocaleString()
                }
              })
            } catch (mE) {
              xX("refunding", mE, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            pE(!1)
          }))
        },
        children: XE("store:retiredRankRefund")
      })
    }
    var FX = XE(4724),
      wX = XE(6788),
      GX = XE(6790);
    var vX = XE(6652),
      nX = XE(4890),
      VX = XE(4783),
      YX = XE(2742),
      kX = XE(9958);
    var rX = XE(5105);

    function ZX(EE) {
      var mE;
      let {
        className: XE
      } = EE;
      const {
        t: uE
      } = (0, qE.F)(), OE = function() {
        const {
          userContext: EE
        } = (0, pE.d)(), {
          superRankInfo: mE
        } = EE, XE = (0, jX.fc)(mE) ? mE.tier : null, uE = null === XE ? null : (0, zX.k)(XE), OE = null === uE ? null : {
          entitlementId: uE,
          placementId: (0, QX.l)(zX.f.id).placementId,
          renewalPlacementIdOf: EE => (0, VX.e)({
            productId: EE
          }) ? YX.u : null
        }, lE = (0, kX.f)(OE, null !== XE || EE.ranksMayChange);
        return {
          ...lE,
          tierId: null === lE.subscription ? null : XE
        }
      }(), lE = null === OE.tierId ? "" : uE((0, QX.l)(OE.tierId).nameKey), UE = null === (mE = OE.subscription) || void 0 === mE ? void 0 : mE.info, DE = void 0 !== UE && (0, VX.e)({
        productId: (0, kX.e)(UE)
      });
      return (0, DX.jsx)(rX.e, {
        management: OE,
        name: lE,
        weeklyName: DE ? uE("store:weeklyPlan", {
          rank: lE
        }) : null,
        className: XE
      })
    }
    var dX = XE(5086),
      aX = XE(3223),
      tX = XE(4677),
      Eu = XE(2714),
      mu = XE(4753),
      Xu = XE(4642),
      uu = XE(2210),
      Ou = XE(4803),
      pu = XE(5088),
      lu = XE(5080);

    function Uu(EE) {
      const {
        t: mE,
        selectedLanguage: XE
      } = (0, qE.F)(), {
        userContext: OE
      } = (0, pE.d)(), {
        superRankInfo: lE
      } = OE, UE = (0, Eu.usePurchasesAllowed)(), DE = EE && ((0, jX.fc)(lE) || OE.ranksMayChange) && UE, {
        accountId: CE,
        data: IE
      } = (0, Xu.h)(Ou.d, DE);
      if ((0, uE.useEffect)((() => {
          if (DE) return Ou.d.watchAccount(), Ou.d.refreshOnPush(uu.e, "billing")
        }), [DE]), !DE || !(0, jX.fc)(lE) || null === IE || CE !== OE.whamm) return null;
      const cE = (0, zX.k)(lE.tier),
        LE = null === cE ? null : (0, lu.e)(IE, cE, Date.now());
      if (null === LE) return null;
      const ME = LE.renews ? "store:renewsOn" : "store:endsOn",
        eE = (0, qE.e)(XE.code, ME, LE.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        AE = (0, Eu.getBillingStore)(),
        PE = null !== AE && (0, mu.l)(AE) ? (0, pu.g)(IE, AE) : null;
      return {
        text: mE(ME, {
          date: eE
        }),
        manageUrl: PE
      }
    }
    var Du = XE(5223),
      qu = XE(5282),
      Cu = XE(1392),
      Iu = XE.n(Cu);

    function cu(EE) {
      let {
        subscribable: mE,
        days: XE,
        price: OE,
        buying: pE,
        onBuyDays: lE
      } = EE;
      const {
        t: UE
      } = (0, qE.F)(), [DE, CE] = (0, uE.useState)(Eu.subscriptionsSold), IE = (0, Du.h)(mE && DE), cE = mE && DE && !IE;
      return (0, DX.jsxs)(DX.Fragment, {
        children: [mE && (0, DX.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, DX.jsx)(qu.d, {
            onOfferedChange: CE,
            source: "accountSettings"
          })
        }), cE && (0, DX.jsx)(Du.e, {
          days: XE,
          price: OE,
          disabled: pE,
          onClick: lE
        }), !cE && (0, DX.jsxs)(mX.o, {
          className: Iu()("AccountSettingsHyperRankProlong", {
            GemSalientB: IE
          }),
          loading: pE,
          onClick: lE,
          children: [(0, DX.jsx)(QX.g, {}), UE("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: XE,
            price: OE
          })]
        })]
      })
    }
    var Lu = XE(1607),
      Mu = XE(38386),
      eu = XE(5612),
      Au = XE(4210);

    function Pu() {
      const {
        t: EE
      } = (0, qE.F)(), {
        data: mE,
        failed: XE
      } = (0, Xu.h)(eu.i, !0);
      return 0 === (null === mE || void 0 === mE ? void 0 : mE.length) || null === mE && !XE ? null : (0, DX.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, DX.jsx)("div", {
          className: "AccountSettingsLabel",
          children: EE("paymentHistory:title")
        }), null === mE && XE && (0, DX.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: EE("paymentHistory:loadFailed")
        }), null !== mE && (0, DX.jsx)("ul", {
          className: "PaymentHistoryList",
          children: mE.map((mE => (0, DX.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, DX.jsx)(Au.c, {
              entry: mE
            }), (0, DX.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, DX.jsx)("div", {
                children: (0, Au.g)(EE, mE)
              }), (0, DX.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(mE.at).toLocaleDateString(), "number" === typeof mE.orderId && ` \xb7 ${EE("paymentHistory:order",{orderId:mE.orderId})}`]
              })]
            })]
          }, (0, eu.e)(mE))))
        })]
      })
    }
    var ou = XE(2739),
      Ju = XE(9945),
      Tu = XE(9950),
      yu = XE(9977),
      bu = XE(3162),
      Hu = XE(9963),
      hu = XE(4998),
      ju = XE(4216),
      zu = XE(9968);

    function Qu() {
      return ou.e ? (0, DX.jsx)(Su, {}) : null
    }

    function Su() {
      var EE;
      const {
        t: mE
      } = (0, qE.F)(), {
        data: XE,
        failed: uE
      } = (0, Ju.j)(), OE = (0, kX.f)(Tu.m, !0), pE = null !== (EE = null === XE || void 0 === XE ? void 0 : XE.active) && void 0 !== EE ? EE : [], lE = null !== XE && (XE.ownedCores > 0 || pE.length > 0) || null !== OE.subscription && (null !== XE || uE), UE = null !== XE && OE.loaded && !lE, DE = (0, zu.h)(UE);
      return lE || null !== DE ? (0, DX.jsxs)("div", {
        className: "SettingBox AccountSettingsMemberCores",
        children: [(0, DX.jsxs)("div", {
          className: "AccountSettingsLabel AccountSettingsLabelMemberCores",
          children: [(0, DX.jsx)(ju.d, {}), mE("memberCores:planName"), null !== XE && XE.ownedCores > 0 && (0, DX.jsxs)("div", {
            className: "AccountSettingsMemberCoresFree",
            children: ["(", mE("memberCores:freeCount", {
              free: String(XE.freeCores),
              owned: String(XE.ownedCores)
            }), ")"]
          })]
        }), null !== DE && (0, DX.jsxs)(DX.Fragment, {
          children: [(0, DX.jsx)("div", {
            className: "SettingNote",
            children: mE("memberCores:getNote")
          }), (0, DX.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, DX.jsxs)(mX.o, {
              className: "AccountSettingsMemberCoresAction",
              to: bu.f,
              analyticsClick: {
                id: "settings.member_cores",
                value: "get"
              },
              onClick: ME.b,
              children: [(0, DX.jsx)(ju.d, {}), mE("memberCores:fromMonthly", {
                price: (0, hu.g)(DE.smallestPlan)
              })]
            })
          })]
        }), lE && (0, DX.jsxs)(DX.Fragment, {
          children: [(0, DX.jsx)(Hu.e, {
            management: OE,
            backsMemberships: null === XE || pE.length > 0
          }), null === XE && (0, DX.jsx)("div", {
            className: "SettingNote",
            children: mE("memberCores:loadFailed")
          }), pE.length > 0 && (0, DX.jsxs)("div", {
            className: "AccountSettingsMemberCoresList",
            children: [(0, Ju.i)(XE, OE) && (0, DX.jsx)("div", {
              className: "SettingNote",
              children: mE("memberCores:coresEnded")
            }), pE.map((EE => (0, DX.jsx)(yu.c, {
              delegation: EE,
              compact: !0
            }, EE.delegationId)))]
          }), (0, DX.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, DX.jsx)(mX.j, {
              className: "AccountSettingsMemberCoresAction",
              to: bu.f,
              analyticsClick: {
                id: "settings.member_cores",
                value: "mine"
              },
              onClick: ME.b,
              children: mE("memberCores:title")
            })
          })]
        })]
      }) : null
    }
    var iu = XE(2936),
      su = XE(38634),
      Ru = XE(38639);

    function Bu() {
      BX.NotificationProvider.showCustomPopup({
        body: EE => (0, DX.jsx)(Ru.d, {
          initialCode: null,
          onSpend: () => {
            EE(), (0, aX.i)({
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

    function fu() {
      const {
        t: EE
      } = (0, qE.F)();
      return (0, su.d)() ? (0, DX.jsxs)("div", {
        className: "SettingBox",
        children: [(0, DX.jsx)("div", {
          className: "AccountSettingsLabel",
          children: EE("giftCardRedeem:settingsLabel")
        }), (0, DX.jsx)(iu.e, {
          onClick: Bu,
          children: EE("giftCardRedeem:link")
        })]
      }) : null
    }
    var Ku = XE(5291),
      gu = XE(1575),
      Wu = XE(7252),
      xu = XE(1168),
      Nu = XE(1806),
      Fu = XE(2978),
      wu = XE(4413);
    const Gu = {
      appStore: {
        name: pu.j.appStore,
        ...PE.zc.appStore
      },
      googlePlay: {
        name: pu.j.googlePlay,
        ...PE.zc.googlePlay
      },
      discord: {
        name: pu.j.discord,
        ...PE.zc.discord
      }
    };

    function vu(EE) {
      let {
        warnings: mE,
        subscriptions: XE
      } = EE;
      const {
        t: uE
      } = (0, qE.F)();
      return (0, DX.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [mE.map((EE => (0, DX.jsx)("div", {
          className: "DeleteAccountSubtitleWarning",
          children: uE(EE)
        }, EE))), null === XE && (0, DX.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: uE("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== XE && XE.length > 0 && (0, DX.jsxs)(DX.Fragment, {
          children: [(0, DX.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: uE("auth:deleteAccountStoreSubscriptions")
          }), (0, DX.jsx)(wu.e, {
            className: "DeleteAccountSubtitleLinks",
            links: XE.map((EE => {
              let {
                store: mE,
                managementUrl: XE
              } = EE;
              return {
                ...Gu[mE],
                url: XE
              }
            }))
          })]
        })]
      })
    }

    function nu(EE) {
      let {
        deletion: mE
      } = EE;
      const {
        t: XE,
        selectedLanguage: uE
      } = (0, qE.F)(), OE = EE => null === EE ? "" : (0, qE.e)(uE.code, mE.message, EE, {
        dateStyle: "medium"
      });
      return (0, DX.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [XE(mE.message, {
          date: OE(mE.erasesAt),
          until: OE(mE.keptUntil),
          reviewDate: OE(mE.reviewAt)
        }), (0, DX.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: XE("auth:accountDeletionFooter")
        })]
      })
    }
    var Vu = XE(7280);

    function Yu() {
      const {
        userContext: EE,
        isUserContextUpdating: mE
      } = (0, pE.d)(), {
        t: XE
      } = (0, qE.F)(), [OE, lE] = (0, uE.useState)(!1), [UE, CE] = (0, uE.useState)(null), [IE, cE] = (0, uE.useState)(null), ME = (0, Fu.c)(), eE = mE || OE, AE = OE || mE && (null === IE || void 0 === IE ? void 0 : IE.account) === EE.whamm;
      return (0, DX.jsxs)("div", {
        className: "AccountSettingsDeleteAccount",
        children: [(0, DX.jsxs)(iu.e, {
          onClick: async function() {
            if (!OE) {
              lE(!0);
              try {
                const mE = await async function() {
                  const [mE, uE] = await Promise.all([(0, pu.c)(), ru(EE)]);
                  if (!ME.current) return gu.d.ok();
                  const OE = (0, eX.e)(EE.getPlayerName(), !DE.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await BX.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: OE
                        }
                      },
                      subtitle: (0, DX.jsx)(vu, {
                        warnings: ku(EE.hasLogin(), uE),
                        subscriptions: mE
                      }),
                      confirmText: "auth:deleteAccount",
                      tone: "destructive",
                      typedConfirm: uE ? XE("auth:deleteAccountTypedConfirm", {
                        playerName: OE
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return gu.d.ok();
                  const pE = await (0, lm.postJsonWithMetricsCookiesAndJsonResponse)(`${pm.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: LE.e.get("gameState")
                  }, {
                    retries: 3
                  }, EE.getMetricsCookies());
                  if (pE.error) return gu.d.error(pE.error);
                  const {
                    deletion: lE
                  } = pE;
                  return await BX.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, DX.jsx)(nu, {
                      deletion: lE
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, JE.isDiscordClient)() && (0, Nu.s)("User deleted their account"), Vu.e.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), cE({
                    account: EE.whamm
                  }), (0, Wu.d)(EE.whamm, {
                    keepStoredGuest: !0
                  }), gu.d.ok()
                }(), uE = mE.isError() ? mE.asError().message : null;
                CE(uE)
              } catch (mE) {
                console.error("Failed to delete account:", mE), CE(XE("auth:genericDeleteAccountError"))
              }
              lE(!1)
            }
          },
          className: "AccountSettingsDeleteAccountLink",
          disabled: eE,
          children: [XE("auth:deleteAccount"), AE ? (0, DX.jsx)("span", {
            className: "DeletingAccountLoader",
            children: (0, DX.jsx)(uX.b, {})
          }) : (0, DX.jsx)(XX.d, {
            name: "arrow-up-right-from-square"
          })]
        }), UE && (0, DX.jsx)("div", {
          className: "DeleteAccountError",
          children: UE
        })]
      })
    }

    function ku(EE, mE) {
      const XE = EE ? ["auth:deleteAccountPromptWarning"] : [mE ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"];
      return (0, JE.isDiscordClient)() ? [...XE, "auth:discordActivityKickWarning"] : XE
    }
    async function ru(EE) {
      try {
        const {
          accountCreatedAt: mE
        } = await (0, xu.j)(hX.b.getPlayerProfile(EE, {
          lowerCaseName: EE.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== mE && Date.now() - mE >= 7 * jX.f
      } catch (mE) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", mE), !0
      }
    }
    var Zu = XE(5391),
      du = XE(6613),
      au = XE(6608);

    function tu() {
      const {
        t: EE
      } = (0, qE.F)(), {
        blockNonFriends: mE
      } = (0, LE.m)(["blockNonFriends"]), {
        userContext: XE
      } = (0, pE.d)(), [OE, lE] = (0, uE.useState)(!1), [UE, DE] = (0, uE.useState)(!1);
      return (0, DX.jsx)(pX.d, {
        label: EE("settingsMenu:blockNonFriends"),
        circleInfoText: EE("settingsMenu:blockNonFriendsInfo"),
        note: UE ? EE("settingsMenu:blockNonFriendsFailed") : void 0,
        checked: mE,
        disabled: OE,
        onClick: EE => {
          (0, KE.reportAnalyticsClick)({
            id: "social.block_non_friends",
            value: EE ? "on" : "off"
          }), lE(!0), DE(!1), hX.b.setBlockNonFriends(XE, EE).then((() => {
            LE.e.set({
              blockNonFriends: EE
            })
          })).catch((EE => {
            console.error("[BlockNonFriendsCheckbox] Failed to change blocking non-friends", EE), DE(!0)
          })).finally((() => {
            lE(!1)
          }))
        }
      })
    }

    function EO() {
      const {
        t: EE
      } = (0, qE.F)(), {
        data: mE,
        failed: XE
      } = (0, Xu.h)(Zu.c, !0), uE = null === mE ? null : (0, Zu.f)(mE);
      return (0, DX.jsxs)(DX.Fragment, {
        children: [(0, DX.jsx)(tu, {}), (0, DX.jsxs)("div", {
          className: "SettingBox BlockedAndIgnoredPlayers",
          children: [(0, DX.jsx)("div", {
            className: "AccountSettingsLabel",
            children: EE("settingsMenu:blockedAndIgnoredPlayers")
          }), null === uE && !XE && (0, DX.jsx)(uX.b, {}), null === uE && XE && (0, DX.jsxs)("div", {
            className: "BlockedAndIgnoredPlayersError",
            children: [EE("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, DX.jsx)(mX.f, {
              className: "SmallTextLight",
              onClick: () => {
                Zu.c.refresh()
              },
              children: EE("general:tryAgain")
            })]
          }), 0 === (null === uE || void 0 === uE ? void 0 : uE.length) && (0, DX.jsx)("div", {
            className: "BlockedAndIgnoredPlayersEmpty",
            children: EE("settingsMenu:noBlockedOrIgnoredPlayers")
          }), null !== uE && uE.length > 0 && (0, DX.jsx)("ul", {
            className: "BlockedAndIgnoredPlayersList",
            children: uE.map((mE => {
              let {
                name: XE,
                exclusion: uE
              } = mE;
              const OE = au.d[uE];
              return (0, DX.jsxs)("li", {
                className: "BlockedAndIgnoredPlayer",
                children: [(0, DX.jsx)("div", {
                  className: "BlockedAndIgnoredPlayerName",
                  children: XE
                }), (0, DX.jsx)(mX.j, {
                  className: "SmallTextLight",
                  onClick: () => {
                    (0, du.f)(OE, XE, {
                      chatMessage: null
                    })
                  },
                  children: EE(au.g[OE].text)
                })]
              }, XE)
            }))
          })]
        })]
      })
    }
    const mO = (0, uE.memo)((function(EE) {
      var mE;
      let {
        inGame: XE
      } = EE;
      const {
        t: OE,
        selectedLanguage: lE
      } = (0, qE.F)(), {
        hideSocialLocationFrom: UE
      } = (0, LE.m)(["hideSocialLocationFrom"]), CE = (0, Eu.usePurchasesAllowed)(), IE = (0, Ku.i)();
      (0, nX.i)();
      const cE = (0, CX.c)(),
        {
          userContext: ME,
          isUserContextUpdating: eE
        } = (0, pE.d)();
      (0, TX.i)();
      const AE = (0, jX.Ub)((0, qE.q)(lE.code, "general:timeLeft"), ME.superRankInfo),
        PE = null === (mE = Uu(!0)) || void 0 === mE ? void 0 : mE.text,
        oE = Date.now(),
        JE = (0, SX.f)(oE),
        TE = (0, QX.t)(oE),
        yE = (0, SX.e)(oE),
        bE = (0, QX.l)(JE.id),
        {
          purchasing: HE,
          error: hE,
          purchase: jE
        } = (0, LX.e)(MX.b),
        zE = yE && (0, DX.jsxs)(mX.o, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, tX.e)({
              productId: TE.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, DX.jsx)(QX.g, {}), OE(bE.giftKey)]
        }),
        QE = (0, QX.h)(ME.getPlayerRanks(), oE),
        SE = (0, QX.n)(ME.superRankInfo, oE),
        iE = function() {
          var EE;
          return (0, FX.c)(Rm.Z, (null !== (EE = (0, GX.e)()) && void 0 !== EE ? EE : wX.h).settingsLine)
        }(),
        sE = (0, vX.c)(null !== SE && void 0 !== SE ? SE : oE, "superRankEnds:settingsLine"),
        RE = JE.id !== zX.r.id || (0, jX.fc)(ME.superRankInfo),
        BE = RE && !QE && (0, jX.fc)(ME.superRankInfo) ? ME.superRankInfo : null,
        fE = AE ? OE("general:timeLeft", {
          time: AE
        }) : !(RE && CE) && PE,
        [gE, WE] = (0, uE.useState)(!1),
        xE = (0, uE.useRef)(null);
      (0, IX.e)(xE, XE);
      const NE = (0, yX.f)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        FE = ME !== lm.NULL_USER_CONTEXT && !ME.isLoggedIn() && 0 !== (null === NE || void 0 === NE ? void 0 : NE.length),
        [wE, GE] = (0, uE.useState)([]),
        [vE, nE] = (0, uE.useState)(!1),
        VE = ME.playerHasRank("youtuber"),
        YE = (0, uE.useCallback)((() => hX.b.getPlayerProfile(ME, {
          lowerCaseName: ME.getPlayerName().toLowerCase()
        }).then((EE => {
          GE(EE.socialLinks)
        })).catch((EE => {
          console.error("Failed to refresh social links", EE)
        }))), [ME]);
      (0, uE.useEffect)((() => {
        const EE = setInterval(cE, 1e3);
        return () => {
          clearInterval(EE)
        }
      }), [cE]), (0, uE.useEffect)((() => {
        if (!VE || eE) return;
        let EE = !1;
        return nE(!0), GE([]), hX.b.getPlayerProfile(ME, {
          lowerCaseName: ME.getPlayerName().toLowerCase()
        }).then((mE => {
          EE || GE(mE.socialLinks)
        })).catch((EE => {
          console.error("Failed to load social links", EE)
        })).finally((() => {
          EE || nE(!1)
        })), () => {
          EE = !0
        }
      }), [VE, eE, ME]);
      const kE = (0, DX.jsxs)("div", {
        className: "AccountSettingsLabel AccountSettingsNameLabel",
        children: [OE("homePage:discordNamePopupTitle"), (0, DX.jsxs)(PX.LinkPreserveSearch, {
          className: "AccountSettingsViewProfile",
          to: (0, AX.i)({
            name: ME.getPlayerName()
          }),
          showPress: !0,
          ...(0, TX.e)(ME, {
            closeMenus: !XE,
            plainClicksOnly: !0
          }),
          children: [(0, DX.jsx)(XX.d, {
            name: "arrow-up-right-from-square"
          }), " ", OE(XE ? "profileCard:viewProfileLeavesGame" : "profileCard:viewProfile")]
        })]
      });
      return (0, DX.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [XE && (0, DX.jsx)(Lu.e, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: OE("settingsMenu:accountSettingsInGameWarning")
        }), XE && (0, DX.jsxs)("div", {
          className: "SettingBox AccountSettingsInGameProfile SmallTextLight",
          children: [kE, (0, DX.jsx)(JX, {})]
        }), (0, DX.jsxs)("div", {
          ref: xE,
          className: Iu()("AccountSettingsLockable", {
            AccountSettingsLocked: XE
          }),
          "data-pad-ignore": XE || void 0,
          children: [!XE && (0, DX.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [kE, (0, DX.jsx)(HX.d, {})]
          }), (0, DX.jsx)(pX.d, {
            label: (() => {
              if ((0, sX.p)(UE)) {
                const EE = (0, qE.q)(lE.code, "general:timeLeft"),
                  mE = (0, jX.O)(EE, Date.now(), UE + sX.l);
                return `${OE("settingsMenu:hideSocialLocation")} (${OE("general:timeLeft",{time:mE})})`
              }
              return OE("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const EE = !(0, sX.p)(UE);
              (0, KE.reportAnalyticsClick)({
                id: "social.hide_location",
                value: EE ? "on" : "off"
              }), WE(!0), hX.b.setHideSocialLocation(ME, EE).then((() => {
                LE.e.set({
                  hideSocialLocationFrom: EE ? Date.now() : null
                })
              })).finally((() => {
                WE(!1)
              }))
            },
            checked: (0, sX.p)(UE),
            disabled: gE
          }), VE && (0, DX.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, DX.jsx)("div", {
              className: "AccountSettingsLabel",
              children: OE("settingsMenu:socialLinks")
            }), vE && (0, DX.jsx)(uX.b, {}), !vE && (0, DX.jsx)(Mu.e, {
              socialLinks: wE,
              editable: !0,
              userContext: ME,
              onLinksUpdated: YE
            })]
          }), !XE && (0, DX.jsxs)("div", {
            className: "SettingBox",
            children: [(0, DX.jsx)("div", {
              className: "AccountSettingsLabel",
              children: OE(FE ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, DX.jsx)(bX.e, {
              showProgressUpdateMessage: !0,
              withLostAccountLink: !0
            }), (0, cX.e)(ME) && (0, DX.jsxs)(DX.Fragment, {
              children: [(0, DX.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, DX.jsx)(cX.b, {
                className: "AccountSettingsSignedInButton"
              })]
            }), (0, DX.jsx)(Yu, {})]
          }), XE && (0, DX.jsx)(Yu, {}), null !== BE && (0, DX.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, DX.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, DX.jsx)(QX.e, {
                tierId: BE.tier
              })
            }), (0, DX.jsx)(ZX, {})]
          }), !QE && CE && (0, DX.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, DX.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, DX.jsx)(QX.e, {
                tierId: JE.id
              })
            }), null !== SE && (0, DX.jsx)(iX.e, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: SE,
              timeLeft: iE ? sE : void 0
            }), (0, DX.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, DX.jsxs)(mX.o, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, aX.i)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, DX.jsx)(QX.g, {}), OE(null !== SE ? "store:upgradeToHyperRank" : bE.getKey)]
              }), null !== SE && (0, DX.jsx)(NX, {
                className: "AccountSettingsHyperRankProlong"
              }), zE]
            }), (0, DX.jsx)(Ku.e, {
              ...IE
            })]
          }), QE && (0, DX.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, DX.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, DX.jsx)(QX.e, {
                tierId: JE.id
              }), fE && (0, DX.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", fE, ")"]
              })]
            }), RE && (0, DX.jsx)(ZX, {}), CE && yE && (0, DX.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, jX.fc)(ME.superRankInfo) && (0, DX.jsx)(cu, {
                subscribable: JE.id === zX.f.id,
                days: TE.product.days,
                price: TE.price,
                buying: HE,
                onBuyDays: () => {
                  jE(TE.id, "accountSettings")
                }
              }), zE]
            }), hE && (0, DX.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: OE(hE)
            }), (0, DX.jsx)(Ku.e, {
              ...IE
            })]
          }), (0, DX.jsx)(dX.e, {
            className: "SettingBox",
            labelClassName: "AccountSettingsLabel"
          }), (0, DX.jsx)(Qu, {}), (0, DX.jsx)(fu, {}), (0, DX.jsx)(Pu, {}), DE.featureFlags.useSocialFeatures && (0, DX.jsx)(EO, {})]
        })]
      })
    }));
    var XO = XE(38673),
      uO = XE(5262),
      OO = XE(38685),
      pO = XE(2682),
      lO = XE(12777),
      UO = XE(38691);

    function DO() {
      const {
        t: EE
      } = (0, qE.F)();
      return (0, pO.k)("localPlayerAlive") ? (0, DX.jsx)(lO.c, {
        icon: "camera-alt",
        title: EE("screenshotMode:title"),
        sub: EE("screenshotMode:entrySub"),
        onClick: UO.f
      }) : null
    }
    var qO = XE(38705),
      CO = XE(38714);
    const IO = [.8, .9, 1, 1.1, 1.25];

    function cO(EE, mE) {
      if (null !== EE && "site" !== EE) return mE("disableChat" === EE ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
    }
    const LO = (0, uE.memo)((function(EE) {
      let {
        inGame: mE
      } = EE;
      const {
        t: XE,
        selectedLanguage: uE
      } = (0, qE.F)(), {
        clientEscMenuOptions: OE,
        showDebugOverlay: pE,
        isTouchScreen: lE
      } = (0, LE.m)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), CE = (0, UE.l)("hideCoordinates"), IE = (0, OO.h)(), cE = (0, CO.f)(OE, lE);
      let ME = "settingsMenu:showCoordinates",
        eE = "settingsMenu:showChunkCoordinates";

      function AE(EE) {
        const mE = new Intl.DisplayNames([EE], {
          type: "language"
        }).of(EE);
        return mE.charAt(0).toUpperCase() + mE.slice(1)
      }
      return CE && (ME = "settingsMenu:showCoordinatesHidden", eE = "settingsMenu:showChunkCoordinatesHidden"), (0, DX.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [mE && DE.featureFlags.canUseInviteLinks && (0, DX.jsxs)("div", {
          className: "SettingBox",
          children: [(0, DX.jsx)("div", {
            className: "SettingsMenuInviteHeader",
            children: XE("settingsMenu:inviteLink")
          }), (0, DX.jsx)(XO.d, {})]
        }), (0, DX.jsxs)("div", {
          className: "SettingBox",
          children: [(0, DX.jsx)("div", {
            className: "SliderText SettingsMenuLanguageLabel",
            children: XE("settingsMenu:language")
          }), (0, DX.jsx)(uO.e, {
            options: Object.entries(qE.k).map((EE => {
              let [mE, XE] = EE;
              return {
                label: (0, DX.jsxs)("div", {
                  className: "SettingsMenuLanguageOption",
                  children: [(0, DX.jsx)("img", {
                    src: XE.flagImg,
                    alt: "flag"
                  }), (0, DX.jsxs)("span", {
                    children: [AE(mE), " ", (0, DX.jsxs)("span", {
                      className: "SettingsMenuLanguageOptionCode",
                      children: ["(", mE, ")"]
                    })]
                  })]
                }),
                value: mE
              }
            })),
            value: uE.code,
            onChange: EE => {
              Jm.c.get().setCurrentLanguage(EE.value)
            }
          })]
        }), (0, DX.jsx)(pX.f, {
          label: XE("settingsMenu:uiSize"),
          options: IO.map((EE => ({
            value: String(EE),
            label: `${Math.round(100*EE)}%`
          }))),
          value: String(OE.uiSize),
          onChange: EE => {
            LE.e.setClientEscMenuOptions({
              uiSize: Number(EE)
            })
          },
          circleInfoText: XE("settingsMenu:uiSizeInfo")
        }), mE && lE && (0, qO.e)() && (0, DX.jsx)(DO, {}), !(0, DE.isMobileApp)() && (0, Hm.j)() && DE.featureFlags.useForceRotateForceFullscreenOverlay && (0, DX.jsx)(pX.d, {
          label: XE("settingsMenu:disableFullscreenMode"),
          checked: OE.disableFullscreen,
          onClick: EE => {
            LE.e.setClientEscMenuOptions({
              disableFullscreen: EE
            })
          }
        }), (0, DX.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, DX.jsx)(pX.d, {
            label: XE(ME),
            checked: OE.showCoordinates,
            onClick: EE => {
              LE.e.setClientEscMenuOptions({
                showCoordinates: EE
              })
            },
            disabled: CE
          }), (0, DX.jsx)(pX.d, {
            label: XE(eE),
            checked: OE.showChunkCoordinates,
            onClick: EE => {
              LE.e.setClientEscMenuOptions({
                showChunkCoordinates: EE
              })
            },
            disabled: CE
          }), (0, DX.jsx)(pX.d, {
            label: XE("settingsMenu:showFps"),
            checked: OE.showFPS,
            onClick: EE => {
              LE.e.setClientEscMenuOptions({
                showFPS: EE
              })
            }
          }), OE.experimentalNewHud && (0, DX.jsx)(pX.f, {
            label: XE("hudInfo:position"),
            options: PE.Pb.filter((EE => (0, CO.c)(EE, lE))).map((EE => ({
              value: EE,
              label: XE(`hudInfo:${EE}`)
            }))),
            value: cE,
            onChange: EE => {
              !async function(EE) {
                if ("topRight" === EE) {
                  const EE = BX.NotificationProvider.showPromptPopup({
                    title: "hudInfo:topRightPopupTitle",
                    subtitle: "hudInfo:topRightNote",
                    confirmText: "hudInfo:topRightPopupConfirm",
                    confirmTooltip: "",
                    cancelText: "general:cancel",
                    cancelTooltip: "",
                    unlockPointerKey: "hudInfoTopRightPopup"
                  });
                  if (!0 !== await EE.getResult()) return
                }
                LE.e.setClientEscMenuOptions({
                  hudInfoPosition: EE
                })
              }(EE)
            },
            circleInfoText: XE("hudInfo:positionInfo"),
            note: "topRight" === cE ? XE("hudInfo:topRightNote") : void 0
          }), "site" !== IE && (0, DX.jsx)(pX.d, {
            label: XE("settingsMenu:showChat"),
            checked: null === IE && OE.showChat,
            onClick: EE => {
              LE.e.setClientEscMenuOptions({
                showChat: EE
              })
            },
            disabled: null !== IE,
            note: cO(IE, XE)
          }), (0, DX.jsx)(pX.d, {
            label: XE("settingsMenu:showDebugOverlay"),
            checked: pE,
            onClick: EE => {
              LE.e.set({
                showDebugOverlay: EE
              })
            }
          }), (0, DX.jsx)(pX.d, {
            label: XE("settingsMenu:showNewItemIndicator"),
            checked: OE.showNewItemIndicator,
            onClick: EE => {
              LE.e.setClientEscMenuOptions({
                showNewItemIndicator: EE
              })
            }
          }), (0, DX.jsx)(pX.d, {
            label: XE("settingsMenu:showTeamSymbols"),
            checked: OE.showTeamSymbols,
            onClick: EE => {
              LE.e.setClientEscMenuOptions({
                showTeamSymbols: EE
              })
            },
            circleInfoText: XE("settingsMenu:showTeamSymbolsInfo")
          })]
        }), (0, DX.jsx)(pX.d, {
          label: XE("settingsMenu:legacyNavigationBar"),
          checked: OE.legacyNavigationBar,
          onClick: EE => {
            LE.e.setClientEscMenuOptions({
              legacyNavigationBar: EE
            })
          },
          circleInfoText: XE("settingsMenu:legacyNavigationBarInfo")
        }), (0, DX.jsx)(pX.d, {
          label: XE("newHud:setting"),
          checked: OE.experimentalNewHud,
          onClick: EE => {
            LE.e.setClientEscMenuOptions({
              experimentalNewHud: EE
            })
          },
          circleInfoText: XE("newHud:settingInfo")
        })]
      })
    }));

    function MO(EE) {
      return `${Math.round(100*EE)}%`
    }
    const eO = (0, uE.memo)((function() {
      const {
        t: EE
      } = (0, qE.F)(), {
        soundVolume: mE,
        musicVolume: XE,
        clientEscMenuOptions: uE
      } = (0, LE.m)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
      return (0, DX.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, DX.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, DX.jsx)(pX.j, {
            name: EE("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: XE,
            onChange: EE => {
              LE.e.set({
                musicVolume: Math.round(100 * EE) / 100
              })
            },
            format: MO
          }), (0, DX.jsx)(pX.j, {
            name: EE("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: mE,
            onChange: EE => {
              LE.e.set({
                soundVolume: Math.round(100 * EE) / 100
              })
            },
            format: MO
          })]
        }), (0, DX.jsx)(pX.d, {
          label: EE("settingsMenu:showSoundDirections"),
          checked: uE.showSoundDirections,
          onClick: EE => {
            LE.e.setClientEscMenuOptions({
              showSoundDirections: EE
            })
          },
          circleInfoText: EE("settingsMenu:showSoundDirectionsInfo")
        })]
      })
    }));
    var AO = XE(1145),
      PO = XE(3179),
      oO = XE(3170);
    const JO = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function TO() {
      const {
        t: EE
      } = (0, qE.F)(), mE = (0, Fu.c)(), {
        mobilePushNotificationsCanAsk: XE
      } = (0, LE.m)(["mobilePushNotificationsCanAsk"]), [OE, pE] = (0, uE.useState)(null), [lE, UE] = (0, uE.useState)(!1), [DE, CE] = (0, uE.useState)(null), [IE, cE] = (0, uE.useState)(!1), ME = (0, uE.useCallback)((() => {
        (0, PO.d)().then((EE => {
          mE.current && (pE(EE), UE(!1))
        })).catch((EE => {
          console.error("Failed to load push notification targets:", EE), mE.current && UE(!0)
        }))
      }), [mE]), eE = (0, uE.useCallback)((() => {
        (0, oO.g)().then((EE => {
          mE.current && CE((() => EE))
        }))
      }), [mE]);
      (0, uE.useEffect)((() => {
        ME()
      }), [ME]), (0, uE.useEffect)((() => {
        eE()
      }), [eE, XE]), (0, AE.c)(PO.h, ME);
      const PE = null === OE ? [] : Object.keys(JO).filter((EE => OE[EE] > 0));
      return (0, DX.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, DX.jsx)("div", {
          className: "SliderText",
          children: EE("notificationSettings:pushNotifications")
        }), null === OE && lE && (0, DX.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: EE("notificationSettings:pushTargetsLoadFailed")
        }), null !== OE && 0 === PE.length && (0, DX.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: EE("notificationSettings:pushTargetsNone")
        }), PE.length > 0 && (0, DX.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: PE.map((mE => {
            var XE;
            return (0, DX.jsx)("li", {
              children: EE(JO[mE], {
                count: null !== (XE = null === OE || void 0 === OE ? void 0 : OE[mE]) && void 0 !== XE ? XE : 0
              })
            }, mE)
          }))
        }), null !== DE && (0, DX.jsx)(mX.f, {
          className: "PushNotificationSettingsButton",
          loading: IE,
          onClick: () => {
            cE(!0), DE().catch((EE => {
              console.error("Failed to turn on push notifications:", EE)
            })).finally((() => {
              mE.current && (cE(!1), eE())
            }))
          },
          children: EE("notificationSettings:pushTurnOn")
        })]
      })
    }
    var yO = XE(4553),
      bO = XE(3150),
      HO = XE(2219);
    async function hO() {
      return "dailyDropReminderAsked_" + (await lm.userContextManager.getCurrentUserContext()).whamm
    }

    function jO(EE) {
      return async function(EE) {
        if (EE.remindersOn || (0, LE.h)(LE.e.get("gameState"))) return null;
        const mE = await hO();
        if (null !== hE.f.getItem(mE)) return null;
        const [XE, uE] = await Promise.all([(0, oO.g)().catch((EE => (console.error("Couldn't tell whether this device can take push notifications:", EE), null))), zO()]);
        if (null === XE && !uE) return null;
        if (null !== XE && ((0, bO.e)() || (0, oO.h)())) return null;
        return {
          askedKey: mE,
          requester: XE
        }
      }(EE).catch((EE => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", EE), null)))
    }

    function zO() {
      return (0, PO.d)().then((EE => EE.app + EE.browser + EE.msnPlay > 0), (EE => (console.error("Couldn't tell where push notifications reach this account:", EE), !0)))
    }
    async function QO(EE) {
      const mE = (0, yO.w)({
          remindersOn: !0
        }),
        XE = null === EE ? Promise.resolve() : EE(),
        [uE, OE] = await Promise.allSettled([mE, XE]);
      "rejected" === uE.status && console.error("Failed to turn on Lucky Skin Block reminders:", uE.reason), "rejected" === OE.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", OE.reason), "rejected" !== uE.status && "rejected" !== OE.status || HO.g.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const SO = {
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
      iO = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function sO(EE) {
      let {
        setting: mE,
        value: XE
      } = EE;
      const {
        t: OE
      } = (0, qE.F)(), pE = (0, Fu.c)(), [lE, UE] = (0, uE.useState)(null), [DE, CE] = (0, uE.useState)(!1), [IE, cE] = (0, uE.useState)(null);
      return (0, uE.useEffect)((() => {
        "remindersOn" === mE && (0, oO.g)().then((EE => {
          pE.current && cE((() => EE))
        }), (EE => {
          console.error("Couldn't tell whether this device can take push notifications:", EE)
        }))
      }), [mE, pE]), (0, DX.jsx)(pX.d, {
        className: Iu()({
          DailyDropSettingFailed: DE
        }),
        label: OE(iO[mE].label),
        checked: null !== lE && void 0 !== lE ? lE : XE,
        note: DE ? OE("dailyDrop:settingFailed") : void 0,
        onClick: EE => {
          null === lE && (UE(EE), CE(!1), EE && null !== IE && IE().catch((EE => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", EE)
          })), (0, yO.t)("daily_drop.setting", `${iO[mE].reportAs}_${EE?"on":"off"}`), "remindersOn" === mE && hO().then((EE => {
            hE.f.setItem(EE, !0)
          }), (EE => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", EE)
          })), (0, yO.w)("hidden" === mE ? {
            hidden: EE
          } : {
            remindersOn: EE
          }).catch((EE => {
            console.error(`Failed to save the Lucky Skin Block's ${mE} setting:`, EE), pE.current && CE(!0)
          })).finally((() => {
            pE.current && UE(null)
          })))
        }
      })
    }
    const RO = (0, uE.memo)((function() {
      const {
        t: EE
      } = (0, qE.F)(), {
        clientEscMenuOptions: mE
      } = (0, LE.m)(["clientEscMenuOptions"]), {
        userContext: XE
      } = (0, pE.d)(), uE = XE.dailyDrop;
      return (0, DX.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [DE.featureFlags.useSocialFeatures && (0, DX.jsx)(pX.f, {
          label: EE("notificationSettings:friendRequests"),
          options: AO.d.map((mE => ({
            value: mE,
            label: EE(SO[mE].label)
          }))),
          value: mE.friendRequestNotifications,
          onChange: EE => {
            LE.e.setClientEscMenuOptions({
              friendRequestNotifications: EE
            })
          },
          circleInfoText: (0, DX.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: AO.d.map((mE => (0, DX.jsxs)("div", {
              children: [(0, DX.jsx)("b", {
                children: EE(SO[mE].label)
              }), ": ", EE(SO[mE].info)]
            }, mE)))
          })
        }), DE.featureFlags.useSocialFeatures && (0, DX.jsx)(pX.d, {
          label: EE("settingsMenu:showFriendOnlineToasts"),
          checked: mE.showFriendOnlineToasts,
          onClick: EE => {
            LE.e.setClientEscMenuOptions({
              showFriendOnlineToasts: EE
            })
          }
        }), null !== uE && (0, DX.jsxs)(DX.Fragment, {
          children: [(0, DX.jsx)(sO, {
            setting: "remindersOn",
            value: uE.remindersOn
          }), (0, DX.jsx)(sO, {
            setting: "hidden",
            value: uE.hidden
          })]
        }), (0, DX.jsx)(TO, {})]
      })
    }));
    var BO = XE(939),
      fO = XE(1048),
      KO = XE(1099),
      gO = XE(5777),
      WO = XE(5774),
      xO = XE(33),
      NO = XE(1182),
      FO = XE(1203),
      wO = XE(1184);

    function GO() {
      const {
        t: EE
      } = (0, qE.F)(), {
        clientEscMenuOptions: mE
      } = (0, LE.m)(["clientEscMenuOptions"]), XE = (0, wO.q)(NO.l), OE = (0, uE.useRef)({
        landscape: !1,
        portrait: !1
      });
      OE.current.landscape ||= (0, FO.b)(), OE.current.portrait ||= (0, FO.c)();
      const pE = function(EE, mE, XE) {
        return EE ? mE ? ["portrait", "landscape"] : ["portrait"] : XE ? ["landscape", "portrait"] : ["landscape"]
      }(XE, OE.current.landscape, OE.current.portrait);
      return (0, DX.jsx)(DX.Fragment, {
        children: pE.map((XE => {
          const uE = function(EE) {
              return "portrait" === EE ? "cameraFOVPortrait" : "cameraFOV"
            }(XE),
            OE = "portrait" === XE || pE.length > 1,
            lE = EE("portrait" === XE ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, DX.jsx)(pX.j, {
            name: OE ? `${EE("settingsMenu:fieldOfView")} (${lE})` : EE("settingsMenu:fieldOfView"),
            min: NO.e,
            max: NO.d,
            step: 1,
            initValue: mE[uE],
            onChange: EE => {
              LE.e.setClientEscMenuOptions("cameraFOVPortrait" === uE ? {
                cameraFOVPortrait: EE
              } : {
                cameraFOV: EE
              })
            }
          }, XE)
        }))
      })
    }
    var vO = XE(38722);
    var nO = XE(6960),
      VO = XE(38731);

    function YO() {
      var EE;
      const {
        t: mE
      } = (0, qE.F)(), {
        clientEscMenuOptions: XE
      } = (0, LE.m)(["clientEscMenuOptions"]), [OE, pE] = (0, uE.useState)(!1), [lE, UE] = (0, uE.useState)(!1), DE = () => {
        pE((0, VO.u)()), UE((0, nO.e)("pixelScale"))
      };
      (0, uE.useEffect)((() => (DE(), (0, VO.B)(DE))), []), (0, AE.c)("appManagerUpdated|clientEscMenuOptions", DE);
      const CE = XE.pixelSmoothing && (lE || OE) ? (0, DX.jsx)(kO, {
        on: !lE
      }) : null;
      return (0, DX.jsx)(pX.j, {
        name: mE("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (EE = XE.pixelScale) && void 0 !== EE ? EE : 1,
        onChange: EE => {
          const mE = EE !== LE.e.get("clientEscMenuOptions").pixelScale || (0, VO.t)();
          mE && (0, nO.h)("pixelScale"), LE.e.setClientEscMenuOptions({
            pixelScale: EE
          }), mE && (0, VO.g)()
        },
        circleInfoText: mE("settingsMenu:pixelScaleInfo"),
        note: OE ? mE("settingsMenu:pixelScaleLowered") : void 0,
        format: EE => `${EE}x`,
        labelAction: CE
      })
    }

    function kO(EE) {
      let {
        on: mE
      } = EE;
      const {
        t: XE
      } = (0, qE.F)();
      return (0, DX.jsx)(mX.V, {
        ariaLabel: XE("settingsMenu:pixelScaleAutoLabel"),
        active: mE,
        pressed: mE,
        onClick: () => {
          mE ? (0, nO.h)("pixelScale") : ((0, nO.b)("pixelScale"), LE.e.setClientEscMenuOptions({
            pixelScale: (0, DE.getDeviceDefaultPixelScale)()
          })), (0, VO.g)()
        },
        children: XE("settingsMenu:pixelScaleAuto")
      })
    }
    var rO = XE(38747),
      ZO = XE(38752),
      dO = XE(38755);

    function aO(EE) {
      var mE, OE, pE;
      let {
        minChunkAddDist: lE,
        getValue: CE,
        onChange: IE,
        setApplySettingsCallback: cE
      } = EE;
      const {
        t: ME
      } = (0, qE.F)(), {
        clientEscMenuOptions: eE
      } = (0, LE.m)(["clientEscMenuOptions", "showDistantNametags"]), [, JE] = (0, uE.useReducer)((EE => EE + 1), 0);
      (0, AE.c)("updatedChunkLoadDist", JE);
      const yE = (0, uE.useRef)(eE.antiAliasing),
        bE = (0, uE.useRef)(eE.useWebGpu),
        [HE, jE] = (0, uE.useState)(null),
        [zE, QE] = (0, uE.useState)(!1),
        [SE, iE] = (0, uE.useState)((() => (0, WO.f)(DE.featureFlags.settings.canUseShaderPacks))),
        [BE] = (0, uE.useState)((() => LE.e.isWebGpuDefaultOff())),
        [fE] = (0, uE.useState)(fO.j),
        [KE] = (0, uE.useState)(KO.k),
        [gE] = (0, uE.useState)((() => !0 === hE.f.getItem(PE.Sc)));
      (0, uE.useEffect)((() => {
        let EE = !1;
        return (0, DE.hasUsableWebGpuAdapter)().then((async mE => {
          const XE = !mE && await (0, dO.i)();
          EE || (jE(mE || XE), QE(XE))
        })), (0, WO.j)(DE.featureFlags.settings.canUseShaderPacks) && (0, gO.e)().then((async mE => {
          const uE = null !== mE && await async function(EE) {
            const [{
              isShaderPackActive: mE
            }, {
              loadPageShaderPackCompiler: uE
            }] = await Promise.all([XE.e(193).then((() => XE(10127))), Promise.all([XE.e(104), XE.e(186)]).then((() => XE(10098)))]);
            return mE(EE, await uE())
          }(mE);
          EE || iE(uE)
        })), () => {
          EE = !0
        }
      }), []);
      const WE = (!(SE && !gE) || !zE) && HE,
        xE = function(EE, mE, XE, uE, OE, pE) {
          return pE ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : (0, vO.e)(XE, uE) && !0 === mE ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== mE ? "settingsMenu:newWebGpu" : OE ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: EE && !1 !== mE,
            disabled: !0 !== mE
          }
        }(eE.useWebGpu, WE, SE, BE, fE, KE),
        NE = (0, UE.l)("lightingOverride"),
        FE = !(0, oE.H)(NE);
      let wE = "settingsMenu:enableLighting";
      FE && (wE = NE ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const GE = EE => {
          var mE, XE;
          const uE = null !== (mE = EE.antiAliasing) && void 0 !== mE ? mE : eE.antiAliasing,
            OE = null !== (XE = EE.useWebGpu) && void 0 !== XE ? XE : eE.useWebGpu,
            pE = uE !== yE.current || OE !== bE.current;
          cE(pE ? pX.m : null)
        },
        vE = (0, UE.l)("fogChunkDistanceOverride"),
        nE = (0, UE.l)("fogBlockDistanceOverride"),
        VE = !(0, oE.H)(vE) || !(0, oE.H)(nE),
        YE = VE ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [kE, rE] = (0, TE.d)(lE),
        [ZE, dE] = (0, ZO.c)(lE),
        aE = ME("settingsMenu:chunkLoadDistanceDeviceLimit"),
        tE = Math.min(null !== (mE = CE("chunkHorizAddDist")) && void 0 !== mE ? mE : lE[0], ZE),
        [Em] = (0, uE.useState)((() => sE("chunkHorizAddDist"))),
        [mm] = (0, uE.useState)((() => sE("chunkVertAddDist"))),
        Xm = !VE && function(EE, mE) {
          return !0 === EE.showFog && EE.fogChunkDistance > mE
        }(eE, tE);
      return (0, DX.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, DX.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, DX.jsx)(pX.j, {
            name: ME("settingsMenu:horizontalChunkLoadDistance"),
            min: lE[0],
            max: kE,
            selectableMax: ZE,
            cappedNote: aE,
            cappedNoteOnPush: !0,
            formatLabel: RE(ZE, Em, lE),
            step: 1,
            initValue: tE,
            onChange: EE => {
              !0 === CE("showFog") && EE < CE("fogChunkDistance") && IE("fogChunkDistance", EE), IE("chunkHorizAddDist", EE, Em.toSave(EE, ZE, lE)), xO.n.DI("updatedChunkLoadDist")
            },
            circleInfoText: ME("settingsMenu:chunkLoadDistanceInfo")
          }), (0, DX.jsx)(pX.j, {
            name: ME("settingsMenu:verticalChunkLoadDistance"),
            min: lE[1],
            max: rE,
            selectableMax: dE,
            cappedNote: aE,
            cappedNoteOnPush: !0,
            formatLabel: RE(dE, mm, lE),
            step: 1,
            initValue: Math.min(null !== (OE = CE("chunkVertAddDist")) && void 0 !== OE ? OE : lE[1], dE),
            onChange: EE => {
              IE("chunkVertAddDist", EE, mm.toSave(EE, dE, lE)), xO.n.DI("updatedChunkLoadDist")
            },
            circleInfoText: ME("settingsMenu:chunkLoadDistanceInfo")
          })]
        }), (0, DX.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, DX.jsx)(pX.d, {
            label: ME(YE),
            checked: eE.showFog,
            onClick: EE => {
              LE.e.setClientEscMenuOptions({
                showFog: EE
              })
            },
            disabled: VE,
            className: Iu()({
              SettingBoxWarning: Xm
            })
          }), (0, DX.jsx)(pX.j, {
            name: ME("settingsMenu:fogChunkDistance"),
            min: lE[0],
            max: BO.f.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (pE = eE.fogChunkDistance) && void 0 !== pE ? pE : lE[0],
            onChange: EE => {
              LE.e.setClientEscMenuOptions({
                fogChunkDistance: EE
              }), xO.n.DI("fogChunkDistanceChanged", EE)
            },
            circleInfoText: ME("settingsMenu:fogChunkDistanceInfo"),
            disabled: VE || !1 === CE("showFog"),
            className: Iu()({
              SettingBoxWarning: Xm
            })
          }), Xm && (0, DX.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: ME("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, DX.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, DX.jsx)(GO, {}), (0, DX.jsx)(YO, {})]
        }), (0, DX.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, DX.jsx)(pX.d, {
            label: ME("settingsMenu:chunkFadeIn"),
            checked: eE.chunkFadeIn,
            onClick: EE => {
              LE.e.setClientEscMenuOptions({
                chunkFadeIn: EE
              })
            },
            circleInfoText: ME("settingsMenu:chunkFadeInInfo")
          }), lX.devTools.supports("chunkBorders") && (0, DX.jsx)(pX.d, {
            label: ME("settingsMenu:showChunkBorders"),
            checked: eE.showChunkBorders,
            onClick: EE => {
              LE.e.setClientEscMenuOptions({
                showChunkBorders: EE
              })
            },
            circleInfoText: ME("settingsMenu:showChunkBordersInfo")
          }), (0, DX.jsx)(pX.d, {
            label: ME(wE),
            checked: eE.enableLighting,
            onClick: EE => {
              LE.e.setClientEscMenuOptions({
                enableLighting: EE
              })
            },
            disabled: FE
          }), (0, DX.jsx)(pX.d, {
            label: ME("settingsMenu:disableViewBobbing"),
            checked: eE.disableBobbing,
            onClick: EE => {
              LE.e.setClientEscMenuOptions({
                disableBobbing: EE
              })
            },
            circleInfoText: ME("settingsMenu:disableViewBobbingInfo")
          }), (0, DX.jsx)(pX.d, {
            label: ME("settingsMenu:antiAliasing"),
            checked: eE.antiAliasing,
            onClick: EE => {
              GE({
                antiAliasing: EE
              }), (0, nO.h)("antiAliasing"), LE.e.setClientEscMenuOptions({
                antiAliasing: EE
              })
            },
            circleInfoText: ME("settingsMenu:antiAliasingInfo")
          }), (0, DX.jsx)(pX.d, {
            label: ME("settingsMenu:pixelSmoothing"),
            checked: eE.pixelSmoothing,
            onClick: EE => {
              LE.e.setClientEscMenuOptions({
                pixelSmoothing: EE
              })
            },
            circleInfoText: ME("settingsMenu:pixelSmoothingInfo")
          }), (0, DX.jsx)(pX.d, {
            label: ME("settingsMenu:distantNametags"),
            checked: (0, rO.b)(),
            onClick: EE => {
              LE.e.set({
                showDistantNametags: EE
              })
            },
            circleInfoText: ME("settingsMenu:distantNametagsInfo")
          }), (0, DX.jsx)(pX.d, {
            label: ME(xE.translationKey),
            checked: xE.checked,
            onClick: EE => {
              GE({
                useWebGpu: EE
              }), LE.e.setWebGpuSettingByToggle(EE)
            },
            circleInfoText: ME("settingsMenu:newWebGpuInfo"),
            disabled: xE.disabled
          })]
        })]
      })
    }
    var tO = XE(12752),
      Ep = XE(38760),
      mp = XE(12764),
      Xp = XE(12847),
      Op = XE(38767);
    const pp = {
        color: 16777215,
        name: "white"
      },
      lp = {
        color: 0,
        name: "black"
      },
      Up = [pp, {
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
      }, lp],
      Dp = [lp, pp];

    function qp(EE) {
      return `${EE} px`
    }

    function Cp(EE) {
      return `${EE}%`
    }

    function Ip(EE) {
      let {
        settings: mE,
        onChange: XE
      } = EE;
      const {
        t: uE
      } = (0, qE.F)(), OE = (EE, uE) => {
        XE((0, Op.q)(mE, EE, uE))
      }, pE = function(EE, XE) {
        let uE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qp;
        const {
          min: pE,
          max: lE,
          step: UE
        } = Op.b[EE];
        return (0, DX.jsx)(pX.j, {
          name: XE,
          min: pE,
          max: lE,
          step: UE,
          initValue: mE[EE],
          format: uE,
          onChange: mE => {
            OE(EE, mE)
          }
        }, EE)
      }, lE = (EE, XE, pE) => (0, DX.jsx)(Xp.b, {
        label: EE,
        value: (0, Op.g)(mE[XE]),
        swatches: pE.map((EE => {
          let {
            color: mE,
            name: XE
          } = EE;
          return {
            colour: (0, Op.g)(mE),
            label: uE(`crosshairSettings:color_${XE}`)
          }
        })),
        customLabel: uE("crosshairSettings:customColor"),
        onChange: EE => {
          const mE = (0, Op.l)(EE);
          null !== mE && OE(XE, mE)
        }
      }), UE = ["lines", "dot", "circle"].filter((EE => mE[EE])), DE = (EE, XE, uE) => (0, DX.jsx)(pX.d, {
        label: XE,
        checked: mE[EE],
        disabled: 1 === UE.length && UE[0] === EE,
        circleInfoText: uE,
        onClick: mE => {
          OE(EE, mE)
        }
      }, EE), CE = "shapes" === mE.style;
      return (0, DX.jsxs)(DX.Fragment, {
        children: [(0, DX.jsx)(pX.f, {
          label: uE("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: uE("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: uE("crosshairSettings:styleShapes")
          }],
          value: mE.style,
          onChange: EE => {
            OE("style", EE)
          }
        }), lE(uE("crosshairSettings:color"), "color", Up), pE("opacity", uE("crosshairSettings:opacity"), Cp), !CE && pE("size", uE("crosshairSettings:size"), Cp), CE && (0, DX.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [DE("lines", uE("crosshairSettings:lines")), mE.lines && pE("lineLength", uE("crosshairSettings:lineLength")), mE.lines && pE("lineThickness", uE("crosshairSettings:lineThickness")), mE.lines && pE("gap", uE("crosshairSettings:gap")), mE.lines && DE("tStyle", uE("crosshairSettings:tStyle"))]
        }), CE && (0, DX.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [DE("dot", uE("crosshairSettings:dot")), mE.dot && pE("dotSize", uE("crosshairSettings:dotSize"))]
        }), CE && (0, DX.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [DE("circle", uE("crosshairSettings:circle")), mE.circle && pE("circleRadius", uE("crosshairSettings:circleRadius")), mE.circle && pE("circleThickness", uE("crosshairSettings:circleThickness"))]
        }), (0, DX.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [pE("outline", uE("crosshairSettings:outline"), (EE => EE > 0 ? qp(EE) : uE("crosshairSettings:off"))), mE.outline > 0 && lE(uE("crosshairSettings:outlineColor"), "outlineColor", Dp)]
        }), DE("growOnClick", uE("crosshairSettings:growOnClick")), CE && DE("forGuns", uE("crosshairSettings:forGuns"), uE("crosshairSettings:forGunsInfo"))]
      })
    }
    var cp = XE(1623),
      Lp = XE(7375),
      Mp = XE(7504),
      ep = XE(7538),
      Ap = XE(7553);
    const Pp = ["sky", "grass", "stone", "sand", "snow", "night"],
      op = "4rem";

    function Jp(EE) {
      return {
        backgroundImage: `url(${EE})`,
        backgroundSize: `${op} ${op}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function Tp(EE) {
      return {
        ...(() => {
          switch (EE) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return Jp(Lp);
            case "stone":
              return Jp(Mp);
            case "sand":
              return Jp(ep);
            case "snow":
              return Jp(Ap);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function yp(EE) {
      return Object.freeze({
        ...Op.c,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...EE
      })
    }
    const bp = [{
        id: "default",
        settings: Op.c
      }, {
        id: "cross",
        settings: yp({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: yp({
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
        settings: yp({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: yp({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: yp({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: yp({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: yp({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      Hp = ["growOnClick", "forGuns"];
    var hp = XE(38776);

    function jp(EE) {
      let {
        label: mE,
        selected: XE,
        onClick: uE,
        className: OE,
        style: pE,
        children: lE
      } = EE;
      return (0, DX.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": XE,
        title: mE,
        "aria-label": mE,
        "data-pad-focusable": !0,
        className: Iu()("CrosshairBackdropSwatch", OE, {
          Selected: XE
        }),
        style: pE,
        onClick: uE,
        children: lE
      })
    }

    function zp(EE) {
      let {
        backdrop: mE,
        onChange: XE,
        game: uE
      } = EE;
      const {
        t: OE
      } = (0, qE.F)();
      return (0, DX.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": OE("crosshairSettings:background"),
        children: [uE && (0, DX.jsx)(jp, {
          label: OE("crosshairSettings:bg_game"),
          selected: uE.selected,
          onClick: uE.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, DX.jsx)(XX.d, {
            name: "cube"
          })
        }), Pp.map((EE => (0, DX.jsx)(jp, {
          label: OE(`crosshairSettings:bg_${EE}`),
          selected: !(null !== uE && void 0 !== uE && uE.selected) && EE === mE,
          style: Tp(EE),
          onClick: () => {
            XE(EE)
          }
        }, EE)))]
      })
    }

    function Qp(EE) {
      let {
        settings: mE,
        touch: XE,
        backdrop: uE,
        onChange: OE
      } = EE;
      const {
        t: pE
      } = (0, qE.F)(), lE = function(EE) {
        var mE;
        return null !== (mE = bp.find((mE => (0, Op.m)(mE.settings, EE, Hp)))) && void 0 !== mE ? mE : null
      }(mE);
      return (0, DX.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": pE("crosshairSettings:presets"),
        children: bp.map((EE => {
          const UE = (null === lE || void 0 === lE ? void 0 : lE.id) === EE.id;
          return (0, DX.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": UE,
            "data-pad-focusable": !0,
            className: Iu()("CrosshairPreset", {
              Selected: UE
            }),
            onClick: () => {
              OE(function(EE, mE) {
                return {
                  ...mE.settings,
                  growOnClick: EE.growOnClick,
                  forGuns: EE.forGuns
                }
              }(mE, EE))
            },
            children: [(0, DX.jsx)("div", {
              className: "CrosshairPresetStage",
              style: Tp(uE),
              children: (0, DX.jsx)(hp.d, {
                settings: EE.settings,
                touch: XE,
                inPreview: !0
              })
            }), (0, DX.jsx)("div", {
              className: "CrosshairPresetName",
              children: pE(`crosshairSettings:preset_${EE.id}`)
            })]
          }, EE.id)
        }))
      })
    }
    var Sp = XE(2295);

    function ip(EE, mE) {
      const [XE, OE] = (0, uE.useState)(!1), pE = () => {
        OE(!1)
      }, [lE, UE] = (0, uE.useState)(!1), DE = (0, uE.useRef)({
        growOnClick: EE.growOnClick,
        forGuns: EE.forGuns
      });
      (0, uE.useEffect)((() => {
        const mE = DE.current;
        DE.current = {
          growOnClick: EE.growOnClick,
          forGuns: EE.forGuns
        }, (EE.growOnClick && !mE.growOnClick || EE.forGuns && !mE.forGuns) && UE(!0)
      }), [EE.growOnClick, EE.forGuns]), (0, uE.useEffect)((() => {
        if (!lE) return;
        const EE = setTimeout((() => {
          UE(!1)
        }), 600);
        return () => {
          clearTimeout(EE)
        }
      }), [lE]);
      const qE = XE || lE;
      return {
        view: {
          pressed: qE,
          spread: qE && EE.forGuns && !EE.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: EE => {
            !EE.target.closest(mE) && (0, Sp.c)(EE.currentTarget, EE.pointerId) && OE(!0)
          },
          onPointerUp: pE,
          onPointerCancel: pE,
          onLostPointerCapture: pE
        }
      }
    }

    function sp(EE) {
      let {
        settings: mE,
        touch: XE,
        backdrop: uE,
        className: OE,
        children: pE,
        label: lE
      } = EE;
      const UE = ip(mE, ".CrosshairStageControls");
      return (0, DX.jsxs)(Lu.e, {
        level: 2,
        className: Iu()("CrosshairStage", OE),
        style: Tp(uE),
        ...UE.handlers,
        children: [(0, DX.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": lE,
          children: (0, DX.jsx)(hp.d, {
            settings: mE,
            touch: XE,
            inPreview: !0,
            ...UE.view
          })
        }), pE]
      })
    }
    const Rp = "crosshairFullScreen";

    function Bp(EE) {
      let {
        settings: mE,
        touch: XE,
        backdrop: pE,
        onBackdrop: lE,
        inGame: UE,
        onChange: DE,
        onClose: CE
      } = EE;
      const {
        t: IE
      } = (0, qE.F)(), cE = (0, uE.useRef)(null);
      (0, cp.q)("popup", cE, CE),
      function(EE) {
        const mE = (0, uE.useRef)(EE);
        mE.current = EE, (0, uE.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [Rp]: !0
          }, "");
          let EE = !1;
          const XE = () => {
            EE = !0, mE.current()
          };
          return window.addEventListener("popstate", XE), () => {
            var mE;
            window.removeEventListener("popstate", XE), !EE && null !== (mE = window.history.state) && void 0 !== mE && mE[Rp] && window.history.back()
          }
        }), [])
      }(CE);
      const ME = (0, uE.useRef)(CE);
      ME.current = CE, (0, uE.useEffect)((() => {
        function EE(EE) {
          "Escape" === EE.key && (EE.stopPropagation(), ME.current())
        }
        return window.addEventListener("keydown", EE, !0), () => {
          window.removeEventListener("keydown", EE, !0)
        }
      }), []);
      const eE = ip(mE, ".CrosshairFullScreenPanel"),
        [AE, PE] = (0, uE.useState)(!0),
        oE = AE && UE;
      (0, uE.useEffect)((() => {
        if (oE) return LE.e.set({
          crosshairGameView: !0
        }), () => {
          LE.e.set({
            crosshairGameView: !1
          })
        }
      }), [oE]);
      const [JE, TE] = (0, uE.useState)(!0);
      return (0, OE.createPortal)((0, DX.jsxs)("div", {
        ref: cE,
        className: "CrosshairFullScreen",
        style: oE ? void 0 : Tp(pE),
        ...eE.handlers,
        children: [(0, DX.jsx)(hp.d, {
          settings: mE,
          touch: XE,
          inEditor: !0,
          ...eE.view
        }), (0, DX.jsxs)(Lu.e, {
          level: 2,
          className: Iu()("CrosshairFullScreenPanel", {
            Collapsed: !JE
          }),
          children: [(0, DX.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, DX.jsx)(zp, {
              backdrop: pE,
              onChange: EE => {
                PE(!1), lE(EE)
              },
              game: UE ? {
                selected: oE,
                onSelect: () => {
                  PE(!0)
                }
              } : void 0
            }), (0, DX.jsx)(mX.V, {
              className: "CrosshairPanelToggle",
              ariaLabel: IE(JE ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                TE(!JE)
              },
              children: (0, DX.jsx)(XX.d, {
                name: JE ? "caret-up" : "pen"
              })
            }), (0, DX.jsx)(mX.f, {
              className: "CrosshairFullScreenDone",
              onClick: CE,
              padDefaultFocus: !0,
              children: IE("crosshairSettings:done")
            })]
          }), JE && (0, DX.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, DX.jsx)(Qp, {
              settings: mE,
              touch: XE,
              backdrop: pE,
              onChange: DE
            }), (0, DX.jsx)(Ip, {
              settings: mE,
              onChange: DE
            })]
          })]
        })]
      }), document.body)
    }
    var fp = XE(5421),
      Kp = XE(38792);

    function gp(EE) {
      let {
        settings: mE,
        onChange: XE
      } = EE;
      const {
        t: OE
      } = (0, qE.F)(), pE = (0, Kp.j)(mE), [lE, UE] = (0, fp.k)(), [DE, CE] = (0, uE.useState)(!1), IE = (0, uE.useRef)(null), [cE, LE] = (0, fp.k)(), [ME, eE] = (0, uE.useState)(!1);
      return (0, DX.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, DX.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, DX.jsxs)(mX.V, {
            className: Iu()("CrosshairCopy", {
              ActiveSecondaryButton: lE
            }),
            onClick: () => {
              (0, fp.g)(pE, {
                useShareSheet: !1,
                onOutcome: EE => {
                  CE("failed" === EE), "copied" === EE && UE()
                }
              })
            },
            children: [(0, DX.jsx)(XX.d, {
              name: lE ? "check" : "copy"
            }), " ", OE(lE ? "general:copied" : "crosshairSettings:copy")]
          }), (0, DX.jsx)(OX.e, {
            className: "CrosshairPaste",
            domRef: IE,
            ariaLabel: OE("crosshairSettings:paste"),
            placeholderText: OE("crosshairSettings:paste"),
            onValueChange: EE => {
              const mE = (0, Kp.h)(EE);
              eE(!mE && EE.trim().length >= Kp.d), mE && (XE(mE), IE.current.value = "", LE())
            }
          })]
        }), DE && (0, DX.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: pE,
          "aria-label": OE("crosshairSettings:copy"),
          onFocus: EE => {
            EE.currentTarget.select()
          }
        }), (0, DX.jsxs)("div", {
          "aria-live": "polite",
          children: [ME && (0, DX.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: OE("crosshairSettings:pasteInvalid")
          }), cE && !ME && (0, DX.jsx)("div", {
            className: "CrosshairShareNote",
            children: OE("crosshairSettings:applied")
          })]
        })]
      })
    }
    var Wp = XE(38795);
    let xp = "sky";

    function Np() {
      const {
        t: EE
      } = (0, qE.F)(), {
        isTouchScreen: mE,
        gameState: XE,
        clientEscMenuOptions: OE
      } = (0, LE.m)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), pE = (0, Wp.k)(), [lE, UE] = (0, uE.useState)(xp), DE = EE => {
        xp = EE, UE(EE)
      }, [CE, IE] = (0, uE.useState)(!1);
      return (0, DX.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, DX.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, DX.jsx)(sp, {
            className: "CrosshairPreviewStage",
            settings: pE,
            touch: mE,
            backdrop: lE,
            label: EE("crosshairSettings:preview"),
            children: (0, DX.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, DX.jsx)(zp, {
                backdrop: lE,
                onChange: DE
              }), (0, DX.jsxs)(mX.V, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  IE(!0)
                },
                children: [(0, DX.jsx)(XX.d, {
                  name: "expand"
                }), " ", EE("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, DX.jsx)("div", {
          className: "SettingBox",
          children: (0, DX.jsx)(Qp, {
            settings: pE,
            touch: mE,
            backdrop: lE,
            onChange: Wp.e
          })
        }), (0, DX.jsx)(gp, {
          settings: pE,
          onChange: Wp.e
        }), mE && (0, DX.jsx)(mp.d, {
          note: (0, Ep.d)(mE, OE.touchActionButtons) ? EE("crosshairSettings:touchNote") : void 0
        }), (0, DX.jsx)(Ip, {
          settings: pE,
          onChange: Wp.e
        }), CE && (0, DX.jsx)(Bp, {
          settings: pE,
          touch: mE,
          backdrop: lE,
          onBackdrop: DE,
          inGame: "inGame" === XE,
          onChange: Wp.e,
          onClose: () => {
            IE(!1)
          }
        })]
      })
    }
    var Fp = XE(12757),
      wp = XE(8077),
      Gp = XE(38798),
      vp = XE(6635),
      np = XE(2603),
      Vp = XE(38801),
      Yp = XE(12875),
      kp = XE(1151);
    const rp = (0, uE.memo)((function() {
      const {
        clientEscMenuOptions: EE
      } = (0, LE.m)(["clientEscMenuOptions"]), {
        recording: mE,
        clipping: XE,
        hasClipBuffer: OE
      } = (0, pO.k)("replayRecorder"), pE = (0, pO.j)("connectedGame", (EE => EE.replay)), lE = (0, vp.i)(), DE = !1 === (0, UE.l)("canRecordReplays"), qE = !(0, Vp.e)();
      (0, uE.useEffect)((() => {
        CE.gameBridge.send("setRecorderPrefs", {
          clipping: EE.enableClipping,
          clipSeconds: EE.clipDurationSeconds
        })
      }), [EE.enableClipping, EE.clipDurationSeconds]);
      const IE = lE || pE,
        cE = !IE && !DE && !qE,
        eE = mE || cE,
        AE = cE,
        PE = AE && XE && !mE;

      function oE() {
        eE && CE.gameBridge.send("toggleRecording", null)
      }
      return (0, DX.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, DX.jsxs)("div", {
          className: "SettingBox",
          children: [(0, DX.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: mE ? (0, DX.jsxs)(DX.Fragment, {
              children: [(0, DX.jsxs)(mX.P, {
                className: "ReplayViewerCategoryButton",
                onClick: oE,
                disabled: !eE,
                children: [(0, DX.jsx)("span", {
                  children: "Stop Recording"
                }), (0, DX.jsx)(np.c, {
                  noaAction: "recordGame"
                })]
              }), (0, DX.jsx)(Gp.c, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, DX.jsxs)(mX.f, {
              className: "ReplayViewerCategoryButton",
              onClick: oE,
              disabled: !eE,
              children: [(0, DX.jsx)("span", {
                children: "Start Recording"
              }), (0, DX.jsx)(np.c, {
                noaAction: "recordGame"
              })]
            })
          }), qE && (0, DX.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: Yp.c.appCantSave.text
          }), DE && !qE && (0, DX.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), IE && !mE && !qE && (0, DX.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, DX.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, DX.jsx)(pX.d, {
            label: "Enable clipping",
            checked: EE.enableClipping,
            disabled: !AE,
            onClick: function(EE) {
              AE && LE.e.setClientEscMenuOptions({
                enableClipping: EE
              })
            },
            className: Iu()({
              SettingBoxDisabled: !AE
            })
          }), (0, DX.jsx)(pX.j, {
            name: "Clip duration (seconds)",
            min: kp.m,
            max: kp.j,
            step: kp.e,
            initValue: EE.clipDurationSeconds,
            onChange: function(EE) {
              LE.e.setClientEscMenuOptions({
                clipDurationSeconds: EE
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !AE || !EE.enableClipping
          })]
        }), (0, DX.jsxs)("div", {
          className: "SettingBox",
          children: [(0, DX.jsxs)(mX.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              PE && CE.gameBridge.send("saveClip", null)
            },
            disabled: !PE,
            children: [(0, DX.jsx)("span", {
              children: "Record clip"
            }), (0, DX.jsx)(np.c, {
              noaAction: "recordClip"
            })]
          }), EE.enableClipping && !OE && AE && !mE && (0, DX.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), mE && (0, DX.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, DX.jsxs)("div", {
          className: "SettingBox",
          children: [(0, DX.jsxs)(mX.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, vp.f)(!0), ME.f.close()
            },
            disabled: lE,
            children: [(0, DX.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, DX.jsx)(np.c, {
              noaAction: "replayViewerOpen"
            })]
          }), lE && (0, DX.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, DX.jsxs)("div", {
          className: "SettingBox",
          children: [(0, DX.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, DX.jsx)("iframe", {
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
    var Zp = XE(5044);
    const dp = {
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
    let ap = dp,
      tp = null,
      El = 0;

    function ml() {
      var EE;
      const mE = lm.userContextManager.peekCurrentUserContextOwner();
      return null === mE ? null : null !== (EE = mE.signedInAccountId()) && void 0 !== EE ? EE : "guest"
    }

    function Xl(EE, mE) {
      return EE.kind === mE.kind && EE.categories.bug === mE.categories.bug && EE.categories.feedback === mE.categories.feedback && EE.severities.bug === mE.severities.bug && EE.severities.feedback === mE.severities.feedback && EE.text === mE.text && EE.game === mE.game
    }

    function ul() {
      const EE = ml();
      return null !== EE && null !== tp && EE !== tp && pl(), {
        opened: ap,
        owner: null !== EE && void 0 !== EE ? EE : tp,
        confirmedSends: El
      }
    }

    function Ol(EE, mE) {
      ap = function(EE) {
        let {
          categories: mE,
          text: XE,
          game: uE
        } = EE;
        return null === mE.bug && null === mE.feedback && "" === XE && "" === uE
      }(EE) ? dp : EE, tp = null !== mE && void 0 !== mE ? mE : ml()
    }

    function pl() {
      ap = dp, tp = null
    }
    const ll = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      Ul = {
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
      Dl = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      ql = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      Cl = {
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
      Il = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      cl = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      Ll = 1048576;

    function Ml(EE) {
      return EE.contentTypes.some((EE => EE.startsWith("video/")))
    }

    function el(EE) {
      return {
        min: String(EE.minTextLength),
        max: String(EE.maxFiles),
        size: String(Math.floor(EE.maxFileBytes / Ll))
      }
    }
    const Al = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function Pl(EE, mE) {
      return "attachmentTypeNotAllowed" !== EE || Ml(mE) ? Al[EE] : "feedback:fileTypeImages"
    }
    var ol = XE(6125);
    const Jl = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function Tl(EE) {
      var mE;
      const XE = null === (mE = /\.([a-z0-9]+)$/i.exec(EE.name)) || void 0 === mE ? void 0 : mE[1].toLowerCase(),
        uE = "" === EE.type && void 0 !== XE ? Jl[XE] : void 0;
      return void 0 === uE ? EE : new File([EE], EE.name, {
        type: uE,
        lastModified: EE.lastModified
      })
    }

    function yl(EE, mE) {
      return EE.contentTypes.some((EE => EE === mE))
    }

    function bl(EE) {
      let {
        files: mE,
        onChange: XE,
        limits: OE,
        disabled: pE
      } = EE;
      const {
        t: lE
      } = (0, qE.F)(), UE = (0, uE.useRef)(null), [DE, CE] = (0, uE.useState)(null), IE = el(OE);
      return (0, DX.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, DX.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, DX.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [Ml(OE) && lE("feedback:attachHintClips", IE), !Ml(OE) && lE("feedback:attachHintImages", IE)]
          }), (0, DX.jsx)("input", {
            ref: UE,
            type: "file",
            accept: OE.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: EE => {
              var uE;
              const pE = Array.from(null !== (uE = EE.target.files) && void 0 !== uE ? uE : []);
              EE.target.value = "";
              const lE = function(EE, mE, XE) {
                const uE = [...EE];
                let OE = null;
                for (const pE of mE.map(Tl)) {
                  let EE = null;
                  yl(XE, pE.type) ? 0 === pE.size ? EE = "invalid" : pE.size > XE.maxFileBytes ? EE = "attachmentTooLarge" : uE.length >= XE.maxFiles && (EE = "tooManyAttachments") : EE = "attachmentTypeNotAllowed", null === EE ? uE.push(pE) : OE ??= EE
                }
                return {
                  files: uE,
                  refusal: OE
                }
              }(mE, pE, OE);
              CE(lE.refusal), XE(lE.files)
            }
          }), (0, DX.jsx)(mX.f, {
            className: "PlayerFeedbackAttachButton",
            disabled: pE || mE.length >= OE.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, ol.h)(UE.current)
            },
            children: lE("feedback:attach")
          })]
        }), mE.length > 0 && (0, DX.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: mE.map(((EE, uE) => {
            return (0, DX.jsxs)(Lu.e, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, DX.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: EE.name
              }), (0, DX.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (OE = EE.size, OE >= Ll ? `${(OE/Ll).toFixed(1)} MB` : `${Math.max(1,Math.round(OE/1024))} KB`)
              }), (0, DX.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": lE("feedback:removeFile", {
                  name: EE.name
                }),
                onClick: () => {
                  CE(null), XE(mE.filter(((EE, mE) => mE !== uE)))
                },
                children: (0, DX.jsx)(XX.d, {
                  name: "xmark"
                })
              })]
            }, `${uE}:${EE.name}`);
            var OE
          }))
        }), null !== DE && (0, DX.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: lE(Pl(DE, OE), IE)
        })]
      })
    }

    function Hl(EE, mE, XE) {
      return EE.attachmentsRefused && mE > 0 ? "feedback:sentWithoutAttachments" : EE.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : cl[XE]
    }

    function hl(EE) {
      let {
        onSent: mE
      } = EE;
      const {
        t: XE
      } = (0, qE.F)(), {
        gameState: OE
      } = (0, LE.m)(["gameState"]), pE = Vm(), [lE] = (0, uE.useState)(ul), {
        opened: UE
      } = lE, [CE, IE] = (0, uE.useState)(UE.kind), [cE, eE] = (0, uE.useState)(UE.categories), [AE, oE] = (0, uE.useState)(UE.severities), [JE, TE] = (0, uE.useState)(UE.text), [yE, bE] = (0, uE.useState)(UE.game), [HE, hE] = (0, uE.useState)([]), [jE, zE] = (0, uE.useState)(!1), [QE, SE] = (0, uE.useState)(null), [iE, sE] = (0, uE.useState)(0), RE = (0, uE.useRef)(!0), BE = (0, uE.useRef)(!1), fE = (0, uE.useRef)(UE);
      fE.current = {
        kind: CE,
        categories: cE,
        severities: AE,
        text: JE,
        game: yE
      }, (0, uE.useEffect)((() => () => {
        RE.current = !1, BE.current || function(EE, mE) {
          mE.confirmedSends !== El && Xl(EE, mE.opened) || Ol(EE, mE.owner)
        }(fE.current, lE)
      }), [lE]);
      const KE = "bug" === CE,
        gE = cE[CE],
        WE = AE[CE],
        xE = JE.trim(),
        NE = xE.length >= pE.minTextLength,
        FE = null !== gE && NE && !jE,
        wE = "inGame" !== OE,
        GE = !(0, DE.isMobileApp)(),
        vE = el(pE),
        nE = async () => {
          if (null === gE || !FE) return;
          zE(!0), SE(null);
          const EE = yE.trim(),
            XE = {
              kind: CE,
              category: gE,
              ...null === WE ? {} : {
                severity: WE
              },
              text: xE,
              files: HE,
              ...wE && "" !== EE ? {
                game: EE
              } : {}
            },
            uE = fE.current;
          let OE;
          BE.current = !0, Ol(uE, lE.owner);
          try {
            OE = await dm(XE)
          } catch (DE) {
            console.warn("The feedback form's report threw", DE), OE = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === OE.ok) return El++, Xl(ap, uE) && pl(), HO.g.showMessage({
            translationKey: Hl(OE, HE.length, CE)
          }), void mE();
          if (!RE.current) {
            const EE = "disabled" === OE.reason ? "feedback:disabled" : function(EE) {
              const mE = ml();
              return Xl(ap, EE) && (null === mE || null === tp || mE === tp)
            }(uE) ? "feedback:failedKept" : "feedback:failed";
            return void HO.g.showMessage({
              translationKey: EE
            })
          }
          const UE = function(EE, mE) {
            switch (EE.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return Pl(EE.refusal, mE);
              default:
                return "feedback:failed"
            }
          }(OE, pE);
          BE.current = !1, zE(!1), SE(UE)
        }, VE = KE ? kE.map((EE => ({
          value: EE,
          label: XE(Ul[EE])
        }))) : rE.map((EE => ({
          value: EE,
          label: XE(Dl[EE])
        })));
      return (0, DX.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, DX.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: jE,
          children: (0, DX.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, DX.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, DX.jsx)(Zp.c, {
                className: "PlayerFeedbackKind",
                ariaLabel: XE("feedback:title"),
                options: YE.map((EE => ({
                  value: EE,
                  label: XE(ll[EE])
                }))),
                value: CE,
                onChange: IE
              })
            }), (0, DX.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, DX.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: XE("feedback:type")
              }), (0, DX.jsx)(uO.e, {
                options: VE,
                value: null !== gE && void 0 !== gE ? gE : "",
                placeholder: XE("feedback:chooseType"),
                disabled: jE,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: EE => {
                  if (KE && "social" === EE.value) return sE(iE + 1), void
                  function(EE) {
                    "inGame" === EE ? (ME.f.openPage(PE.o.LOBBY_LEADERBOARD), HO.g.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : DE.featureFlags.useSocialFeatures ? (ME.f.openPage(PE.o.SOCIAL), HO.g.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : HO.g.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(OE);
                  eE(KE ? {
                    ...cE,
                    bug: EE.value
                  } : {
                    ...cE,
                    feedback: EE.value
                  })
                }
              }, `${CE}-${iE}`)]
            }), (0, DX.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, DX.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: XE(ql[CE])
              }), (0, DX.jsx)(Zp.c, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: XE(ql[CE]),
                options: dE.map((EE => ({
                  value: EE,
                  label: XE(Cl[CE][EE])
                }))),
                value: WE,
                onChange: EE => {
                  oE({
                    ...AE,
                    [CE]: EE
                  })
                }
              })]
            }), wE && (0, DX.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, DX.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: XE("general:game")
              }), (0, DX.jsx)(OX.e, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: UE.game,
                placeholderText: XE("feedback:gamePlaceholder"),
                ariaLabel: XE("feedback:gamePlaceholder"),
                onValueChange: bE
              })]
            }), (0, DX.jsx)(OX.e, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: pE.maxTextLength,
              defaultValue: UE.text,
              placeholderText: XE(Il[CE]),
              ariaLabel: XE(Il[CE]),
              onValueChange: TE
            }), (0, DX.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, DX.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!NE && XE("feedback:tooShort", vE), NE && null === gE && XE("feedback:chooseTypeToSend")]
              }), (0, DX.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${JE.length} / ${pE.maxTextLength}`
              })]
            }), GE && (0, DX.jsx)(bl, {
              files: HE,
              onChange: hE,
              limits: pE,
              disabled: jE
            }), KE && (0, DX.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: XE("feedback:playerReportNote")
            })]
          })
        }), null !== QE && (0, DX.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: XE(QE, vE)
        }), (0, DX.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, DX.jsx)(mX.f, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              nE()
            },
            disabled: !FE,
            loading: jE,
            children: XE("feedback:send")
          })
        })]
      })
    }

    function jl() {
      const [EE, mE] = (0, uE.useState)(0);
      return (0, uE.useEffect)((() => {
        ! function() {
          try {
            Sm = Qm()
          } catch (EE) {
            Sm = null, console.warn("The player report's viewport wasn't read", EE)
          }
        }()
      }), []), (0, DX.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, DX.jsx)(hl, {
          onSent: () => {
            mE((EE => EE + 1))
          }
        }, EE)
      })
    }
    var zl = XE(4151),
      Ql = XE(4146);

    function Sl() {
      ME.f.close()
    }

    function il() {
      const [EE, mE] = (0, uE.useState)([]);
      return (0, uE.useEffect)((() => {
        let EE = !1;
        return (0, zl.e)().then((XE => {
          EE || mE(XE)
        })).catch((EE => {
          console.warn("Failed to load the update logs", EE)
        })), () => {
          EE = !0
        }
      }), []), (0, DX.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, DX.jsx)("div", {
          className: "UpdateLogsContainer",
          children: EE.map(((EE, mE) => (0, DX.jsx)(Ql.e, {
            updateLog: EE,
            index: mE,
            close: Sl
          }, mE)))
        })
      })
    }

    function sl() {
      return Promise.all([XE.e(104), XE.e(185), XE.e(186), XE.e(134)]).then((() => XE(44109))).then((EE => ({
        default: EE.ShaderPackCategory
      })), (EE => (console.error("Failed to load the shader pack settings", EE), {
        default: Rl
      })))
    }

    function Rl() {
      const {
        t: EE
      } = (0, qE.F)();
      return (0, DX.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: EE("shaderPack:tabLoadFailed")
      })
    }
    const Bl = (0, uE.lazy)((() => XE.e(346).then((() => XE(44098))).then((EE => ({
        default: EE.BloxdInformation
      }))))),
      fl = (0, uE.lazy)(sl);

    function Kl() {
      const EE = new Date,
        mE = 6 * (EE.getMonth() + EE.getDate()) % PE.G.length;
      return [...PE.G, ...PE.G].slice(mE, mE + 6)
    }

    function gl() {
      const {
        t: EE
      } = (0, qE.F)(), [mE] = (0, uE.useState)(Kl);
      return (0, DX.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, DX.jsxs)("div", {
          className: "SettingBox",
          children: [(0, DX.jsx)("div", {
            className: "AlternativeDomainsTitle",
            children: EE("settingsMenu:unblockedDomainsDescription")
          }), (0, DX.jsx)("div", {
            className: "AlternativeDomainsList",
            children: mE.map((EE => (0, DX.jsxs)(mX.f, {
              onClick: () => {
                window.open(`https://${EE}`)
              },
              children: [(0, DX.jsx)(XX.d, {
                name: "arrow-up-right-from-square"
              }), " ", EE]
            }, EE)))
          })]
        })
      })
    }
    const Wl = (0, uE.memo)((function(EE) {
      let {
        tab: mE,
        inGame: XE,
        minChunkAddDist: OE,
        setApplySettingsCallback: pE
      } = EE;
      switch (mE) {
        case "account":
          return (0, DX.jsx)(mO, {
            inGame: XE
          });
        case "general":
          return (0, DX.jsx)(LO, {
            inGame: XE
          });
        case "audio":
          return (0, DX.jsx)(eO, {});
        case "notifications":
          return (0, DX.jsx)(RO, {});
        case "graphics":
          return (0, DX.jsx)(aO, {
            minChunkAddDist: OE,
            getValue: SE,
            onChange: BE,
            setApplySettingsCallback: pE
          });
        case "texturePack":
          return (0, DX.jsx)(wp.e, {});
        case "rc":
          return (0, DX.jsx)(uE.Suspense, {
            fallback: (0, DX.jsx)(uX.b, {}),
            children: (0, DX.jsx)(fl, {
              setApplySettingsCallback: pE
            })
          });
        case "controls":
          return (0, DX.jsx)(tO.g, {});
        case "crosshair":
          return (0, DX.jsx)(Np, {});
        case "controller":
          return (0, DX.jsx)(Fp.d, {});
        case "updateLog":
          return (0, DX.jsx)(il, {});
        case "information":
          return (0, DX.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, DX.jsx)("div", {
              className: "SettingBox",
              children: (0, DX.jsx)(uE.Suspense, {
                fallback: null,
                children: (0, DX.jsx)(Bl, {})
              })
            })
          });
        case "alternativeDomains":
          return (0, DX.jsx)(gl, {});
        case "replayViewer":
          return (0, DX.jsx)(rp, {});
        case "developerTools":
          return (0, DX.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, DX.jsx)(qX, {
              setApplySettingsCallback: pE
            })
          });
        case "feedback":
          return (0, DX.jsx)(jl, {})
      }
    }));

    function xl(EE) {
      return EE ? "general" : "account"
    }
    const Nl = new Map,
      Fl = [2, 2],
      wl = (0, uE.memo)((function(EE) {
        let {
          show: mE
        } = EE;
        const {
          gameState: XE,
          openSettingsCategory: OE
        } = (0, LE.m)(["gameState", "openSettingsCategory"]), {
          userContext: hE
        } = (0, pE.d)(), {
          t: jE
        } = (0, qE.F)(), zE = am(), QE = (0, uE.useContext)(tm.f).tabs, [iE, sE] = (0, uE.useState)(null), RE = (0, uE.useRef)(null), fE = (0, UE.l)("minChunkAddDist"), gE = "inGame" === XE, [xE, NE] = (0, uE.useState)({
          tab: xl(gE),
          seq: 0
        }), FE = (0, uE.useRef)(0), [GE, vE] = (0, uE.useState)(null), YE = (0, uE.useRef)(GE);
        YE.current = GE;
        const [kE, rE] = (0, uE.useState)(!1), ZE = (0, uE.useRef)(null), dE = (0, AE.f)(cE.j, (0, cE.e)()), aE = (EE, mE, XE) => {
          switch (EE) {
            case "replayViewer":
              return gE;
            case "developerTools":
              return (0, lE.e)(hE);
            case "texturePack":
              return DE.featureFlags.settings.canChangeTexturePack;
            case "rc":
              return DE.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return DE.featureFlags.useSocialFeatures || null !== hE.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== JE.siteUsed;
            case "controller":
              return DE.featureFlags.useControllerSupport && (dE || "controller" === mE);
            case "feedback":
              return XE;
            default:
              return !0
          }
        }, tE = xE.tab, Em = Object.keys(bE.c).filter((EE => aE(EE, tE, zE || kE))), mm = Em.includes(tE) ? tE : xl(gE), [Xm, um] = (0, uE.useState)(!1), Om = (0, uE.useRef)(null);
        if (Xm !== mE)
          if (um(mE), FE.current++, mE) {
            var pm;
            const EE = LE.e.get("openSettingsCategory");
            ZE.current = EE, rE(zE);
            const mE = (0, HE.k)() ? Nl.get(gE) : void 0,
              XE = Om.current,
              uE = XE && ME.f.stack().includes(XE.screen) ? XE.tab : null,
              OE = null !== (pm = null !== EE && void 0 !== EE ? EE : uE) && void 0 !== pm ? pm : mE;
            Om.current = null, NE({
              tab: void 0 !== OE && aE(OE, OE, zE) ? OE : xl(gE),
              seq: xE.seq + 1
            }), vE(null)
          } else {
            const EE = ME.f.stack().find((EE => "page" === EE.kind && EE.page === PE.o.SETTINGS));
            Om.current = EE ? {
              tab: mm,
              screen: EE
            } : null
          }(0, AE.c)("toggleFullCoordinateOverlay", (() => {
            const EE = SE("showCoordinates") && SE("showChunkCoordinates") && SE("showFPS");
            BE("showCoordinates", !EE), BE("showChunkCoordinates", !EE), BE("showFPS", !EE)
          }));
        const lm = null !== iE && void 0 !== iE ? iE : QE;
        (0, uE.useEffect)((() => {
          if (mE && null !== lm) return function(EE) {
            if (WE) return () => {};
            let mE = null,
              XE = null;
            const uE = () => {
                var EE;
                null !== XE && (clearTimeout(XE), XE = null), null === (EE = mE) || void 0 === EE || EE.disconnect(), mE = null
              },
              OE = () => {
                const mE = wE(EE);
                null !== mE && (WE = !0, uE(), (0, KE.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: VE(window.location.hostname, nE(mE))
                }))
              };
            return XE = setTimeout((() => {
              XE = null, OE(), WE || (mE = new MutationObserver(OE), mE.observe(EE, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), uE
          }(lm)
        }), [mE, lm]), (0, uE.useLayoutEffect)((() => {
          null !== RE.current && (RE.current.scrollTop = 0)
        }), [xE.seq]), (0, uE.useEffect)((() => {
          if ((0, oE.H)(fE)) return;
          const [EE, mE] = (0, IE.g)(), [XE, uE] = (0, TE.d)(fE), OE = (0, yE.e)(fE[0], EE, XE), pE = (0, yE.e)(fE[1], mE, uE);
          CE.gameBridge.send("setChunkAddDistance", {
            horizontal: OE,
            vertical: pE
          })
        }), [fE]);
        const Um = (0, uE.useCallback)((EE => {
            vE((() => EE))
          }), []),
          Dm = (0, uE.useRef)(!1),
          qm = (0, uE.useRef)(null),
          Cm = (0, uE.useCallback)((async () => {
            const EE = YE.current;
            if (null !== EE) {
              YE.current = null, vE(null), Dm.current = !0;
              try {
                await EE()
              } finally {
                Dm.current = !1;
                const EE = qm.current;
                qm.current = null, EE && (0, eE.x)(ME.f.stack()) === PE.o.SETTINGS && EE()
              }
            }
          }), []),
          Im = (0, uE.useCallback)((async EE => {
            Nl.set(gE, EE);
            const mE = ++FE.current;
            EE !== mm && await Cm(), mE === FE.current && NE((mE => ({
              tab: EE,
              seq: mE.seq + 1
            })))
          }), [gE, mm, Cm]);
        return (0, uE.useEffect)((() => {
          if (null !== OE) {
            if (LE.e.set({
                openSettingsCategory: null
              }), ZE.current === OE) return ZE.current = null, void Nl.set(gE, OE);
            Im(OE)
          }
        }), [OE, gE, Im]), (0, uE.useEffect)((() => {
          if (!mE) return;
          const EE = ME.f.registerHold((EE => Dm.current ? (qm.current = EE, !0) : null !== YE.current && (qm.current = EE, Cm(), !0)));
          return () => {
            EE(), qm.current = null, Cm()
          }
        }), [mE, Cm]), mE ? (0, DX.jsx)(EX.e, {
          tabs: Em.map((EE => ({
            value: EE,
            icon: bE.c[EE].icon,
            label: jE(bE.c[EE].displayName)
          }))),
          value: mm,
          ariaLabel: jE("general:settings"),
          swipeable: !0,
          tabsRef: sE,
          tallTabs: !0,
          onChange: EE => {
            Im(EE)
          },
          children: (0, DX.jsx)("div", {
            ref: RE,
            className: "SettingsMenu",
            children: (0, DX.jsxs)("div", {
              className: "SettingsMenuRight",
              children: [(0, DX.jsx)(Wl, {
                tab: mm,
                inGame: gE,
                minChunkAddDist: null !== fE && void 0 !== fE ? fE : Fl,
                setApplySettingsCallback: Um
              }, mm), null !== GE && (0, DX.jsx)("div", {
                className: "SettingsMenuRightFooter",
                children: (0, DX.jsx)(mX.f, {
                  className: "SettingsMenuRightFooterButton",
                  onClick: () => {
                    Cm()
                  },
                  children: jE("general:apply")
                })
              })]
            })
          })
        }) : null
      }));
    var Gl = XE(4491);

    function vl() {
      const {
        userContext: EE
      } = (0, pE.d)();
      return (0, DX.jsxs)("div", {
        className: "CharacterCustomisationLoading",
        children: [(0, DX.jsx)("div", {
          className: "CharacterCustomisationLoadingItems"
        }), (0, DX.jsx)("div", {
          className: "CharacterCustomisationLoadingFigure",
          children: (0, DX.jsx)(Gl.d, {
            outfit: EE.getPlayerCosmetics()
          })
        })]
      })
    }
    var nl = XE(4513),
      Vl = XE(3283),
      Yl = XE(38807),
      kl = XE(5342);
    const rl = (0, uE.lazy)((() => (0, nl.b)((EE => EE.loadCharacterCustomisationUI()), (EE => EE.CharacterCustomisationUI)))),
      Zl = "openCustomisationTab";

    function dl(EE) {
      var mE, XE, OE;
      let {
        show: lE
      } = EE;
      const {
        t: UE
      } = (0, qE.F)(), {
        userContext: DE
      } = (0, pE.d)(), CE = (0, Eu.usePurchasesAllowed)(), IE = (0, uE.useRef)(null);
      var cE, LE;
      DE !== lm.NULL_USER_CONTEXT && (null === (mE = IE.current) || void 0 === mE ? void 0 : mE.whamm) !== DE.whamm && (IE.current = {
        whamm: DE.whamm,
        mountKey: (null !== (cE = null === (LE = IE.current) || void 0 === LE ? void 0 : LE.mountKey) && void 0 !== cE ? cE : -1) + 1
      });
      const [ME, eE] = (0, uE.useState)("characters"), [oE, JE] = (0, uE.useState)({
        tab: "characters",
        seq: 0
      }), TE = EE => {
        JE((mE => ({
          tab: EE,
          seq: mE.seq + 1
        })))
      };
      (0, AE.c)(Zl, TE);
      const yE = null !== (0, kl.i)(),
        bE = DE.getOwnedCosmeticPacks(),
        HE = PE.wc.filter((EE => "pet" === EE || "aura" === EE || "hands" === EE || "walk" === EE ? yE || (0, Vl.n)(EE).some((mE => mE !== `${EE}_none` && (0, Vl.B)(EE, mE, bE))) : "cape" !== EE && "nameColour" !== EE || ((0, zX.d)(DE.getPlayerRanks()) || CE || "cape" === EE && (0, Vl.n)(EE).some((mE => !(0, Vl.t)(EE, mE) && (0, Vl.B)(EE, mE, bE)))))).join(),
        hE = (0, uE.useMemo)((() => HE.split(",")), [HE]);
      return lE ? (0, DX.jsx)(EX.e, {
        tabs: hE.map((EE => ({
          value: EE,
          icon: PE.O[EE],
          label: UE(PE.R[EE])
        }))),
        value: ME,
        ariaLabel: UE("general:customize"),
        reselectable: !0,
        onChange: TE,
        children: (0, DX.jsx)("div", {
          className: "Menu CharCustomisation",
          children: (0, DX.jsx)("div", {
            className: "CharCustomisationMain",
            children: (0, DX.jsx)(uE.Suspense, {
              fallback: (0, DX.jsx)(vl, {}),
              children: (0, DX.jsx)(rl, {
                sections: hE,
                jump: oE,
                onSectionShown: eE
              }, null !== (XE = null === (OE = IE.current) || void 0 === OE ? void 0 : OE.mountKey) && void 0 !== XE ? XE : 0)
            })
          })
        })
      }) : null
    }
    var al = XE(38813),
      tl = XE(7006),
      EU = XE(6456),
      mU = XE(6513),
      XU = XE(12613),
      uU = XE(38817),
      OU = XE(38823),
      pU = XE(9682),
      lU = XE(2778),
      UU = XE(7961);

    function DU(EE) {
      let {
        item: mE,
        size: XE
      } = EE;
      const {
        image: uE,
        schematicId: OE,
        imageColour: pE
      } = mE;
      if (OE) return (0, DX.jsx)("div", {
        className: "ShopSchematic",
        style: XE && {
          width: `${XE.width}rem`,
          height: `${XE.height}rem`
        },
        children: (0, DX.jsx)(UU.c, {
          game: {
            schematicId: OE
          }
        })
      });
      if ((0, pU.h)(uE)) {
        const EE = XE && `${XE.height}rem`;
        return (0, DX.jsx)("img", {
          src: ju.k[uE],
          style: XE && {
            width: EE,
            height: EE
          },
          alt: uE,
          draggable: !1
        })
      }
      var lE, UE, DE;
      if ((0, lU.f)(uE)) return XE ? (0, DX.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${XE.width}rem`,
          height: "0",
          minHeight: `${XE.height}rem`
        },
        children: (0, DX.jsx)(lU.e, {
          itemName: uE,
          amount: null !== (lE = mE.amount) && void 0 !== lE ? lE : 0,
          amountFontSize: XE.height / 4 + "rem",
          enchantmentTier: null === (UE = mE.enchant) || void 0 === UE ? void 0 : UE.tier
        })
      }) : (0, DX.jsx)(lU.e, {
        itemName: uE,
        amount: 0,
        enchantmentTier: null === (DE = mE.enchant) || void 0 === DE ? void 0 : DE.tier
      });
      const qE = uE.slice(-4);
      return ".jpg" === qE || ".png" === qE ? (0, DX.jsx)(qU, {
        image: uE,
        width: null === XE || void 0 === XE ? void 0 : XE.width
      }) : (0, DX.jsx)(XX.d, {
        name: uE,
        className: "SelectedItemImage",
        style: {
          color: pE
        }
      })
    }

    function qU(EE) {
      let {
        image: mE,
        width: XE
      } = EE;
      const {
        gameNameWithVariation: uE
      } = (0, pO.k)("connectedGame"), OE = mE.endsWith(".jpg");
      return (0, DX.jsx)("img", {
        className: Iu()({
          ShopPixelImage: !OE
        }),
        style: void 0 === XE ? void 0 : {
          width: `${OE?1.6*XE:XE}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,jX.Ab)(uE)}/${mE}`,
        alt: mE,
        draggable: !1
      })
    }
    var CU = XE(2860),
      IU = XE(38613),
      cU = XE(2599),
      LU = XE(38840),
      MU = XE(1593),
      eU = XE(2288),
      AU = XE(12742),
      PU = XE(4267),
      oU = XE(4269),
      JU = XE(38844);
    const TU = [{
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

    function yU(EE) {
      for (const {
          threshold: mE,
          suffix: XE
        }
        of TU)
        if (EE >= mE) {
          const uE = EE / mE;
          return uE >= 100 ? `${Math.floor(uE)}${XE}` : uE >= 10 ? `${uE.toFixed(1).replace(/\.0$/,"")}${XE}` : `${uE.toFixed(2).replace(/\.?0+$/,"")}${XE}`
        } return String(EE)
    }
    const bU = {
        normal: "0.8em",
        big: "1em"
      },
      HU = (0, uE.memo)((function(EE) {
        let {
          item: mE,
          amount: XE = 0,
          size: uE = "normal",
          tier: OE = null
        } = EE;
        return (0, DX.jsx)("div", {
          className: Iu()("SmpSlot", `SmpSlot-${uE}`),
          children: mE && (0, DX.jsx)(lU.e, {
            itemName: mE,
            amount: XE > 1 ? XE : 0,
            amountFontSize: bU[uE],
            enchantmentTier: OE
          })
        })
      }));

    function hU(EE) {
      let {
        enchant: mE
      } = EE;
      const XE = mE ? (0, uU.j)(mE.enchantments) : [];
      return 0 === XE.length ? null : (0, DX.jsx)("small", {
        className: "SmpEnchantments",
        children: XE.map((EE => {
          let [XE, uE] = EE;
          return (0, DX.jsxs)("span", {
            children: [(0, DX.jsx)(cU.c, {
              text: [{
                icon: (0, uU.d)(XE, null === mE || void 0 === mE ? void 0 : mE.enchantmentData)
              }]
            }), (0, uU.g)(XE, uE)]
          }, XE)
        }))
      })
    }

    function jU(EE) {
      let {
        amount: mE,
        exact: XE = !1,
        className: uE
      } = EE;
      return (0, DX.jsxs)("span", {
        className: Iu()("SmpGold", uE),
        children: [(0, DX.jsx)("span", {
          className: "SmpCoin",
          children: (0, DX.jsx)(lU.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), XE ? mE.toLocaleString("en-US") : yU(mE)]
      })
    }

    function zU(EE) {
      let {
        className: mE,
        children: XE
      } = EE;
      return (0, DX.jsx)(Lu.e, {
        level: 3,
        size: "medium",
        surface: "raised",
        className: mE,
        children: XE
      })
    }

    function QU(EE) {
      let {
        className: mE,
        children: XE,
        ...uE
      } = EE;
      return (0, DX.jsx)(Lu.e, {
        ...uE,
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: mE,
        children: XE
      })
    }

    function SU(EE) {
      let {
        count: mE = 5,
        grid: XE = !1
      } = EE;
      return (0, DX.jsx)("div", {
        className: XE ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: mE
        }, ((EE, mE) => (0, DX.jsxs)(zU, {
          className: Iu()(XE ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, DX.jsx)("div", {
            className: Iu()("SmpSlot", XE ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, DX.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, DX.jsx)("b", {}), (0, DX.jsx)("small", {})]
          }), (0, DX.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, mE)))
      })
    }

    function iU(EE) {
      let {
        title: mE,
        children: XE
      } = EE;
      return (0, DX.jsxs)(Lu.e, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, DX.jsx)("b", {
          children: mE
        }), XE && (0, DX.jsx)("small", {
          children: XE
        })]
      })
    }

    function sU(EE) {
      let {
        entry: mE
      } = EE;
      return (0, DX.jsx)(iU, {
        title: (0, DX.jsx)(cU.c, {
          text: mE.item.customTitle
        }),
        children: (0, DX.jsx)(cU.c, {
          text: mE.item.description
        })
      })
    }

    function RU(EE) {
      return 0 === EE.options.length ? null : (0, DX.jsx)(Zp.c, {
        ...EE,
        className: Iu()("SmpChoice", EE.className),
        reselectable: !0
      })
    }

    function BU() {
      return (0, DX.jsx)("span", {
        className: "SmpLoader",
        children: (0, DX.jsx)(uX.b, {})
      })
    }

    function fU(EE) {
      let {
        value: mE,
        onChange: XE,
        min: OE = 1,
        max: pE,
        step: lE = 1,
        label: UE
      } = EE;
      const DE = (0, uE.useRef)(null),
        qE = (0, uE.useRef)(mE);
      qE.current = mE;
      const [CE, IE] = (0, uE.useState)(null), cE = EE => Math.max(OE, Math.min(pE, Math.floor(EE))), LE = EE => {
        const mE = qE.current,
          uE = "function" === typeof lE ? lE(mE, EE) : lE,
          OE = cE(mE + uE * EE);
        qE.current = OE, XE(OE)
      };
      (0, uE.useEffect)((() => {
        if (null === CE) return;
        let EE;
        const mE = () => {
            IE(null)
          },
          XE = setTimeout((() => {
            EE = setInterval((() => {
              LE(CE);
              const EE = qE.current;
              (CE > 0 ? EE >= pE : EE <= OE) && mE()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", mE), window.addEventListener("pointercancel", mE), window.addEventListener("blur", mE), () => {
          clearTimeout(XE), clearInterval(EE), window.removeEventListener("pointerup", mE), window.removeEventListener("pointercancel", mE), window.removeEventListener("blur", mE)
        }
      }), [CE]), (0, uE.useEffect)((() => {
        const EE = DE.current;
        EE && document.activeElement !== EE && EE.value !== String(mE) && (EE.value = String(mE))
      }), [mE]), (0, uE.useEffect)((() => {
        const EE = DE.current;
        if (!EE) return;
        const mE = () => {
          EE.value = String(qE.current)
        };
        return EE.addEventListener("blur", mE), () => {
          EE.removeEventListener("blur", mE)
        }
      }), []);
      const ME = EE => (0, DX.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${EE>0?"More":"Less"} ${UE}`,
        disabled: EE > 0 ? mE >= pE : mE <= OE,
        onPointerDown: mE => {
          0 === mE.button && (LE(EE), IE(EE))
        },
        onKeyDown: mE => {
          "Enter" !== mE.key && " " !== mE.key || LE(EE)
        },
        onContextMenu: EE => {
          EE.preventDefault()
        },
        children: EE > 0 ? "+" : "\u2212"
      });
      return (0, DX.jsxs)("div", {
        className: "SmpStepper",
        children: [ME(-1), (0, DX.jsx)(OX.e, {
          className: "SmpStepperInput",
          domRef: DE,
          defaultValue: String(mE),
          ariaLabel: UE,
          type: "text",
          blurOnEnter: !0,
          onValueChange: EE => {
            const mE = EE.replace(/[^\d]/g, "");
            DE.current && mE !== EE && (DE.current.value = mE), "" !== mE && XE(cE(Number(mE)))
          }
        }), ME(1)]
      })
    }

    function KU(EE) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, EE))) - 1))
    }
    var gU = XE(38848),
      WU = XE(787);
    const xU = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    WU.z, jX.oc.length;
    new Map;
    var NU = XE(6334);

    function FU(EE, mE) {
      var XE;
      return mE && (null === (XE = EE[mE]) || void 0 === XE ? void 0 : XE.smp) || null
    }

    function wU(EE, mE) {
      const XE = [];
      for (const OE of (0, JU.o)(EE)) {
        var uE;
        const pE = EE[OE];
        (null === (uE = pE.smp) || void 0 === uE ? void 0 : uE.kind) === mE && XE.push({
          key: OE,
          item: pE,
          meta: pE.smp
        })
      }
      return XE
    }

    function GU(EE, mE) {
      var XE;
      return null !== (XE = wU(EE, mE)[0]) && void 0 !== XE ? XE : null
    }
    const vU = "50% 0% 50% 0%",
      nU = [{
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

    function VU(EE) {
      const mE = EE - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: XE,
          suffix: uE
        }
        of nU)
        if (mE >= XE) return `${Math.floor(mE/XE)}${uE}`;
      return "<1s"
    }

    function YU(EE) {
      const mE = EE.map(XU.g),
        XE = [];
      return mE.forEach(((EE, uE) => {
        const OE = function(EE) {
            const mE = EE.match(/\d+/);
            return mE ? Number(mE[0]) : 0
          }(EE),
          pE = uE === mE.length - 1;
        (pE || 1 === OE || 10 === OE || 100 === OE) && XE.push({
          label: EE,
          quantity: OE,
          isAll: pE
        })
      })), XE
    }
    let kU = null;

    function rU(EE, mE) {
      const XE = mE.trim().toLowerCase();
      if (!XE) return [];
      const uE = EE => {
          if (EE === XE) return 0;
          if (EE.startsWith(XE)) return 1;
          const mE = EE.indexOf(XE);
          return -1 === mE ? -1 : 2 + mE
        },
        OE = [];
      for (const UE of EE) {
        const EE = [uE(UE.lowerLabel), uE(UE.lowerName)].filter((EE => -1 !== EE));
        EE.length && OE.push({
          item: UE,
          rank: Math.min(...EE)
        })
      }
      if (OE.length > 0) return OE.sort(((EE, mE) => EE.rank - mE.rank)).map((EE => EE.item));
      const pE = [...XE],
        lE = EE => {
          let mE = 0;
          for (const XE of pE) {
            if (mE = EE.indexOf(XE, mE), -1 === mE) return !1;
            mE++
          }
          return !0
        };
      return EE.filter((EE => lE(EE.lowerLabel) || lE(EE.lowerName)))
    }

    function ZU(EE, mE) {
      var XE;
      return null !== (XE = null === EE || void 0 === EE ? void 0 : EE[mE]) && void 0 !== XE ? XE : mE
    }

    function dU(EE, mE) {
      const XE = EE.userInput;
      return void 0 !== mE && "dropdown" === (null === XE || void 0 === XE ? void 0 : XE.type) && XE.dropdownOptions.map(XU.g).includes(mE) ? mE : function(EE) {
        const mE = EE.userInput;
        if ("dropdown" !== (null === mE || void 0 === mE ? void 0 : mE.type) || 0 === mE.dropdownOptions.length) return null;
        const XE = mE.dropdownOptions.map(XU.g);
        return mE.initialValue && XE.includes(mE.initialValue) ? mE.initialValue : XE[XE.length - 1]
      }(EE)
    }

    function aU(EE) {
      return void 0 === EE ? "" : JSON.stringify(EE)
    }
    const tU = (0, uE.createContext)(null);

    function ED() {
      return (0, uE.useContext)(tU)
    }
    var mD = XE(5500);
    const XD = (0, uE.memo)((function(EE) {
        let {
          name: mE,
          label: XE,
          onPick: uE
        } = EE;
        return (0, DX.jsxs)(QU, {
          className: "SmpCatalogueTile",
          title: XE,
          onClick: () => {
            uE(mE)
          },
          children: [(0, DX.jsx)(HU, {
            item: mE,
            size: "big"
          }), (0, DX.jsx)("span", {
            children: XE
          })]
        })
      })),
      uD = (0, uE.memo)((function(EE) {
        let {
          items: mE,
          query: XE,
          onPick: OE
        } = EE;
        const {
          t: pE
        } = (0, qE.F)(), [lE, UE] = (0, uE.useState)(new Set), DE = (0, uE.useMemo)((() => function(EE) {
          const mE = new Map;
          for (const XE of EE) {
            let EE = mE.get(XE.category);
            EE || (EE = [], mE.set(XE.category, EE)), EE.push(XE)
          }
          return [...xU, "other"].filter((EE => mE.has(EE))).map((EE => ({
            category: EE,
            items: mE.get(EE)
          })))
        }(mE)), [mE]), CE = (0, uE.useMemo)((() => rU(mE, XE).slice(0, 60)), [mE, XE]);
        return XE.trim() ? 0 === CE.length ? (0, DX.jsx)(iU, {
          title: pE("smpShop:noItemsFound", {
            query: XE.trim()
          }),
          children: pE("smpShop:tryShorterName")
        }) : (0, DX.jsx)(mD.b, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: vU,
          observerUpdateDeps: [XE],
          children: CE.map((EE => (0, DX.jsx)(XD, {
            name: EE.name,
            label: EE.label,
            onPick: OE
          }, EE.name)))
        }) : (0, DX.jsx)(DX.Fragment, {
          children: DE.map((EE => {
            let {
              category: mE,
              items: XE
            } = EE;
            const uE = lE.has(mE) || XE.length <= 48,
              DE = uE ? XE : XE.slice(0, 48);
            return (0, DX.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, DX.jsxs)("h4", {
                children: [pE("other" === mE ? "smpShop:otherItems" : `creativeInventory:${mE}`), !uE && (0, DX.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    UE(new Set([...lE, mE]))
                  },
                  children: pE("smpShop:showAll", {
                    count: XE.length
                  })
                })]
              }), (0, DX.jsx)(mD.b, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: vU,
                observerUpdateDeps: [uE],
                children: DE.map((EE => (0, DX.jsx)(XD, {
                  name: EE.name,
                  label: EE.label,
                  onPick: OE
                }, EE.name)))
              })]
            }, mE)
          }))
        })
      }));

    function OD(EE, mE) {
      const {
        searched: XE,
        shown: OE,
        searchFor: pE,
        loading: lE
      } = function(EE, mE) {
        var XE;
        const OE = ED(),
          [pE, lE] = (0, uE.useState)(void 0),
          UE = (0, uE.useRef)(void 0),
          DE = (0, uE.useRef)(0),
          qE = (0, uE.useRef)(void 0),
          CE = null !== (XE = null === EE || void 0 === EE ? void 0 : EE.meta.item) && void 0 !== XE ? XE : null,
          IE = !!EE && OE.isPending(EE.key);
        (0, uE.useEffect)((() => {
          if (!EE || IE || !mE || void 0 === pE || pE === CE) return;
          const XE = pE === UE.current && OE.gaveUpAt(EE.key) > DE.current && qE.current !== pE;
          (pE !== UE.current || XE) && OE.act(EE.key, null !== pE && void 0 !== pE ? pE : "*", XE) && (XE && (qE.current = pE), UE.current = pE, DE.current = Date.now())
        }), [EE, IE, mE, pE, CE, OE]);
        const cE = (0, uE.useCallback)((EE => {
            UE.current = void 0, qE.current = void 0, lE(EE)
          }), []),
          LE = void 0 !== pE && pE !== CE && (IE || UE.current !== pE);
        return {
          searched: CE,
          shown: LE ? pE : CE,
          searchFor: cE,
          loading: LE || IE || null !== CE && !mE
        }
      }(EE, mE), UE = (0, uE.useMemo)((() => function() {
        var EE;
        let mE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          uE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const OE = `${(0,NU.g)()}\x1f${mE.join("\x1e")}\x1f${XE.join("\x1e")}\x1f${JSON.stringify(uE)}`;
        if ((null === (EE = kU) || void 0 === EE ? void 0 : EE.key) === OE) return kU.items;
        const pE = new Set(XE),
          lE = new Set,
          UE = [],
          DE = (EE, mE) => {
            var XE;
            if (!EE || lE.has(EE) || pE.has(EE)) return;
            lE.add(EE);
            const OE = null !== (XE = uE[EE]) && void 0 !== XE ? XE : EE;
            UE.push({
              name: EE,
              label: OE,
              lowerLabel: OE.toLowerCase(),
              lowerName: EE.toLowerCase(),
              category: mE
            })
          };
        for (const CE of (0, gU.creativeItemIds)()) {
          var qE;
          (0, gU.itemIsDisabled)(CE, !0, !0, !1) || (0, gU.showOnlyInCreativeSearch)(CE) || DE((0, NU.d)(CE), null !== (qE = (0, gU.creativeCategoryOf)(CE)) && void 0 !== qE ? qE : "other")
        }
        for (const CE of mE) DE(CE, "other");
        return kU = {
          key: OE,
          items: UE
        }, UE
      }(null === EE || void 0 === EE ? void 0 : EE.meta.extra, null === EE || void 0 === EE ? void 0 : EE.meta.excluded, null === EE || void 0 === EE ? void 0 : EE.meta.names)), [null === EE || void 0 === EE ? void 0 : EE.meta.extra, null === EE || void 0 === EE ? void 0 : EE.meta.excluded, null === EE || void 0 === EE ? void 0 : EE.meta.names]), [DE, qE] = (0, uE.useState)(""), [CE, IE] = (0, uE.useState)(0), [cE, LE] = (0, uE.useState)("recent"), ME = (0, uE.useCallback)((EE => {
        qE(""), IE((EE => EE + 1)), pE(EE)
      }), [pE]), eE = "browse" === cE || "" !== DE.trim();
      return {
        searched: XE,
        shown: OE,
        searchFor: pE,
        loading: lE,
        catalogue: UE,
        names: null === EE || void 0 === EE ? void 0 : EE.meta.names,
        query: DE,
        setQuery: qE,
        searchBoxKey: CE,
        pickItem: ME,
        setView: LE,
        browsing: eE
      }
    }

    function pD(EE) {
      let {
        browser: mE,
        children: XE
      } = EE;
      const {
        t: uE
      } = (0, qE.F)(), OE = ED();
      return (0, DX.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, DX.jsx)("div", {
          className: "SmpSearch",
          children: (0, DX.jsx)(OX.e, {
            className: "SmpSearchInput",
            placeholderText: uE("smpShop:searchPlaceholder"),
            defaultValue: mE.query,
            onValueChange: EE => {
              mE.setQuery(EE), mE.searched && EE.trim() && mE.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const EE = rU(mE.catalogue, mE.query)[0];
              EE ? mE.pickItem(EE.name) : mE.query.trim() && OE.notify(uE("smpShop:noItemsFound", {
                query: mE.query.trim()
              }))
            }
          }, mE.searchBoxKey)
        }), XE]
      })
    }

    function lD(EE) {
      let {
        browser: mE,
        recentLabel: XE,
        children: uE
      } = EE;
      const {
        t: OE
      } = (0, qE.F)();
      return (0, DX.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, DX.jsx)(RU, {
          options: [{
            value: "recent",
            label: XE
          }, {
            value: "browse",
            label: OE("smpShop:browseItems")
          }],
          value: mE.browsing ? "browse" : "recent",
          onChange: mE.setView,
          ariaLabel: OE("smpShop:show")
        }), !mE.browsing && uE]
      })
    }

    function UD(EE) {
      let {
        item: mE,
        names: XE,
        summary: uE,
        onBack: OE,
        children: pE
      } = EE;
      const {
        t: lE
      } = (0, qE.F)();
      return (0, DX.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, DX.jsx)(mX.d, {
          className: "SmpBackButton",
          onClick: OE,
          children: lE("general:back")
        }), (0, DX.jsx)(HU, {
          item: mE,
          size: "big"
        }), (0, DX.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, DX.jsx)("b", {
            children: ZU(XE, mE)
          }), uE && (0, DX.jsx)("small", {
            children: uE
          })]
        }), pE]
      })
    }

    function DD(EE) {
      let {
        browser: mE,
        className: XE,
        action: uE,
        above: OE,
        list: pE,
        summary: lE,
        recentLabel: UE,
        listControls: DE,
        onBack: qE
      } = EE;
      return (0, DX.jsxs)("div", {
        className: Iu()("SmpScreen", XE),
        children: [(0, DX.jsx)(pD, {
          browser: mE,
          children: uE
        }), mE.shown && (0, DX.jsx)(UD, {
          item: mE.shown,
          names: mE.names,
          summary: !mE.loading && lE,
          onBack: () => {
            null === qE || void 0 === qE || qE(), mE.searchFor(null)
          },
          children: DE
        }), OE, mE.shown ? pE : (0, DX.jsxs)(DX.Fragment, {
          children: [(0, DX.jsx)(lD, {
            browser: mE,
            recentLabel: UE,
            children: DE
          }), mE.browsing ? (0, DX.jsx)(uD, {
            items: mE.catalogue,
            query: mE.query,
            onPick: mE.pickItem
          }) : pE]
        })]
      })
    }

    function qD(EE, mE) {
      const XE = EE.map((EE => {
        let {
          meta: mE
        } = EE;
        return mE.pricePerItem
      }));
      return "min" === mE ? Math.min(...XE) : Math.max(...XE)
    }
    var CD = XE(10063);
    const ID = (0, uE.memo)((function(EE) {
      var mE, XE, uE;
      const {
        t: OE
      } = (0, qE.F)(), pE = null === EE.seller, lE = EE.quantity * EE.pricePerItem;
      return (0, DX.jsxs)(zU, {
        className: EE.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, DX.jsx)(HU, {
          item: EE.item,
          amount: EE.quantity,
          size: EE.grid ? "big" : "normal",
          tier: null !== (mE = null === (XE = EE.enchant) || void 0 === XE ? void 0 : XE.tier) && void 0 !== mE ? mE : null
        }), (0, DX.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, DX.jsx)("b", {
            children: (0, DX.jsx)(cU.c, {
              text: null !== (uE = EE.title) && void 0 !== uE ? uE : `${EE.quantity}x ${EE.item}`
            })
          }), (0, DX.jsx)(hU, {
            enchant: EE.enchant
          }), (0, DX.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, DX.jsx)("span", {
              children: pE ? OE("smpShop:you") : (0, DX.jsx)(cU.c, {
                text: [{
                  entityName: EE.seller
                }]
              })
            }), (0, DX.jsx)("span", {
              children: OE("smpShop:timeLeft", {
                time: VU(EE.expiresAt)
              })
            })]
          })]
        }), (0, DX.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, DX.jsx)(jU, {
            amount: EE.pricePerItem
          }), (0, DX.jsx)("small", {
            children: OE("smpShop:each")
          })]
        }), (0, DX.jsx)(mX.f, {
          className: "SmpBuyButton",
          disabled: pE || !EE.canAfford && !EE.busy,
          loading: EE.busy,
          onClick: () => {
            EE.onBuy(EE.itemKey)
          },
          children: pE ? OE("smpShop:yours") : (0, DX.jsx)(jU, {
            amount: lE
          })
        })]
      })
    }));

    function cD(EE) {
      let {
        view: mE,
        onChange: XE
      } = EE;
      const {
        t: uE
      } = (0, qE.F)();
      return (0, DX.jsx)(Zp.c, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: uE("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, DX.jsx)(XX.d, {
            name: "list"
          }),
          ariaLabel: uE("smpShop:listView")
        }, {
          value: "grid",
          label: (0, DX.jsx)(XX.d, {
            name: "grid-2"
          }),
          ariaLabel: uE("smpShop:gridView")
        }],
        value: mE,
        onChange: XE
      })
    }

    function LD(EE) {
      let {
        entries: mE,
        view: XE
      } = EE;
      const {
        t: uE
      } = (0, qE.F)(), OE = ED(), pE = "grid" === XE;
      return (0, DX.jsxs)(DX.Fragment, {
        children: [!pE && (0, DX.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, DX.jsx)("span", {}), (0, DX.jsx)("span", {
            children: uE("smpShop:columnItem")
          }), (0, DX.jsx)("span", {
            children: uE("smpShop:columnPriceEach")
          }), (0, DX.jsx)("span", {
            children: uE("smpShop:columnTotal")
          })]
        }), (0, DX.jsx)(mD.b, {
          lazyLoadedClassName: pE ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: vU,
          observerUpdateDeps: [mE.length],
          children: mE.map((EE => {
            let {
              key: mE,
              item: XE,
              meta: uE
            } = EE;
            const lE = uE.quantity * uE.pricePerItem;
            return (0, DX.jsx)(ID, {
              itemKey: mE,
              item: uE.item,
              title: XE.customTitle,
              quantity: uE.quantity,
              pricePerItem: uE.pricePerItem,
              seller: uE.seller,
              expiresAt: uE.expiresAt,
              enchant: XE.enchant,
              busy: OE.isPending(mE) || null !== uE.seller && !1 === XE.canBuy,
              canAfford: OE.canAfford(XE, lE),
              grid: pE,
              onBuy: OE.act
            }, mE)
          }))
        }, XE)]
      })
    }
    const MD = [1, 10, 100],
      eD = [1, 10, 100, 999];

    function AD(EE) {
      var mE, XE, OE, pE, lE, UE, DE, CE, IE, cE;
      const {
        t: LE
      } = (0, qE.F)(), ME = ED(), {
        creator: eE,
        mode: AE
      } = EE, [PE, oE] = (0, uE.useState)(null !== (mE = null === eE || void 0 === eE ? void 0 : eE.meta.item) && void 0 !== mE ? mE : null), [JE, TE] = (0, uE.useState)(1), [yE, bE] = (0, uE.useState)(0), [HE, hE] = (0, uE.useState)(""), [jE, zE] = (0, uE.useState)(0), QE = (0, uE.useRef)(PE), SE = (0, uE.useRef)(!1), [iE, sE] = (0, uE.useState)(!1), RE = null !== (XE = null === eE || void 0 === eE ? void 0 : eE.meta.item) && void 0 !== XE ? XE : null, BE = null !== (OE = null === eE || void 0 === eE ? void 0 : eE.meta.owned) && void 0 !== OE ? OE : 0;
      (0, uE.useEffect)((() => {
        EE.searching || null === RE || RE === QE.current || (QE.current = RE, SE.current = !1, oE(RE), bE(0), TE("list" === AE ? Math.max(1, BE) : 1))
      }), [RE, EE.searching]);
      const fE = !!eE && !!PE && eE.meta.item === PE,
        KE = fE ? eE.meta.owned : null !== (pE = null === (lE = EE.inventory) || void 0 === lE || null === (UE = lE.find((EE => EE.item === PE))) || void 0 === UE ? void 0 : UE.quantity) && void 0 !== pE ? pE : 0,
        gE = "list" === AE ? Math.max(1, KE) : 45954,
        WE = null !== (DE = EE.prices[0]) && void 0 !== DE ? DE : null,
        xE = EE.prices.length ? Math.round(EE.prices.reduce(((EE, mE) => EE + mE), 0) / EE.prices.length) : null,
        NE = null === (CE = EE.inventory) || void 0 === CE || null === (IE = CE.find((EE => EE.item === PE))) || void 0 === IE ? void 0 : IE.sellPrice;
      (0, uE.useEffect)((() => {
        var EE;
        fE && (TE((EE => "list" === AE ? Math.min(Math.max(1, EE), Math.max(1, KE)) : EE)), SE.current || bE(null !== (EE = null !== WE && void 0 !== WE ? WE : xE) && void 0 !== EE ? EE : Math.max(1, null !== NE && void 0 !== NE ? NE : 1)))
      }), [fE, KE, PE, WE, xE]);
      const FE = EE => {
          SE.current = !0, bE(EE)
        },
        wE = mE => {
          var XE, uE, OE;
          QE.current = mE, SE.current = !1, sE(!1), hE(""), zE((EE => EE + 1)), oE(mE), bE(0), TE("list" === AE && null !== (XE = null === (uE = EE.inventory) || void 0 === uE || null === (OE = uE.find((EE => EE.item === mE))) || void 0 === OE ? void 0 : OE.quantity) && void 0 !== XE ? XE : 1), (null === eE || void 0 === eE ? void 0 : eE.meta.item) !== mE && EE.onPickItem(mE)
        },
        GE = JE * yE,
        vE = "list" === AE && null !== eE && void 0 !== eE && eE.meta.fee ? function(EE, mE) {
          const XE = Math.max(0, mE - EE.taxFreeAllowance);
          return Math.ceil(Math.round(XE * EE.rate * 1e6) / 1e6)
        }(eE.meta.fee, GE) : 0,
        nE = !!eE && ME.isPending(eE.key),
        VE = fE && !EE.searching && JE >= 1 && yE >= 1 && ("order" === AE || KE >= JE) && !nE,
        YE = !!PE && !fE && !EE.searching && JE >= 1 && yE >= 1,
        kE = () => {
          VE ? ME.act(eE.key, `${JE}|${yE}`) : YE && (EE.onPickItem(PE), sE(!0))
        };
      (0, uE.useEffect)((() => {
        iE && fE && !EE.searching && (sE(!1), kE())
      }), [iE, fE, EE.searching]);
      const rE = !!PE && !fE && (EE.searching || iE),
        ZE = PE ? ZU(EE.names, PE) : "",
        dE = (0, uE.useMemo)((() => rU(EE.catalogue, HE).slice(0, 8)), [EE.catalogue, HE]),
        aE = ("list" === AE ? MD.filter((EE => EE < KE)) : eD).map((EE => ({
          value: EE,
          label: String(EE)
        })));
      "list" === AE && KE > 0 && aE.push({
        value: KE,
        label: LE("smpShop:all", {
          count: KE
        })
      });
      const tE = [];
      return null !== WE && (WE > 1 && tE.push({
        value: WE - 1,
        label: LE("smpShop:undercut", {
          price: yU(WE - 1)
        })
      }), tE.push({
        value: WE,
        label: LE("smpShop:lowest", {
          price: yU(WE)
        })
      })), null !== xE && xE !== WE && tE.push({
        value: xE,
        label: LE("smpShop:average", {
          price: yU(xE)
        })
      }), (0, DX.jsxs)(Lu.e, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, DX.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, DX.jsx)("b", {
            children: LE("list" === AE ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, DX.jsx)(QU, {
            className: "SmpIconButton",
            "aria-label": LE("smpShop:close"),
            onClick: EE.onClose,
            children: (0, DX.jsx)(XX.d, {
              name: "xmark"
            })
          })]
        }), "list" === AE && (0, DX.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (cE = EE.inventory) && void 0 !== cE && cE.length ? EE.inventory.map((EE => {
            let {
              item: mE,
              quantity: XE
            } = EE;
            return (0, DX.jsx)(QU, {
              title: mE,
              className: Iu()("SmpPickerSlot", {
                SmpPickerSlotOn: mE === PE
              }),
              onClick: () => {
                wE(mE)
              },
              children: (0, DX.jsx)(HU, {
                item: mE,
                amount: XE
              })
            }, mE)
          })) : (0, DX.jsx)("span", {
            className: "SmpMuted",
            children: LE("smpShop:nothingToList")
          })
        }), ("list" === AE || !PE) && (0, DX.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, DX.jsx)(OX.e, {
            className: "SmpSearchInput",
            placeholderText: LE("list" === AE ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: HE,
            onValueChange: hE,
            blurOnEnter: !0,
            onEnter: () => {
              dE[0] && wE(dE[0].name)
            }
          }, jE), dE.length > 0 && (0, DX.jsx)("div", {
            className: "SmpPicker",
            children: dE.map((EE => {
              let {
                name: mE
              } = EE;
              return (0, DX.jsx)(QU, {
                title: mE,
                className: Iu()("SmpPickerSlot", {
                  SmpPickerSlotOn: mE === PE
                }),
                onClick: () => {
                  wE(mE)
                },
                children: (0, DX.jsx)(HU, {
                  item: mE
                })
              }, mE)
            }))
          })]
        }), PE && (0, DX.jsxs)(DX.Fragment, {
          children: [(0, DX.jsxs)("div", {
            className: "SmpPickedName",
            children: [ZE, rE && (0, DX.jsx)(BU, {})]
          }), (0, DX.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, DX.jsxs)("div", {
              className: "SmpField",
              children: [(0, DX.jsxs)("span", {
                children: [LE("smpShop:quantity"), "list" === AE && fE && (0, DX.jsx)("small", {
                  children: LE("smpShop:youHave", {
                    count: KE
                  })
                })]
              }), (0, DX.jsx)(fU, {
                value: JE,
                onChange: TE,
                max: gE,
                label: LE("smpShop:quantity")
              }), (0, DX.jsx)(RU, {
                options: aE,
                value: JE,
                onChange: TE,
                ariaLabel: LE("smpShop:quantity")
              })]
            }), (0, DX.jsxs)("div", {
              className: "SmpField",
              children: [(0, DX.jsx)("span", {
                children: LE("smpShop:pricePerItem")
              }), (0, DX.jsx)(fU, {
                value: Math.max(1, yE),
                onChange: FE,
                max: 9999999,
                step: KU,
                label: LE("smpShop:pricePerItem")
              }), (0, DX.jsx)(RU, {
                options: tE,
                value: yE,
                onChange: FE,
                ariaLabel: LE("smpShop:pricePerItem")
              })]
            })]
          }), "list" === AE && (0, DX.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, DX.jsxs)("span", {
              children: [LE("smpShop:youGet"), " ", (0, DX.jsx)(jU, {
                amount: Math.max(0, GE - vE),
                exact: !0
              })]
            }), (0, DX.jsx)("small", {
              children: vE > 0 ? LE("smpShop:listingFee", {
                fee: vE.toLocaleString("en-US")
              }) : LE("smpShop:listingRules")
            })]
          }), (0, DX.jsx)(mX.r, {
            className: "SmpSubmit",
            disabled: !VE && !YE && !nE,
            loading: nE || rE || fE && EE.searching,
            onClick: kE,
            children: "list" === AE ? LE("smpShop:listButton", {
              count: JE,
              item: ZE
            }) : (0, DX.jsxs)(DX.Fragment, {
              children: [LE("smpShop:orderButton", {
                count: JE,
                item: ZE
              }), " ", yE >= 1 && (0, DX.jsx)(jU, {
                amount: GE
              })]
            })
          })]
        })]
      })
    }

    function PD() {
      var EE;
      const {
        t: mE
      } = (0, qE.F)(), XE = ED(), OE = null === (EE = XE.shopInfo[XE.categoryKey]) || void 0 === EE ? void 0 : EE.items, pE = GU(OE, "search"), lE = GU(OE, "creator"), UE = wU(OE, "enchantedCreator"), DE = wU(OE, "listing"), CE = GU(OE, "empty"), IE = OD(pE, DE.length > 0 || null !== CE), {
        searched: cE,
        shown: LE,
        loading: ME
      } = IE, [eE, AE] = (0, uE.useState)(!1), [PE, oE] = function() {
        const [EE, mE] = (0, CD.b)("smpMarketView", "list");
        return ["grid" === EE ? "grid" : "list", mE]
      }(), JE = "grid" === PE, TE = (0, uE.useMemo)((() => DE.filter((EE => {
        let {
          meta: mE
        } = EE;
        return null !== mE.seller && mE.item === cE
      })).map((EE => {
        let {
          meta: mE
        } = EE;
        return mE.pricePerItem
      })).sort(((EE, mE) => EE - mE))), [DE, cE]), yE = (0, uE.useMemo)((() => {
        const EE = new Set(IE.catalogue.map((EE => {
          let {
            name: mE
          } = EE;
          return mE
        })));
        return function(EE) {
          for (const mE in EE)
            if ("sell" === EE[mE].smp) return wU(EE[mE].items, "sell").filter((EE => {
              let {
                item: mE
              } = EE;
              return !mE.enchant
            })).map((EE => {
              let {
                meta: mE
              } = EE;
              return {
                item: mE.item,
                quantity: mE.quantity,
                sellPrice: mE.pricePerItem
              }
            }));
          return []
        }(XE.shopInfo).filter((mE => {
          let {
            item: XE
          } = mE;
          return EE.has(XE)
        }))
      }), [XE.shopInfo, IE.catalogue]);
      return (0, DX.jsx)(DD, {
        browser: IE,
        className: "SmpMarketTab",
        recentLabel: mE("smpShop:recentlyListed"),
        action: (0, DX.jsx)(mX.r, {
          className: "SmpSellButton",
          onClick: () => {
            AE((EE => !EE))
          },
          children: mE("smpShop:sell")
        }),
        above: eE && (0, DX.jsxs)(DX.Fragment, {
          children: [(0, DX.jsx)(AD, {
            mode: "list",
            creator: lE,
            inventory: yE,
            catalogue: IE.catalogue,
            names: IE.names,
            searching: ME,
            prices: TE,
            onPickItem: IE.searchFor,
            onClose: () => {
              AE(!1)
            }
          }), UE.length > 0 && (0, DX.jsx)(oD, {
            entries: UE
          })]
        }),
        listControls: (0, DX.jsx)(cD, {
          view: PE,
          onChange: oE
        }),
        summary: LE && (DE.length > 0 ? mE(1 === DE.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: DE.length,
          price: yU(qD(DE, "min"))
        }) : mE("smpShop:noOneSelling", {
          item: ZU(IE.names, LE)
        })),
        list: ME ? (0, DX.jsx)(SU, {
          grid: JE
        }) : DE.length > 0 ? (0, DX.jsx)(LD, {
          entries: DE,
          view: PE
        }) : CE ? (0, DX.jsx)(sU, {
          entry: CE
        }) : (0, DX.jsx)(SU, {
          count: 3,
          grid: JE
        })
      })
    }

    function oD(EE) {
      let {
        entries: mE
      } = EE;
      const {
        t: XE
      } = (0, qE.F)(), OE = ED(), [pE, lE] = (0, uE.useState)({});
      return (0, DX.jsx)("div", {
        className: "SmpList",
        children: mE.map((EE => {
          var mE, uE, UE;
          let {
            key: DE,
            item: qE,
            meta: CE
          } = EE;
          const IE = null !== (mE = pE[DE]) && void 0 !== mE ? mE : 1;
          return (0, DX.jsxs)(zU, {
            className: "SmpRow",
            children: [(0, DX.jsx)(HU, {
              item: CE.item,
              amount: CE.quantity,
              tier: null !== (uE = null === (UE = qE.enchant) || void 0 === UE ? void 0 : UE.tier) && void 0 !== uE ? uE : null
            }), (0, DX.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, DX.jsx)("b", {
                children: (0, DX.jsx)(cU.c, {
                  text: qE.customTitle
                })
              }), (0, DX.jsx)(hU, {
                enchant: qE.enchant
              })]
            }), (0, DX.jsx)(fU, {
              value: IE,
              onChange: EE => {
                lE({
                  ...pE,
                  [DE]: EE
                })
              },
              max: 9999999,
              step: KU,
              label: XE("smpShop:pricePerItem")
            }), (0, DX.jsxs)(mX.r, {
              loading: OE.isPending(DE),
              onClick: () => {
                OE.act(DE, String(IE))
              },
              children: [XE("smpShop:list"), " ", (0, DX.jsx)(jU, {
                amount: IE
              })]
            })]
          }, DE)
        }))
      })
    }
    const JD = (0, uE.memo)((function(EE) {
      let {
        itemKey: mE,
        item: XE,
        quantity: uE,
        pricePerItem: OE,
        tier: pE,
        selected: lE,
        onSelect: UE
      } = EE;
      return (0, DX.jsxs)(QU, {
        className: Iu()("SmpInventorySlot", {
          SmpInventorySlotOn: lE
        }),
        title: XE,
        onClick: () => {
          UE(mE)
        },
        children: [(0, DX.jsx)(HU, {
          item: XE,
          amount: uE,
          tier: pE
        }), (0, DX.jsx)(jU, {
          amount: OE
        })]
      })
    }));

    function TD() {
      var EE;
      const {
        t: mE
      } = (0, qE.F)(), XE = ED(), OE = null === (EE = XE.shopInfo[XE.categoryKey]) || void 0 === EE ? void 0 : EE.items, pE = wU(OE, "sell"), lE = GU(OE, "empty"), [UE, DE] = (0, uE.useState)(null), [CE, IE] = (0, uE.useState)({}), cE = pE.find((EE => {
        let {
          key: mE
        } = EE;
        return mE === UE
      }));
      return 0 === pE.length ? (0, DX.jsx)("div", {
        className: "SmpScreen",
        children: (0, DX.jsx)(iU, {
          title: lE ? (0, DX.jsx)(cU.c, {
            text: lE.item.customTitle
          }) : mE("smpShop:nothingToSell"),
          children: lE && (0, DX.jsx)(cU.c, {
            text: lE.item.description
          })
        })
      }) : (0, DX.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, DX.jsx)("div", {
          className: "SmpInventoryGrid",
          children: pE.map((EE => {
            var mE, XE;
            let {
              key: uE,
              item: OE,
              meta: pE
            } = EE;
            return (0, DX.jsx)(JD, {
              itemKey: uE,
              item: pE.item,
              quantity: pE.quantity,
              pricePerItem: pE.pricePerItem,
              tier: null !== (mE = null === (XE = OE.enchant) || void 0 === XE ? void 0 : XE.tier) && void 0 !== mE ? mE : null,
              selected: uE === UE,
              onSelect: DE
            }, uE)
          }))
        }), (0, DX.jsx)(Lu.e, {
          level: 3,
          surface: "panel",
          className: Iu()("SmpSellBar", {
            SmpSellBarIdle: !cE
          }),
          children: cE ? (0, DX.jsx)(yD, {
            entry: cE,
            choice: dU(cE.item, CE[cE.key]),
            onChoose: EE => {
              IE({
                ...CE,
                [cE.key]: EE
              })
            }
          }) : (0, DX.jsx)("span", {
            className: "SmpMuted",
            children: mE("smpShop:tapToSell")
          })
        })]
      })
    }

    function yD(EE) {
      var mE, XE, uE, OE;
      let {
        entry: pE,
        choice: lE,
        onChoose: UE
      } = EE;
      const {
        t: DE
      } = (0, qE.F)(), CE = ED(), {
        key: IE,
        item: cE,
        meta: LE
      } = pE, ME = YU("dropdown" === (null === (mE = cE.userInput) || void 0 === mE ? void 0 : mE.type) ? cE.userInput.dropdownOptions : []), eE = null === lE ? 0 : -(0, XU.d)(cE, lE);
      return (0, DX.jsxs)(DX.Fragment, {
        children: [(0, DX.jsx)(HU, {
          item: LE.item,
          amount: LE.quantity,
          tier: null !== (XE = null === (uE = cE.enchant) || void 0 === uE ? void 0 : uE.tier) && void 0 !== XE ? XE : null
        }), (0, DX.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, DX.jsx)("b", {
            children: (0, DX.jsx)(cU.c, {
              text: null !== (OE = cE.customTitle) && void 0 !== OE ? OE : LE.item
            })
          }), (0, DX.jsx)(hU, {
            enchant: cE.enchant
          }), (0, DX.jsx)("small", {
            children: DE("smpShop:sellEach", {
              count: LE.quantity
            })
          })]
        }), (0, DX.jsx)(RU, {
          options: ME.map((EE => {
            let {
              label: mE,
              quantity: XE,
              isAll: uE
            } = EE;
            return {
              value: mE,
              label: uE ? DE("smpShop:all", {
                count: XE
              }) : String(XE)
            }
          })),
          value: lE,
          onChange: UE,
          ariaLabel: DE("smpShop:quantity")
        }), (0, DX.jsxs)(mX.r, {
          loading: CE.isPending(IE),
          disabled: null === lE,
          onClick: () => {
            CE.act(IE, lE)
          },
          children: [DE("smpShop:sellButton"), " ", (0, DX.jsx)(jU, {
            amount: eE
          })]
        })]
      })
    }
    var bD = XE(3967),
      HD = XE(2804),
      hD = XE(2709),
      jD = XE(3960);

    function zD(EE) {
      let {
        count: mE
      } = EE;
      const {
        t: XE
      } = (0, qE.F)(), uE = (0, pE.d)().userContext.getPlayerRanks().includes(zX.f.rank), OE = (0, hD.i)(), lE = uE ? bD.j : bD.e;
      return (0, DX.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [XE(mE > lE ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: mE,
          limit: lE
        }), !uE && OE && (0, DX.jsxs)(QU, {
          className: "SmpHyperLimit",
          onClick: () => {
            (0, jD.q)("smpListings", "hyperLimit:smpListings")
          },
          children: [(0, DX.jsx)(HD.e, {}), " ", XE("smpShop:hyperRankUpTo", {
            count: bD.j
          })]
        })]
      })
    }

    function QD() {
      var EE;
      const {
        t: mE
      } = (0, qE.F)(), XE = ED(), uE = null === (EE = XE.shopInfo[XE.categoryKey]) || void 0 === EE ? void 0 : EE.items, OE = wU(uE, "collect"), pE = wU(uE, "myListing"), lE = (EE, mE) => XE.isPending(EE) || !1 === mE.canBuy;
      return (0, DX.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, DX.jsx)("h3", {
          className: "SmpSectionTitle",
          children: mE("smpShop:readyToCollect")
        }), OE.length > 0 ? (0, DX.jsx)("div", {
          className: "SmpList",
          children: OE.map((EE => {
            var uE, OE;
            let {
              key: pE,
              item: UE,
              meta: DE
            } = EE;
            return (0, DX.jsxs)(zU, {
              className: "SmpRow",
              children: [(0, DX.jsx)(HU, {
                item: "sold" === DE.type ? "Gold Coin" : DE.item,
                amount: "sold" === DE.type ? 0 : DE.quantity,
                tier: null !== (uE = null === (OE = UE.enchant) || void 0 === OE ? void 0 : OE.tier) && void 0 !== uE ? uE : null
              }), (0, DX.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, DX.jsx)("b", {
                  children: (0, DX.jsx)(cU.c, {
                    text: UE.customTitle
                  })
                }), (0, DX.jsx)(hU, {
                  enchant: UE.enchant
                }), (0, DX.jsx)("small", {
                  children: (0, DX.jsx)(cU.c, {
                    text: UE.description
                  })
                })]
              }), (0, DX.jsx)(mX.o, {
                loading: lE(pE, UE),
                onClick: () => {
                  XE.act(pE)
                },
                children: mE("smpShop:collect")
              })]
            }, pE)
          }))
        }) : (0, DX.jsx)(iU, {
          title: mE("smpShop:nothingToCollect"),
          children: mE("smpShop:nothingToCollectHint")
        }), (0, DX.jsx)(zD, {
          count: pE.length
        }), pE.length > 0 ? (0, DX.jsx)("div", {
          className: "SmpList",
          children: pE.map((EE => {
            var uE, OE;
            let {
              key: pE,
              item: UE,
              meta: DE
            } = EE;
            return (0, DX.jsxs)(zU, {
              className: "SmpRow",
              children: [(0, DX.jsx)(HU, {
                item: DE.item,
                amount: DE.quantity,
                tier: null !== (uE = null === (OE = UE.enchant) || void 0 === OE ? void 0 : OE.tier) && void 0 !== uE ? uE : null
              }), (0, DX.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, DX.jsx)("b", {
                  children: (0, DX.jsx)(cU.c, {
                    text: UE.customTitle
                  })
                }), (0, DX.jsx)(hU, {
                  enchant: UE.enchant
                }), (0, DX.jsx)("small", {
                  children: mE("smpShop:timeLeft", {
                    time: VU(DE.expiresAt)
                  })
                })]
              }), (0, DX.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, DX.jsx)(jU, {
                  amount: DE.pricePerItem
                }), (0, DX.jsx)("small", {
                  children: mE("smpShop:each")
                })]
              }), (0, DX.jsx)(mX.P, {
                loading: lE(pE, UE),
                onClick: () => {
                  XE.act(pE)
                },
                children: mE("smpShop:cancel")
              })]
            }, pE)
          }))
        }) : (0, DX.jsx)(iU, {
          title: mE("smpShop:noActiveListings"),
          children: mE("smpShop:noActiveListingsHint")
        })]
      })
    }

    function SD(EE) {
      let {
        done: mE,
        of: XE
      } = EE;
      return (0, DX.jsx)("span", {
        className: "SmpProgress",
        children: (0, DX.jsx)("i", {
          style: {
            width: `${Math.min(100,mE/Math.max(1,XE)*100)}%`
          }
        })
      })
    }

    function iD(EE) {
      var mE, XE, uE;
      let {
        entry: OE,
        choice: pE,
        onChoose: lE
      } = EE;
      const {
        t: UE
      } = (0, qE.F)(), DE = ED(), {
        key: CE,
        item: IE,
        meta: cE
      } = OE, LE = "dropdown" === (null === (mE = IE.userInput) || void 0 === mE ? void 0 : mE.type) ? IE.userInput.dropdownOptions : [], ME = !0 === cE.processing, eE = null !== cE.creator && (cE.owned > 0 || ME), AE = eE && cE.owned > 0 ? YU(LE) : [], PE = null === pE ? 0 : null !== (XE = null === (uE = AE.find((EE => EE.label === pE))) || void 0 === uE ? void 0 : uE.quantity) && void 0 !== XE ? XE : 0;
      return (0, DX.jsxs)(zU, {
        className: "SmpRow SmpOrderRow",
        children: [(0, DX.jsx)(HU, {
          item: cE.item
        }), (0, DX.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, DX.jsx)("b", {
            children: (0, DX.jsx)(cU.c, {
              text: IE.customTitle
            })
          }), (0, DX.jsxs)("small", {
            children: [(0, DX.jsx)(jU, {
              amount: cE.pricePerItem
            }), " ", UE("smpShop:each"), " \xb7", " ", null === cE.creator ? UE("smpShop:you") : (0, DX.jsx)(cU.c, {
              text: [{
                entityName: cE.creator
              }]
            })]
          }), (0, DX.jsx)(SD, {
            done: cE.delivered,
            of: cE.wanted
          })]
        }), eE ? (0, DX.jsxs)(DX.Fragment, {
          children: [(0, DX.jsx)(RU, {
            options: AE.map((EE => {
              let {
                label: mE,
                quantity: XE,
                isAll: uE
              } = EE;
              return {
                value: mE,
                label: uE ? UE("smpShop:max", {
                  count: XE
                }) : String(XE)
              }
            })),
            value: pE,
            onChange: lE,
            ariaLabel: UE("smpShop:quantity")
          }), (0, DX.jsxs)(mX.r, {
            loading: DE.isPending(CE) || ME,
            disabled: null === pE,
            onClick: () => {
              DE.act(CE, pE)
            },
            children: [UE("smpShop:deliver"), " ", (0, DX.jsx)(jU, {
              amount: PE * cE.pricePerItem
            })]
          })]
        }) : (0, DX.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === cE.creator ? UE("smpShop:yourOrder") : UE("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function sD() {
      var EE;
      const {
        t: mE
      } = (0, qE.F)(), XE = ED(), OE = null === (EE = XE.shopInfo[XE.categoryKey]) || void 0 === EE ? void 0 : EE.items, pE = GU(OE, "search"), lE = GU(OE, "creator"), UE = wU(OE, "order"), DE = GU(OE, "empty"), CE = OD(pE, UE.length > 0 || null !== DE), [IE, cE] = (0, uE.useState)(!1), [LE, ME] = (0, uE.useState)({});
      return (0, DX.jsx)(DD, {
        browser: CE,
        recentLabel: mE("smpShop:recentOrders"),
        action: (0, DX.jsx)(mX.r, {
          onClick: () => {
            cE((EE => !EE))
          },
          children: mE("smpShop:createOrder")
        }),
        above: IE && (0, DX.jsx)(AD, {
          mode: "order",
          creator: lE,
          catalogue: CE.catalogue,
          names: CE.names,
          searching: CE.loading,
          prices: [],
          onPickItem: CE.searchFor,
          onClose: () => {
            cE(!1)
          }
        }),
        onBack: () => {
          cE(!1)
        },
        summary: UE.length > 0 && mE(1 === UE.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: UE.length,
          price: yU(qD(UE, "max"))
        }),
        list: CE.loading ? (0, DX.jsx)(SU, {}) : UE.length > 0 ? (0, DX.jsx)(mD.b, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: vU,
          observerUpdateDeps: [UE.length],
          children: UE.map((EE => (0, DX.jsx)(iD, {
            entry: EE,
            choice: dU(EE.item, LE[EE.key]),
            onChoose: mE => {
              ME({
                ...LE,
                [EE.key]: mE
              })
            }
          }, EE.key)))
        }) : DE ? (0, DX.jsx)(sU, {
          entry: DE
        }) : (0, DX.jsx)(SU, {
          count: 3
        })
      })
    }

    function RD() {
      var EE;
      const {
        t: mE
      } = (0, qE.F)(), XE = ED(), uE = wU(null === (EE = XE.shopInfo[XE.categoryKey]) || void 0 === EE ? void 0 : EE.items, "myOrder");
      return 0 === uE.length ? (0, DX.jsx)("div", {
        className: "SmpScreen",
        children: (0, DX.jsx)(iU, {
          title: mE("smpShop:noOrders"),
          children: mE("smpShop:noOrdersHint")
        })
      }) : (0, DX.jsx)("div", {
        className: "SmpScreen",
        children: (0, DX.jsx)("div", {
          className: "SmpList",
          children: uE.map((EE => {
            let {
              key: uE,
              item: OE,
              meta: pE
            } = EE;
            const lE = XE.isPending(uE) || !1 === OE.canBuy;
            return (0, DX.jsxs)(zU, {
              className: "SmpRow",
              children: [(0, DX.jsx)(HU, {
                item: pE.item,
                amount: pE.collectable
              }), (0, DX.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, DX.jsx)("b", {
                  children: (0, DX.jsx)(cU.c, {
                    text: OE.customTitle
                  })
                }), (0, DX.jsxs)("small", {
                  children: [(0, DX.jsx)(jU, {
                    amount: pE.pricePerItem
                  }), " ", mE("smpShop:each"), pE.collectable > 0 && ` \xb7 ${mE("smpShop:readyCount",{count:pE.collectable})}`]
                }), (0, DX.jsx)(SD, {
                  done: pE.delivered,
                  of: pE.wanted
                })]
              }), pE.collectable > 0 ? (0, DX.jsx)(mX.o, {
                loading: lE,
                onClick: () => {
                  XE.act(uE)
                },
                children: mE("smpShop:collectCount", {
                  count: pE.collectable
                })
              }) : (0, DX.jsx)(mX.P, {
                loading: lE,
                onClick: () => {
                  XE.act(uE)
                },
                children: mE("smpShop:cancel")
              })]
            }, uE)
          }))
        })
      })
    }
    const BD = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      fD = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function KD(EE, mE) {
      let XE = !1;
      const uE = {};
      for (const OE in EE) mE(OE, EE[OE]) ? uE[OE] = EE[OE] : XE = !0;
      return XE ? uE : EE
    }

    function gD(EE) {
      var mE, XE, OE, pE;
      const {
        show: lE,
        shopInfo: UE,
        selectedCategoryKey: DE
      } = EE, {
        t: CE
      } = (0, qE.F)(), IE = null !== DE && void 0 !== DE ? DE : "", cE = FU(UE, IE), LE = null === (mE = UE[IE]) || void 0 === mE ? void 0 : mE.items, ME = null !== cE, [eE, AE] = (0, uE.useState)({}), [PE, oE] = (0, uE.useState)([]), [JE, TE] = (0, uE.useState)(!1), [yE, bE] = (0, uE.useState)(null), [, HE] = (0, uE.useState)(0), hE = (0, uE.useRef)(0), jE = (0, uE.useRef)({}), zE = (0, uE.useRef)({
        items: LE,
        pending: eE,
        shopInfo: UE,
        active: ME,
        show: lE,
        canAfford: EE.canAfford,
        buy: EE.buy
      });
      zE.current = {
        items: LE,
        pending: eE,
        shopInfo: UE,
        active: ME,
        show: lE,
        canAfford: EE.canAfford,
        buy: EE.buy
      };
      const QE = (0, uE.useCallback)((EE => {
        hE.current++;
        const mE = hE.current;
        oE((XE => [{
          id: mE,
          text: EE
        }, ...XE].slice(0, 8))), bE(mE)
      }), []);
      (0, uE.useEffect)((() => {
        if (null === yE) return;
        const EE = setTimeout((() => {
          bE(null)
        }), JU.d);
        return () => {
          clearTimeout(EE)
        }
      }), [yE]), (0, uE.useEffect)((() => {
        const mE = EE.message;
        if (!mE) return;
        const {
          shopInfo: XE,
          active: uE,
          items: OE
        } = zE.current, pE = null !== mE.categoryKey ? null !== FU(XE, mE.categoryKey) : uE;
        (pE || uE) && QE(mE.text), pE && AE((EE => KD(EE, (EE => {
          var mE, XE;
          return !BD.has(null === OE || void 0 === OE || null === (mE = OE[EE]) || void 0 === mE || null === (XE = mE.smp) || void 0 === XE ? void 0 : XE.kind)
        }))))
      }), [EE.message, QE]), (0, uE.useEffect)((() => {
        AE((EE => KD(EE, ((EE, mE) => aU(null === LE || void 0 === LE ? void 0 : LE[EE]) === mE.snapshot))))
      }), [UE, LE]);
      const SE = Object.keys(eE).length > 0;
      (0, uE.useEffect)((() => {
        if (!SE) return;
        const EE = setInterval((() => {
          const {
            pending: EE,
            items: mE,
            show: XE
          } = zE.current;
          if (!XE) return;
          HE((EE => EE + 1));
          const uE = Date.now(),
            OE = Object.keys(EE).filter((XE => uE - EE[XE].at >= 12e3 && aU(null === mE || void 0 === mE ? void 0 : mE[XE]) === EE[XE].snapshot));
          if (0 === OE.length) return;
          const pE = OE.some((XE => {
            var uE, OE;
            return "search" !== (null === mE || void 0 === mE || null === (uE = mE[XE]) || void 0 === uE || null === (OE = uE.smp) || void 0 === OE ? void 0 : OE.kind) || EE[XE].resend
          }));
          for (const lE of OE) jE.current[lE] = uE;
          AE((EE => KD(EE, (EE => !OE.includes(EE))))), pE && QE(CE("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(EE)
        }
      }), [SE]), (0, uE.useEffect)((() => {
        AE({})
      }), [IE]), (0, uE.useEffect)((() => {
        lE || TE(!1)
      }), [lE]);
      const iE = (0, uE.useCallback)((function(EE, mE) {
          let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: uE,
            pending: OE,
            canAfford: pE,
            buy: lE
          } = zE.current, UE = null === uE || void 0 === uE ? void 0 : uE[EE];
          if (!UE || EE in OE || !1 === UE.canBuy) return !1;
          if (!pE(UE, (0, XU.d)(UE, mE))) return !1;
          lE(EE, UE, mE);
          const DE = {
            snapshot: aU(UE),
            at: Date.now(),
            resend: XE
          };
          return zE.current.pending = {
            ...zE.current.pending,
            [EE]: DE
          }, AE((mE => ({
            ...mE,
            [EE]: DE
          }))), !0
        }), []),
        sE = (0, uE.useMemo)((() => ({
          shopInfo: UE,
          categoryKey: IE,
          canAfford: EE.canAfford,
          isPending: EE => EE in eE,
          gaveUpAt: EE => {
            var mE;
            return null !== (mE = jE.current[EE]) && void 0 !== mE ? mE : 0
          },
          act: iE,
          notify: QE
        })), [UE, IE, EE.canAfford, eE, iE, QE]),
        RE = Math.min(...Object.values(eE).map((EE => EE.at))),
        BE = SE && Date.now() - RE > 1500,
        fE = PE.length > 1,
        KE = null !== (XE = null === (OE = UE[IE]) || void 0 === OE ? void 0 : OE.customTitle) && void 0 !== XE ? XE : IE,
        gE = null === (pE = UE[IE]) || void 0 === pE ? void 0 : pE.description;
      let WE = null;
      return "market" === cE ? WE = (0, DX.jsx)(PD, {}) : "sell" === cE ? WE = (0, DX.jsx)(TD, {}) : "collect" === cE ? WE = (0, DX.jsx)(QD, {}) : "orders" === cE ? WE = (0, DX.jsx)(sD, {}) : "myOrders" === cE && (WE = (0, DX.jsx)(RD, {})), (0, DX.jsx)(tU.Provider, {
        value: sE,
        children: (0, DX.jsx)("div", {
          className: "SmpShopHost",
          hidden: !ME,
          children: (0, DX.jsxs)("div", {
            className: "SmpShop",
            children: [(0, DX.jsx)("header", {
              className: "SmpHeader",
              children: (0, DX.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, DX.jsxs)("h2", {
                  children: [cE && (0, DX.jsx)(XX.d, {
                    name: fD[cE]
                  }), CE(KE)]
                }), gE && (0, DX.jsx)("p", {
                  children: (0, DX.jsx)(cU.c, {
                    text: gE
                  })
                })]
              })
            }), (0, DX.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: lE && WE
            }), (0, DX.jsxs)("button", {
              type: "button",
              className: Iu()("SmpStatus", {
                SmpStatusWaiting: SE,
                SmpStatusFresh: !SE && null !== yE,
                SmpStatusHasHistory: fE
              }),
              "aria-live": "polite",
              "aria-expanded": fE ? JE : void 0,
              onClick: () => {
                fE && TE((EE => !EE))
              },
              children: [SE ? (0, DX.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, DX.jsx)(BU, {}), CE(BE ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : PE[0] ? (0, DX.jsx)("span", {
                className: "SmpStatusText",
                children: (0, DX.jsx)(cU.c, {
                  text: PE[0].text
                })
              }, PE[0].id) : (0, DX.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: CE("smpShop:ready")
              }), fE && (0, DX.jsx)("small", {
                children: CE("smpShop:recentMessages", {
                  count: PE.length
                })
              })]
            }), JE && fE && (0, DX.jsx)(Lu.e, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: PE.map((EE => (0, DX.jsx)("div", {
                children: (0, DX.jsx)(cU.c, {
                  text: EE.text
                })
              }, EE.id)))
            })]
          })
        })
      })
    }
    var WD = XE(2656),
      xD = XE(9815);
    const ND = "\x1floadout";

    function FD(EE) {
      const mE = [];
      for (const XE in EE) {
        const uE = EE[XE].loadout;
        uE && mE.push({
          categoryKey: XE,
          config: uE
        })
      }
      return mE.sort(((EE, mE) => wD(EE.config) - wD(mE.config)))
    }

    function wD(EE) {
      return "gun" === EE.slot ? 0 : EE.tier
    }

    function GD(EE) {
      const mE = [];
      for (const XE of (0, JU.o)(EE)) EE[XE].loadout ? mE.includes(ND) || mE.push(ND) : mE.push(XE);
      return mE
    }

    function vD(EE, mE) {
      const XE = [];
      for (const uE in EE) {
        const OE = EE[uE].loadout;
        (null === OE || void 0 === OE ? void 0 : OE.kind) === mE && XE.push({
          key: uE,
          item: EE[uE],
          meta: OE
        })
      }
      return XE.sort(((EE, mE) => {
        const XE = VD(EE.meta) - VD(mE.meta);
        return 0 !== XE ? XE : EE.meta.free !== mE.meta.free ? EE.meta.free ? -1 : 1 : EE.key.localeCompare(mE.key)
      }))
    }
    const nD = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function VD(EE) {
      return "gun" === EE.kind ? nD.indexOf(EE.gunClass) : 0
    }
    const YD = ["damage", "fireRate", "accuracy"];

    function kD(EE, mE) {
      var XE, uE, OE;
      const pE = xD.c[EE];
      if (!pE) return null;
      const lE = {
        ...pE,
        ...mE
      };
      return {
        damage: lE.damage * (null !== (XE = lE.shotPelletCount) && void 0 !== XE ? XE : 1),
        fireRate: rD(lE.fireRate, null !== (uE = lE.burstCount) && void 0 !== uE ? uE : 1, null !== (OE = lE.burstDelay) && void 0 !== OE ? OE : 0),
        accuracy: -(lE.altInaccuracyStanding + lE.altInaccuracyFromShot),
        clipSize: lE.clipSize
      }
    }

    function rD(EE, mE, XE) {
      return 6e4 * mE / (6e4 / EE + (mE - 1) * XE)
    }

    function ZD(EE, mE, XE, uE) {
      if ("accuracy" !== EE) return XE <= 0 ? 1 : mE / XE;
      const OE = Math.sqrt(-uE) - Math.sqrt(-XE);
      return OE <= 0 ? 1 : 1 - (Math.sqrt(-mE) - Math.sqrt(-XE)) / OE * .94
    }

    function dD(EE) {
      let {
        iconName: mE
      } = EE;
      return CE.gameBridge.lookup("isItemName", mE) ? (0, DX.jsx)(lU.e, {
        itemName: mE,
        amount: 1
      }) : (0, DX.jsx)(XX.d, {
        name: mE,
        className: "2x"
      })
    }

    function aD(EE) {
      let {
        currency: mE,
        className: XE,
        iconRef: uE
      } = EE;
      return (0, DX.jsx)("span", {
        ref: uE,
        className: XE,
        style: {
          color: mE.iconColour
        },
        children: (0, DX.jsx)(dD, {
          iconName: mE.icon
        })
      })
    }
    const tD = {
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

    function Eq(EE) {
      let {
        entry: mE,
        stats: XE,
        bars: uE,
        compared: OE,
        buy: pE,
        canAfford: lE,
        currency: UE
      } = EE;
      const {
        t: DE
      } = (0, qE.F)(), {
        meta: CE
      } = mE;
      return (0, DX.jsxs)("div", {
        className: Iu()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: CE.equipped,
          LoadoutCardLocked: !CE.unlocked
        }),
        children: [!CE.unlocked && (0, DX.jsx)(XX.d, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, DX.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, DX.jsx)(lU.e, {
            itemName: CE.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, DX.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, DX.jsx)("b", {
            children: mE.key
          }), (0, DX.jsxs)("small", {
            children: [DE(tD[CE.gunClass]), XE && (0, DX.jsxs)(DX.Fragment, {
              children: [" \xb7 ", DE("loadoutShop:rounds", {
                count: XE.clipSize
              })]
            })]
          })]
        }), XE && uE && (0, DX.jsx)("div", {
          className: "LoadoutStats",
          children: YD.map((EE => {
            const mE = OE ? function(EE, mE) {
              const XE = Math.max(Math.abs(EE), Math.abs(mE), 1);
              return Math.abs(EE - mE) / XE < .05 ? null : EE > mE ? "better" : "worse"
            }(XE[EE], OE[EE]) : null;
            return (0, DX.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, DX.jsx)("span", {
                children: DE(`loadoutShop:${EE}`)
              }), (0, DX.jsx)("div", {
                className: "LoadoutBar",
                children: (0, DX.jsx)("i", {
                  className: Iu()({
                    LoadoutBarBetter: "better" === mE,
                    LoadoutBarWorse: "worse" === mE
                  }),
                  style: {
                    width: 100 * uE[EE] + "%"
                  }
                })
              })]
            }, EE)
          }))
        }), (0, DX.jsx)(Xq, {
          entry: mE,
          buy: pE,
          canAfford: lE,
          currency: UE
        })]
      })
    }

    function mq(EE) {
      let {
        entry: mE,
        buy: XE,
        canAfford: uE,
        currency: OE
      } = EE;
      const {
        meta: pE
      } = mE;
      return (0, DX.jsxs)("div", {
        className: Iu()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: pE.equipped,
          LoadoutCardLocked: !pE.unlocked
        }),
        children: [!pE.unlocked && (0, DX.jsx)(XX.d, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, DX.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, DX.jsx)(XX.d, {
            name: pE.icon
          })
        }), (0, DX.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, DX.jsx)("b", {
            children: mE.key
          }), (0, DX.jsx)("small", {
            children: pE.description
          })]
        }), (0, DX.jsx)(Xq, {
          entry: mE,
          buy: XE,
          canAfford: uE,
          currency: OE
        })]
      })
    }

    function Xq(EE) {
      let {
        entry: mE,
        buy: XE,
        canAfford: uE,
        currency: OE
      } = EE;
      const {
        t: pE
      } = (0, qE.F)(), {
        meta: lE,
        item: UE
      } = mE, DE = () => {
        XE(mE.key, UE)
      };
      return (0, DX.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [lE.equipped && (0, DX.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, DX.jsx)(XX.d, {
            name: "check"
          }), pE("loadoutShop:equipped")]
        }), lE.unlocked && !lE.equipped && (0, DX.jsxs)(DX.Fragment, {
          children: [(0, DX.jsx)("span", {
            className: "LoadoutCardState",
            children: lE.free ? pE("loadoutShop:free") : pE("loadoutShop:owned")
          }), (0, DX.jsx)(mX.f, {
            className: "LoadoutCardButton",
            disabled: !uE,
            onClick: DE,
            children: pE("loadoutShop:equip")
          })]
        }), !lE.unlocked && (0, DX.jsxs)(DX.Fragment, {
          children: [(0, DX.jsxs)("span", {
            className: Iu()("LoadoutPrice", {
              LoadoutPriceShort: !uE
            }),
            children: [OE && (0, DX.jsx)(aD, {
              currency: OE,
              className: "LoadoutPriceIcon"
            }), UE.cost]
          }), (0, DX.jsx)(mX.o, {
            className: "LoadoutCardButton",
            disabled: !uE,
            onClick: DE,
            children: pE("loadoutShop:unlock")
          })]
        })]
      })
    }

    function uq(EE) {
      let {
        shopInfo: mE,
        selectedCategoryKey: XE,
        selectCategory: OE,
        buy: pE,
        canAfford: lE,
        currencyAmounts: UE
      } = EE;
      const {
        t: DE
      } = (0, qE.F)(), CE = FD(mE), {
        loadout: IE,
        items: cE
      } = mE[XE], LE = EE => lE(EE, (0, XU.d)(EE, null)), ME = {
        buy: (EE, mE) => {
          LE(mE) && pE(EE, mE)
        },
        affordable: LE,
        currencyAmounts: UE
      };
      return (0, DX.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, DX.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, DX.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, DX.jsx)("h2", {
              children: DE("loadoutShop:title")
            }), (0, DX.jsx)("p", {
              children: DE("loadoutShop:subtitle")
            })]
          }), (0, DX.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: CE.map((EE => {
              var pE, lE;
              const {
                config: DE
              } = EE;
              return (0, DX.jsxs)(uE.Fragment, {
                children: ["perk" === DE.slot && (0, DX.jsx)(pq, {
                  points: DE.points,
                  reached: (null !== (pE = null === UE || void 0 === UE || null === (lE = UE[DE.pointsCurrency]) || void 0 === lE ? void 0 : lE.amount) && void 0 !== pE ? pE : 0) >= DE.points
                }), (0, DX.jsx)(lq, {
                  slot: EE,
                  items: mE[EE.categoryKey].items,
                  selected: EE.categoryKey === XE,
                  onClick: () => {
                    OE(EE.categoryKey)
                  }
                })]
              }, EE.categoryKey)
            }))
          }), (0, DX.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            "data-pad-tab-panel": !0,
            children: ["gun" === (null === IE || void 0 === IE ? void 0 : IE.slot) && (0, DX.jsx)(Dq, {
              items: cE,
              ...ME
            }), "perk" === (null === IE || void 0 === IE ? void 0 : IE.slot) && (0, DX.jsxs)(DX.Fragment, {
              children: [(0, DX.jsx)("p", {
                className: "LoadoutPickerNote",
                children: DE("loadoutShop:tierPicker", {
                  tier: IE.tier,
                  points: IE.points
                })
              }), (0, DX.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: vD(cE, "perk").map((EE => (0, DX.jsx)(mq, {
                  entry: EE,
                  buy: ME.buy,
                  canAfford: LE(EE.item),
                  currency: Oq(UE, EE.item)
                }, EE.key)))
              })]
            })]
          })]
        })
      })
    }

    function Oq(EE, mE) {
      return mE.currency ? null === EE || void 0 === EE ? void 0 : EE[mE.currency] : void 0
    }

    function pq(EE) {
      let {
        points: mE,
        reached: XE
      } = EE;
      const {
        t: uE
      } = (0, qE.F)();
      return (0, DX.jsxs)("div", {
        className: Iu()("LoadoutStep", {
          LoadoutStepReached: XE
        }),
        title: uE("loadoutShop:pointsTooltip", {
          points: mE
        }),
        children: [(0, DX.jsx)(XX.d, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, DX.jsxs)("span", {
          children: [XE && (0, DX.jsx)(XX.d, {
            name: "check"
          }), uE("loadoutShop:points", {
            points: mE
          })]
        })]
      })
    }

    function lq(EE) {
      let {
        slot: mE,
        items: XE,
        selected: uE,
        onClick: OE
      } = EE;
      const {
        t: pE
      } = (0, qE.F)(), {
        config: lE
      } = mE, UE = "gun" === lE.slot ? Uq(vD(XE, "gun")) : Uq(vD(XE, "perk")), DE = "gun" === lE.slot ? pE("loadoutShop:gun") : pE("loadoutShop:tier", {
        tier: lE.tier
      });
      return (0, DX.jsxs)("button", {
        type: "button",
        className: Iu()("LoadoutSlot", {
          LoadoutSlotSelected: uE,
          LoadoutSlotEmpty: !UE
        }),
        "data-pad-tab": !0,
        "data-pad-selected": uE ? "true" : void 0,
        "aria-pressed": uE,
        onClick: OE,
        children: [(0, DX.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === UE || void 0 === UE ? void 0 : UE.meta.kind) && (0, DX.jsx)(lU.e, {
            itemName: UE.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === UE || void 0 === UE ? void 0 : UE.meta.kind) && (0, DX.jsx)(XX.d, {
            name: UE.meta.icon
          }), !UE && (0, DX.jsx)(XX.d, {
            name: "plus"
          })]
        }), (0, DX.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, DX.jsx)("small", {
            children: DE
          }), (0, DX.jsx)("b", {
            children: UE ? UE.key : pE("gun" === lE.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function Uq(EE) {
      var mE;
      return null !== (mE = EE.find((EE => EE.meta.equipped))) && void 0 !== mE ? mE : null
    }

    function Dq(EE) {
      let {
        items: mE,
        buy: XE,
        affordable: uE,
        currencyAmounts: OE
      } = EE;
      const {
        t: pE
      } = (0, qE.F)(), lE = vD(mE, "gun"), UE = Uq(lE), DE = {};
      for (const {
          meta: qE
        }
        of lE) {
        const EE = WD.d.get(`${qE.gun}GunStats`),
          mE = kD(qE.gun, EE);
        mE && (DE[qE.gun] = mE)
      }
      const CE = function(EE) {
          const mE = {},
            XE = {};
          for (const OE of YD) {
            mE[OE] = -1 / 0, XE[OE] = 1 / 0;
            for (const uE in EE) mE[OE] = Math.max(mE[OE], EE[uE][OE]), XE[OE] = Math.min(XE[OE], EE[uE][OE])
          }
          const uE = {};
          for (const OE in EE) {
            uE[OE] = {};
            for (const pE of YD) uE[OE][pE] = Math.max(.06, ZD(pE, EE[OE][pE], mE[pE], XE[pE]))
          }
          return uE
        }(DE),
        IE = UE ? DE[UE.meta.gun] : void 0,
        [cE, LE] = pE("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, DX.jsxs)(DX.Fragment, {
        children: [UE && (0, DX.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [cE, (0, DX.jsx)("b", {
            className: "LoadoutGold",
            children: UE.key
          }), LE]
        }), (0, DX.jsx)("div", {
          className: "LoadoutGunGrid",
          children: lE.map((EE => (0, DX.jsx)(Eq, {
            entry: EE,
            stats: DE[EE.meta.gun],
            bars: CE[EE.meta.gun],
            compared: EE.meta.equipped ? void 0 : IE,
            buy: XE,
            canAfford: uE(EE.item),
            currency: Oq(OE, EE.item)
          }, EE.key)))
        })]
      })
    }
    var qq = XE(2391);
    const Cq = (0, uE.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var Iq = XE(6151),
      cq = XE(38850);

    function Lq(EE, mE, XE) {
      const uE = EE.filter((EE => EE !== mE));
      return uE.splice(XE, 0, mE), uE
    }

    function Mq(EE, mE) {
      return EE.length === mE.length && EE.every(((EE, XE) => EE === mE[XE]))
    }
    var eq = XE(38858);

    function Aq(EE) {
      let {
        count: mE,
        max: XE,
        canReset: OE,
        onReset: pE,
        onDone: lE
      } = EE;
      const {
        t: UE
      } = (0, qE.F)(), [DE, CE] = (0, uE.useState)(!1);
      return (0, uE.useEffect)((() => {
        if (!DE) return;
        const EE = window.setTimeout((() => {
          CE(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(EE)
        }
      }), [DE]), (0, DX.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, DX.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: UE("bedwarsShop:editing")
        }), (0, DX.jsxs)(Lu.e, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: Iu()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: mE >= XE
          }),
          title: UE("bedwarsShop:pinnedCount", {
            pinned: mE,
            max: XE
          }),
          children: [(0, DX.jsx)(XX.d, {
            name: "thumbs-up"
          }), mE, "/", XE]
        }), (0, DX.jsxs)(Lu.e, {
          level: 3,
          surface: "raised",
          interactive: OE,
          as: "button",
          type: "button",
          className: Iu()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: DE
          }),
          disabled: !OE,
          "aria-label": UE("bedwarsShop:resetQuickBuy"),
          title: UE("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            DE ? (CE(!1), pE()) : CE(!0)
          },
          children: [(0, DX.jsx)(XX.d, {
            name: "rotate-left"
          }), DE && UE("bedwarsShop:resetConfirm")]
        }), (0, DX.jsxs)(Lu.e, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: lE,
          children: [(0, DX.jsx)(XX.d, {
            name: "check"
          }), UE("bedwarsShop:done")]
        })]
      })
    }
    var Pq = XE(38865),
      oq = XE(2015);

    function Jq(EE) {
      let {
        item: mE,
        state: XE,
        currency: uE
      } = EE;
      const {
        t: OE
      } = (0, qE.F)();
      if ((0, cq.C)(XE)) {
        var pE;
        const EE = null === (pE = mE.bedwars) || void 0 === pE ? void 0 : pE.tiers,
          uE = void 0 !== EE && EE.owned >= EE.total;
        return (0, DX.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, DX.jsx)(XX.d, {
            name: "done" === XE ? "check" : "xmark"
          }), uE && OE("bedwarsShop:max"), !uE && mE.buyButtonText && (0, DX.jsx)(cU.c, {
            text: mE.buyButtonText
          })]
        })
      }
      return (0, DX.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [uE && (0, DX.jsx)(aD, {
          currency: uE,
          className: "BedwarsTilePriceIcon"
        }), (0, DX.jsx)("b", {
          children: (0, XU.d)(mE, null)
        }), "short" === XE && (0, DX.jsx)(XX.d, {
          name: "lock"
        })]
      })
    }

    function Tq(EE) {
      let {
        paid: mE,
        price: XE
      } = EE;
      return (0, DX.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, DX.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * mE / XE + "%"
          }
        }), (0, DX.jsxs)("b", {
          children: [mE, "/", XE]
        })]
      })
    }

    function yq(EE) {
      var mE;
      let {
        item: XE
      } = EE;
      return (0, DX.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, DX.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [XE.image && (0, DX.jsx)(DU, {
            item: XE
          }), (null !== (mE = XE.amount) && void 0 !== mE ? mE : 0) > 1 && (0, DX.jsx)("b", {
            className: "BedwarsTileAmount",
            children: XE.amount
          })]
        })
      })
    }

    function bq(EE) {
      var mE, XE, OE, pE, lE, UE;
      let {
        itemKey: DE,
        keyCode: CE,
        touch: IE,
        item: cE,
        state: LE,
        currency: ME,
        waiting: eE,
        actions: AE
      } = EE;
      const {
        t: PE
      } = (0, qE.F)(), oE = (0, uE.useRef)(null), JE = (0, uE.useRef)({
        itemKey: DE,
        state: LE,
        actions: AE
      });
      JE.current = {
        itemKey: DE,
        state: LE,
        actions: AE
      };
      const TE = (0, uE.useRef)(null),
        yE = (0, uE.useRef)(0),
        bE = (0, uE.useRef)(0),
        HE = (0, uE.useRef)(null),
        hE = (0, uE.useRef)(!1),
        jE = !0 === (null === (mE = cE.bedwars) || void 0 === mE ? void 0 : mE.stackable),
        zE = null === (XE = cE.bedwars) || void 0 === XE ? void 0 : XE.board,
        QE = () => {
          var EE, mE;
          window.clearTimeout(yE.current), window.clearInterval(bE.current), null === (EE = HE.current) || void 0 === EE || EE.abort(), HE.current = null, TE.current = null, null === (mE = oE.current) || void 0 === mE || mE.classList.remove("BedwarsTileHolding")
        };
      (0, uE.useEffect)((() => QE), []);
      const SE = (0, cq.C)(LE);
      return (0, DX.jsxs)(Lu.e, {
        as: "button",
        level: 3,
        interactive: !SE,
        ref: oE,
        type: "button",
        className: Iu()("BedwarsTile", `BedwarsTile-${LE}`),
        "data-key-code": null !== CE && void 0 !== CE ? CE : void 0,
        "aria-disabled": SE || void 0,
        "data-pad-repeat": null !== (OE = (0, AU.e)(cE)) && void 0 !== OE ? OE : void 0,
        "data-pad-repeat-wait": eE || void 0,
        onPointerDown: EE => {
          if (EE.button > 0 || (0, eU.p)(EE.nativeEvent)) return;
          QE(), hE.current = !1, TE.current = {
            x: EE.clientX,
            y: EE.clientY
          };
          const mE = "mouse" !== EE.pointerType;
          yE.current = window.setTimeout((() => {
            (EE => {
              const mE = oE.current;
              if (!TE.current || !mE) return;
              const XE = jE && "buy" === JE.current.state;
              if ((XE || EE) && (hE.current = !0, EE && JE.current.actions.showTip(JE.current.itemKey, mE), XE && JE.current.actions.attempt(JE.current.itemKey, mE, !1))) {
                mE.classList.add("BedwarsTileHolding");
                const EE = new AbortController;
                window.addEventListener("pointerdown", QE, {
                  capture: !0,
                  signal: EE.signal
                }), window.addEventListener("blur", QE, {
                  signal: EE.signal
                }), document.addEventListener("visibilitychange", QE, {
                  signal: EE.signal
                }), HE.current = EE;
                let XE = 0;
                bE.current = window.setInterval((() => {
                  (++XE > 16 || !JE.current.actions.attempt(JE.current.itemKey, mE, !0)) && QE()
                }), 250)
              }
            })(mE)
          }), 380)
        },
        onPointerMove: EE => {
          const mE = TE.current;
          !mE || hE.current || (0, oq.b)(mE, EE) || window.clearTimeout(yE.current)
        },
        onPointerUp: QE,
        onPointerCancel: QE,
        onPointerLeave: EE => {
          QE(), "mouse" === EE.pointerType && AE.showTip(null, null)
        },
        onPointerEnter: EE => {
          "mouse" === EE.pointerType && oE.current && AE.showTip(DE, oE.current)
        },
        onContextMenu: EE => {
          EE.preventDefault()
        },
        onClick: EE => {
          const mE = hE.current && EE.detail > 0;
          EE.detail > 0 && (hE.current = !1), mE || oE.current && AE.attempt(DE, oE.current, !1)
        },
        children: [(CE || IE || cE.badge) && (0, DX.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [CE && (0, DX.jsx)(np.c, {
            keyCode: CE,
            padHidesKey: !0
          }), IE && (0, DX.jsx)(Lu.e, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: EE => {
              EE.stopPropagation()
            },
            onClick: EE => {
              EE.stopPropagation(), AE.showTip(DE, oE.current)
            },
            children: (0, DX.jsx)(XX.d, {
              name: "circle-info"
            })
          }), cE.badge && (0, DX.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, DX.jsx)(cU.c, {
              text: cE.badge.text
            })
          })]
        }), (null === (pE = cE.bedwars) || void 0 === pE ? void 0 : pE.tiers) && (0, DX.jsx)(Pq.c, {
          owned: cE.bedwars.tiers.owned,
          total: cE.bedwars.tiers.total
        }), (0, DX.jsx)(yq, {
          item: cE
        }), (0, DX.jsxs)("span", {
          className: "BedwarsTileName",
          children: [zE && PE(`bedwarsShop:${zE}`), !zE && (0, DX.jsx)(cU.c, {
            text: null !== (lE = cE.customTitle) && void 0 !== lE ? lE : DE
          })]
        }), zE && (0, DX.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, DX.jsx)(cU.c, {
            text: cE.description
          })
        }), (null === (UE = cE.bedwars) || void 0 === UE ? void 0 : UE.chipIn) && (0, DX.jsx)(Tq, {
          paid: cE.bedwars.chipIn.paid,
          price: cE.bedwars.chipIn.price
        }), (0, DX.jsx)(Jq, {
          item: cE,
          state: LE,
          currency: ME
        })]
      })
    }

    function Hq(EE) {
      EE.animate([{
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

    function hq(EE) {
      var mE, XE;
      let {
        itemKey: uE,
        item: OE,
        className: pE,
        corner: lE,
        extra: UE,
        bar: DE,
        ...qE
      } = EE;
      return (0, DX.jsxs)(Lu.e, {
        as: "button",
        level: 3,
        type: "button",
        className: Iu()("BedwarsTile", "BedwarsEditTile", pE),
        onContextMenu: EE => {
          EE.preventDefault()
        },
        ...qE,
        children: [(0, DX.jsx)("span", {
          className: "BedwarsTileCorner",
          children: lE
        }), UE, (null === (mE = OE.bedwars) || void 0 === mE ? void 0 : mE.tiers) && (0, DX.jsx)(Pq.c, {
          owned: OE.bedwars.tiers.owned,
          total: OE.bedwars.tiers.total
        }), (0, DX.jsx)(yq, {
          item: OE
        }), (0, DX.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, DX.jsx)(cU.c, {
            text: null !== (XE = OE.customTitle) && void 0 !== XE ? XE : uE
          })
        }), DE]
      })
    }

    function jq(EE) {
      let {
        shopInfo: mE,
        categoryKey: XE,
        editable: OE,
        draft: pE,
        setDraft: lE,
        touch: UE,
        tileStateOf: DE,
        currencyOf: CE,
        keyCodes: IE
      } = EE;
      const {
        t: cE
      } = (0, qE.F)(), LE = OE.maxPins, [ME, eE] = (0, uE.useState)(null), AE = null !== ME && pE.includes(ME) ? ME : null, PE = function(EE) {
        const [mE, XE] = (0, uE.useState)(null), OE = (0, uE.useRef)(null), pE = (0, uE.useRef)(null), lE = (0, uE.useRef)(!1), UE = (0, uE.useRef)(EE);
        return UE.current = EE, (0, uE.useEffect)((() => () => {
          var EE;
          null === (EE = pE.current) || void 0 === EE || EE.abort()
        }), []), {
          dragging: mE,
          ghostRef: OE,
          onPointerDown: (EE, mE) => {
            var uE;
            if (lE.current = !1, mE.button > 0 || (0, eU.p)(mE.nativeEvent)) return;
            null === (uE = pE.current) || void 0 === uE || uE.abort();
            const DE = new AbortController;
            pE.current = DE;
            const qE = {
                x: mE.clientX,
                y: mE.clientY
              },
              CE = mE.pointerId;
            let IE = !1;
            window.addEventListener("pointermove", (mE => {
              if (mE.pointerId !== CE || !IE && (0, oq.b)(qE, mE)) return;
              IE || (IE = !0, XE({
                pin: EE,
                x: mE.clientX,
                y: mE.clientY
              }));
              const uE = OE.current;
              uE && (uE.style.left = `${mE.clientX}px`, uE.style.top = `${mE.clientY}px`), UE.current(EE, mE.clientX, mE.clientY)
            }), {
              signal: DE.signal
            });
            const cE = EE => {
              EE.pointerId === CE && (DE.abort(), IE && (lE.current = !0, XE(null)))
            };
            window.addEventListener("pointerup", cE, {
              signal: DE.signal
            }), window.addEventListener("pointercancel", cE, {
              signal: DE.signal
            })
          },
          endsDrag: () => {
            const EE = lE.current;
            return lE.current = !1, EE
          }
        }
      }(((EE, mE, XE) => {
        var uE;
        const OE = null === (uE = document.elementFromPoint(mE, XE)) || void 0 === uE ? void 0 : uE.closest("[data-qb-slot]"),
          UE = OE ? Math.min(Number(OE.dataset.qbSlot), pE.length - 1) : -1; - 1 !== UE && pE[UE] !== EE && lE(Lq(pE, EE, UE))
      })), oE = mE[XE].items;
      if (XE !== OE.categoryKey) return (0, DX.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, cq.O)(oE).map((EE => {
          var mE;
          const XE = oE[EE],
            uE = null === (mE = XE.bedwars) || void 0 === mE ? void 0 : mE.pin,
            OE = void 0 !== uE && pE.includes(uE);
          return (0, DX.jsx)(hq, {
            itemKey: EE,
            item: XE,
            className: Iu()({
              BedwarsEditTilePinned: OE,
              BedwarsEditTileOff: void 0 === uE || !OE && pE.length >= LE
            }),
            "aria-disabled": void 0 === uE || void 0,
            "aria-pressed": OE,
            corner: null,
            bar: (0, DX.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, DX.jsx)(XX.d, {
                name: OE ? "check" : "plus"
              }), cE(OE ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: EE => {
              const mE = void 0 === uE ? null : function(EE, mE, XE) {
                return EE.includes(mE) ? EE.filter((EE => EE !== mE)) : EE.length < XE ? [...EE, mE] : null
              }(pE, uE, LE);
              mE ? lE(mE) : Hq(EE.currentTarget)
            }
          }, EE)
        }))
      });
      const JE = function(EE) {
          const mE = new Map;
          for (const {
              categoryKey: uE,
              tab: OE
            }
            of(0, cq.k)(EE)) {
            if (null === OE || "quickBuy" === OE) continue;
            const pE = EE[uE].items;
            for (const EE in pE) {
              var XE;
              const OE = null === (XE = pE[EE].bedwars) || void 0 === XE ? void 0 : XE.pin;
              void 0 === OE || mE.has(OE) || mE.set(OE, {
                categoryKey: uE,
                itemKey: EE
              })
            }
          }
          return mE
        }(mE),
        TE = pE.flatMap((EE => {
          const XE = JE.get(EE);
          return XE ? [{
            pin: EE,
            ...XE,
            item: mE[XE.categoryKey].items[XE.itemKey]
          }] : []
        })),
        yE = function(EE) {
          return (0, cq.O)(EE).filter((mE => {
            var XE;
            return void 0 === (null === (XE = EE[mE].bedwars) || void 0 === XE ? void 0 : XE.pin)
          }))
        }(oE),
        bE = Math.max(0, LE - TE.length),
        HE = PE.dragging && JE.get(PE.dragging.pin),
        hE = EE => {
          null !== AE && lE(Lq(pE, AE, Math.min(EE, pE.length - 1))), eE(null)
        };
      return (0, DX.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [TE.map(((EE, mE) => {
          var XE, uE;
          let {
            pin: OE,
            itemKey: qE,
            item: LE
          } = EE;
          const ME = UE ? null : null !== (XE = IE[mE]) && void 0 !== XE ? XE : null;
          return (0, DX.jsx)(hq, {
            itemKey: qE,
            item: LE,
            className: Iu()("BedwarsEditTileMovable", `BedwarsTile-${DE(LE)}`, {
              BedwarsEditTileSelected: AE === OE,
              BedwarsEditTileDragging: (null === (uE = PE.dragging) || void 0 === uE ? void 0 : uE.pin) === OE
            }),
            "data-qb-slot": mE,
            "data-pad-key": `quickBuy-${OE}`,
            "aria-pressed": AE === OE,
            corner: (0, DX.jsxs)(DX.Fragment, {
              children: [ME && (0, DX.jsx)(np.c, {
                keyCode: ME,
                padHidesKey: !0
              }), UE && (0, DX.jsx)(XX.d, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, DX.jsx)(Lu.e, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "aria-label": cE("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: EE => {
                EE.stopPropagation()
              },
              onClick: EE => {
                EE.stopPropagation(), eE(null), lE(pE.filter((EE => EE !== OE)))
              },
              children: (0, DX.jsx)(XX.d, {
                name: "xmark"
              })
            }),
            bar: (0, DX.jsx)(Jq, {
              item: LE,
              state: DE(LE),
              currency: CE(LE)
            }),
            onPointerDown: EE => {
              PE.onPointerDown(OE, EE)
            },
            onClick: () => {
              PE.endsDrag() || (null === AE || AE === OE ? eE(AE === OE ? null : OE) : hE(mE))
            }
          }, OE)
        })), yE.map(((EE, mE) => {
          var XE;
          const uE = oE[EE],
            OE = UE ? null : null !== (XE = IE[TE.length + mE]) && void 0 !== XE ? XE : null;
          return (0, DX.jsx)(hq, {
            itemKey: EE,
            item: uE,
            className: Iu()("BedwarsEditTileLocked", `BedwarsTile-${DE(uE)}`),
            "data-qb-slot": TE.length + mE,
            title: cE("bedwarsShop:luckyLocked"),
            corner: (0, DX.jsxs)(DX.Fragment, {
              children: [OE && (0, DX.jsx)(np.c, {
                keyCode: OE,
                padHidesKey: !0
              }), uE.badge && (0, DX.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, DX.jsx)(cU.c, {
                  text: uE.badge.text
                })
              })]
            }),
            extra: (0, DX.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, DX.jsx)(XX.d, {
                name: "lock"
              })
            }),
            bar: (0, DX.jsx)(Jq, {
              item: uE,
              state: DE(uE),
              currency: CE(uE)
            }),
            onClick: EE => {
              null === AE ? Hq(EE.currentTarget) : hE(pE.length - 1)
            }
          }, EE)
        })), Array.from({
          length: bE
        }, ((EE, mE) => (0, DX.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": TE.length + yE.length + mE,
          children: (0, DX.jsx)(XX.d, {
            name: "plus"
          })
        }, mE))), PE.dragging && HE && (0, DX.jsx)("span", {
          ref: PE.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: PE.dragging.x,
            top: PE.dragging.y
          },
          children: (0, DX.jsx)(DU, {
            item: mE[HE.categoryKey].items[HE.itemKey]
          })
        })]
      })
    }
    var zq = XE(2663);
    const Qq = {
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
      Sq = new Map([
        [zq.f, "shield-halved"],
        [zq.g, "gavel"],
        [zq.i, "hammer"]
      ]);

    function iq(EE) {
      let {
        tabs: mE,
        labels: XE,
        named: uE,
        selectedCategoryKey: OE,
        selectCategory: pE,
        traderDot: lE,
        disabled: UE,
        editKey: DE,
        manageLobby: CE
      } = EE;
      const {
        t: IE
      } = (0, qE.F)();
      return (0, DX.jsxs)("nav", {
        className: Iu()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: uE
        }),
        "data-pad-tabs": "2",
        children: [mE.map(((EE, mE) => {
          var DE;
          const {
            categoryKey: qE,
            tab: CE
          } = EE, IE = qE === OE, cE = XE[mE], LE = UE(EE);
          return (0, DX.jsxs)(Lu.e, {
            level: 3,
            surface: "raised",
            interactive: !LE,
            as: "button",
            type: "button",
            className: Iu()("BedwarsShopTab", {
              BedwarsShopTabSelected: IE
            }),
            "aria-label": uE ? void 0 : cE,
            title: uE ? void 0 : cE,
            "aria-pressed": IE,
            disabled: LE,
            "data-pad-tab": !0,
            "data-pad-selected": IE ? "true" : void 0,
            "data-pad-default-focus": IE && (0, AU.i)(qE) || void 0,
            onClick: () => {
              pE(qE)
            },
            children: [(0, DX.jsx)(XX.d, {
              name: null === CE ? null !== (DE = Sq.get(qE)) && void 0 !== DE ? DE : "list" : Qq[CE]
            }), uE && (0, DX.jsx)("span", {
              className: "BedwarsShopTabName",
              children: cE
            }), (0, cq.F)(CE) && !IE && lE && (0, DX.jsx)(CU.b, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, qE)
        })), DE && (0, DX.jsx)(Lu.e, {
          level: 3,
          surface: "raised",
          interactive: !DE.disabled,
          as: "button",
          type: "button",
          className: Iu()("BedwarsShopTab", {
            BedwarsShopTabSelected: DE.editing
          }),
          "aria-label": IE(DE.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: IE(DE.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": DE.editing,
          disabled: DE.disabled,
          onClick: DE.toggle,
          children: (0, DX.jsx)(XX.d, {
            name: DE.editing ? "check" : "pen"
          })
        }), CE && (0, DX.jsx)(Lu.e, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": IE("lobbyManageEntry:manageLobby"),
          title: IE("lobbyManageEntry:manageLobby"),
          onClick: CE,
          "data-pad-destructive": !0,
          children: (0, DX.jsx)(XX.d, {
            name: "users-gear"
          })
        })]
      })
    }

    function sq(EE) {
      var mE;
      const XE = function(EE) {
          var mE;
          const XE = (0, cq.k)(EE).find((EE => {
              let {
                tab: mE
              } = EE;
              return "quickBuy" === mE
            })),
            uE = XE && (null === (mE = EE[XE.categoryKey].bedwars) || void 0 === mE ? void 0 : mE.quickBuy);
          return XE && uE ? {
            categoryKey: XE.categoryKey,
            ...uE
          } : null
        }(EE),
        [OE, pE] = (0, uE.useState)(null),
        lE = (0, uE.useRef)(OE);
      lE.current = OE;
      const UE = null === XE || void 0 === XE ? void 0 : XE.pins,
        DE = (0, uE.useRef)(UE);
      DE.current = UE;
      const [qE, IE] = (0, uE.useState)(null), cE = () => {
        var EE;
        const mE = lE.current;
        if (!mE) return null;
        const XE = null !== (EE = DE.current) && void 0 !== EE ? EE : mE.from;
        return Mq(mE.pins, mE.from) || Mq(mE.pins, XE) ? null : (CE.gameBridge.send("saveBedwarsQuickBuy", {
          pins: mE.pins
        }), XE)
      }, LE = () => {
        const EE = cE();
        EE && IE(EE), pE(null)
      }, ME = null !== XE;
      (0, uE.useEffect)((() => {
        !ME && lE.current && LE()
      }), [ME]), (0, uE.useEffect)((() => () => {
        cE()
      }), []);
      const eE = null !== qE && void 0 !== UE && Mq(UE, qE);
      return qE && !eE && IE(null), {
        editable: XE,
        saving: eE,
        draft: null !== (mE = null === OE || void 0 === OE ? void 0 : OE.pins) && void 0 !== mE ? mE : null,
        setDraft: EE => {
          pE((mE => mE && {
            from: mE.from,
            pins: EE
          }))
        },
        start: () => {
          XE && pE({
            from: XE.pins,
            pins: [...XE.pins]
          })
        },
        finish: LE
      }
    }

    function Rq(EE) {
      let {
        scrollerRef: mE
      } = EE;
      const XE = (0, uE.useRef)(null),
        OE = (0, uE.useRef)(null);
      (0, uE.useEffect)((() => {
        const EE = mE.current,
          uE = XE.current,
          pE = OE.current;
        if (!EE || !uE || !pE) return;
        const lE = () => {
          const mE = EE.clientHeight / Math.max(1, EE.scrollHeight);
          uE.classList.toggle("BedwarsShopScrollbarIdle", EE.scrollHeight - EE.clientHeight <= 1);
          const XE = Math.max(28, Math.round(uE.clientHeight * Math.min(1, mE))),
            OE = Math.max(1, EE.scrollHeight - EE.clientHeight);
          pE.style.height = `${XE}px`, pE.style.transform = `translateY(${Math.round((uE.clientHeight-XE)*EE.scrollTop/OE)}px)`
        };
        lE(), EE.addEventListener("scroll", lE, {
          passive: !0
        });
        const UE = new ResizeObserver(lE);
        return UE.observe(EE), EE.firstElementChild && UE.observe(EE.firstElementChild), () => {
          EE.removeEventListener("scroll", lE), UE.disconnect()
        }
      }), [mE]);
      return (0, DX.jsx)("div", {
        ref: XE,
        className: "BedwarsShopScrollbar",
        onPointerDown: EE => {
          const XE = mE.current,
            uE = OE.current;
          if (!XE || !uE || EE.target !== EE.currentTarget) return;
          const pE = EE.clientY < uE.getBoundingClientRect().top;
          XE.scrollBy({
            top: (pE ? -1 : 1) * XE.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, DX.jsx)(Lu.e, {
          level: 2,
          surface: "control",
          ref: OE,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: EE => {
            const uE = mE.current,
              pE = XE.current,
              lE = OE.current;
            if (!uE || !pE || !lE) return;
            EE.preventDefault(), EE.stopPropagation(), lE.setPointerCapture(EE.pointerId);
            const UE = EE.clientY,
              DE = uE.scrollTop,
              qE = (uE.scrollHeight - uE.clientHeight) / Math.max(1, pE.clientHeight - lE.offsetHeight),
              CE = EE => {
                uE.scrollTop = DE + (EE.clientY - UE) * qE
              },
              IE = () => {
                lE.removeEventListener("pointermove", CE), lE.removeEventListener("pointerup", IE), lE.removeEventListener("pointercancel", IE)
              };
            lE.addEventListener("pointermove", CE), lE.addEventListener("pointerup", IE), lE.addEventListener("pointercancel", IE)
          }
        })
      })
    }
    var Bq = XE(38871),
      fq = XE(4650),
      Kq = XE(38868);

    function gq(EE) {
      let {
        currencyAmounts: mE,
        fx: XE,
        onFxEnd: uE
      } = EE;
      return (0, DX.jsx)("div", {
        className: "BedwarsShopWallet",
        children: mE && Wq(Object.keys(mE)).map((EE => {
          const OE = mE[EE];
          return OE.hidden ? null : (0, DX.jsx)(xq, {
            currency: EE,
            info: OE,
            fx: XE.filter((mE => mE.currency === EE)),
            onFxEnd: uE
          }, EE)
        }))
      })
    }

    function Wq(EE) {
      const mE = EE => {
        const mE = Kq.c.indexOf(EE);
        return -1 === mE ? Kq.c.length : mE
      };
      return [...EE].sort(((EE, XE) => mE(EE) - mE(XE)))
    }

    function xq(EE) {
      var mE;
      let {
        currency: XE,
        info: OE,
        fx: pE,
        onFxEnd: lE
      } = EE;
      const UE = (0, uE.useRef)(null),
        DE = (0, uE.useRef)(null);
      (0, fq.i)(XE, DE);
      const qE = (0, fq.m)(XE, OE.amount),
        CE = null === (mE = pE.findLast((EE => null === EE.amount))) || void 0 === mE ? void 0 : mE.id;
      return (0, uE.useEffect)((() => {
        var EE;
        void 0 !== CE && (null === (EE = UE.current) || void 0 === EE || EE.animate([{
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
      }), [CE]), (0, DX.jsxs)(Lu.e, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: UE,
        className: Iu()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === qE
        }),
        title: XE,
        children: [(0, DX.jsx)(aD, {
          currency: OE,
          className: "BedwarsShopChipIcon",
          iconRef: DE
        }), (0, DX.jsx)("b", {
          children: (0, Bq.b)(qE, 4)
        }), pE.map((EE => (0, DX.jsx)("i", {
          className: null === EE.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            lE(EE.id)
          },
          children: null !== EE.amount && `-${EE.amount}`
        }, EE.id)))]
      })
    }
    const Nq = ".BedwarsShopWallet, .BedwarsQuickBuyEditBar";
    const Fq = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDiv", "EverythingMenuBody"];
    let wq = !1;

    function Gq() {
      return !wq
    }
    const vq = ["upgrades", "luckyUpgrades"],
      nq = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function Vq(EE) {
      var mE, XE, OE;
      const {
        shopInfo: pE,
        selectedCategoryKey: lE,
        selectCategory: UE,
        canAfford: DE,
        currencyAmounts: CE,
        awaitingPurchase: IE,
        message: cE,
        renderCategoryRows: ME,
        manageLobby: eE
      } = EE, {
        t: AE
      } = (0, qE.F)(), {
        isTouchScreen: PE
      } = (0, LE.m)(["isTouchScreen"]), oE = !0 === (null === (mE = (0, eq.f)()) || void 0 === mE ? void 0 : mE.goldDot), JE = (0, uE.useContext)(Cq), TE = (0, wO.q)(cq.g), yE = (0, cq.d)(pE, TE), bE = (0, cq.J)(pE, yE), HE = (0, cq.W)(pE, yE, TE), hE = (0, uE.useRef)(null), jE = (0, uE.useRef)(null), zE = (0, uE.useRef)(null), QE = (0, uE.useRef)(0), [SE, iE] = (0, uE.useState)(null), [sE, RE] = (0, uE.useState)([]), [BE, fE] = (0, uE.useState)([]), KE = sq(pE), gE = KE.draft, WE = (0, cq.k)(pE), xE = (0, uE.useRef)(null), NE = WE.map((EE => {
        var mE;
        let {
          categoryKey: XE,
          tab: uE
        } = EE;
        return AE(null === uE ? null !== (mE = pE[XE].customTitle) && void 0 !== mE ? mE : XE : `bedwarsShop:${uE}`)
      })), FE = [...NE, eE && "manageLobby", KE.editable && "editQuickBuy", gE && "editing"].join(), wE = function(EE, mE) {
        const [XE, OE] = (0, uE.useState)(""), [pE, lE] = (0, uE.useState)("measureIcons"), UE = (0, uE.useRef)(0), [DE, qE] = (0, uE.useState)(""), CE = `${XE}|${mE}`, IE = (0, uE.useRef)(null);
        return (0, uE.useLayoutEffect)((() => {
          const mE = EE.current;
          if (!mE) return;
          const XE = new ResizeObserver((() => {
            var EE, XE;
            const uE = mE.querySelector(Nq);
            OE(`${mE.offsetWidth}:${null!==(EE=null===uE||void 0===uE?void 0:uE.offsetWidth)&&void 0!==EE?EE:0}x${null!==(XE=null===uE||void 0===uE?void 0:uE.offsetHeight)&&void 0!==XE?XE:0}`)
          }));
          return XE.observe(mE), IE.current = XE, () => {
            XE.disconnect(), IE.current = null
          }
        }), [EE]), (0, uE.useLayoutEffect)((() => {
          var mE;
          const XE = IE.current,
            uE = null === (mE = EE.current) || void 0 === mE ? void 0 : mE.querySelector(Nq);
          if (XE && uE) return XE.observe(uE), () => {
            XE.unobserve(uE)
          }
        }), [EE, mE]), (0, uE.useLayoutEffect)((() => {
          lE("measureIcons")
        }), [XE, mE]), (0, uE.useLayoutEffect)((() => {
          const mE = EE.current;
          if (mE && 0 !== mE.offsetWidth)
            if ("measureIcons" === pE) UE.current = mE.offsetHeight, lE("measureNames");
            else if ("measureNames" === pE) {
            qE(CE);
            const EE = mE.querySelector(".BedwarsShopTabs"),
              XE = mE.getBoundingClientRect().right - parseFloat(getComputedStyle(mE).paddingRight),
              uE = mE.scrollWidth > mE.clientWidth + 1 || null !== EE && EE.getBoundingClientRect().right > XE + 1;
            lE(mE.offsetHeight > UE.current || uE ? "icons" : "names")
          }
        }), [pE, XE, EE, CE]), {
          named: "names" === pE || "measureNames" === pE,
          settled: ("names" === pE || "icons" === pE) && DE === CE
        }
      }(xE, FE), GE = function(EE, mE, XE, OE, pE) {
        const [lE, UE] = (0, uE.useState)(""), [DE, qE] = (0, uE.useState)(!1);
        return (0, uE.useLayoutEffect)((() => {
          const mE = EE.current;
          if (!mE) return;
          const XE = new ResizeObserver((() => {
            UE(`${mE.offsetWidth}x${mE.offsetHeight}`)
          }));
          return XE.observe(mE), () => {
            XE.disconnect()
          }
        }), [EE]), (0, uE.useLayoutEffect)((() => {
          qE(!1)
        }), [lE, OE]), (0, uE.useLayoutEffect)((() => {
          const EE = mE.current,
            uE = XE.current;
          !DE && pE && EE && uE && EE.offsetHeight > 0 && uE.offsetHeight > EE.offsetHeight + 1 && qE(!0)
        }), [mE, XE, DE, pE, lE, OE]), DE
      }(hE, jE, zE, `${HE}|${FE}`, wE.settled), vE = null === (XE = WE.find((EE => EE.categoryKey === lE))) || void 0 === XE ? void 0 : XE.tab, nE = (0, cq.B)(null !== vE && void 0 !== vE ? vE : null), VE = pE[lE].items, YE = (0, cq.n)(VE), kE = (0, cq.O)(VE), rE = (0, cq.T)(pE, lE, TE), ZE = EE => DE(EE, (0, XU.d)(EE, null)), dE = EE => EE.currency ? null === CE || void 0 === CE ? void 0 : CE[EE.currency] : void 0, aE = (0, uE.useRef)({
        props: EE,
        items: VE,
        selectedTab: vE
      });
      aE.current = {
        props: EE,
        items: VE,
        selectedTab: vE
      }, (0, uE.useEffect)((() => {
        var EE;
        null === (EE = jE.current) || void 0 === EE || EE.scrollTo({
          top: 0
        }), iE(null)
      }), [lE]), (0, Iq.e)((EE => !PE && nq.includes(EE.code) && !EE.ctrlKey && !EE.altKey && !EE.metaKey && !(0, qq.isTypingInInput)()), (EE => {
        var mE, XE;
        (EE.stopPropagation(), EE.repeat) || (null === (mE = jE.current) || void 0 === mE || null === (XE = mE.querySelector(`.BedwarsTile[data-key-code="${EE.code}"]`)) || void 0 === XE || XE.click())
      }));
      const tE = EE => {
          RE((mE => [...mE, EE]))
        },
        Em = {
          attempt: (EE, mE, XE) => {
            const {
              props: uE,
              items: OE,
              selectedTab: pE
            } = aE.current, lE = OE[EE];
            if (!lE) return !1;
            if (XE && uE.awaitingPurchase) return !0;
            const UE = (0, XU.d)(lE, null),
              DE = (0, cq.R)(lE, uE.canAfford(lE, UE));
            if ("buy" !== DE) return mE.animate([{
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
            }), "short" === DE && lE.currency && tE({
              id: QE.current++,
              currency: lE.currency,
              amount: null
            }), !1;
            uE.buy(EE, lE), mE.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), lE.currency && UE > 0 && tE({
              id: QE.current++,
              currency: lE.currency,
              amount: UE
            });
            const qE = mE.querySelector(".BedwarsTileArtBox");
            if (qE && pE && !vq.includes(pE)) {
              const EE = qE.getBoundingClientRect(),
                mE = {
                  id: QE.current++,
                  item: lE,
                  left: EE.left,
                  top: EE.top,
                  size: EE.width,
                  drop: window.innerHeight - EE.top
                };
              fE((EE => [...EE, mE]))
            }
            return !0
          },
          showTip: (EE, mE) => {
            if (null === EE || null === mE) return void iE(null);
            const XE = mE.getBoundingClientRect();
            iE({
              itemKey: EE,
              left: XE.left + XE.width / 2,
              top: XE.top,
              bottom: XE.bottom
            })
          }
        },
        mm = (EE, mE, XE) => {
          var uE;
          const OE = VE[mE];
          return (0, DX.jsx)(bq, {
            itemKey: mE,
            keyCode: null !== (uE = nq[XE]) && void 0 !== uE ? uE : null,
            touch: PE,
            item: OE,
            state: (0, cq.R)(OE, ZE(OE)),
            currency: dE(OE),
            waiting: IE,
            actions: Em
          }, EE)
        },
        Xm = KE.editable,
        um = Xm && {
          editing: null !== gE,
          disabled: KE.saving,
          toggle: () => {
            null === gE ? KE.start() : KE.finish(), UE(Xm.categoryKey)
          }
        },
        Om = SE ? VE[SE.itemKey] : void 0;
      ! function(EE, mE) {
        const XE = (0, uE.useRef)(EE);
        XE.current = EE, (0, uE.useEffect)((() => {
          const EE = () => {
            wq = XE.current, mE(null)
          };
          return window.addEventListener("pointerdown", EE, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", EE, {
              capture: !0
            }), wq = !1
          }
        }), [mE])
      }(void 0 !== Om, iE);
      const pm = {
        "--bwRows": bE,
        "--bwCols": yE.columns,
        "--bwTileMinW": `${yE.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, DX.jsxs)("div", {
        ref: hE,
        className: Iu()("BedwarsShopHost", {
          BedwarsShopTouch: PE,
          BedwarsShopScrolls: GE,
          BedwarsShopFullTiles: yE.fullTiles
        }),
        style: pm,
        children: [(0, DX.jsxs)(Lu.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: Iu()("BedwarsShop", {
            BedwarsShopEditing: gE
          }),
          children: [(0, DX.jsxs)("header", {
            ref: xE,
            className: "BedwarsShopHead",
            children: [(0, DX.jsx)(iq, {
              tabs: WE,
              labels: NE,
              named: wE.named,
              selectedCategoryKey: lE,
              selectCategory: UE,
              traderDot: oE,
              disabled: EE => {
                let {
                  categoryKey: mE,
                  tab: XE
                } = EE;
                return null !== gE && ! function(EE, mE) {
                  return "quickBuy" === EE || Object.values(mE).some((EE => {
                    var mE;
                    return void 0 !== (null === (mE = EE.bedwars) || void 0 === mE ? void 0 : mE.pin)
                  }))
                }(XE, pE[mE].items)
              },
              editKey: um,
              manageLobby: eE
            }), gE && Xm && um && (0, DX.jsx)(Aq, {
              count: gE.length,
              max: Xm.maxPins,
              canReset: !Mq(gE, Xm.defaults),
              onReset: () => {
                KE.setDraft([...Xm.defaults])
              },
              onDone: um.toggle
            }), !gE && (0, DX.jsx)(gq, {
              currencyAmounts: CE,
              fx: sE,
              onFxEnd: EE => {
                RE((mE => mE.filter((mE => mE.id !== EE))))
              }
            }), (0, DX.jsx)("div", {
              ref: JE,
              className: "BedwarsShopClose"
            })]
          }), (0, DX.jsxs)(Lu.e, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            style: {
              "--bwWellH": HE
            },
            children: [(0, DX.jsx)("div", {
              ref: zE,
              className: "BedwarsShopRuler",
              "aria-hidden": !0
            }), (0, DX.jsx)("div", {
              ref: jE,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              "data-pad-tab-panel": !0,
              onScroll: () => {
                iE(null)
              },
              children: (0, DX.jsxs)("div", {
                className: Iu()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, cq.v)(VE)
                }),
                children: [nE && (0, DX.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: ME()
                }), YE.length > 0 && (0, DX.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": YE.length
                  },
                  children: YE.map(((EE, mE) => {
                    let {
                      stat: XE,
                      itemKey: uE
                    } = EE;
                    return mm(XE, uE, mE)
                  }))
                }), gE && Xm && !nE && (0, DX.jsx)(jq, {
                  shopInfo: pE,
                  categoryKey: lE,
                  editable: Xm,
                  draft: gE,
                  setDraft: KE.setDraft,
                  touch: PE,
                  tileStateOf: EE => (0, cq.R)(EE, ZE(EE)),
                  currencyOf: dE,
                  keyCodes: nq
                }, lE), !gE && !nE && (0, DX.jsx)("div", {
                  className: Iu()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== rE
                  }),
                  style: null === rE ? void 0 : {
                    "--bwGridRows": rE
                  },
                  children: kE.map(((EE, mE) => mm(EE, EE, YE.length + mE)))
                })]
              })
            }), (0, DX.jsx)(Rq, {
              scrollerRef: jE
            })]
          }), cE]
        }), SE && Om && (0, DX.jsxs)(Lu.e, {
          level: 3,
          surface: "page",
          className: Iu()("BedwarsShopTip", {
            BedwarsShopTipBelow: SE.top < 120
          }),
          style: {
            "--bwTipX": `${SE.left}px`,
            top: SE.top < 120 ? SE.bottom : SE.top
          },
          children: [(0, DX.jsx)("b", {
            children: (0, DX.jsx)(cU.c, {
              text: null !== (OE = Om.customTitle) && void 0 !== OE ? OE : SE.itemKey
            })
          }), (0, DX.jsx)(cU.c, {
            text: Om.description
          })]
        }), BE.map((EE => (0, DX.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: EE.left,
            top: EE.top,
            width: EE.size,
            height: EE.size,
            "--bwDrop": `${EE.drop}px`
          },
          onAnimationEnd: () => {
            fE((mE => mE.filter((mE => mE.id !== EE.id))))
          },
          children: EE.item.image && (0, DX.jsx)(DU, {
            item: EE.item
          })
        }, EE.id)))]
      })
    }

    function Yq(EE) {
      let {
        currency: mE,
        info: XE,
        smaller: OE,
        show: pE
      } = EE;
      const lE = (0, uE.useRef)(null);
      (0, fq.i)(mE, lE, pE);
      const UE = (0, fq.m)(mE, XE.amount);
      return (0, DX.jsxs)("div", {
        className: Iu()("ShopCurrencyDiv", {
          SmallText: OE
        }),
        children: [(0, DX.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, DX.jsx)("div", {
            ref: lE,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: XE.iconColour
            },
            children: (0, DX.jsx)(dD, {
              iconName: XE.icon
            })
          }), "\xa0", (0, Bq.b)(UE, 6)]
        }), void 0 !== XE.subtext && XE.subtext.length > 0 && (0, DX.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, DX.jsx)(cU.c, {
            text: XE.subtext
          })
        })]
      })
    }
    class kq {
      constructor(EE) {
        this.info = EE
      }
      static fromShopInfo(EE) {
        const mE = {};
        for (const XE in EE) {
          const uE = !0 === EE[XE].redDot && !0 !== EE[XE].forceRemoveRedDot;
          mE[XE] = {
            redDot: uE,
            items: {}
          };
          for (const OE in EE[XE].items) {
            const uE = EE[XE].items[OE],
              pE = !0 === uE.redDot && !0 !== uE.forceRemoveRedDot;
            mE[XE].items[OE] = {
              redDot: pE
            }
          }
        }
        return new kq(mE)
      }
      anyCategoryHasRedDots() {
        for (const EE in this.info)
          if (this.categoryHasRedDot(EE)) return !0;
        return !1
      }
      doesCategoryExist(EE) {
        return !(0, oE.H)(this.info[EE])
      }
      categoryHasRedDot(EE) {
        return !0 === this.info[EE].redDot
      }
      updateCategoryRedDot(EE, mE) {
        this.info[EE].redDot = mE
      }
      doesItemExist(EE, mE) {
        return this.doesCategoryExist(EE) && !(0, oE.H)(this.info[EE].items[mE])
      }
      itemHasRedDot(EE, mE) {
        return !0 === this.info[EE].items[mE].redDot
      }
      updateItemRedDot(EE, mE, XE) {
        this.info[EE].items[mE].redDot = XE
      }
      shallowCopy() {
        return new kq(this.info)
      }
    }

    function rq(EE, mE) {
      return `${EE}\x1f${mE}`
    }

    function Zq(EE, mE, XE) {
      const uE = kq.fromShopInfo(EE);
      for (const UE in EE) {
        var OE;
        if (XE.doesCategoryExist(UE)) {
          (null === (OE = mE[UE]) || void 0 === OE ? void 0 : OE.redDot) === EE[UE].redDot && uE.updateCategoryRedDot(UE, XE.categoryHasRedDot(UE));
          for (const OE in EE[UE].items) {
            var pE, lE;
            XE.doesItemExist(UE, OE) && ((null === (pE = mE[UE]) || void 0 === pE || null === (lE = pE.items[OE]) || void 0 === lE ? void 0 : lE.redDot) === EE[UE].items[OE].redDot && uE.updateItemRedDot(UE, OE, XE.itemHasRedDot(UE, OE)))
          }
        }
      }
      return uE
    }

    function dq(EE, mE, XE, uE, OE) {
      if (null !== mE && !uE) return mE;
      if (null === XE || !EE[XE] || OE && !uE) {
        const mE = (0, cq.r)(EE);
        return mE.length > 0 ? mE[0] : null
      }
      return XE
    }

    function aq(EE, mE, XE) {
      if ((0, oE.H)(EE) || 0 === Object.keys(EE).length) return {
        shopInfo: {},
        redDotInfo: kq.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: uE,
        autoSelectCategory: OE
      } = function(EE) {
        const mE = JE.siteUsedData[JE.siteUsed].adConfig.showRewardedAds,
          XE = {};
        let uE = null;
        for (const OE in EE) {
          const pE = EE[OE],
            lE = {};
          let UE = !1;
          for (const EE in pE.items) {
            const XE = pE.items[EE];
            (0, XU.m)(XE, mE) && (lE[EE] = XE, UE = !0)
          }
          UE && (XE[OE] = {
            ...pE,
            items: lE
          }, !0 === pE.autoSelectCategory && (uE = OE))
        }
        return {
          shopInfo: XE,
          autoSelectCategory: uE
        }
      }(EE);
      return {
        shopInfo: uE,
        redDotInfo: Zq(uE, mE.shopInfo, mE.redDotInfo),
        selectedCategoryKey: dq(uE, OE, mE.selectedCategoryKey, XE, (0, cq.z)(uE) && !(0, cq.z)(mE.shopInfo))
      }
    }

    function tq(EE, mE, XE, uE, OE) {
      const pE = {},
        lE = (EE, mE, lE, UE) => {
          var DE, qE;
          const CE = rq(EE, mE),
            IE = null !== (DE = XE[CE]) && void 0 !== DE ? DE : XE[mE];
          if (null !== (qE = UE.userInput) && void 0 !== qE && qE.type) switch (UE.userInput.type) {
            case "dropdown": {
              var cE;
              const EE = !IE || !UE.userInput.dropdownOptions.some((EE => (0, XU.g)(EE) === IE)),
                mE = UE.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === lE || void 0 === lE || null === (cE = lE.userInput) || void 0 === cE ? void 0 : cE.type) || JSON.stringify(lE.userInput.dropdownOptions) !== JSON.stringify(UE.userInput.dropdownOptions)),
                XE = UE.userInput,
                uE = !(0, oE.H)(XE.initialValue) && XE.dropdownOptions.some((EE => (0, XU.g)(EE) === XE.initialValue));
              var LE;
              if (EE || mE)
                if (uE) pE[CE] = null !== (LE = UE.userInput.initialValue) && void 0 !== LE ? LE : null;
                else UE.userInput.dropdownOptions.length > 0 ? pE[CE] = (0, XU.g)(UE.userInput.dropdownOptions[0]) : pE[CE] = null;
              else pE[CE] = IE;
              return
            }
            case "text":
            case "number":
              var ME, eE, AE;
              if ((null === lE || void 0 === lE ? void 0 : lE.userInput) !== UE.userInput) pE[CE] = null !== (ME = null !== (eE = UE.userInput.initialValue) && void 0 !== eE ? eE : IE) && void 0 !== ME ? ME : "";
              else pE[CE] = null !== (AE = null !== IE && void 0 !== IE ? IE : UE.userInput.initialValue) && void 0 !== AE ? AE : "";
              return;
            case "color":
              var PE, JE, TE;
              if ((null === lE || void 0 === lE ? void 0 : lE.userInput) !== UE.userInput) pE[CE] = null !== (PE = null !== (JE = UE.userInput.initialValue) && void 0 !== JE ? JE : IE) && void 0 !== PE ? PE : "#000000";
              else pE[CE] = null !== (TE = null !== IE && void 0 !== IE ? IE : UE.userInput.initialValue) && void 0 !== TE ? TE : "#000000";
              return;
            case "player": {
              const EE = (0, XU.j)(uE, OE, UE.userInput);
              return void(IE && EE.includes(IE) ? pE[CE] = IE : pE[CE] = EE.length > 0 ? EE[0] : null)
            }
          }
        };
      for (const DE in EE)
        for (const XE in EE[DE].items) {
          var UE;
          const uE = EE[DE].items[XE];
          lE(DE, XE, null === (UE = mE[DE]) || void 0 === UE ? void 0 : UE.items[XE], uE)
        }
      return pE
    }
    var EC = XE(962);
    const mC = (0, uE.memo)((function(EE) {
      let {
        show: mE
      } = EE;
      const {
        t: XE
      } = (0, qE.F)(), OE = (0, pO.j)("players", pC), pE = (0, pO.j)("players", lC), lE = (0, PU.e)(), [DE, IE] = (0, uE.useState)({
        shopInfo: {},
        userInputsPerItem: {},
        redDotInfo: kq.fromShopInfo({}),
        currencyAmounts: {},
        selectedCategoryKey: null,
        onBoughtInfo: null,
        awaitingPurchase: !1
      }), cE = (0, uE.useRef)(""), LE = (0, uE.useRef)(null), eE = (0, uE.useRef)(0), oE = (0, uE.useRef)(void 0), JE = (0, uE.useRef)(null), TE = (0, uE.useRef)(DE), yE = (0, uE.useRef)(null), bE = (0, uE.useRef)(!1), HE = DE.redDotInfo.anyCategoryHasRedDots(), [hE, jE] = (0, uE.useState)(null), zE = (0, uE.useRef)(!1);
      let QE = !1,
        SE = 0,
        iE = 0;
      if (DE.currencyAmounts) {
        for (const EE in DE.currencyAmounts) {
          var sE;
          const mE = DE.currencyAmounts[EE];
          mE.hidden || (SE++, (null === (sE = mE.subtext) || void 0 === sE ? void 0 : sE.length) > 0 && iE++)
        }
        QE = SE + iE > 4
      }(0, uE.useEffect)((() => {
        xO.n.DI("showShopIconRedDot", HE, !0)
      }), [HE]), (0, uE.useEffect)((() => {
        CE.gameBridge.send("setShopOpen", mE), mE || (clearTimeout(oE.current), IE((EE => EE.awaitingPurchase ? {
          ...EE,
          awaitingPurchase: !1
        } : EE)))
      }), [mE]), (0, uE.useEffect)((() => () => {
        CE.gameBridge.send("setShopOpen", !1), clearTimeout(oE.current)
      }), []), (0, uE.useEffect)((() => {
        var EE;
        TE.current = DE, (0, eq.e)((null !== (EE = yE.current) && void 0 !== EE ? EE : DE).shopInfo, DE.currencyAmounts)
      }), [DE]), (0, uE.useEffect)((() => {
        if (null === hE) return;
        return (0, eU.c)("pointerdown", (EE => {
          const mE = EE.target;
          null !== mE && void 0 !== mE && mE.closest(".ShopItem") || jE(null)
        }))
      }), [hE]);
      const RE = EE => {
          IE((mE => ({
            ...mE,
            ...EE
          })))
        },
        BE = EE => {
          var mE;
          clearTimeout(null === (mE = DE.onBoughtInfo) || void 0 === mE ? void 0 : mE.timeout);
          const XE = setTimeout((() => {
            RE({
              onBoughtInfo: null
            })
          }), JU.d);
          cE.current = EE, RE({
            onBoughtInfo: {
              text: EE,
              timeout: XE,
              categoryKey: LE.current
            }
          })
        },
        fE = EE => {
          const mE = aq(EE, DE, !0);
          return (0 === Object.keys(mE.shopInfo).length || bE.current && !(0, cq.z)(mE.shopInfo)) && ME.f.closePage(PE.o.SHOP), {
            ...mE,
            userInputsPerItem: tq(mE.shopInfo, DE.shopInfo, DE.userInputsPerItem, OE, pE)
          }
        },
        KE = () => {
          var EE;
          return null !== (EE = yE.current) && void 0 !== EE ? EE : DE
        },
        gE = EE => {
          const mE = KE(),
            XE = aq(EE, mE, !1);
          yE.current = XE, xE(), (0, eq.e)(XE.shopInfo, TE.current.currencyAmounts);
          const uE = XE.redDotInfo.anyCategoryHasRedDots();
          uE !== mE.redDotInfo.anyCategoryHasRedDots() && xO.n.DI("showShopIconRedDot", uE, !0)
        },
        WE = () => {
          const EE = yE.current;
          null !== EE && (yE.current = null, IE((mE => {
            const XE = tq(EE.shopInfo, mE.shopInfo, mE.userInputsPerItem, OE, pE);
            return {
              ...mE,
              ...EE,
              userInputsPerItem: XE
            }
          })))
        },
        {
          schedulePremount: xE,
          itemsToDraw: NE
        } = function(EE, mE) {
          const XE = (0, uE.useRef)(null),
            OE = (0, uE.useRef)(null),
            pE = (0, pO.j)("connectedGame", (EE => EE.gameNameWithVariation)),
            lE = (0, uE.useRef)(pE),
            UE = (0, uE.useRef)(0),
            [DE, qE] = (0, uE.useState)(null),
            CE = (0, uE.useRef)(null);
          var IE;
          lE.current !== pE && (lE.current = pE, UE.current++, XE.current = null, null === (IE = CE.current) || void 0 === IE || IE.call(CE), CE.current = null);
          const cE = DE === UE.current;
          return (0, uE.useEffect)((() => () => {
            var EE;
            null === (EE = CE.current) || void 0 === EE || EE.call(CE)
          }), []), (0, uE.useEffect)((() => {
            const mE = OE.current;
            if (EE || null === mE) return;
            (0, uO.g)(mE), document.activeElement instanceof HTMLElement && mE.contains(document.activeElement) && document.activeElement.blur();
            const XE = mE.closest(".ShopItemsWrapper");
            null !== XE && (XE.scrollTop = 0)
          }), [EE]), (0, uE.useLayoutEffect)((() => {
            cE && mE()
          }), [cE]), {
            schedulePremount: () => {
              if (cE || null !== CE.current || !(0, EC.e)()) return;
              const EE = UE.current;
              CE.current = (0, EC.g)((() => {
                qE(EE)
              }))
            },
            itemsToDraw: (mE, pE) => {
              if (null !== XE.current && (!mE || !EE)) return XE.current;
              if (!EE && (!mE || !cE)) return null;
              const lE = (0, uE.cloneElement)(pE(), {
                ref: OE
              });
              return XE.current = lE, lE
            }
          }
        }(mE, WE),
        FE = (EE, mE, XE) => {
          const uE = DE.selectedCategoryKey,
            OE = rq(uE, EE),
            pE = null !== XE && void 0 !== XE ? XE : DE.userInputsPerItem[OE],
            lE = {
              categoryKey: uE,
              itemKey: EE,
              userInput: pE
            };
          if (LE.current = uE, mE.isRewardedAd) {
            if (Date.now() - eE.current < 5e3) return;
            (0, Nu.hb)((() => {
              var XE, uE, pE;
              console.log("bought rewarded ad");
              const UE = yE.current,
                DE = (null !== UE && void 0 !== UE ? UE : TE.current).shopInfo,
                qE = lE.categoryKey ? null === (XE = DE[lE.categoryKey]) || void 0 === XE ? void 0 : XE.items[EE] : null;
              if (!qE || !qE.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (uE = mE.userInput) || void 0 === uE ? void 0 : uE.type) === (null === qE || void 0 === qE || null === (pE = qE.userInput) || void 0 === pE ? void 0 : pE.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: IE,
                userInputsPerItem: cE
              } = TE.current, LE = vE.current;
              lE.userInput = (null === UE ? cE : tq(UE.shopInfo, IE, cE, LE.playerIds, LE.localPlayerId))[OE], CE.gameBridge.send("buyShopItem", lE), mE.onBoughtMessage && BE(mE.onBoughtMessage)
            })), eE.current = Date.now()
          } else {
            CE.gameBridge.send("buyShopItem", lE), RE({
              awaitingPurchase: !0
            }), clearTimeout(oE.current), oE.current = setTimeout((() => {
              JE.current = null, RE({
                awaitingPurchase: !1
              })
            }), 1e3);
            const EE = (0, XU.d)(mE, pE);
            if (JE.current = null, !isNaN(EE) && (0, JU.j)(DE.currencyAmounts, mE.currency)) {
              0 !== EE && (JE.current = {
                currency: mE.currency,
                amountBefore: DE.currencyAmounts[mE.currency].amount
              });
              const XE = {
                ...DE.currencyAmounts
              };
              XE[mE.currency].amount -= EE, RE({
                currencyAmounts: XE
              })
            }
            mE.onBoughtMessage && BE(mE.onBoughtMessage)
          }
        },
        wE = (EE, mE) => {
          if (null === mE || !EE.shopInfo[mE]) return EE;
          let XE = EE.redDotInfo;
          return XE.categoryHasRedDot(mE) && (XE.updateCategoryRedDot(mE, !1), XE = XE.shallowCopy()), {
            ...EE,
            selectedCategoryKey: mE,
            redDotInfo: XE
          }
        },
        GE = EE => {
          WE(), IE((mE => wE(mE, EE)))
        };
      (0, AE.c)(AU.p, (() => {
        WE(), IE((EE => {
          const mE = (0, AU.s)((0, cq.r)(EE.shopInfo), EE.selectedCategoryKey, (mE => (0, AU.l)(EE.shopInfo[mE].items)));
          return mE === EE.selectedCategoryKey ? EE : wE(EE, mE)
        }))
      })), (0, AE.c)("showShopFromServer", (EE => {
        let {
          toggle: XE,
          rp: uE
        } = EE;
        const OE = 0 !== Object.keys(KE().shopInfo).length;
        uE && GE(uE), !OE || XE && mE ? ME.f.closePage(PE.o.SHOP) : ME.f.openPage(PE.o.SHOP)
      })), (0, AE.c)(JU.m, (EE => {
        GE(EE), ME.f.openPage(PE.o.SHOP)
      })), (0, AE.c)("closeShopOnDamaged", (() => {
        mE && ME.f.close()
      })), (0, AE.c)("overShopInfo", (EE => {
        BE(EE)
      })), (0, UE.h)("currencyAmounts", (EE => {
        var mE;
        const XE = JE.current;
        XE && (null === EE || void 0 === EE || null === (mE = EE[XE.currency]) || void 0 === mE ? void 0 : mE.amount) === XE.amountBefore ? RE({
          currencyAmounts: EE
        }) : (JE.current = null, RE({
          currencyAmounts: EE,
          awaitingPurchase: !1
        }))
      })), (0, UE.h)("shopInfo", (EE => {
        mE ? RE({
          ...fE(EE),
          awaitingPurchase: !1
        }) : gE(EE)
      })), (0, uE.useLayoutEffect)((() => {
        mE && (bE.current = (0, cq.z)(KE().shopInfo), WE())
      }), [mE]);
      const vE = (0, uE.useRef)({
        playerIds: OE,
        localPlayerId: pE
      });
      (0, uE.useEffect)((() => {
        vE.current.playerIds === OE && vE.current.localPlayerId === pE || (vE.current = {
          playerIds: OE,
          localPlayerId: pE
        }, mE ? IE((EE => {
          const mE = fE(EE.shopInfo);
          return {
            ...EE,
            ...mE
          }
        })) : gE(KE().shopInfo))
      }), [OE, pE]);
      const nE = DE.selectedCategoryKey,
        VE = (0, hD.i)(),
        YE = (EE, mE) => (0, JU.h)(DE.currencyAmounts, EE, mE),
        kE = (EE, mE) => {
          var XE, uE, OE;
          const pE = rq(nE, EE),
            lE = DE.shopInfo[nE].items[EE],
            UE = VE ? lE : function(EE) {
              var mE, XE, uE, OE, pE;
              const lE = EE.ifHyperRankUnsold;
              if (!lE) return EE;
              return {
                ...EE,
                canBuy: null !== (mE = lE.canBuy) && void 0 !== mE ? mE : EE.canBuy,
                buyButtonText: null !== (XE = lE.buyButtonText) && void 0 !== XE ? XE : EE.buyButtonText,
                customTitle: null !== (uE = lE.customTitle) && void 0 !== uE ? uE : EE.customTitle,
                description: null !== (OE = lE.description) && void 0 !== OE ? OE : EE.description,
                hidden: null !== (pE = lE.hidden) && void 0 !== pE ? pE : EE.hidden
              }
            }(lE);
          if (UE.hidden) return null;
          const qE = DE.userInputsPerItem[pE],
            CE = (0, XU.d)(UE, qE),
            IE = YE(UE, CE),
            cE = UE.enchant,
            LE = cE ? (0, jX.gb)(null !== (XE = UE.customTitle) && void 0 !== XE ? XE : EE, {
              colour: jX.Y[cE.tier]
            }) : null !== (uE = UE.customTitle) && void 0 !== uE ? uE : EE,
            ME = mE => {
              const XE = null !== mE && void 0 !== mE ? mE : qE,
                uE = void 0 !== mE ? (0, XU.d)(UE, mE) : CE;
              YE(UE, uE) && null !== XE && FE(EE, UE, mE);
              let OE = DE.redDotInfo;
              OE.itemHasRedDot(nE, EE) && (OE.updateItemRedDot(nE, EE, !1), OE = OE.shallowCopy()), RE({
                redDotInfo: OE
              })
            };
          return UE.hyperRankOffer && !UE.userInput ? (0, DX.jsx)(LU.e, {
            title: LE,
            buttonText: UE.buyButtonText,
            onClick: () => {
              ME()
            }
          }, pE) : (0, DX.jsxs)(Lu.e, {
            level: 3,
            size: "medium",
            interactive: !UE.userInput && IE,
            className: Iu()("ShopItem", {
              ShopItemNoInput: !UE.userInput,
              ShopItemNoInputCanBuy: !UE.userInput && IE,
              ShopItemNoInputSelected: UE.isSelected,
              ShopItemEnchant: !!cE
            }),
            "data-pad-focusable": !UE.userInput || void 0,
            "data-pad-unavailable": !UE.userInput && !IE || void 0,
            "data-pad-repeat": null !== (OE = (0, AU.e)(UE)) && void 0 !== OE ? OE : void 0,
            "data-pad-repeat-wait": DE.awaitingPurchase || void 0,
            onClick: () => {
              if (cE && zE.current) {
                if (hE !== pE) return void jE(pE);
                jE(null)
              }
              UE.userInput || ME()
            },
            onPointerDown: EE => {
              cE && (zE.current = (0, OU.p)(EE))
            },
            onPointerEnter: EE => {
              cE && !(0, OU.p)(EE) && jE(pE)
            },
            onPointerLeave: EE => {
              cE && !(0, OU.p)(EE) && jE((EE => EE === pE ? null : EE))
            },
            style: {
              zIndex: Object.keys(DE.shopInfo[nE].items).length - mE
            },
            children: [DE.redDotInfo.itemHasRedDot(nE, EE) && (0, DX.jsx)(CU.b, {
              top: "-6px",
              right: "-6px"
            }), UE.badge && (0, DX.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, DX.jsx)("div", {
                className: Iu()("ShopBadgeMain", UE.badge.type),
                children: (0, DX.jsx)(cU.c, {
                  text: UE.badge.text
                })
              })
            }), (0, DX.jsx)("div", {
              className: "ShopItemLeft",
              children: UE.image && (0, DX.jsx)(DU, {
                item: UE,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, DX.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, DX.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, DX.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, DX.jsx)(cU.c, {
                    text: LE
                  })
                }), (0, DX.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, DX.jsx)(cU.c, {
                    text: UE.description
                  })
                })]
              }), UE.userInput && (0, DX.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: EE => {
                  EE.stopPropagation()
                },
                children: [(0, DX.jsx)(uC, {
                  item: UE,
                  currInput: qE,
                  updateInput: mE => {
                    ((EE, mE, XE) => {
                      const uE = rq(EE, mE),
                        OE = {
                          ...DE.userInputsPerItem
                        };
                      OE[uE] = XE, RE({
                        userInputsPerItem: OE
                      })
                    })(nE, EE, mE)
                  },
                  onSubmit: EE => {
                    ME(EE)
                  }
                }), ("dropdown" !== UE.userInput.type || !UE.userInput.autoSubmit) && (0, DX.jsx)(mX.f, {
                  className: "ItemCostButton",
                  disabled: !IE && null !== qE,
                  onClick: () => {
                    ME()
                  },
                  children: (0, DX.jsx)(XC, {
                    item: UE,
                    cost: CE,
                    currencyAmounts: DE.currencyAmounts
                  })
                })]
              })]
            }), !UE.userInput && (0, DX.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, DX.jsx)(XC, {
                item: UE,
                cost: CE,
                currencyAmounts: DE.currencyAmounts
              })
            }), cE && hE === pE && (0, DX.jsxs)(Lu.e, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, DX.jsx)(cU.c, {
                text: LE
              }), (0, DX.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, DX.jsx)(cU.c, {
                  text: (0, uU.b)("", cE.enchantments, cE.enchantmentData)
                })
              })]
            })]
          }, pE)
        },
        rE = function(EE) {
          for (const mE in EE)
            if (EE[mE].smp) return !0;
          return !1
        }(DE.shopInfo),
        ZE = FU(DE.shopInfo, nE),
        dE = function(EE, mE) {
          var XE;
          return !!mE && !(null === (XE = EE[mE]) || void 0 === XE || !XE.loadout)
        }(DE.shopInfo, nE),
        aE = () => {
          (0, oU.e)({
            page: (0, oU.c)(),
            source: "shop"
          })
        },
        tE = (0, cq.z)(DE.shopInfo),
        Em = tE && mE,
        mm = () => {
          var EE;
          return (0, DX.jsxs)(DX.Fragment, {
            children: [(null === (EE = DE.shopInfo[nE]) || void 0 === EE ? void 0 : EE.description) && (0, DX.jsx)(Lu.e, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, DX.jsx)(cU.c, {
                text: DE.shopInfo[nE].description
              })
            }), NE(null === yE.current, (() => {
              var EE;
              return (0, DX.jsx)("div", {
                className: "ShopItems",
                "data-pad-initial-area": !0,
                children: (0, JU.o)(null === (EE = DE.shopInfo[nE]) || void 0 === EE ? void 0 : EE.items).map(((EE, mE) => kE(EE, mE)))
              })
            }))]
          })
        },
        Xm = (0, DX.jsx)("div", {
          className: Iu()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== DE.onBoughtInfo
          }),
          children: (0, DX.jsx)(cU.c, {
            text: cE.current
          })
        });
      return (0, DX.jsxs)(EU.e, {
        className: Iu()("Menu ShopBody", {
          ShopBodyBedwars: Em
        }),
        show: mE,
        children: [Em && DE.shopInfo[nE] && (0, DX.jsx)(Vq, {
          shopInfo: DE.shopInfo,
          selectedCategoryKey: nE,
          selectCategory: GE,
          buy: FE,
          canAfford: YE,
          currencyAmounts: DE.currencyAmounts,
          awaitingPurchase: DE.awaitingPurchase,
          message: Xm,
          renderCategoryRows: mm,
          manageLobby: lE ? aE : null
        }), 0 !== Object.keys(DE.shopInfo).length && !tE && (0, DX.jsxs)(DX.Fragment, {
          children: [(0, DX.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, DX.jsx)(IU.d, {
              items: GD(DE.shopInfo).map((EE => {
                var mE;
                return EE === ND ? {
                  id: EE,
                  title: XE("loadoutShop:title"),
                  redDot: !1
                } : {
                  id: EE,
                  title: XE(null !== (mE = DE.shopInfo[EE].customTitle) && void 0 !== mE ? mE : EE),
                  redDot: DE.redDotInfo.categoryHasRedDot(EE)
                }
              })),
              link: lE ? {
                faIcon: "users-gear",
                title: XE("lobbyManageEntry:manageLobby"),
                onClick: aE
              } : void 0,
              selectedItemId: dE ? ND : nE,
              onClick: EE => {
                EE !== ND ? GE(EE) : dE || GE(FD(DE.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, AU.i)(nE)
            }), (0, DX.jsx)("div", {
              className: "MenuSideBarFooter",
              children: DE.currencyAmounts && Object.keys(DE.currencyAmounts).map((EE => {
                const XE = DE.currencyAmounts[EE];
                return XE.hidden ? null : (0, DX.jsx)(Yq, {
                  currency: EE,
                  info: XE,
                  smaller: QE,
                  show: mE
                }, EE)
              }))
            })]
          }), (0, DX.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            "data-pad-tab-panel": !0,
            children: [rE && (0, DX.jsx)(gD, {
              show: mE,
              shopInfo: DE.shopInfo,
              selectedCategoryKey: nE,
              buy: (EE, mE, XE) => {
                FE(EE, mE, XE)
              },
              canAfford: YE,
              message: DE.onBoughtInfo
            }), dE && mE && (0, DX.jsxs)(DX.Fragment, {
              children: [Xm, (0, DX.jsx)(uq, {
                shopInfo: DE.shopInfo,
                selectedCategoryKey: nE,
                selectCategory: GE,
                buy: FE,
                canAfford: YE,
                currencyAmounts: DE.currencyAmounts
              })]
            }), null === ZE && !dE && (0, DX.jsxs)(DX.Fragment, {
              children: [Xm, (0, DX.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, DX.jsx)("div", {
                  className: "ShopItemsInner",
                  children: mm()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function XC(EE) {
      let {
        item: mE,
        cost: XE,
        currencyAmounts: uE
      } = EE;
      const OE = !isNaN(XE) && 0 !== XE && (0, JU.j)(uE, mE.currency);
      let pE = null;
      return mE.buyButtonText ? pE = mE.buyButtonText : OE ? (pE = XE, mE.sell && (pE = -1 * XE), pE = pE.toString()) : 0 === XE ? pE = "Free" : mE.isRewardedAd && (pE = "Watch ad"), (0, oE.H)(pE) || " " === pE ? null : (0, DX.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [OE && (0, DX.jsx)("div", {
          style: {
            color: uE[mE.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, DX.jsx)(dD, {
            iconName: uE[mE.currency].icon
          })
        }), (0, DX.jsx)("div", {
          className: "BuyItemCost",
          children: (0, DX.jsx)(cU.c, {
            text: pE
          })
        })]
      })
    }

    function uC(EE) {
      let {
        item: mE,
        currInput: XE,
        updateInput: OE,
        onSubmit: pE
      } = EE;
      const {
        t: lE
      } = (0, qE.F)(), UE = (0, uE.useRef)(null);
      if ((0, uE.useEffect)((() => {
          const EE = UE.current;
          EE && EE.value !== XE && document.activeElement !== EE && (EE.value = null !== XE && void 0 !== XE ? XE : "")
        }), [XE]), !mE.userInput) return null;
      let CE = mE.userInput;
      if (DE.featureFlags.sanitizeShopInput && "text" === mE.userInput.type && (CE = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === CE.type || "number" === CE.type) {
        var IE, cE;
        console.assert(void 0 !== XE, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(mE)}`);
        const EE = "text" === CE.type && CE.wordCharsOnly;
        return (0, DX.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, DX.jsx)(OX.e, {
            className: "ShopItemUserInputText",
            placeholderText: lE(CE.placeholderText),
            defaultValue: XE,
            domRef: UE,
            onValueChange: (mE, XE) => {
              !0 === EE && (mE = (0, cm.U)(mE)), UE.current.value = mE, OE(mE)
            },
            onEnter: pE,
            type: CE.type
          }, (null !== (IE = CE.initialValue) && void 0 !== IE ? IE : "") + (null !== (cE = CE.placeholderText) && void 0 !== cE ? cE : ""))
        })
      }
      if ("dropdown" === CE.type) {
        console.assert(void 0 !== XE, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(mE)}`);
        const EE = CE.autoSubmit;
        return (0, DX.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, DX.jsx)(uO.e, {
            revealOnOpen: !0,
            options: CE.dropdownOptions.map((EE => (0, XU.g)(EE))),
            value: XE,
            onChange: mE => {
              let {
                value: XE
              } = mE;
              OE(XE), EE && pE(XE)
            }
          })
        })
      }
      return "player" === CE.type ? (0, DX.jsx)(OC, {
        userInput: CE,
        currInput: XE,
        updateInput: OE
      }) : "color" === CE.type ? (0, DX.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, DX.jsx)("input", {
          type: "color",
          value: XE,
          onChange: EE => {
            OE(EE.target.value)
          }
        })
      }) : null
    }

    function OC(EE) {
      let {
        userInput: mE,
        currInput: XE,
        updateInput: uE
      } = EE;
      const OE = (0, pO.k)("players"),
        pE = (0, pO.k)("hiddenPlayerNames"),
        lE = (0, XU.j)(OE.ids, OE.localId, mE);
      return (0, DX.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, DX.jsx)(uO.e, {
          revealOnOpen: !0,
          options: lE.map((EE => {
            const {
              name: mE
            } = OE.byId[EE];
            return {
              value: EE,
              label: null === mE ? "" : (0, MU.f)(mE, pE)
            }
          })),
          value: XE,
          onChange: EE => {
            let {
              value: mE
            } = EE;
            uE(mE)
          }
        })
      })
    }

    function pC(EE) {
      let {
        ids: mE
      } = EE;
      return mE
    }

    function lC(EE) {
      let {
        localId: mE
      } = EE;
      return mE
    }
    var UC = XE(38879),
      DC = XE(38594);
    const qC = (0, uE.lazy)((() => Promise.resolve().then((() => XE(7255))).then((EE => EE.inGameUiLoaded().then((() => ({
        default: EE.Lobbyleaderboard
      }))))))),
      CC = (0, uE.lazy)((() => Promise.all([XE.e(321), XE.e(319)]).then((() => XE(44117))).then((EE => ({
        default: EE.LobbyManageView
      })))));

    function IC(EE) {
      let {
        show: mE
      } = EE;
      return mE ? (0, DX.jsx)(cC, {}) : null
    }

    function cC() {
      const {
        t: EE
      } = (0, qE.F)(), mE = (0, PU.e)();
      return (0, DX.jsxs)(uE.Suspense, {
        fallback: (0, DX.jsx)("div", {
          className: "LobbyLeaderboardLoading",
          children: (0, DX.jsx)(uX.b, {})
        }),
        children: [mE && (0, DX.jsx)(CC, {
          leaderboard: (0, DX.jsx)(qC, {})
        }), !mE && (0, DX.jsxs)(EX.b, {
          bleed: !0,
          children: [(0, DX.jsx)(DC.d, {
            tabs: [{
              value: "lobby",
              icon: "trophy",
              label: EE("general:lobby")
            }],
            value: "lobby",
            ariaLabel: EE("general:lobby"),
            onChange: () => {}
          }), (0, DX.jsxs)("div", {
            className: "LobbyLeaderboardPage",
            children: [(0, DX.jsx)(UC.d, {}), (0, DX.jsx)(qC, {})]
          })]
        })]
      })
    }
    var LC = XE(1649),
      MC = XE(4449);
    const eC = (0, MC.b)() ? {
      Label: (0, uE.lazy)((() => Promise.all([XE.e(307), XE.e(301), XE.e(305), XE.e(309), XE.e(344), XE.e(345)]).then((() => XE(44092))).then((EE => ({
        default: EE.AchievementsTabLabel
      }))))),
      Shown: (0, uE.lazy)((() => Promise.all([XE.e(307), XE.e(301), XE.e(305), XE.e(309), XE.e(344), XE.e(345)]).then((() => XE(44092))).then((EE => ({
        default: EE.AchievementsTabShown
      })))))
    } : null;
    const AC = eC && {
      Label: function(EE) {
        let {
          nameClassName: mE,
          short: XE
        } = EE;
        const {
          Label: OE
        } = eC;
        return (0, DX.jsx)(uE.Suspense, {
          fallback: null,
          children: (0, DX.jsx)(OE, {
            nameClassName: mE,
            short: XE
          })
        })
      },
      Shown: function(EE) {
        let {
          children: mE
        } = EE;
        const {
          Shown: XE
        } = eC;
        return (0, DX.jsx)(uE.Suspense, {
          fallback: mE,
          children: (0, DX.jsx)(XE, {
            children: mE
          })
        })
      }
    };
    var PC = XE(38608),
      oC = XE(735),
      JC = XE(4495),
      TC = XE(4487),
      yC = XE(5632),
      bC = XE(4206),
      HC = XE(7216),
      hC = XE(1194),
      jC = XE(38883);
    const zC = {
      radius: 50,
      min: 36,
      max: 70
    };

    function QC() {
      const {
        userContext: EE
      } = (0, pE.d)(), mE = (0, uE.useRef)(null), XE = (0, yC.f)("pauseMenu"), OE = (0, hC.f)("(max-aspect-ratio: 2/3)"), [lE, UE] = (0, uE.useState)(!1), DE = (0, HC.c)(), qE = (0, uE.useMemo)((() => {
        var mE;
        return {
          name: EE === lm.NULL_USER_CONTEXT ? "" : EE.getPlayerName(),
          ranks: EE.getPlayerRanks(),
          nameColour: null !== (mE = EE.getPlayerCosmetics().nameColour) && void 0 !== mE ? mE : oC.e
        }
      }), [EE]), CE = EE.getPlayerCosmetics(), IE = JSON.stringify(CE);
      (0, uE.useEffect)((() => {
        var EE;
        null !== (EE = mE.current) && void 0 !== EE && EE.isReady() && mE.current.setAllCosmetics(CE)
      }), [IE]);
      const cE = (0, DX.jsx)("div", {
        className: "PauseMenuCharacterFallback",
        children: (0, DX.jsx)(bC.e, {
          cosmetics: CE
        })
      });
      if (XE || lE) return (0, DX.jsx)("div", {
        className: "PauseMenuCharacter",
        children: cE
      });
      const LE = OE ? void 0 : zC;
      return DE ? (0, DX.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, DX.jsx)(TC.b, {
          ref: mE,
          owner: "pauseMenu",
          nametag: qE,
          zoom: LE,
          loadingOutfit: CE,
          still: !(0, jC.A)(CE),
          onReady: () => {
            mE.current.setAllCosmetics(CE)
          },
          onSetupFailed: () => {
            UE(!0)
          }
        })
      }) : (0, DX.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, DX.jsx)(Gl.d, {
          zoom: LE,
          outfit: (0, JC.v)(CE, void 0)
        })
      })
    }
    var SC = XE(1406),
      iC = XE(4019),
      sC = XE(1421);

    function RC() {
      const {
        t: EE
      } = (0, qE.F)();
      return (0, JE.isDiscordClient)() ? (0, DX.jsx)(mX.P, {
        onClick: () => {
          (0, Nu.s)()
        },
        children: (0, DX.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, DX.jsx)(XX.d, {
            name: "right-from-bracket"
          }), EE("settingsMenu:exitGame")]
        })
      }) : null
    }

    function BC() {
      const {
        t: EE
      } = (0, qE.F)(), {
        userContext: mE,
        isUserContextUpdating: XE
      } = (0, pE.d)(), uE = (0, yX.i)({
        enabled: !XE && !mE.isLoggedIn()
      });
      return null === uE || 0 === uE.length ? null : (0, DX.jsx)(mX.f, {
        padKey: "pauseMenu-login",
        touchPressOn: "pointerup",
        onClick: () => {
          ME.f.openAccountSettings()
        },
        children: (0, DX.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, DX.jsx)(XX.d, {
            name: "triangle-exclamation"
          }), EE("auth:login")]
        })
      })
    }

    function fC() {
      const {
        t: EE
      } = (0, qE.F)(), {
        userContext: mE,
        isUserContextUpdating: XE
      } = (0, pE.d)();
      if ((0, TX.i)(), XE) return null;
      const {
        onPointerDownCapture: uE,
        onClick: OE
      } = (0, TX.e)(mE, {
        holdsPress: !1
      });
      return (0, DX.jsx)(mX.f, {
        padKey: "pauseMenu-profile",
        onPointerDown: uE,
        touchPressOn: "pointerup",
        onClick: OE,
        children: (0, DX.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, DX.jsx)(XX.d, {
            name: "user"
          }), (0, DX.jsx)("span", {
            className: "PauseMenuIconName",
            children: EE("general:profile")
          })]
        })
      })
    }

    function KC() {
      const {
        userContext: EE
      } = (0, pE.d)(), mE = EE.getPlayerCosmetics().profileEffect, XE = mE ? iC.h[mE] : void 0;
      return (0, DX.jsxs)("div", {
        className: "PauseMenuHubBackdrop",
        "aria-hidden": "true",
        children: [XE && (0, DX.jsx)(XE, {
          simple: !0
        }), (0, sC.d)().motion && (0, DX.jsx)(SC.d, {
          className: "PauseMenuHubSnowfall"
        })]
      })
    }
    var gC = XE(4282),
      WC = XE(38896);

    function xC(EE) {
      let {
        canInvite: mE
      } = EE;
      const {
        t: XE
      } = (0, qE.F)(), {
        shownLobbyName: uE
      } = (0, pO.k)("connectedGame"), OE = (0, WC.b)();
      return (0, DX.jsxs)("div", {
        className: "PauseMenuHeaderRow",
        children: [(0, DX.jsx)(NC, {
          gameTitle: OE,
          lobbyName: uE
        }), mE && (0, DX.jsxs)(mX.V, {
          className: "PauseMenuHeaderInvite",
          showPress: !0,
          touchPressOn: "pointerup",
          padKey: "pauseMenu-invite",
          onClick: gC.i,
          children: [(0, DX.jsx)(XX.d, {
            name: "user-plus"
          }), XE("general:invite")]
        })]
      })
    }

    function NC(EE) {
      let {
        gameTitle: mE,
        lobbyName: XE
      } = EE;
      const OE = (0, uE.useRef)(null),
        [pE, lE] = (0, uE.useState)("closed"),
        [UE, DE] = (0, uE.useState)(!1);
      (0, uE.useLayoutEffect)((() => {
        const EE = OE.current,
          mE = new ResizeObserver((() => {
            const mE = Array.from(EE.children).some((EE => EE.scrollWidth > EE.clientWidth));
            DE(mE), mE || lE("closed")
          }));
        return mE.observe(EE), () => {
          mE.disconnect()
        }
      }), [mE, XE]);
      const qE = "closed" !== pE && UE;
      return (0, DX.jsxs)("div", {
        className: Iu()("PauseMenuGameNames", {
          Expandable: UE
        }),
        ...UE ? (0, mX.db)() : {},
        "aria-expanded": UE ? "open" === pE : void 0,
        onClick: UE ? () => {
          lE("open" === pE ? "closing" : "open")
        } : void 0,
        children: [(0, DX.jsxs)("div", {
          ref: OE,
          className: "PauseMenuHeaderSubtitle",
          "aria-hidden": "open" === pE || void 0,
          children: [(0, DX.jsxs)("div", {
            className: "PauseMenuHeaderGame",
            children: [null === mE && (0, DX.jsx)(uX.b, {}), mE]
          }), XE && (0, DX.jsxs)(DX.Fragment, {
            children: [(0, DX.jsx)("div", {
              className: "PauseMenuHeaderSpacer"
            }), (0, DX.jsx)("div", {
              className: "PauseMenuHeaderLobby",
              children: XE
            })]
          })]
        }), qE && (0, DX.jsxs)("div", {
          className: Iu()("PauseMenuGameNamesFull", {
            Closing: "closing" === pE
          }),
          onAnimationEnd: () => {
            "closing" === pE && lE("closed")
          },
          children: [(0, DX.jsxs)("div", {
            children: [null === mE && (0, DX.jsx)(uX.b, {}), mE]
          }), XE && (0, DX.jsx)("div", {
            className: "PauseMenuGameNamesFullLobby",
            children: XE
          })]
        })]
      })
    }

    function FC() {
      return (0, DX.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }

    function wC() {
      const EE = (0, aX.E)(),
        {
          view: mE
        } = (0, yO.x)();
      return {
        shown: (0, yO.r)(mE),
        badge: null !== EE && void 0 !== EE ? EE : "ready" === (null === mE || void 0 === mE ? void 0 : mE.kind) ? "dot" : null
      }
    }

    function GC(EE) {
      let {
        badge: mE
      } = EE;
      return (0, DX.jsxs)(DX.Fragment, {
        children: ["new" === mE && (0, DX.jsx)(FC, {}), "dot" === mE && (0, DX.jsx)("span", {
          className: "StoreMenuDot"
        })]
      })
    }
    var vC = XE(4232),
      nC = XE(4292),
      VC = XE(4506),
      YC = XE(7681);

    function kC(EE) {
      let {
        icon: mE,
        name: XE,
        shortName: uE = XE,
        padKey: OE,
        className: pE,
        analyticsClick: lE,
        onClick: UE,
        badges: DE,
        children: qE
      } = EE;
      return (0, DX.jsx)(mX.V, {
        className: Iu()("PauseMenuIconButton", pE),
        title: XE,
        analyticsClick: lE,
        showPress: !0,
        touchPressOn: "pointerup",
        padKey: OE,
        onClick: UE,
        children: (0, DX.jsxs)("span", {
          className: "PauseMenuIconFace",
          children: [(0, DX.jsx)(XX.d, {
            name: mE
          }), uE && (0, DX.jsx)("span", {
            className: "PauseMenuIconName",
            children: (0, DX.jsx)("span", {
              children: uE
            })
          }), qE, DE && (0, DX.jsx)("span", {
            className: "PauseMenuIconBadges",
            children: DE
          })]
        })
      })
    }

    function rC(EE) {
      let {
        labelled: mE,
        open: XE,
        children: OE
      } = EE;
      const pE = (0, uE.useRef)(null);
      return (0, uE.useLayoutEffect)((() => {
        if (mE || !XE) return;
        const EE = pE.current;
        let uE = 1;
        const OE = new ResizeObserver((() => {
            const mE = EE.querySelectorAll(".PauseMenuIconButton");
            if (0 === mE.length || 0 === EE.clientWidth) return;
            const XE = getComputedStyle(mE[0]),
              OE = parseFloat(XE.fontSize),
              pE = parseFloat(XE.paddingLeft) + parseFloat(XE.paddingRight),
              lE = parseFloat(getComputedStyle(mE[0].querySelector(".PauseMenuIconFace")).columnGap),
              UE = [];
            for (const EE of mE) {
              const mE = EE.querySelector(".PauseMenuIconName");
              if (!mE) continue;
              const XE = EE.querySelector(".PauseMenuIconFace").firstElementChild.getBoundingClientRect().width;
              UE.push({
                box: mE,
                width: mE.firstElementChild.getBoundingClientRect().width / uE,
                room: EE.clientWidth - pE - XE - lE - 1
              })
            }
            let DE = Math.max(Math.min(1, YC.d.minText / OE), Math.min(1, ...UE.map((EE => EE.room / EE.width))));
            const qE = (0, VC.c)() ? 1 : 4 / 3,
              CE = UE.every((EE => EE.room / EE.width * qE >= DE));
            EE.dataset.iconWords = CE ? "shown" : "none", CE || (DE = 1), Math.abs(DE - uE) > .001 && (uE = DE, EE.style.setProperty("--pauseMenuIconWordScale", String(uE)));
            for (const EE of UE) {
              const mE = EE.width * uE - EE.room,
                XE = CE && mE > .5;
              EE.box.toggleAttribute("data-scrolls", XE), XE && EE.box.style.setProperty("--pauseMenuIconWordShift", `${mE}px`)
            }
          })),
          lE = () => {
            OE.disconnect(), OE.observe(EE);
            for (const mE of EE.querySelectorAll(".PauseMenuIconFace > :first-child")) OE.observe(mE)
          };
        lE();
        const UE = new MutationObserver(lE);
        return UE.observe(EE, {
          childList: !0,
          characterData: !0,
          subtree: !0
        }), document.fonts.addEventListener("loadingdone", lE), () => {
          OE.disconnect(), UE.disconnect(), document.fonts.removeEventListener("loadingdone", lE), delete EE.dataset.iconWords, EE.style.removeProperty("--pauseMenuIconWordScale")
        }
      }), [mE, XE]), (0, DX.jsx)("div", {
        ref: pE,
        className: Iu()("PauseMenuIconRow", {
          PauseMenuIconRowLabelled: mE
        }),
        children: OE
      })
    }

    function ZC(EE) {
      let {
        action: mE
      } = EE;
      const {
        isTouchScreen: XE
      } = (0, LE.m)(["isTouchScreen"]), uE = (0, HE.w)();
      return XE && !uE ? null : (0, DX.jsx)(np.c, {
        className: "PauseMenuKey",
        noaAction: mE,
        padHidesKey: !0
      })
    }

    function dC(EE) {
      let {
        page: mE,
        icon: XE,
        Button: uE = mX.f,
        className: OE,
        title: pE,
        analyticsClick: lE,
        padDefaultFocus: UE,
        children: DE
      } = EE;
      return (0, DX.jsx)(uE, {
        className: OE,
        title: pE,
        analyticsClick: lE,
        padDefaultFocus: UE,
        padKey: `pauseMenu-${mE}`,
        touchPressOn: "pointerup",
        onClick: () => {
          ME.f.openPage(mE)
        },
        children: (0, DX.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, DX.jsx)(XX.d, {
            name: XE
          }), DE]
        })
      })
    }

    function aC(EE) {
      let {
        page: mE,
        labelled: XE = !1,
        ...uE
      } = EE;
      return XE ? (0, DX.jsxs)(dC, {
        page: mE,
        icon: uE.icon,
        className: uE.className,
        title: uE.name,
        analyticsClick: uE.analyticsClick,
        children: [uE.name && (0, DX.jsx)("span", {
          className: "PauseMenuIconName",
          children: uE.name
        }), uE.children, uE.badges]
      }) : (0, DX.jsx)(kC, {
        ...uE,
        padKey: `pauseMenu-${mE}`,
        onClick: () => {
          ME.f.openPage(mE)
        }
      })
    }

    function tC() {
      const {
        t: EE
      } = (0, qE.F)(), mE = wC();
      return mE.shown ? (0, DX.jsxs)(dC, {
        page: PE.o.COSMETIC_SHOP,
        icon: "store",
        Button: mX.H,
        children: [EE("store:title"), (0, DX.jsx)(GC, {
          badge: mE.badge
        })]
      }) : null
    }

    function EI(EE) {
      let {
        inGame: mE
      } = EE;
      const {
        t: XE
      } = (0, qE.F)();
      return (0, kl.i)() ? (0, DX.jsx)(aC, {
        page: PE.o.SEASON_PASS,
        icon: "ticket-perforated",
        name: XE("seasonPass:title"),
        shortName: XE("seasonPass:titleShort"),
        className: Iu()({
          PauseMenuChristmasButton: !mE && (0, sC.d)().theme
        }),
        labelled: !mE
      }) : null
    }

    function mI() {
      const EE = (0, vC.o)().length > 0;
      return (0, DX.jsx)(xC, {
        canInvite: EE
      })
    }

    function XI(EE) {
      let {
        inGame: mE,
        keyBadge: XE
      } = EE;
      const {
        t: uE
      } = (0, qE.F)(), OE = !!(0, UE.l)("canCustomiseChar");
      return mE && !OE ? null : (0, DX.jsxs)(dC, {
        page: PE.o.CUSTOMISATION,
        icon: "shirt",
        children: [uE("general:customize"), XE && (0, DX.jsx)(ZC, {
          action: "OpenCharacterCustomization"
        })]
      })
    }

    function uI() {
      const {
        t: EE
      } = (0, qE.F)();
      return (0, nC.e)() ? (0, DX.jsx)(kC, {
        icon: vC.i.icon,
        name: EE("general:lobby"),
        padKey: `pauseMenu-${PE.o.LOBBY_LEADERBOARD}`,
        onClick: vC.i.open
      }) : null
    }

    function OI() {
      const {
        t: EE
      } = (0, qE.F)(), mE = (0, vC.p)();
      return null === mE ? null : (0, DX.jsx)(kC, {
        icon: vC.j.icon,
        name: EE("general:tasksAndLeaderboards"),
        shortName: EE("tasks" === mE ? "general:tasks" : "general:leaderboardShort"),
        padKey: "pauseMenu-tasks",
        onClick: vC.j.open
      })
    }

    function pI() {
      const {
        t: EE
      } = (0, qE.F)(), mE = (0, vC.n)();
      return mE ? (0, DX.jsx)(kC, {
        icon: mE.icon,
        name: EE("general:codeEditor"),
        padKey: "pauseMenu-codeEditor",
        onClick: mE.open
      }) : null
    }
    var lI = XE(4537),
      UI = XE(38901);

    function DI(EE) {
      let {
        show: mE,
        open: XE
      } = EE;
      const {
        t: uE
      } = (0, qE.F)(), {
        gameState: OE
      } = (0, LE.m)(["gameState"]), pE = "inGame" === OE, lE = AC && (0, DX.jsx)(aC, {
        page: PE.D,
        icon: "trophy",
        labelled: !pE,
        children: (0, DX.jsx)(AC.Label, {
          nameClassName: "PauseMenuIconName",
          short: pE
        })
      }), UE = XE && lE && AC && (0, DX.jsx)(AC.Shown, {
        children: lE
      });
      return (0, DX.jsxs)("div", {
        className: Iu()("PauseMenuScroll", {
          PauseMenuHub: !pE
        }),
        style: mE ? void 0 : {
          display: "none"
        },
        children: [!pE && (0, DX.jsx)(KC, {}), (0, DX.jsxs)("div", {
          className: "PauseMenu",
          children: [(0, DX.jsxs)("div", {
            className: "PauseMenuMain",
            children: [(0, DX.jsxs)("div", {
              className: "PauseMenuHeader",
              children: [(0, DX.jsxs)("div", {
                className: "PauseMenuHeaderLogo",
                children: [(0, DX.jsx)(uX.b, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), pE && XE && (0, DX.jsx)(mI, {})]
            }), pE && (0, DX.jsx)(mX.o, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: () => {
                ME.f.close(), (0, LC.p)(LC.c)
              },
              children: (0, DX.jsxs)("span", {
                className: "PauseMenuButtonLabel",
                children: [(0, DX.jsx)(XX.d, {
                  name: "play"
                }), uE("general:resume")]
              })
            }), XE && (0, DX.jsx)(tC, {}), (0, DX.jsxs)(dC, {
              page: PE.o.SETTINGS,
              icon: "gear",
              className: "PauseMenuSettings",
              padDefaultFocus: !pE,
              children: [uE("general:settings"), XE && (0, DX.jsx)(ZC, {
                action: "OpenSettingsPage"
              })]
            }), pE && (0, DX.jsx)(PC.b, {
              className: "PauseMenuLeave",
              labelClassName: "PauseMenuButtonLabel"
            }), !pE && (0, DX.jsx)(BC, {}), !pE && (0, DX.jsx)(RC, {}), (0, DX.jsxs)(rC, {
              labelled: !pE,
              open: XE,
              children: [!pE && UE, pE && DE.featureFlags.useSocialFeatures && (0, DX.jsx)(aC, {
                page: PE.o.SOCIAL,
                icon: "user-group",
                name: uE("socialBar:social"),
                analyticsClick: {
                  id: "social.open_menu",
                  value: "menu_tab"
                },
                badges: XE && (0, DX.jsx)(lI.d, {})
              }), XE && (0, DX.jsx)(EI, {
                inGame: pE
              }), pE && UE, !pE && (0, DX.jsx)(fC, {}), (0, DX.jsx)(uI, {}), pE && (0, DX.jsx)(OI, {}), pE && (0, DX.jsx)(pI, {})]
            })]
          }), (0, DX.jsxs)("div", {
            className: "PauseMenuPlayer",
            children: [mE && (0, DX.jsx)(QC, {}), (0, DX.jsx)(XI, {
              inGame: pE,
              keyBadge: XE
            })]
          })]
        })]
      })
    }
    const qI = (0, uE.memo)((function(EE) {
      let {
        open: mE,
        show: XE
      } = EE;
      return (0, UI.d)(mE, {
        idleOnly: !0
      }) ? (0, DX.jsx)(DI, {
        show: XE,
        open: mE
      }) : null
    }));
    XE(4685);
    var CI = XE(4989),
      II = XE(2091),
      cI = XE(4157),
      LI = XE(4711),
      MI = XE(1993),
      eI = XE(4879),
      AI = XE(4714),
      PI = XE(5046),
      oI = XE(3306),
      JI = XE(5251),
      TI = XE(3298),
      yI = XE(3107),
      bI = XE(7272),
      HI = XE(4735);
    const hI = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];

    function jI(EE, mE) {
      const [OE] = (0, uE.useState)(yI.j), [pE, lE] = (0, uE.useState)(!1);
      OE && mE && !pE && lE(!0),
        function(EE) {
          const mE = (0, HE.w)(),
            OE = EE && !mE;
          (0, uE.useEffect)((() => {
            if (!OE) return;
            let EE = null,
              mE = null,
              uE = null;
            const pE = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, HI.getBillingClient)().purchaseUnderWay,
              lE = () => {
                var XE;
                null === (XE = uE) || void 0 === XE || XE(), uE = null, null !== EE && (clearTimeout(EE), EE = null), null !== mE && (clearTimeout(mE), mE = null)
              },
              UE = () => {
                (0, bI.j)(!1), (0, bI.i)(!1), lE(), EE = setTimeout((() => {
                  EE = null, uE = (0, EC.g)((() => {
                    uE = null, pE() ? UE() : ((0, bI.j)(!0), mE = setTimeout((() => {
                      mE = null, uE = (0, EC.g)((() => {
                        uE = null, pE() ? UE() : (0, bI.i)(!0)
                      }))
                    }), 3e3), Promise.resolve().then((() => XE(7255))).then((EE => {
                      EE.startBackgroundGameSetup()
                    }), (EE => {
                      console.warn("Background game setup: its chunk failed to load", EE)
                    })))
                  }))
                }), 2e3)
              };
            for (const XE of hI) window.addEventListener(XE, UE, {
              capture: !0,
              passive: !0
            });
            return UE(), () => {
              for (const EE of hI) window.removeEventListener(EE, UE, {
                capture: !0
              });
              lE(), (0, bI.j)(!1), (0, bI.i)(!1)
            }
          }), [OE])
        }(OE && pE && EE)
    }
    var zI = XE(3229),
      QI = XE(5236),
      SI = XE(5257),
      iI = XE(5216),
      sI = XE(2101),
      RI = XE(6594),
      BI = XE(6101),
      fI = XE(5621);

    function KI(EE) {
      let {
        wearer: mE
      } = EE;
      return (0, DX.jsx)(fI.e, {
        className: "HyperRankShowcase",
        wearer: mE,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var gI = XE(5191),
      WI = XE(3233);
    const xI = XE.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function NI() {
      (0, WI.m)(xI, {
        lowPriority: !1
      })
    }

    function FI() {
      const {
        t: EE
      } = (0, qE.F)(), [mE, XE] = (0, uE.useState)("starting"), OE = (0, uE.useRef)(null), pE = (0, Fu.c)(), lE = (0, uE.useRef)(null), UE = (0, uE.useCallback)((() => {
        const EE = OE.current;
        null !== EE.error && EE.load();
        const mE = EE.play();
        lE.current = mE, mE.catch((EE => {
          (0, RI.b)("Failed to play Super Rank video", EE), pE.current && lE.current === mE && XE("failed")
        }))
      }), [pE]);
      return (0, uE.useEffect)((() => {
        const EE = OE.current;
        let mE;

        function XE() {
          clearTimeout(mE), mE = setTimeout(UE, 3e3)
        }
        return UE(), EE.addEventListener("ended", XE), () => {
          clearTimeout(mE), EE.removeEventListener("ended", XE)
        }
      }), [UE]), (0, DX.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, DX.jsx)("video", {
          ref: OE,
          src: `${pm.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: xI,
          muted: !0,
          playsInline: !0,
          controls: "playing" === mE,
          onPlaying: () => {
            XE("playing")
          },
          onError: () => {
            XE("failed")
          }
        }), ("failed" === mE || "loading" === mE) && (0, DX.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, DX.jsx)(mX.f, {
            ariaLabel: EE("general:play"),
            loading: "loading" === mE,
            onClick: () => {
              XE("loading"), UE()
            },
            touchPressOn: "pointerup",
            children: (0, DX.jsx)(XX.d, {
              name: "play"
            })
          })
        })]
      })
    }

    function wI(EE) {
      let {
        tierId: mE,
        wearer: XE,
        onBack: uE,
        cta: OE,
        recipient: pE,
        afterCta: lE
      } = EE;
      const {
        t: UE
      } = (0, qE.F)(), DE = "hyper" === (0, QX.l)(mE).look;
      return (0, DX.jsxs)("div", {
        className: Iu()("StoreSuperRankDetail", {
          StoreHyperRankDetail: DE
        }),
        children: [(0, DX.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, DX.jsx)(mX.d, {
            className: "StoreDetailBackButton",
            onClick: uE,
            padBack: !0,
            showPress: !0,
            children: UE("general:back")
          }), (0, DX.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, DX.jsx)(QX.e, {
              tierId: mE
            })
          }), pE]
        }), (0, DX.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [DE && (0, DX.jsx)(KI, {
            wearer: XE
          }), !DE && (0, DX.jsx)(FI, {}), (0, DX.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [DE && (0, DX.jsx)(gI.d, {}), !DE && (0, DX.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, DX.jsx)(BI.d, {
                tierId: mE
              })
            }), (0, DX.jsxs)("div", {
              className: "StoreTileActions",
              children: [OE, lE]
            })]
          })]
        })]
      })
    }
    const GI = (0, uE.createContext)(!1);
    var vI = XE(5011);

    function nI() {
      const {
        t: EE
      } = (0, qE.F)();
      return (0, DX.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, DX.jsxs)("li", {
          children: [(0, DX.jsx)(XX.d, {
            name: "check"
          }), (0, DX.jsx)(iI.g, {
            text: EE("store:colourfulNames")
          })]
        }), (0, DX.jsxs)("li", {
          children: [(0, DX.jsx)(XX.d, {
            name: "check"
          }), EE("store:perkCapes")]
        }), (0, DX.jsxs)("li", {
          children: [(0, DX.jsx)(XX.d, {
            name: "check"
          }), EE("store:perkNoAdverts")]
        }), (0, DX.jsxs)("li", {
          children: [(0, DX.jsx)(XX.d, {
            name: "check"
          }), EE("store:perkFriends", {
            count: (0, sX.b)(["super"])
          })]
        })]
      })
    }

    function VI(EE, mE) {
      return 1 === mE ? EE("store:oneDayLeft") : EE("store:daysLeft", {
        days: mE
      })
    }

    function YI(EE) {
      let {
        daysLeft: mE,
        totalDays: XE,
        urgent: uE
      } = EE;
      const {
        t: OE
      } = (0, qE.F)(), pE = XE > 0 ? Math.min(1, Math.max(.03, mE / XE)) : 1;
      return (0, DX.jsxs)("div", {
        className: Iu()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: uE
        }),
        children: [(0, DX.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: VI(OE, mE)
        }), (0, DX.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, DX.jsx)("i", {
            style: {
              width: 100 * pE + "%"
            }
          })
        })]
      })
    }

    function kI(EE) {
      var mE;
      let {
        state: XE,
        urgent: OE,
        daysLeft: pE,
        totalDays: lE,
        recipientHasSuperRank: UE,
        busy: DE,
        highlight: CE,
        onOpen: IE,
        onAct: cE,
        onNeedRecipient: LE,
        wearer: ME,
        live: eE,
        portrait: AE,
        half: PE = !1
      } = EE;
      const {
        t: oE
      } = (0, qE.F)(), JE = Date.now(), TE = (0, QX.q)(JE), yE = "hyper" === TE.look, bE = yE ? void 0 : NI, HE = (0, iI.s)(XE), hE = (0, QX.t)(JE), {
        days: jE
      } = hE.product, zE = oE("store:recipientHasSuperRank", {
        giftDays: jE
      }), QE = null === (mE = Uu("subscribed" === XE)) || void 0 === mE ? void 0 : mE.text, SE = yE && !HE && "subscribed" !== XE && "pending" !== XE && (0, Eu.subscriptionsSold)(), [iE, sE] = (0, uE.useState)(!0), [RE, BE] = (0, uE.useState)(!1), fE = (0, uE.useContext)(GI), KE = (0, uE.useRef)(null);
      return (0, vI.c)(KE), (0, DX.jsx)(Lu.e, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: Iu()("StoreTile StoreSuperRankTile", {
          StoreTileGift: HE,
          BoxLiftByOffset: HE,
          StoreSuperRankTileUrgent: "recharge" === XE && OE,
          StoreSuperRankTileWithChip: UE,
          StoreSuperRankTileGiftReady: "gift" === XE,
          StoreHyperRankTile: yE,
          StoreHyperRankTileHalf: PE,
          StoreHyperRankTileWeekly: SE && RE
        }),
        ...(0, iI.o)(oE(TE.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: bE,
        onFocus: bE,
        onClick: IE,
        children: (0, DX.jsxs)("div", {
          className: "StoreTileClip",
          children: [yE && (0, DX.jsx)(fI.e, {
            className: "StoreHyperRankTileStage",
            wearer: ME,
            active: eE && !fE,
            turnable: !0
          }), !yE && (0, DX.jsx)("div", {
            className: "StoreSuperRankArt",
            style: {
              backgroundImage: `url(${TE.artUrl})`
            }
          }), HE && (0, DX.jsx)("div", {
            className: "StoreGiftRibbon"
          }), (0, DX.jsxs)("div", {
            className: "StoreTileContent",
            children: [UE && (0, DX.jsx)("span", {
              className: "StoreChip StoreChipGift",
              title: zE,
              children: zE
            }), (0, DX.jsx)("div", {
              ref: KE,
              className: "StoreTileTitle StoreSuperRankTitle",
              children: (0, DX.jsx)(QX.e, {
                tierId: (0, SX.f)(JE).id
              })
            }), HE && (0, DX.jsx)("div", {
              className: "StoreTilePitch",
              children: oE("store:giftPitch", {
                days: jE
              })
            }), "recharge" === XE && (0, DX.jsx)(YI, {
              daysLeft: pE,
              totalDays: lE,
              urgent: OE
            }), QE && (0, DX.jsx)("div", {
              className: "StoreSuperRankMeterArea",
              children: (0, DX.jsx)("span", {
                className: "StoreSuperRankDaysLeft",
                children: QE
              })
            }), yE && (0, DX.jsx)(gI.g, {
              portrait: AE,
              summary: PE
            }), !yE && (0, DX.jsx)(nI, {}), (0, DX.jsxs)("div", {
              className: "StoreTileActions",
              children: [SE && (0, DX.jsx)(qu.d, {
                onOfferedChange: sE,
                onWeeklyShownChange: BE
              }), (0, sI.f)(hE.product.tierId, JE) && (0, DX.jsx)(iI.k, {
                state: XE,
                item: "superRank",
                price: hE.price,
                busy: DE,
                highlight: CE,
                quiet: SE && iE,
                onAct: cE,
                onNeedRecipient: LE
              }), "needsRecipient" === XE && (0, DX.jsx)("span", {
                className: "StoreTileNote StoreTileNoteGift",
                children: oE("store:pickRecipientFirst")
              }), "recharge" === XE && OE && (0, DX.jsx)("span", {
                className: "StoreTileNote StoreSuperRankEnding",
                children: 1 === pE ? oE("store:endsInOneDay") : oE("store:endsInDays", {
                  days: pE
                })
              })]
            })]
          })]
        })
      })
    }
    var rI = XE(2087),
      ZI = XE(1396),
      dI = XE(5136),
      aI = XE(2007),
      tI = XE(2093),
      Ec = XE(38912);

    function mc(EE) {
      let {
        character: mE,
        drawn: XE,
        onDrawn: OE
      } = EE;
      const pE = (0, uE.useRef)(null);
      if ((0, uE.useContext)(GI)) return null;
      const lE = (0, Ec.e)(mE);
      return (0, DX.jsx)("div", {
        className: Iu()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: XE
        }),
        children: (0, DX.jsx)(TC.b, {
          ref: pE,
          framing: "store",
          turntableFromYaw: XE ? lE.yaw : null,
          loadingCover: XE,
          onReady: () => {
            var EE, XE;
            null === (EE = pE.current) || void 0 === EE || EE.setOrbit(lE), null === (XE = pE.current) || void 0 === XE || XE.setAllCosmetics(tI.d[mE].cosmetics)
          },
          onDrawn: OE
        })
      })
    }
    var Xc = XE(4960),
      uc = XE(4964),
      Oc = XE(4970),
      pc = XE(5164);
    const lc = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      Uc = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function Dc(EE) {
      var mE;
      let {
        tile: XE,
        seasonPass: OE,
        canGoLive: pE,
        live: lE,
        busy: UE,
        highlight: DE,
        onLiveStart: CE,
        onLiveEnd: IE,
        onOpen: cE,
        onAct: LE,
        onNeedRecipient: ME
      } = EE;
      const {
        t: eE
      } = (0, qE.F)(), {
        pack: AE,
        state: PE
      } = XE, oE = II.d[AE], JE = (0, II.e)(AE), TE = (0, zI.m)(AE), yE = eI.l[TE], bE = Uc.has(TE), {
        tier: HE
      } = oE, hE = (0, Oc.f)(AE), jE = "legendary" === HE || "mythic" === HE || "ultra" === HE, zE = (0, uE.useRef)(null);
      (0, aI.d)(zE, "epic" === HE || jE || bE);
      const [QE, SE] = (0, uE.useState)(!1);
      return !lE && QE && SE(!1), (0, DX.jsx)(Lu.e, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: zE,
        className: Iu()("StoreCharacterCard", lc[HE], {
          StoreCharacterCardOwned: "owned" === PE || "recipientOwns" === PE,
          StoreCharacterCardGift: (0, iI.s)(PE),
          BoxLiftByOffset: (0, iI.s)(PE),
          StoreCharacterCardItem: void 0 === JE
        }),
        onPointerMove: EE => {
          "mouse" !== EE.pointerType || 0 === EE.movementX && 0 === EE.movementY || !pE || lE || void 0 === JE || CE()
        },
        onPointerLeave: IE,
        children: (0, DX.jsxs)("div", {
          className: "StoreCharacterCardClip",
          children: [(0, DX.jsx)("div", {
            className: "StoreCharacterBackdrop",
            children: yE && (0, DX.jsx)(yE, {
              simple: !0
            })
          }), jE && (0, DX.jsx)("div", {
            className: "StoreCharacterRays"
          }), (0, DX.jsxs)(PX.LinkPreserveSearch, {
            className: "StoreCharacterLink",
            to: (0, rI.e)({
              kind: "pack",
              pack: AE
            }, Date.now()),
            "data-store-item": AE,
            onClick: EE => {
              (0, ZI.e)(EE) && (EE.preventDefault(), cE())
            },
            children: [(0, DX.jsxs)("div", {
              className: "StoreCharacterStage",
              children: [(0, DX.jsx)("div", {
                className: "StoreCharacterHalo"
              }), (0, DX.jsx)("div", {
                className: Iu()("StoreCharacterFigure", {
                  StoreCharacterFigureCovered: QE
                }),
                style: {
                  backgroundImage: `url(${(0,zI.q)(AE)})`
                }
              }), lE && void 0 !== JE && (0, DX.jsx)(mc, {
                character: JE,
                drawn: QE,
                onDrawn: () => {
                  SE(!0)
                }
              })]
            }), (0, DX.jsx)("div", {
              className: "StoreCharacterName",
              children: null !== (mE = oE.displayName) && void 0 !== mE ? mE : AE
            }), (0, DX.jsxs)("div", {
              className: "StoreCharacterTierLine",
              children: [(0, DX.jsx)(Xc.b, {
                tier: HE
              }), hE && (0, DX.jsxs)("span", {
                className: "StoreTierLabel StoreCharacterAnimated",
                children: [(0, DX.jsx)(XX.d, {
                  name: "film"
                }), eE("packPerks:badgeAnimated")]
              }), null !== OE && (0, dI.R)(OE, AE) && (0, DX.jsx)("span", {
                className: "StoreTierLabel StoreCharacterInSeasonPass",
                children: eE("store:inBlockPass", {
                  emoji: OE.emoji
                })
              })]
            })]
          }), (0, DX.jsx)("div", {
            className: "StoreCharacterScrim"
          }), bE && (0, DX.jsx)("span", {
            className: "StoreCharacterNew",
            children: (0, DX.jsx)(FC, {})
          }), (0, DX.jsx)(uc.b, {
            pack: AE,
            iconOnly: !0,
            className: Iu()({
              PackAnimatedBadgeBelowOwned: "owned" === PE
            })
          }), "owned" === PE && (0, DX.jsx)("span", {
            className: "StoreCharacterOwned",
            title: eE("general:owned"),
            "aria-label": eE("general:owned"),
            children: (0, DX.jsx)(XX.d, {
              name: "check"
            })
          }), (0, DX.jsx)("div", {
            className: "StoreCharacterPlate",
            children: (0, DX.jsx)(iI.k, {
              state: PE,
              item: AE,
              price: (0, cI.h)(AE),
              busy: UE,
              highlight: DE,
              onAct: LE,
              onNeedRecipient: ME
            })
          })]
        })
      })
    }

    function qc(EE) {
      let {
        tiles: mE,
        busy: XE,
        highlightItem: OE,
        onOpen: pE,
        onAct: lE,
        onNeedRecipient: UE,
        livePack: DE,
        setLivePack: qE
      } = EE;
      const [CE] = (0, uE.useState)(yI.j), IE = (0, pc.d)();
      return (0, DX.jsx)("div", {
        className: "StoreCharacterGrid",
        children: mE.map((EE => (0, DX.jsx)(Dc, {
          tile: EE,
          seasonPass: IE,
          canGoLive: !CE,
          live: DE === EE.pack,
          busy: XE,
          highlight: OE === EE.pack,
          onLiveStart: () => {
            qE(EE.pack)
          },
          onLiveEnd: () => {
            qE((mE => mE === EE.pack ? null : mE))
          },
          onOpen: () => {
            pE(EE.pack)
          },
          onAct: () => {
            lE(EE.pack)
          },
          onNeedRecipient: UE
        }, EE.pack)))
      })
    }
    const Cc = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      Ic = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();
    var cc = XE(831);
    const Lc = new URLSearchParams(window.location.search).has("storeFeatured"),
      Mc = Lc || "featured" === cc.b.store_featured_v1;
    var ec = XE(9966);
    const Ac = (0, uE.memo)((function(EE) {
      let {
        offer: mE
      } = EE;
      const {
        t: XE
      } = (0, qE.F)(), {
        data: uE,
        failed: OE
      } = (0, Ju.j)(), pE = null !== uE || OE, lE = null !== uE && uE.ownedCores > 0, UE = lE ? mX.j : mX.o;
      return (0, DX.jsx)(Lu.e, {
        level: 3,
        size: "medium",
        surface: "content",
        className: "StoreTile StoreMemberCoresTile",
        "data-store-item": "memberCores",
        children: (0, DX.jsxs)("div", {
          className: "StoreTileContent StoreMemberCoresContent",
          children: [(0, DX.jsxs)("div", {
            className: "StoreMemberCoresHead",
            children: [(0, DX.jsx)("div", {
              className: "StoreTilePitch StoreMemberCoresPitch",
              children: XE("memberCores:storePitch")
            }), (0, DX.jsx)("div", {
              className: Iu()("StoreTileActions", {
                StoreMemberCoresUnsettled: !pE
              }),
              children: (0, DX.jsx)("div", {
                className: "StoreCta",
                children: (0, DX.jsx)(UE, {
                  to: bu.f,
                  analyticsClick: {
                    id: "store.member_cores",
                    value: lE ? "mine" : "get"
                  },
                  onClick: ME.b,
                  children: (0, DX.jsxs)("span", {
                    className: "StoreCtaLabel",
                    children: [lE && XE("memberCores:title"), !lE && (0, DX.jsxs)(DX.Fragment, {
                      children: [(0, DX.jsx)(ju.d, {}), " ", XE("memberCores:fromMonthly", {
                        price: (0, hu.g)(mE.smallestPlan)
                      })]
                    })]
                  })
                })
              })
            })]
          }), (0, DX.jsx)(ec.b, {
            games: mE.games,
            layout: "card",
            analyticsValue: "game",
            onClick: ME.b
          })]
        })
      })
    }));
    var Pc = XE(38921),
      oc = XE(4188),
      Jc = XE(38924),
      Tc = XE(4167),
      yc = XE(4175);

    function bc() {
      (0, yc.e)(), Bu()
    }

    function Hc() {
      const {
        t: EE
      } = (0, qE.F)();
      return (0, DX.jsxs)(Lu.e, {
        level: 3,
        className: "GiftCardStoreTile",
        children: [(0, DX.jsxs)("div", {
          className: "GiftCardStoreTileCard",
          "aria-hidden": !0,
          children: [(0, DX.jsx)("img", {
            className: "GiftCardStoreTileCardArt",
            src: Jc.e,
            alt: "",
            draggable: !1
          }), (0, DX.jsx)(XX.d, {
            name: "gift",
            className: "GiftCardStoreTileBow"
          })]
        }), (0, DX.jsx)("div", {
          className: "GiftCardStoreTileText",
          children: EE("giftCard:subline")
        }), (0, DX.jsxs)("div", {
          className: "GiftCardStoreTileButtons",
          children: [(0, DX.jsxs)(mX.o, {
            className: "GiftCardStoreTileBuy",
            onClick: Tc.d,
            ariaLabel: EE("giftCard:storeTileBuyLabel"),
            children: [EE("general:buy"), " ", (0, DX.jsx)(XX.d, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, DX.jsx)(mX.V, {
            className: "GiftCardStoreTileRedeem",
            onClick: bc,
            children: EE("giftCardRedeem:redeem")
          })]
        })]
      })
    }

    function hc() {
      const {
        t: EE
      } = (0, qE.F)(), mE = (0, zu.h)();
      return null === mE ? null : (0, DX.jsxs)(DX.Fragment, {
        children: [(0, DX.jsx)(Pc.e, {
          title: EE("memberCores:planName")
        }), (0, DX.jsx)(Ac, {
          offer: mE
        })]
      })
    }

    function jc(EE) {
      let {
        mountAtOnce: mE,
        children: XE
      } = EE;
      const OE = (0, uE.useRef)(null),
        [pE, lE] = (0, uE.useState)(mE),
        UE = (0, HC.c)();
      return (0, uE.useLayoutEffect)((() => {
        const EE = OE.current;
        EE && EE.getBoundingClientRect().top < EE.parentElement.getBoundingClientRect().bottom && lE(!0)
      }), []), pE || UE ? (0, DX.jsx)(DX.Fragment, {
        children: XE
      }) : (0, DX.jsx)("div", {
        ref: OE
      })
    }

    function zc(EE) {
      const [mE, XE] = (0, uE.useState)(null), [OE, pE] = (0, uE.useState)(EE.hidden);
      return OE !== EE.hidden && (pE(EE.hidden), EE.hidden || XE(null)), (0, DX.jsx)(GI.Provider, {
        value: EE.hidden,
        children: (0, DX.jsx)(Qc, {
          ...EE,
          livePack: mE,
          setLivePack: XE
        })
      })
    }
    const Qc = (0, uE.memo)(Sc, ((EE, mE) => mE.hidden));

    function Sc(EE) {
      let {
        layout: mE,
        livePack: XE,
        setLivePack: OE,
        mountAtOnce: pE,
        bundleGift: lE,
        superRankTotalDays: UE,
        busy: DE,
        highlightItem: CE,
        onOpen: IE,
        onAct: cE,
        onNeedRecipient: LE,
        dailyDropTile: ME,
        dealBanner: eE,
        rankWearer: AE,
        portrait: PE,
        memberCoresShown: oE
      } = EE;
      const {
        t: JE
      } = (0, qE.F)(), TE = (0, oc.l)(), yE = mE.packs.filter((EE => void 0 === (0, II.e)(EE.pack) && !(0, II.h)(EE.pack))), bE = mE.packs.filter((EE => void 0 !== (0, II.e)(EE.pack))), HE = mE.packs.filter((EE => (0, II.h)(EE.pack))), {
        featured: hE,
        rest: jE
      } = Mc ? function(EE, mE) {
        const XE = new Map(EE.map((EE => [EE.pack, EE]))),
          uE = EE => EE.flatMap((EE => {
            const mE = XE.get(EE);
            return mE ? [mE] : []
          })),
          OE = uE(Cc),
          pE = mE ? OE.slice(0, OE.length - OE.length % 2) : OE,
          lE = new Set([...Cc, ...Ic]),
          UE = EE.filter((EE => !lE.has(EE.pack)));
        return {
          featured: pE,
          rest: [...OE.slice(pE.length), ...uE(Ic), ...UE]
        }
      }(bE, PE) : {
        featured: [],
        rest: bE
      }, zE = hE.length > 0, QE = zE && null !== mE.superRank && "hyper" === (0, QX.q)(Date.now()).look;
      (0, uE.useEffect)((() => {
        !Lc && (0, cc.d)("store_featured_v1") && (0, cc.f)("store_featured_v1")
      }), []);
      const SE = null === XE,
        iE = null !== mE.superRank && (0, DX.jsx)(kI, {
          state: mE.superRank.state,
          urgent: mE.superRank.urgent,
          daysLeft: mE.superRankDaysLeft,
          totalDays: UE,
          recipientHasSuperRank: mE.recipientHasSuperRank,
          wearer: AE,
          live: SE,
          portrait: PE,
          half: QE,
          busy: DE,
          highlight: "superRank" === CE,
          onOpen: () => {
            IE("superRank")
          },
          onAct: () => {
            cE("superRank")
          },
          onNeedRecipient: LE
        });
      return (0, DX.jsxs)(DX.Fragment, {
        children: [(0, DX.jsx)(hu.d, {
          className: "StoreSuperGems",
          gift: lE,
          highlightSku: CE,
          leadingTile: ME,
          afterLeadingTile: eE
        }), iE && !QE && (0, DX.jsxs)(DX.Fragment, {
          children: [(0, DX.jsx)(Pc.e, {
            title: JE("store:rank")
          }), iE]
        }), zE && (0, DX.jsxs)(DX.Fragment, {
          children: [(0, DX.jsx)(Pc.e, {
            title: JE("store:featured")
          }), (0, DX.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, DX.jsxs)("div", {
              className: Iu()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: QE
              }),
              style: {
                "--featuredCount": hE.length
              },
              children: [QE && iE, (0, DX.jsx)(qc, {
                tiles: hE,
                busy: DE,
                highlightItem: CE,
                onOpen: IE,
                onAct: cE,
                onNeedRecipient: LE,
                livePack: XE,
                setLivePack: OE
              })]
            })
          })]
        }), (0, DX.jsxs)(jc, {
          mountAtOnce: pE,
          children: [yE.length > 0 && (0, DX.jsxs)(DX.Fragment, {
            children: [(0, DX.jsx)(Pc.e, {
              title: JE("store:bundles")
            }), (0, DX.jsx)("div", {
              className: "StorePackGrid",
              children: yE.map((EE => (0, DX.jsx)(iI.c, {
                pack: EE.pack,
                state: EE.state,
                busy: DE,
                onOpen: () => {
                  IE(EE.pack)
                },
                onAct: () => {
                  cE(EE.pack)
                },
                onNeedRecipient: LE
              }, EE.pack)))
            })]
          }), (0, DX.jsxs)(jc, {
            mountAtOnce: pE,
            children: [oE && (0, DX.jsx)(hc, {}), (0, DX.jsx)(Pc.e, {
              title: JE("store:characters")
            }), (0, DX.jsx)(qc, {
              tiles: jE,
              busy: DE,
              highlightItem: CE,
              onOpen: IE,
              onAct: cE,
              onNeedRecipient: LE,
              livePack: XE,
              setLivePack: OE
            }), HE.length > 0 && (0, DX.jsxs)(DX.Fragment, {
              children: [(0, DX.jsx)(Pc.e, {
                title: JE("store:premiumItems")
              }), (0, DX.jsx)(qc, {
                tiles: HE,
                busy: DE,
                highlightItem: CE,
                onOpen: IE,
                onAct: cE,
                onNeedRecipient: LE,
                livePack: XE,
                setLivePack: OE
              })]
            }), TE && (0, DX.jsxs)(DX.Fragment, {
              children: [(0, DX.jsx)(Pc.e, {
                title: JE("giftCard:storeTileTitle")
              }), (0, DX.jsx)(Hc, {})]
            })]
          })]
        })]
      })
    }
    var ic = XE(38322),
      sc = XE(4171);

    function Rc(EE) {
      let {
        giftName: mE,
        onChooseRecipient: XE
      } = EE;
      const {
        t: uE
      } = (0, qE.F)();
      return mE ? (0, DX.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: uE("store:giftFor", {
          name: mE
        }),
        children: [oI.e, " ", uE("store:giftFor", {
          name: mE
        })]
      }) : (0, DX.jsxs)("div", {
        ...(0, mX.db)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: XE,
        children: [oI.e, " ", uE("store:chooseRecipient")]
      })
    }

    function Bc(EE) {
      return (0, SX.b)(Date.now()) ? (0, DX.jsx)(Kc, {
        ...EE
      }) : (0, DX.jsx)(fc, {
        ...EE
      })
    }

    function fc(EE) {
      let {
        state: mE,
        wearer: XE,
        mode: uE,
        giftName: OE,
        busy: pE,
        highlight: lE,
        purchaseError: UE,
        onBack: DE,
        onChooseRecipient: CE,
        onAct: IE
      } = EE;
      const {
        t: cE
      } = (0, qE.F)(), LE = Uu("gift" !== uE);
      return (0, DX.jsx)(wI, {
        tierId: zX.r.id,
        wearer: XE,
        onBack: DE,
        recipient: "gift" === uE && (0, DX.jsx)(Rc, {
          giftName: OE,
          onChooseRecipient: CE
        }),
        cta: (0, DX.jsx)(iI.k, {
          state: mE,
          item: "superRank",
          price: (0, QX.t)(Date.now()).price,
          busy: pE,
          highlight: lE,
          onAct: IE,
          onNeedRecipient: CE
        }),
        afterCta: (0, DX.jsxs)(DX.Fragment, {
          children: [LE && (0, DX.jsx)("span", {
            className: "StoreTileNote",
            children: LE.text
          }), (null === LE || void 0 === LE ? void 0 : LE.manageUrl) && (0, DX.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: LE.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: EE => {
              (0, sc.f)(EE, LE.manageUrl)
            },
            children: cE("payments:manageSubscription")
          }), UE && (0, DX.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: cE(UE)
          })]
        })
      })
    }

    function Kc(EE) {
      let {
        state: mE,
        daysLeft: XE,
        wearer: OE,
        mode: pE,
        giftName: lE,
        busy: UE,
        highlight: DE,
        purchaseError: CE,
        onBack: IE,
        onChooseRecipient: cE,
        onAct: LE
      } = EE;
      const {
        t: ME
      } = (0, qE.F)(), eE = Date.now(), AE = "gift" !== pE, PE = AE && "subscribed" === mE, oE = AE && !PE && "pending" !== mE && (0, Eu.subscriptionsSold)(), [JE, TE] = (0, uE.useState)(!0);
      return (0, DX.jsx)(wI, {
        tierId: zX.f.id,
        wearer: OE,
        onBack: IE,
        recipient: !AE && (0, DX.jsx)(Rc, {
          giftName: lE,
          onChooseRecipient: cE
        }),
        cta: (0, DX.jsxs)(DX.Fragment, {
          children: ["recharge" === mE && XE > 0 && (0, DX.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: VI(ME, XE)
          }), oE && (0, DX.jsx)(qu.d, {
            onOfferedChange: TE,
            prefetch: !0
          }), AE && (0, DX.jsx)(ZX, {}), !PE && (0, sI.f)(zX.f.id, eE) && (0, DX.jsx)(iI.k, {
            state: mE,
            item: "superRank",
            price: (0, QX.t)(eE).price,
            busy: UE,
            highlight: DE,
            quiet: oE && JE,
            onAct: LE,
            onNeedRecipient: cE
          })]
        }),
        afterCta: CE && (0, DX.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: ME(CE)
        })
      })
    }
    var gc = XE(4895);
    var Wc = XE(4593);

    function xc(EE) {
      let {
        state: mE,
        view: XE,
        claiming: OE,
        onOpen: pE
      } = EE;
      const {
        t: lE
      } = (0, qE.F)(), UE = (0, uE.useRef)(null), DE = "ready" === XE.kind;
      return (0, aI.d)(UE, DE), (0, DX.jsxs)(Lu.e, {
        level: 3,
        ref: UE,
        className: Iu()("DailyDropTile", {
          DailyDropTileReady: DE
        }),
        children: [DE && (0, DX.jsx)(CU.b, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, DX.jsx)("div", {
          className: "DailyDropTileTitle",
          children: lE("dailyDrop:name")
        }), (0, DX.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, DX.jsx)(Wc.b, {
            className: "DailyDropTileBlock"
          }), (0, DX.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, DX.jsx)("span", {
              children: lE("dailyDrop:basicItems")
            }), " ", (0, DX.jsx)("span", {
              children: lE("dailyDrop:collected", {
                count: mE.collected.length,
                total: mE.total
              })
            })]
          })]
        }), "ready" === XE.kind && (0, DX.jsx)(mX.o, {
          className: "DailyDropTileOpen",
          onClick: pE,
          loading: OE,
          children: lE("dailyDrop:open")
        }), "waiting" === XE.kind && (0, DX.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: lE("dailyDrop:nextIn", {
            count: XE.hours
          })
        })]
      })
    }
    var Nc = XE(3285);
    const Fc = Math.PI / 180;

    function wc(EE) {
      return EE / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function Gc(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const uE = (EE / (2 * Math.PI / XE) % XE + XE) % XE;
      let OE = null,
        pE = 1 / 0;
      for (let lE = 0; lE < XE; lE++) {
        if (!mE[lE]) continue;
        const EE = Math.abs(lE - uE),
          UE = Math.min(EE, XE - EE);
        UE < pE && (OE = lE, pE = UE)
      }
      return OE
    }

    function vc(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const uE = Gc(EE, mE, XE);
      if (null === uE) return EE;
      const OE = wc(uE, XE) - EE;
      return EE + OE - 2 * Math.PI * Math.round(OE / (2 * Math.PI))
    }
    const nc = 32;

    function Vc(EE) {
      if (0 === EE.width || 0 === EE.height) return !0;
      const mE = document.createElement("canvas");
      mE.width = nc, mE.height = nc;
      const XE = mE.getContext("2d", {
        willReadFrequently: !0
      });
      if (!XE) return !0;
      XE.drawImage(EE, 0, 0, nc, nc);
      const {
        data: uE
      } = XE.getImageData(0, 0, nc, nc);
      for (let OE = 3; OE < uE.length; OE += 4)
        if (uE[OE] > 0) return !1;
      return !0
    }

    function Yc(EE) {
      EE.width = 0, EE.height = 0
    }

    function kc() {
      return "hidden" === document.visibilityState
    }
    async function rc(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (kc() ? new Promise((EE => {
          const mE = () => {
            kc() || (document.removeEventListener("visibilitychange", mE), EE())
          };
          document.addEventListener("visibilitychange", mE)
        })) : Promise.resolve());
        const XE = Math.min(mE(), 1e3);
        if (XE <= 0) return null;
        const uE = await EE.captureFrame(XE);
        if (null !== uE || !kc()) return null !== uE && Vc(uE) ? (Yc(uE), null) : uE
      }
    }
    async function Zc(EE, mE) {
      const XE = performance.now();
      let uE = 0,
        OE = kc() ? XE : null;
      const pE = () => {
          kc() ? OE ??= performance.now() : null !== OE && (uE += performance.now() - OE, OE = null)
        },
        lE = () => {
          const EE = performance.now();
          return 3e3 - (EE - XE - uE - (null === OE ? 0 : EE - OE))
        };
      document.addEventListener("visibilitychange", pE);
      try {
        let XE = await rc(EE);
        for (; null === XE && mE() && lE() > 0;) XE = await rc(EE, lE);
        return XE
      } finally {
        document.removeEventListener("visibilitychange", pE)
      }
    }

    function dc(EE) {
      let {
        cosmetics: mE
      } = EE;
      return (0, DX.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, DX.jsx)(bC.e, {
          cosmetics: mE
        })
      })
    }

    function ac(EE) {
      let {
        worn: mE,
        Vm: XE,
        Ym: OE,
        prompting: pE,
        className: lE
      } = EE;
      const {
        t: UE
      } = (0, qE.F)(), DE = (0, uE.useRef)(null), [CE, IE] = (0, uE.useState)(null), [cE, LE] = (0, uE.useState)(!1), ME = (0, uE.useMemo)((() => ({
        ...mE,
        [XE]: OE
      })), [mE, XE, OE]), eE = (0, uE.useRef)([]), AE = (0, uE.useRef)(null), PE = (0, uE.useRef)(0), oE = (0, uE.useRef)(null), JE = (0, uE.useRef)(!0), TE = (0, uE.useCallback)((() => {
        const EE = AE.current,
          mE = eE.current,
          XE = Gc(PE.current, mE),
          uE = null === XE ? null : mE[XE],
          OE = null === EE || void 0 === EE ? void 0 : EE.getContext("2d");
        EE && uE && OE && (EE.width === uE.width && EE.height === uE.height || (EE.width = uE.width, EE.height = uE.height), OE.clearRect(0, 0, EE.width, EE.height), OE.drawImage(uE, 0, 0))
      }), []);
      async function yE(EE, mE) {
        const XE = performance.now(),
          uE = () => DE.current === EE;
        let OE = 0;
        for (const pE of function() {
            let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const mE = [],
              XE = new Set;
            for (let uE = EE / 2; uE >= 1 && Number.isInteger(uE); uE /= 2)
              for (let OE = 0; OE < EE; OE += uE) XE.has(OE) || (XE.add(OE), mE.push(OE));
            for (let uE = 0; uE < EE; uE++) XE.has(uE) || mE.push(uE);
            return mE
          }()) {
          if (!uE()) break;
          EE.turnCamera(wc(pE));
          const XE = 0 === pE ? await Zc(mE, uE) : await rc(mE);
          if (!uE()) {
            null !== XE && Yc(XE);
            break
          }
          if (null !== XE) eE.current[pE] = XE, OE++, 0 === pE && IE("stills");
          else if (0 === pE) break
        }
        OE > 0 && console.info(`Lucky Skin Block's Before: ${OE} stills in ${Math.round(performance.now()-XE)} ms`)
      }

      function bE(EE) {
        var mE, XE;
        (null === (mE = oE.current) || void 0 === mE ? void 0 : mE.pointerId) === EE.pointerId && (oE.current = null, JE.current || (PE.current = vc(PE.current, eE.current), TE(), null === (XE = DE.current) || void 0 === XE || XE.turnCamera(PE.current)))
      }(0, uE.useEffect)((() => {
        "stills" === CE && TE()
      }), [CE, TE]), (0, uE.useEffect)((() => () => {
        for (const EE of eE.current) EE && Yc(EE);
        eE.current = []
      }), []);
      const HE = pE,
        hE = HE ? {
          onPointerDown: EE => {
            null === oE.current && (EE.currentTarget.setPointerCapture(EE.pointerId), oE.current = {
              pointerId: EE.pointerId,
              startX: EE.clientX,
              startTurn: PE.current
            })
          },
          onPointerMove: EE => {
            const mE = oE.current;
            var XE;
            null !== mE && mE.pointerId === EE.pointerId && (PE.current = mE.startTurn - (EE.clientX - mE.startX) * Fc, TE(), JE.current || null === (XE = DE.current) || void 0 === XE || XE.turnCamera(PE.current))
          },
          onPointerUp: bE,
          onPointerCancel: bE
        } : {};
      return (0, DX.jsxs)("div", {
        className: Iu()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: HE
        }, lE),
        children: [(0, DX.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, DX.jsxs)(Lu.e, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...hE,
            children: ["stills" === CE && (0, DX.jsx)("canvas", {
              ref: AE,
              className: "DailyDropRevealBeforeStill"
            }), "head" === CE && (0, DX.jsx)(dc, {
              cosmetics: mE
            }), null === CE && (0, DX.jsx)(Gl.e, {
              outfit: mE
            })]
          }), (0, DX.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: UE("dailyDrop:before")
          })]
        }), (0, DX.jsx)(XX.d, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, DX.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, DX.jsxs)(Lu.e, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, DX.jsx)("div", {
              className: Iu()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: cE
              }),
              children: (0, DX.jsx)(TC.b, {
                ref: DE,
                loadingCover: !1,
                onReady: () => {
                  var EE, XE;
                  null === (EE = DE.current) || void 0 === EE || EE.resetCamera(), null === (XE = DE.current) || void 0 === XE || XE.setAllCosmetics(mE)
                },
                onDrawn: () => {
                  requestAnimationFrame((() => {
                    !async function() {
                      const EE = DE.current;
                      if (!EE) return;
                      const mE = EE.getDevTools();
                      try {
                        mE && await yE(EE, mE)
                      } catch (pE) {
                        console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", pE)
                      } finally {
                        JE.current = !1
                      }
                      if (DE.current !== EE) return;
                      eE.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, yO.t)("daily_drop.before_head", "no_front_still"), IE("head")), null === oE.current && (PE.current = vc(PE.current, eE.current)), EE.turnCamera(PE.current), TE(), EE.updateCosmetic(XE, OE);
                      const uE = new Promise((EE => {
                        setTimeout(EE, 1e4)
                      }));
                      await Promise.race([EE.ensureReadyForCapture(XE), uE]).catch((EE => {
                        console.error("Failed to draw the Lucky Skin Block's piece on the character preview", EE)
                      })), DE.current === EE && LE(!0)
                    }()
                  }))
                }
              })
            }), !cE && (0, DX.jsx)(Gl.e, {
              outfit: ME
            }), (0, DX.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...hE
            })]
          }), (0, DX.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: UE("dailyDrop:after")
          })]
        })]
      })
    }
    const tc = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      EL = {
        opening: 900,
        shrinking: 700
      };

    function mL(EE) {
      let {
        drop: mE,
        onClose: XE
      } = EE;
      const {
        t: OE
      } = (0, qE.F)(), {
        userContext: lE
      } = (0, pE.d)(), {
        state: UE,
        view: DE
      } = (0, yO.x)(), [CE, IE] = (0, uE.useState)("closed"), [cE] = (0, uE.useState)((() => ({
        ...lE.getPlayerCosmetics()
      }))), [eE] = (0, uE.useState)((() => (0, yO.g)(mE, cE))), [AE, oE] = (0, uE.useState)(!1), [JE, TE] = (0, uE.useState)(!1), [yE] = (0, uE.useState)((() => null === UE ? Promise.resolve(null) : jO(UE))), [bE, HE] = (0, uE.useState)(null), jE = (0, Fu.c)(), {
        gameState: zE
      } = (0, LE.m)(["gameState"]);
      async function QE() {
        const EE = await yE;
        jE.current && (null === EE ? (XE(), async function(EE) {
          let mE = null;
          try {
            const XE = await hO();
            null === EE || EE.remindersOn || null !== hE.f.getItem(XE) || (mE = XE)
          } catch (uE) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", uE)
          }
          if (null === mE) return void await (0, bO.k)("dailyDrop");
          const XE = mE;
          await (0, bO.k)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              hE.f.setItem(XE, !0), QO(null)
            }
          })
        }(UE)) : ((0, bO.f)(), HE(EE), IE("remind")))
      }

      function SE(EE) {
        null !== bE && function(EE, mE) {
          hE.f.setItem(EE.askedKey, !0), (0, oO.j)(), (0, yO.t)("daily_drop.remind", mE ? "yes" : "no"), mE && QO(EE.requester)
        }(bE, EE), XE()
      }(0, uE.useEffect)((() => {
        (0, yO.t)("daily_drop.reveal_step", CE)
      }), [CE]), (0, uE.useEffect)((() => {
        const EE = EL[CE];
        if (void 0 === EE) return;
        const mE = setTimeout((() => {
          IE(tc[CE])
        }), EE);
        return () => {
          clearTimeout(mE)
        }
      }), [CE]);
      const iE = OE(`dailyDrop:kind_${eE.Vm}`),
        sE = UE && OE("dailyDrop:collected", {
          count: UE.collected.length,
          total: UE.total
        }),
        RE = "revealed" === CE || "shrinking" === CE,
        BE = "equip" !== CE && "remind" !== CE;
      return (0, DX.jsx)(tl.b, {
        className: "DailyDropRevealScreen",
        close: "remind" === CE ? () => {
          SE(!1)
        } : XE,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, DX.jsxs)(Lu.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: Iu()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === CE,
            DailyDropRevealShrinking: "shrinking" === CE,
            DailyDropRevealFiguresShown: "shrinking" === CE || "equip" === CE || "remind" === CE
          }),
          children: [(0, DX.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, DX.jsx)(ac, {
              className: "DailyDropRevealStageFigures",
              worn: cE,
              Vm: eE.Vm,
              Ym: eE.Ym,
              prompting: !BE
            }), ("closed" === CE || "opening" === CE) && (0, DX.jsx)(Wc.b, {
              className: "DailyDropRevealBlock",
              open: "opening" === CE
            }), RE && (0, DX.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, DX.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,Nc.i)(eE.Vm,eE.Ym).previewTex}.png`,
                alt: iE,
                draggable: !1
              })
            })]
          }), BE && (0, DX.jsxs)(DX.Fragment, {
            children: [(0, DX.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, DX.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: RE ? iE : OE("dailyDrop:name")
              }), "closed" === CE && (0, DX.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: OE("dailyDrop:tapToOpen")
              }), "revealed" === CE && (0, DX.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: OE("dailyDrop:tapToContinue")
              })]
            }), (0, DX.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": OE("closed" === CE ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                IE(tc[CE])
              }
            })]
          }), "equip" === CE && (0, DX.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, DX.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: iE
            }), (0, DX.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: OE("dailyDrop:equipQuestion")
            }), (0, DX.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, DX.jsx)(mX.f, {
                className: "DailyDropRevealButton",
                disabled: AE,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, yO.t)("daily_drop.not_now", mE), QE()
                },
                children: OE("dailyDrop:notNow")
              }), (0, DX.jsx)(mX.f, {
                className: "DailyDropRevealButton",
                loading: AE,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, yO.t)("daily_drop.equip", mE), oE(!0), TE(!1);
                    try {
                      await (0, yO.d)(lE, eE.Vm, eE.Ym)
                    } catch (EE) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", EE), oE(!1), void TE(!0)
                    }
                    await QE()
                  }()
                },
                children: OE("dailyDrop:equip")
              })]
            }), JE && (0, DX.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: OE("dailyDrop:equipFailed")
            }), !(0, LE.h)(zE) && (0, DX.jsxs)(iu.e, {
              disabled: AE,
              onClick: () => {
                var EE;
                (0, yO.t)("daily_drop.customise", mE), EE = eE.Vm, (0, Yl.e)(), xO.n.DI(Zl, EE), ME.f.openPage(PE.o.CUSTOMISATION), XE()
              },
              children: [OE("dailyDrop:customise"), " ", (0, DX.jsx)(XX.d, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), sE && (0, DX.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [sE, "waiting" === (null === DE || void 0 === DE ? void 0 : DE.kind) && ` \xb7 ${OE("dailyDrop:nextInInline",{count:DE.hours})}`]
            })]
          }), "remind" === CE && (0, DX.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, DX.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: OE("dailyDrop:remindTitle")
            }), (0, DX.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: OE("dailyDrop:remindSubtitle")
            }), (0, DX.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, DX.jsx)(mX.f, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  SE(!1)
                },
                children: OE("dailyDrop:remindNo")
              }), (0, DX.jsx)(mX.o, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  SE(!0)
                },
                children: OE("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function XL() {
      return (0, FX.c)(Rm.U, null !== Mm.appBridge.appHello && null === (0, Eu.appHelloStore)())
    }

    function uL() {
      const {
        t: EE
      } = (0, qE.F)();
      return XL() ? (0, DX.jsx)("div", {
        className: "StoreAppUpdateLine SmallTextLight",
        children: EE("dailyDrop:updateAppToBuy")
      }) : null
    }

    function OL(EE, mE) {
      const {
        t: XE
      } = (0, qE.F)(), OE = function(EE, mE) {
        const {
          state: XE,
          view: OE
        } = (0, yO.x)(), [pE, lE] = (0, uE.useState)(!1), [UE, DE] = (0, uE.useState)(!1), [qE, CE] = (0, uE.useState)(null), IE = (0, uE.useRef)(null), cE = (0, uE.useRef)(!1), LE = mE && "ready" === (null === OE || void 0 === OE ? void 0 : OE.kind);
        (0, uE.useEffect)((() => {
          EE ? LE && !cE.current && (cE.current = !0, (0, yO.t)("daily_drop.shown", "tile")) : cE.current = !1
        }), [EE, LE]), (0, uE.useEffect)((() => {
          EE || (JE(), DE(!1))
        }), [EE]);
        const eE = EE && null === qE && !(0, yO.r)(OE);
        (0, uE.useEffect)((() => {
          eE && ME.f.openPage(PE.o.CUSTOMISATION)
        }), [eE]);
        const AE = (0, uE.useRef)(!1),
          oE = (0, uE.useRef)(EE);

        function JE() {
          null !== IE.current && (IE.current = null, CE(null))
        }
        return oE.current = EE, {
          state: XE,
          view: OE,
          claiming: pE,
          claimFailed: UE,
          reveal: qE,
          open: async function() {
            if (!AE.current) {
              AE.current = !0, lE(!0), DE(!1);
              try {
                const {
                  state: EE,
                  drop: mE
                } = await (0, yO.c)();
                if (null === EE || null === mE) return;
                if (!oE.current) return;
                (0, yO.t)("daily_drop.open", mE), IE.current = {
                  state: EE,
                  drop: mE
                }, CE(IE.current)
              } catch (EE) {
                console.error("Failed to claim the Lucky Skin Block", EE), oE.current && DE(!0)
              } finally {
                AE.current = !1, lE(!1)
              }
            }
          },
          closeReveal: JE
        }
      }(EE, mE);
      return {
        shown: (0, yO.r)(OE.view) || null !== OE.reveal,
        tile: OE.state && OE.view && (0, DX.jsx)(xc, {
          state: OE.state,
          view: OE.view,
          claiming: OE.claiming,
          onOpen: OE.open
        }),
        claimFailed: OE.claimFailed && (0, DX.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: XE("dailyDrop:claimFailed")
        }),
        reveal: OE.reveal && (0, DX.jsx)(mL, {
          drop: OE.reveal.drop,
          onClose: OE.closeReveal
        })
      }
    }

    function pL(EE) {
      let {
        show: mE
      } = EE;
      const XE = OL(mE, mE);
      return (0, aX.z)(mE && XE.shown, (0, aX.A)(), (EE => {
        (0, yO.t)("daily_drop.store_only_open", EE)
      })), mE && XE.shown ? (0, DX.jsx)(EX.b, {
        className: "Store",
        children: (0, DX.jsxs)("div", {
          className: "StoreScroller StoreDailyDropOnly",
          children: [XE.claimFailed, XE.tile && (0, DX.jsxs)("div", {
            className: "StoreDailyDropOnlyTile",
            children: [XE.tile, (0, DX.jsx)(uL, {})]
          }), XE.reveal]
        })
      }) : null
    }
    var lL = XE(2151),
      UL = XE(5419),
      DL = XE(6828),
      qL = XE(1640);

    function CL(EE) {
      let {
        close: mE
      } = EE;
      const {
        t: XE
      } = (0, qE.F)(), [OE, pE] = (0, uE.useState)(!1), lE = (UE = window.location.origin, DE = XE("giftCard:heading"), {
        link: `${UE}${lL.g}`,
        text: DE
      });
      var UE, DE;
      return (0, DX.jsxs)("div", {
        className: "GiftCardExitPrompt",
        children: [(0, DX.jsx)(qL.b, {
          children: XE("giftCardExitPrompt:title")
        }), (0, DX.jsx)("div", {
          className: "GiftCardExitPromptText",
          children: XE("giftCardExitPrompt:text")
        }), (0, DX.jsxs)("div", {
          className: "GiftCardExitPromptActions",
          children: [(0, DX.jsxs)(mX.o, {
            className: "GiftCardExitPromptView",
            padDefaultFocus: !0,
            onClick: () => {
              (0, Tc.d)(), mE()
            },
            children: [XE("giftCardExitPrompt:view"), " ", (0, DX.jsx)(XX.d, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, DX.jsx)(UL.b, {
            getLink: () => lE.link,
            shareText: lE.text,
            label: EE => EE ? (0, DX.jsxs)(DX.Fragment, {
              children: [(0, DX.jsx)(XX.d, {
                name: "up-from-bracket"
              }), " ", XE("giftCardExitPrompt:share")]
            }) : (0, DX.jsxs)(DX.Fragment, {
              children: [(0, DX.jsx)(XX.d, {
                name: "copy"
              }), " ", XE("giftCardExitPrompt:copyLink")]
            })
          })]
        }), (0, DX.jsxs)("label", {
          className: "GiftCardExitPromptNever SmallTextLight",
          children: [(0, DX.jsx)(DL.c, {
            checked: OE,
            onChange: EE => {
              var mE;
              mE = EE.target.checked, pE(mE), (0, yc.k)(mE)
            }
          }), XE("giftCardExitPrompt:neverAgain")]
        }), (0, DX.jsx)(mX.P, {
          className: "GiftCardExitPromptCancel",
          onClick: mE,
          children: XE("general:cancel")
        })]
      })
    }

    function IL(EE) {
      const mE = (0, oc.l)(),
        XE = (0, uE.useRef)(null);
      (0, uE.useEffect)((() => {
        if (EE) return void(XE.current = (0, yc.c)());
        const uE = XE.current;
        if (null === uE) return;
        XE.current = null;
        const OE = () => {
            var EE, mE;
            return "pause" === (null !== (EE = null === (mE = (0, eE.N)(LE.e.get("menuStack"))) || void 0 === mE ? void 0 : mE.kind) && void 0 !== EE ? EE : "pause")
          },
          pE = () => (0, LE.h)(LE.e.get("gameState")),
          lE = (0, yc.q)(Date.now());
        (0, yc.b)({
          giftCardsInStore: mE,
          menuClosed: OE(),
          inGame: pE(),
          idleVisit: (0, yc.u)(uE) && "giftCardRedeem" !== (0, aX.e)(),
          ...(0, yc.h)(),
          today: lE
        }) && function(EE) {
          if (!(0, rI.f)(window.location.pathname)) return void EE();
          let mE = 0;
          const XE = () => {
            mE++, (0, rI.f)(window.location.pathname) && mE < 60 ? requestAnimationFrame(XE) : ((0, rI.f)(window.location.pathname) && console.warn("Store: its URL stayed after it closed"), requestAnimationFrame(EE))
          };
          requestAnimationFrame(XE)
        }((() => {
          OE() && !pE() && (0, yc.h)().lastShownDay !== lE && ((0, yc.m)(lE), BX.NotificationProvider.showCustomPopup({
            body: EE => (0, DX.jsx)(CL, {
              close: EE
            }),
            disableExitButton: !0,
            unlockPointerKey: "GiftCardExitPrompt"
          }))
        }))
      }), [EE])
    }
    var cL = XE(4604),
      LL = XE(5026),
      ML = XE(38952),
      eL = XE(38964);

    function AL(EE) {
      let {
        view: mE,
        highlight: XE,
        scrollSignal: OE,
        onScrolledIntoView: pE
      } = EE;
      const {
        t: lE
      } = (0, qE.F)(), {
        purchaseUnderWay: UE,
        notice: DE,
        needsLogin: CE,
        buyPack: IE
      } = (0, eL.c)("banner");
      (0, cL.O)(mE.arm, "banner");
      const cE = (0, uE.useRef)(null);
      return (0, uE.useEffect)((() => {
        var EE;
        OE > 0 && (null === (EE = cE.current) || void 0 === EE || EE.scrollIntoView({
          block: "nearest"
        }), pE())
      }), [OE]), (0, DX.jsxs)(Lu.e, {
        level: 3,
        size: "medium",
        ref: cE,
        className: "NewPlayerDealBanner",
        children: [(0, DX.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, DX.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: lE("newPlayerDeal:title")
          }), (0, DX.jsx)(ML.b, {
            endsAt: mE.endsAt
          })]
        }), (0, DX.jsx)(ML.f, {
          view: mE,
          needsLogin: CE,
          busy: UE,
          highlight: XE,
          onBuy: EE => {
            IE(mE, EE)
          }
        }), (0, DX.jsx)(LL.e, {
          notice: DE,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
    XE(38957);
    var PL = XE(4609);

    function oL(EE) {
      let {
        wallet: mE,
        close: XE
      } = EE;
      const {
        t: uE
      } = (0, qE.F)();
      return (0, DX.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, DX.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, DX.jsx)("span", {
            children: uE("newPlayerDeal:giftable")
          }), (0, DX.jsx)(ju.f, {
            amount: (0, fX.getGiftableBalance)(mE)
          }), (0, DX.jsx)("span", {
            children: uE("newPlayerDeal:ungiftable")
          }), (0, DX.jsx)(ju.f, {
            amount: mE.ungiftable
          })]
        }), (0, DX.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: uE("newPlayerDeal:ungiftableWhy")
        }), (0, DX.jsx)(mX.o, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: XE,
          children: uE("general:ok")
        })]
      })
    }

    function JL(EE) {
      BX.NotificationProvider.showCustomPopup({
        body: mE => (0, DX.jsx)(oL, {
          wallet: EE,
          close: mE
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const TL = {
        kind: "board"
      },
      yL = {
        display: "none"
      };
    let bL = !1;
    (0, aX.r)(ic.prefetchStoreOffers);
    const HL = (0, uE.memo)((function(EE) {
      var mE;
      let {
        show: XE
      } = EE;
      const {
        t: OE
      } = (0, qE.F)(), {
        userContext: lE
      } = (0, pE.d)(), UE = (0, Eu.usePurchasesAllowed)(), DE = lE !== lm.NULL_USER_CONTEXT, CE = (0, JI.k)(lE, XE), [IE, cE] = (0, CI.b)(), {
        pageTabs: eE
      } = (0, uE.useContext)(tm.f), {
        page: AE,
        urlMode: PE,
        goTo: oE
      } = (0, TI.f)(), JE = function(EE) {
        return "superRank" === EE.kind ? "superRank" : "pack" === EE.kind ? EE.pack : null
      }(AE), {
        gameState: TE
      } = (0, LE.m)(["gameState"]), yE = (0, ME.i)(), bE = "landingPage" === TE;
      jI(XE && yE && bE, "pack" === AE.kind), (0, nX.i)(XE), IL(XE);
      const HE = (0, oc.l)();
      (0, uE.useEffect)((() => {
        yE && (0, ic.prefetchStoreOffers)(bE)
      }), [yE, bE]), (0, uE.useEffect)((() => {
        yE && !XE && bE && (0, zI.s)()
      }), [yE, XE, bE]);
      const [hE, jE] = (0, uE.useState)(0), zE = (0, uE.useRef)(0), [QE, SE] = (0, uE.useState)(null), [iE, sE] = (0, uE.useState)(null), [RE, BE] = (0, uE.useState)(null), [fE, gE] = (0, uE.useState)(null), [WE, xE] = (0, uE.useState)(0), NE = (0, uE.useRef)(null), FE = (0, uE.useRef)(null), [wE, GE] = (0, uE.useState)(!1), vE = (0, uE.useRef)(null), nE = (0, uE.useRef)(null), VE = (0, uE.useRef)(null), YE = (0, uE.useRef)(!1), kE = (0, aX.A)(), rE = (0, uE.useRef)(0);

      function ZE() {
        jE((EE => EE + 1))
      }(0, uE.useEffect)((() => {
        if (XE) {
          if (bL = !0, (0, aX.h)(), kE && kE.seq !== rE.current) {
            var EE;
            rE.current = kE.seq, "loginResume" !== kE.source && (0, aX.x)();
            const mE = (0, aX.b)(kE);
            PE || oE(mE), gE(null !== (EE = kE.highlight) && void 0 !== EE ? EE : null);
            const XE = "newPlayerDeal" === kE.source || "loginResume" === kE.source && void 0 !== kE.highlight && (0, cL.g)(lE).includes(kE.highlight);
            xE((EE => XE ? EE + 1 : 0)), sE(null), "gift" === kE.mode && kE.giftRecipientName ? CE.choose(kE.giftRecipientName, "prefilled") : CE.clear(), "gift" !== kE.mode || kE.giftRecipientName || ZE()
          }
        } else xE(0)
      }), [XE, kE]), (0, aX.z)(XE, kE, (EE => {
        (0, KE.reportAnalyticsClick)({
          id: "store.open",
          value: EE
        })
      }));
      const dE = (0, cL.K)(),
        aE = null !== fE && null === dE && null === (0, cL.i)((0, cL.e)(lE)) && (0, cL.g)(lE).includes(fE);
      (0, uE.useEffect)((() => {
        if (!fE) return;
        const EE = setTimeout((() => {
          gE(null)
        }), aE ? 15e3 : 4e3);
        return () => {
          clearTimeout(EE)
        }
      }), [fE, aE]), (0, uE.useLayoutEffect)((() => {
        if (!XE) return nE.current = null, void(VE.current = null);
        var EE, mE;
        if (JE) return nE.current = JE, void(null === (EE = FE.current) || void 0 === EE || null === (mE = EE.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === mE || mE.focus());
        const uE = NE.current;
        if (uE && nE.current) {
          const EE = VE.current;
          null !== EE && (uE.scrollTop = EE);
          const mE = uE.querySelector(`[data-store-item="${nE.current}"]`);
          if (mE) {
            const XE = mE.getBoundingClientRect(),
              OE = uE.getBoundingClientRect();
            mE.focus({
              preventScroll: null !== EE && XE.bottom > OE.top && XE.top < OE.bottom
            })
          }
          nE.current = null
        }
      }), [JE, XE]), (0, uE.useEffect)((() => {
        sE(null)
      }), [CE.query, JE]), (0, uE.useEffect)((() => {
        if (!RE) return;
        const EE = setTimeout((() => {
          BE(null)
        }), 8e3);
        return () => {
          clearTimeout(EE)
        }
      }), [RE]);
      const tE = lE.superRankInfo,
        Em = lE.getOwnedCosmeticPacks(),
        mm = (0, oI.t)(CE.query),
        Xm = (0, oI.i)({
          mode: mm,
          playerKnown: DE,
          superRankInfo: tE,
          soldTierId: (0, QX.t)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: Em,
          packs: II.p,
          recipient: CE.recipient
        }),
        um = lE.isLoggedIn();
      (0, uE.useEffect)((() => {
        if (!um || !XE) return;
        const EE = (0, cL.g)(lE),
          mE = (0, aX.x)((mE => !0 !== mE.newPlayerDeal && !EE.includes(mE.item))),
          uE = mE && (0, oI.r)(mE, II.p);
        mE && uE && ((0, KE.reportAnalyticsClick)({
          id: "store.login_resume",
          value: mE.item
        }), (0, aX.i)(uE))
      }), [um, XE]);
      const Om = XE && "gift" === mm,
        pm = (0, uE.useRef)(Om);
      pm.current = Om;
      const Um = "none" !== CE.recipient.status,
        Dm = (0, uE.useRef)(!1);
      (0, uE.useEffect)((() => {
        Om ? Um && !Dm.current && (Dm.current = !0, async function(EE) {
          var mE;
          if ("gift" === (null === (mE = (0, PL.k)()) || void 0 === mE ? void 0 : mE.show)) return void JL(PL.d);
          const XE = await (0, fX.getPremiumCurrencyWallet)();
          null !== XE && XE.ungiftable > 0 && EE() && JL(XE)
        }((() => pm.current))) : Dm.current = !1
      }), [Om, Um]);
      const qm = (0, oI.v)({
        superRankDaysLeft: Xm.superRankDaysLeft,
        openedThisSession: bL || XE,
        seenNewItems: (0, aX.f)()
      });
      (0, uE.useEffect)((() => {
        (0, aX.v)(qm)
      }), [qm]);
      const Cm = "self" === mm,
        Im = OL(XE, XE && Cm && "board" === AE.kind);
      if (!XE || !UE) return wE && GE(!1), null;
      const cm = cE > IE,
        Lm = cm && IE <= 700,
        Mm = !Lm && cE <= 420,
        em = "gift" === mm ? (0, oI.n)(CE.recipient) : null,
        Am = null !== QE,
        Pm = "gift" === mm ? {
          name: em,
          cosmetics: CE.recipientCosmetics,
          gift: !0
        } : {
          name: DE && lE.getPlayerName() || null,
          cosmetics: lE.getPlayerCosmetics(),
          gift: !1
        };

      function om(EE, mE) {
        (0, KE.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${mE?"gift":"self"}:${EE}`
        }), mE && (CE.recordGift(mE.name, EE), Jm(mE))
      }

      function Jm(EE) {
        (0, JI.g)({
          name: EE.name,
          cosmetics: EE.cosmetics
        }), oE(TL), BE((mE => {
          var XE;
          return {
            name: EE.name,
            seq: (null !== (XE = null === mE || void 0 === mE ? void 0 : mE.seq) && void 0 !== XE ? XE : 0) + 1
          }
        }))
      }
      async function Tm(EE) {
        var mE, XE;
        if (YE.current) return;
        sE(null), gE(null);
        const uE = "gift" === mm ? {
          name: (0, oI.n)(CE.recipient),
          cosmetics: CE.recipientCosmetics
        } : null;
        if (uE && !uE.name) return void ZE();
        const OE = "superRank" === EE ? (0, QX.t)(Date.now()).id : (0, cI.e)(EE),
          pE = (0, aX.e)();
        YE.current = !0;
        const lE = await (0, AI.h)(OE, null !== (mE = null === uE || void 0 === uE ? void 0 : uE.name) && void 0 !== mE ? mE : null, MX.c, pE);
        if (YE.current = !1, !lE) return;
        SE(EE);
        const UE = await fX.premiumCurrencyWalletStore.purchase(OE, null !== (XE = null === uE || void 0 === uE ? void 0 : uE.name) && void 0 !== XE ? XE : null, lE, pE);
        if (SE(null), UE) return UE === LI.f.rankTierNotSold && (0, nX.c)(OE), void sE(UE);
        om(EE, uE), uE ? (0, PI.h)(lE) : (0, gc.c)(OE)
      }
      const ym = Iu()("Store", {
        StoreGift: "gift" === mm,
        StorePortrait: Lm,
        StoreCompact: Mm
      });
      let bm = null;
      if ("pack" === AE.kind) {
        const EE = AE.pack,
          mE = Xm.packs.find((mE => mE.pack === EE)),
          XE = "error" === CE.recipient.status ? CE.recipient.error : null,
          uE = null !== iE && void 0 !== iE ? iE : XE;
        bm = (0, DX.jsx)(EX.b, {
          ref: FE,
          className: "CosmeticShopContainer",
          clearFoot: !0,
          children: (0, DX.jsx)(eI.e, {
            pack: EE,
            onBack: () => {
              oE(TL)
            },
            onPurchased: () => {
              om(EE, null)
            },
            giftCta: mE && (0, DX.jsx)(iI.k, {
              state: "gift" === mm ? mE.state : "needsRecipient",
              item: EE,
              price: (Hm = EE, "superRank" === Hm ? (0, QX.t)(Date.now()).price : (0, cI.h)(Hm)),
              busy: Am,
              onAct: () => {
                Tm(EE)
              },
              onNeedRecipient: () => {
                vE.current ? vE.current.focus() : (oE(TL), ZE())
              },
              highlight: fE === EE
            }),
            giftNote: uE && OE(uE),
            recipientInput: (0, DX.jsx)(SI.d, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: OE("socialBar:enterPlayerName"),
              giftRecipient: CE,
              inputRef: vE,
              text: CE.query
            }),
            onBuyForYourself: CE.clear,
            ownedPacks: Em,
            startAsGift: "gift" === mm,
            highlightCta: fE === EE
          }, EE)
        })
      }
      var Hm;
      "superRank" === AE.kind && null !== Xm.superRank && (bm = (0, DX.jsx)(EX.b, {
        ref: FE,
        className: Iu()(ym, "StoreDetailView"),
        clearFoot: !0,
        children: (0, DX.jsx)(Bc, {
          state: Xm.superRank.state,
          daysLeft: Xm.superRankDaysLeft,
          wearer: Pm,
          mode: mm,
          giftName: em,
          busy: Am,
          highlight: "superRank" === fE,
          purchaseError: iE,
          onBack: () => {
            oE(TL)
          },
          onChooseRecipient: () => {
            oE(TL), ZE()
          },
          onAct: () => {
            Tm("superRank")
          }
        })
      }));
      const hm = null === bm;
      if (hm && !wE && GE(!0), !hm && !wE) return bm;
      const jm = (0, DX.jsx)(QI.e, {
        selfName: DE ? lE.getPlayerName() : "",
        giftRecipient: CE,
        suggestionsVersion: null !== (mE = null === RE || void 0 === RE ? void 0 : RE.seq) && void 0 !== mE ? mE : 0,
        pulseSignal: hm ? hE : 0,
        focusedSignalRef: zE,
        disabled: Am || !DE,
        self: HE ? "menu" : "radio",
        onAskForName: ZE
      });
      return (0, DX.jsxs)(DX.Fragment, {
        children: [bm, (0, DX.jsx)(EX.b, {
          className: ym,
          style: hm ? void 0 : yL,
          children: (0, DX.jsxs)("div", {
            ref: NE,
            className: "StoreScroller",
            onScroll: EE => {
              hm && (VE.current = EE.currentTarget.scrollTop)
            },
            children: [(cm || eE) && jm, !cm && !eE && hm && (0, DX.jsx)(tm.c, {
              children: (0, DX.jsx)("div", {
                className: Iu()("StoreBarControls", {
                  StoreCompact: Mm
                }),
                children: jm
              })
            }), RE && (0, DX.jsxs)(Lu.e, {
              level: 3,
              className: "StoreNotice StoreNoticeGiftSent",
              onClick: () => {
                BE(null)
              },
              children: [(0, DX.jsx)(MI.b, {
                showSignal: RE.seq
              }), oI.e, " ", OE("store:giftSent", {
                name: RE.name
              })]
            }, RE.seq), !RE && iE && (0, DX.jsx)("div", {
              className: "StoreNotice StoreNoticeError",
              children: OE(iE)
            }), Cm && Im.claimFailed, (0, DX.jsx)(zc, {
              layout: Xm,
              hidden: !hm,
              mountAtOnce: null !== nE.current,
              bundleGift: "gift" === mm ? {
                recipientName: em,
                lookingUp: "pending" === CE.recipient.status,
                busy: Am,
                onNeedRecipient: ZE,
                onSent: EE => {
                  (0, KE.reportAnalyticsClick)({
                    id: "store.purchase_done",
                    value: "gift:superGems"
                  }), Jm({
                    name: EE,
                    cosmetics: CE.recipientCosmetics
                  })
                }
              } : null,
              superRankTotalDays: (0, oI.z)(tE),
              busy: Am,
              highlightItem: fE,
              onOpen: function(EE) {
                (0, KE.reportAnalyticsClick)({
                  id: "store.item_open",
                  value: EE
                }), oE((0, aX.d)(EE))
              },
              onAct: Tm,
              onNeedRecipient: ZE,
              dailyDropTile: Cm && Im.tile,
              rankWearer: Pm,
              portrait: Lm,
              memberCoresShown: "self" === mm && bE,
              dealBanner: "self" === mm && null !== dE && (0, DX.jsx)(AL, {
                view: dE,
                highlight: fE,
                scrollSignal: WE,
                onScrolledIntoView: () => {
                  xE(0)
                }
              })
            }), Im.reveal]
          })
        })]
      })
    }));
    var hL = XE(12485),
      jL = XE(5672),
      zL = XE(3092),
      QL = XE(1865),
      SL = XE(5366),
      iL = XE(5602),
      sL = XE(5504);

    function RL(EE) {
      let {
        children: mE
      } = EE;
      const {
        t: XE
      } = (0, qE.F)();
      return (0, DX.jsxs)(iL.c, {
        className: "SocialMenuBox SocialMenuParty",
        children: [(0, DX.jsx)(sL.e, {
          label: (0, DX.jsxs)(DX.Fragment, {
            children: [(0, DX.jsx)(XX.d, {
              name: "user-group"
            }), " ", XE("socialBar:party")]
          })
        }), (0, DX.jsx)(SL.d, {}), mE]
      })
    }
    var BL = XE(5496),
      fL = XE(5374),
      KL = XE(5526),
      gL = XE(5598),
      WL = XE(5544),
      xL = XE(5400),
      NL = XE(4196),
      FL = XE(3034),
      wL = XE(3137),
      GL = XE(2691),
      vL = XE(5489),
      nL = XE(5484),
      VL = XE(3201),
      YL = XE(1295);

    function kL(EE) {
      uu.e.removeFriendFromState(EE)
    }

    function rL(EE) {
      let {
        friends: mE,
        loading: XE,
        followsLeader: uE,
        showHiddenLocationWarning: OE
      } = EE;
      const {
        t: lE
      } = (0, qE.F)(), {
        userContext: UE
      } = (0, pE.d)();
      return (0, DX.jsxs)(iL.c, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [(0, DX.jsx)(sL.e, {
          label: (0, DX.jsxs)(DX.Fragment, {
            children: [(0, DX.jsx)(XX.d, {
              name: GL.b
            }), " ", lE("socialBar:friends")]
          }),
          meta: (0, DX.jsxs)(DX.Fragment, {
            children: [(0, DX.jsx)(sL.b, {
              count: mE.length
            }), mE.length >= (0, sX.b)(UE.getPlayerRanks()) && (0, DX.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: lE("socialBar:limitReached")
            })]
          })
        }), OE && (0, DX.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, DX.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, DX.jsx)(XX.d, {
              name: "info-circle"
            })
          }), (0, DX.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: lE("socialBar:locationIsHidden")
          })]
        }), XE && (0, DX.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, DX.jsx)(uX.b, {})
        }), !XE && 0 === mE.length && (0, DX.jsx)(gL.d, {
          icon: "user-plus",
          children: lE("socialBar:noFriends")
        }), !XE && mE.length > 0 && (0, DX.jsx)("div", {
          className: "PlayerRows",
          children: (0, DX.jsx)(mD.b, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [mE],
            observerRoot: "SocialMenu",
            children: mE.map(((EE, XE) => (0, DX.jsx)(fL.g, {
              playerSocialPreview: EE,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: kL,
              zIndex: mE.length - XE,
              children: (0, DX.jsx)(fL.d, {
                friend: EE,
                followsLeader: uE,
                analyticsSurface: "social_menu"
              })
            }, `${EE.name}_${EE.isError}`)))
          })
        })]
      })
    }
    var ZL = XE(5470);

    function dL(EE) {
      let {
        show: mE
      } = EE;
      return mE ? (0, DX.jsx)(aL, {}) : null
    }

    function aL() {
      const {
        t: EE
      } = (0, qE.F)(), {
        followsLeader: mE,
        partyInformation: XE
      } = (0, zL.n)(), {
        loading: OE,
        friends: pE,
        requests: lE,
        invites: UE,
        sameNetwork: DE
      } = (0, uu.n)(), {
        hideSocialLocationFrom: CE
      } = (0, LE.m)(["hideSocialLocationFrom"]), IE = YL.k && (0, sX.p)(CE), [cE, ME] = (0, uE.useState)(VL.j);
      (0, uE.useEffect)((() => {
        (0, VL.b)()
      }), []);
      const eE = lE.map((EE => EE.name)),
        {
          state: AE,
          recentRequesters: PE
        } = (0, xL.h)(),
        oE = new Map([...("loaded" === AE.status ? AE.recentPlayers : []).map((EE => [EE.preview.name, EE])), ...PE.map((EE => [EE.name, EE]))]);
      return (0, DX.jsx)(EX.b, {
        children: (0, DX.jsx)("div", {
          className: "SocialMenu",
          children: (0, DX.jsxs)("div", {
            className: "SocialMenuColumns",
            children: [(0, DX.jsxs)("div", {
              className: "SocialMenuSide",
              children: [(0, DX.jsx)(RL, {
                children: !(0, ZL.b)() && (0, DX.jsx)(BL.c, {
                  title: EE("socialBar:inviteFriendsToParty"),
                  players: (0, BL.i)(pE, XE),
                  areFriends: !0,
                  surface: "party_box",
                  shownBeforeMore: 3
                })
              }), (0, DX.jsxs)(iL.c, {
                className: "SocialMenuBox SocialMenuAddFriend",
                children: [(0, DX.jsx)(sL.e, {
                  label: (0, DX.jsxs)(DX.Fragment, {
                    children: [(0, DX.jsx)(XX.d, {
                      name: "user-plus"
                    }), " ", EE("socialBar:addFriend")]
                  })
                }), (0, DX.jsx)(nL.d, {
                  analyticsValue: "social_menu"
                }), (0, DX.jsx)(vL.e, {
                  surface: "social_menu",
                  prefetchOnMount: !0
                })]
              }), UE.length > 0 && (0, DX.jsxs)(iL.c, {
                className: "SocialMenuBox SocialMenuInvites",
                children: [(0, DX.jsx)(sL.e, {
                  label: (0, DX.jsxs)(DX.Fragment, {
                    children: [(0, DX.jsx)(XX.d, {
                      name: "bell"
                    }), " ", EE("socialBar:invites")]
                  }),
                  meta: (0, DX.jsx)(sL.b, {
                    count: UE.length
                  })
                }), UE.map((mE => (0, DX.jsxs)("div", {
                  className: "SocialMenuInvite",
                  children: [(0, DX.jsx)("div", {
                    className: "SocialMenuInviteIcon",
                    children: (0, DX.jsx)(NL.b, {
                      invite: mE
                    })
                  }), (0, DX.jsx)("div", {
                    className: "SocialMenuInviteText",
                    children: (0, DX.jsx)(NL.c, {
                      invite: mE
                    })
                  }), (0, DX.jsx)(mX.o, {
                    className: "SocialMenuInviteJoin SmallTextLight",
                    onClick: () => {
                      (0, FL.f)(mE)
                    },
                    analyticsClick: (0, FL.h)(mE, !0, "social_menu"),
                    children: "playRequest" === mE.destination.kind ? EE("general:accept") : EE("general:join")
                  }), (0, DX.jsx)(QL.g, {
                    tooltipInner: (0, DX.jsx)(DX.Fragment, {
                      children: EE("general:decline")
                    }),
                    delayShow: 0,
                    children: (0, DX.jsx)(mX.j, {
                      className: "SocialMenuInviteDecline",
                      padDefaultFocus: "invite" === (null === cE || void 0 === cE ? void 0 : cE.kind) && cE.inviteId === mE.id,
                      onClick: () => {
                        uu.e.declineInvite(mE.id)
                      },
                      analyticsClick: (0, FL.h)(mE, !1, "social_menu"),
                      children: (0, DX.jsx)(XX.d, {
                        name: "xmark"
                      })
                    })
                  })]
                }, mE.id)))]
              }), (0, DX.jsxs)(iL.c, {
                className: "SocialMenuBox SocialMenuRequests",
                children: [(0, DX.jsx)(sL.e, {
                  label: (0, DX.jsxs)(DX.Fragment, {
                    children: [(0, DX.jsx)(XX.d, {
                      name: GL.f
                    }), " ", EE("socialBar:requests")]
                  }),
                  meta: (0, DX.jsxs)(DX.Fragment, {
                    children: [(0, DX.jsx)(sL.b, {
                      count: lE.length
                    }), lE.length === sX.r && (0, DX.jsx)("span", {
                      className: "SocialSectionTitleLimit",
                      children: EE("socialBar:limitReached")
                    })]
                  })
                }), OE && (0, DX.jsx)("div", {
                  className: "SocialMenuLoading",
                  children: (0, DX.jsx)(uX.b, {})
                }), !OE && 0 === lE.length && (0, DX.jsx)(gL.d, {
                  icon: "user-check",
                  children: EE("socialBar:noFriendRequests")
                }), !OE && lE.length > 0 && (0, DX.jsx)("div", {
                  className: "PlayerRows",
                  children: (0, DX.jsx)(mD.b, {
                    lazyLoadedClassName: "SocialMenuRequestsLazy",
                    observerRoot: "PlayerRows",
                    observerUpdateDeps: [lE],
                    children: lE.map(((mE, XE) => {
                      const uE = oE.get(mE.name);
                      return (0, DX.jsxs)(fL.g, {
                        playerSocialPreview: mE,
                        zIndex: lE.length - XE,
                        padDefaultFocus: (0, VL.h)(cE, mE.name, XE),
                        status: uE && (0, DX.jsx)(WL.e, {
                          gameNameWithVariation: uE.gameNameWithVariation,
                          isPrivateLobby: uE.isPrivateLobby
                        }),
                        children: [(0, DX.jsx)(QL.g, {
                          tooltipInner: (0, DX.jsx)(DX.Fragment, {
                            children: EE("general:accept")
                          }),
                          delayShow: 0,
                          children: (0, DX.jsx)(mX.f, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              ME((0, VL.e)(eE, XE)), (0, wL.i)(mE.name, !0, {
                                source: "social_menu",
                                announceFriend: !1
                              })
                            },
                            analyticsClick: {
                              id: "social.accept_friend_request",
                              value: "social_menu"
                            },
                            children: (0, DX.jsx)(XX.d, {
                              name: "check"
                            })
                          })
                        }), (0, DX.jsx)(QL.g, {
                          tooltipInner: (0, DX.jsx)(DX.Fragment, {
                            children: EE("general:decline")
                          }),
                          delayShow: 0,
                          children: (0, DX.jsx)(mX.j, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              ME((0, VL.e)(eE, XE)), (0, wL.i)(mE.name, !1, {
                                source: "social_menu"
                              })
                            },
                            analyticsClick: {
                              id: "social.decline_friend_request",
                              value: "social_menu"
                            },
                            children: (0, DX.jsx)(XX.d, {
                              name: "xmark"
                            })
                          })
                        })]
                      }, `${mE.name}_${mE.isError}`)
                    }))
                  })
                })]
              }), (0, DX.jsx)(WL.j, {}), YL.k && !OE && DE.length > 0 && (0, DX.jsxs)(iL.c, {
                className: "SocialMenuBox SocialMenuSameNetwork",
                children: [(0, DX.jsx)(sL.e, {
                  label: (0, DX.jsxs)(DX.Fragment, {
                    children: [(0, DX.jsx)(XX.d, {
                      name: "wifi"
                    }), " ", EE("socialBar:sameNetwork")]
                  }),
                  meta: (0, DX.jsx)(sL.b, {
                    count: DE.length
                  })
                }), (0, DX.jsx)(KL.c, {
                  players: DE,
                  friends: pE,
                  followsLeader: mE
                })]
              })]
            }), (0, DX.jsx)("div", {
              className: "SocialMenuSide",
              children: (0, DX.jsx)(rL, {
                friends: pE,
                loading: OE,
                followsLeader: mE,
                showHiddenLocationWarning: IE
              })
            })]
          })
        })
      })
    }
    var tL = XE(5183),
      EM = XE(3208),
      mM = XE(5323),
      XM = XE(2108);
    let uM = null,
      OM = 0;
    var pM = XE(38971),
      lM = XE(1225),
      UM = XE(5145);

    function DM(EE) {
      let {
        count: mE,
        claiming: XE
      } = EE;
      const {
        t: uE
      } = (0, qE.F)();
      return 0 === mE ? null : (0, DX.jsx)(mX.o, {
        className: "SeasonPassClaimAllButton",
        loading: XE,
        onClick: () => {
          kl.b.claimAll().catch((EE => {
            console.error("Failed to claim all season pass rewards", EE)
          }))
        },
        children: uE("seasonPass:claimAll", {
          count: mE
        })
      })
    }

    function qM(EE) {
      let {
        view: mE,
        claiming: XE
      } = EE;
      const {
        t: uE
      } = (0, qE.F)(), {
        userContext: OE
      } = (0, pE.d)(), {
        config: lE,
        state: UE,
        tier: DE,
        xpIntoTier: CE,
        xpForNextTier: IE,
        placeholder: cE
      } = mE, LE = Date.now(), ME = (0, mM.m)(mE, LE), eE = DE >= lE.tierCount, AE = !cE && ME && !eE && IE > 0, PE = IE > 0 && !eE ? Math.min(100, CE / IE * 100) : 100, oE = (0, mM.j)(mE, LE);
      return (0, DX.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, DX.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, DX.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, DX.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: uE("seasonPass:titleSeason", {
                season: (0, dI.O)(uE, UE.seasonId)
              })
            }), (0, DX.jsx)(QL.e, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, DX.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, DX.jsx)("li", {
                  children: uE("seasonPass:infoEarnXp", {
                    xp: pM.b
                  })
                }), (0, DX.jsx)("li", {
                  children: uE("seasonPass:infoTiers", {
                    xp: lE.xpPerTier,
                    tiers: lE.tierCount
                  })
                }), (0, DX.jsx)("li", {
                  children: uE("seasonPass:infoTracks")
                }), (0, DX.jsx)("li", {
                  children: uE("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, DX.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, DX.jsx)(XX.d, {
              name: "hourglass"
            }), " ", ME ? uE("seasonPass:endsIn", {
              time: (0, UM.e)((mE.endsAtMs - LE) / 6e4)
            }) : (0, dI.d)(mE.claimEndsAtMs, uE, LE)]
          })]
        }), (0, DX.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, DX.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, DX.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: uE("seasonPass:tier"),
              "aria-label": cE ? void 0 : `${uE("seasonPass:tier")} ${DE}`,
              children: !cE && DE
            }), (0, DX.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": cE ? void 0 : Math.round(PE),
              "aria-busy": cE,
              children: [(0, DX.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${PE}%`
                }
              }), (0, DX.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!cE && eE && uE("seasonPass:passComplete"), AE && uE("seasonPass:xpProgress", {
                  xp: CE,
                  xpForNextTier: IE
                })]
              })]
            }), AE && (0, DX.jsxs)(DX.Fragment, {
              children: [(0, DX.jsx)(XX.d, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, DX.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: DE + 1
              })]
            })]
          }), (0, DX.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [ME && !eE && oE && (0, DX.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, DX.jsx)(XX.d, {
                name: "angles-up"
              }), " ", uE("seasonPass:xpBoostActive", {
                multiplier: oE.multiplier,
                time: (0, UM.e)(Math.ceil((oE.endsAtMs - LE) / 6e4))
              })]
            }), ME && !eE && !oE && (0, DX.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: uE("seasonPass:playToEarn")
            }), OE.type === lM.b.ANONYMOUS && (0, DX.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: uE("seasonPass:logInToKeep")
            })]
          })]
        }), (0, DX.jsx)(DM, {
          count: mE.claimable.length,
          claiming: XE
        })]
      })
    }
    var CM = XE(5193),
      IM = XE(5021),
      cM = XE(38976),
      LM = XE(38988),
      MM = XE(38979);

    function eM(EE) {
      let {
        view: mE
      } = EE;
      const {
        t: XE,
        selectedLanguage: OE
      } = (0, qE.F)(), {
        config: pE,
        state: lE
      } = mE, UE = pE.tierCount, DE = (0, mM.m)(mE) ? (0, tL.g)(pE, lE.xp, UE) : null, [CE, IE] = (0, uE.useState)(null), cE = (0, uE.useRef)(!0);
      if ((0, uE.useEffect)((() => (cE.current = !0, () => {
          cE.current = !1
        })), []), null === DE && null === CE) return null;
      return (0, DX.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, DX.jsx)(QL.g, {
          tooltipInner: (0, DX.jsx)("div", {
            className: "CircleInfoTooltip",
            children: XE(lE.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, DX.jsx)(mX.o, {
            loading: null !== CE,
            onClick: () => {
              null !== DE && null === CE && (async EE => {
                const mE = (0, tL.f)(pE, {
                  tier: UE,
                  track: lE.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, MM.d)(XE, OE.code, mE, UE, EE)) return;
                IE(EE);
                const uE = await (0, MM.f)(UE, EE);
                cE.current && IE(null), null !== uE && HO.g.showMessage({
                  translationKey: uE
                })
              })(DE)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${UE}:${DE}`
            },
            children: (0, DX.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [XE("seasonPass:unlockAll"), (0, DX.jsx)("span", {
                children: "\xb7"
              }), (0, DX.jsx)(ju.f, {
                amount: null !== DE && void 0 !== DE ? DE : CE
              })]
            })
          })
        })
      })
    }
    var AM = XE(38992),
      PM = XE(38600),
      oM = XE(7186);
    const JM = {
      display: "none"
    };

    function TM(EE) {
      const [mE, XE] = (0, uE.useState)({
        show: EE,
        key: 0,
        hiddenKeys: []
      });
      mE.show !== EE && XE(EE ? {
        ...mE,
        show: EE
      } : {
        show: EE,
        key: mE.key + 1,
        hiddenKeys: [...mE.hiddenKeys, mE.key]
      });
      const OE = mE.hiddenKeys.length > 0;
      return (0, uE.useEffect)((() => {
        if (OE) return (0, EC.g)((() => {
          XE((EE => ({
            ...EE,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: 2e3
        })
      }), [OE]), EE ? {
        keys: [...mE.hiddenKeys, mE.key],
        shownKey: mE.key
      } : {
        keys: mE.hiddenKeys,
        shownKey: null
      }
    }
    const yM = {
        left: 1,
        right: 1
      },
      bM = {
        left: 0,
        right: 0
      };

    function HM(EE) {
      var mE, XE;
      let {
        view: OE,
        claimingKeys: lE,
        hyperWaitingCount: UE,
        onClaim: DE,
        hidden: CE = !1
      } = EE;
      const {
        t: IE
      } = (0, qE.F)(), cE = (0, uE.useRef)(null), LE = (0, uE.useRef)(null);
      (0, aI.d)(LE);
      const {
        config: ME,
        tier: eE,
        xpIntoTier: AE,
        xpForNextTier: PE,
        state: oE
      } = OE, JE = (0, pE.d)().userContext.getOwnedCosmeticPacks(), TE = (0, mM.m)(OE), yE = (0, LM.g)(oE.hasHyperRank, TE), bE = (0, uE.useRef)(!1);
      (0, uE.useLayoutEffect)((() => {
        OE.placeholder || (bE.current = !1)
      }), [OE.placeholder]);
      const HE = null !== (mE = null === (XE = OE.claimable[0]) || void 0 === XE ? void 0 : XE.tier) && void 0 !== mE ? mE : Math.min(eE + 1, ME.tierCount),
        {
          drawn: hE,
          allDrawn: jE,
          show: zE,
          showAll: QE
        } = (0, oM.i)(ME.tierCount, hM, CE),
        SE = (0, uE.useRef)(null);
      (0, uE.useLayoutEffect)((() => {
        const EE = cE.current;
        if (!bE.current) {
          const mE = EE.querySelector(`[data-tier="${HE}"]`).getBoundingClientRect(),
            XE = EE.getBoundingClientRect();
          EE.scrollLeft += mE.left - XE.left - .3 * EE.clientWidth, EE.scrollTop += mE.top - XE.top - .3 * EE.clientHeight, SE.current = {
            left: EE.scrollLeft,
            top: EE.scrollTop
          }
        }
        jE || zE((0, oM.c)(EE, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [HE, OE.placeholder]), (0, uE.useLayoutEffect)((() => {
        if (jE) return;
        const EE = cE.current;
        return (0, oM.e)(EE, (() => {
          zE((0, oM.c)(EE, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [jE, zE]), (0, PM.d)(cE, {
        onWheel: () => {
          bE.current = !0
        }
      });
      const iE = PE > 0 ? AE / PE : 1;
      return (0, DX.jsxs)("div", {
        className: Iu()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !oE.hasHyperRank
        }),
        style: CE ? JM : void 0,
        children: [(0, DX.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, DX.jsxs)("div", {
            className: Iu()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !oE.hasHyperRank || yE
            }),
            ref: LE,
            children: [(0, DX.jsx)(IM.c, {
              track: "hyper",
              name: IE("seasonPass:hyperTrack"),
              locked: !oE.hasHyperRank
            }), (0, DX.jsx)(LM.b, {
              waitingCount: UE,
              hasHyperRank: oE.hasHyperRank,
              accruing: TE
            })]
          }), (0, DX.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, DX.jsx)(IM.c, {
              track: "free",
              name: IE("seasonPass:freeTrack")
            })
          })]
        }), (0, DX.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: cE,
          onPointerDown: () => {
            bE.current = !0
          },
          onScroll: EE => {
            const mE = SE.current,
              {
                scrollLeft: XE,
                scrollTop: uE
              } = EE.currentTarget;
            jE || (null === mE || void 0 === mE ? void 0 : mE.left) === XE && mE.top === uE || QE()
          },
          children: (0, DX.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [ME.tiers.map((EE => {
              const mE = EE.tier,
                XE = function(EE, mE, XE) {
                  if (EE <= mE) return "reached";
                  return XE && EE === mE + 1 ? "earning" : "locked"
                }(mE, eE, TE),
                uE = "earning" === XE,
                pE = mE === ME.tierCount,
                UE = function(EE, mE, XE, uE, OE) {
                  const pE = Math.max(0, Math.min(1, OE));
                  if (EE < mE) return yM;
                  const lE = uE && mE < XE;
                  return EE === mE ? lE ? {
                    left: 1,
                    right: Math.min(1, 2 * pE)
                  } : yM : lE && EE === mE + 1 ? {
                    left: 0 === mE ? pE : Math.max(0, 2 * pE - 1),
                    right: 0
                  } : bM
                }(mE, eE, ME.tierCount, TE, iE);
              return (0, DX.jsx)(jM, {
                tierRewards: EE,
                final: pE,
                drawTiles: pE || mE >= hE.from && mE <= hE.to,
                nodeState: XE,
                roadFillLeft: UE.left,
                roadFillRight: UE.right,
                progress: uE ? iE : 0,
                freeState: OE.tileState({
                  tier: mE,
                  track: "free"
                }),
                hyperState: OE.tileState({
                  tier: mE,
                  track: "hyper"
                }),
                freeClaiming: lE.has((0, mM.s)({
                  tier: mE,
                  track: "free"
                })),
                hyperClaiming: lE.has((0, mM.s)({
                  tier: mE,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, dI.j)(ME, {
                  tier: mE,
                  track: "free"
                }, JE),
                hyperOwnedSuperGems: (0, dI.j)(ME, {
                  tier: mE,
                  track: "hyper"
                }, JE),
                hasHyperRank: oE.hasHyperRank,
                onClaim: DE
              }, mE)
            })), !OE.placeholder && (0, DX.jsx)(eM, {
              view: OE
            })]
          })
        })]
      })
    }
    const hM = 2;
    const jM = (0, uE.memo)((function(EE) {
      let {
        tierRewards: mE,
        final: XE,
        drawTiles: uE,
        nodeState: OE,
        roadFillLeft: pE,
        roadFillRight: lE,
        progress: UE,
        freeState: DE,
        hyperState: qE,
        freeClaiming: CE,
        hyperClaiming: IE,
        freeOwnedSuperGems: cE,
        hyperOwnedSuperGems: LE,
        hasHyperRank: ME,
        onClaim: eE
      } = EE;
      const {
        tier: AE
      } = mE;
      return (0, DX.jsxs)("div", {
        className: Iu()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: XE
        }),
        "data-tier": AE,
        children: [(0, DX.jsx)(SM, {
          tier: AE,
          track: "hyper",
          reward: uE ? mE.hyper : null,
          tileState: qE,
          claiming: IE,
          ownedSuperGems: LE,
          hyperMark: QM(ME, qE),
          final: XE,
          onClaim: eE
        }), (0, DX.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, DX.jsx)(zM, {
            side: "left",
            fill: pE
          }), (0, DX.jsx)(zM, {
            side: "right",
            fill: lE
          }), (0, DX.jsx)(AM.b, {
            tier: AE,
            state: OE,
            progress: UE
          })]
        }), (0, DX.jsx)(SM, {
          tier: AE,
          track: "free",
          reward: uE ? mE.free : null,
          tileState: DE,
          claiming: CE,
          ownedSuperGems: cE,
          hyperMark: null,
          final: XE,
          onClaim: eE
        })]
      })
    }));

    function zM(EE) {
      let {
        side: mE,
        fill: XE
      } = EE;
      return (0, DX.jsx)("span", {
        className: Iu()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === mE,
          SeasonPassTrackRoadRight: "right" === mE,
          SeasonPassTrackRoadFilled: XE >= 1
        }),
        children: XE > 0 && XE < 1 && (0, DX.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": XE
          }
        })
      })
    }

    function QM(EE, mE) {
      return EE ? null : "claimed" === mE ? "bolt" : "padlock"
    }

    function SM(EE) {
      let {
        tier: mE,
        track: XE,
        reward: uE,
        tileState: OE,
        claiming: pE,
        ownedSuperGems: lE,
        hyperMark: UE,
        final: DE,
        onClaim: CE
      } = EE;
      const {
        t: IE
      } = (0, qE.F)();
      return uE ? (0, DX.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${XE}`,
        children: (0, DX.jsx)(CM.g, {
          reward: uE,
          tileState: OE,
          track: XE,
          size: "large",
          onClaim: () => {
            CE({
              tier: mE,
              track: XE
            })
          },
          claiming: pE,
          hyperMark: UE,
          ownedSuperGems: lE,
          onPreview: () => {
            (0, cM.p)(uE, {
              tier: mE,
              track: XE
            })
          },
          children: DE && (0, DX.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: IE("seasonPass:finalReward")
          })
        })
      }) : (0, DX.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${XE}`
      })
    }
    var iM = XE(5339),
      sM = (XE(38996), XE(7146)),
      RM = XE(4976);

    function BM(EE, mE) {
      return null === EE ? {
        name: mE("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : fM(EE)
    }

    function fM(EE) {
      var mE;
      return {
        name: null !== (mE = II.d[EE].displayName) && void 0 !== mE ? mE : EE,
        previewUrl: (0, RM.c)(EE)
      }
    }

    function KM(EE) {
      let {
        className: mE,
        onBeforeOpen: XE
      } = EE;
      const {
        t: uE
      } = (0, qE.F)();
      return (0, Eu.usePurchasesAllowed)() ? (0, DX.jsxs)(mX.o, {
        className: mE,
        onClick: () => {
          null === XE || void 0 === XE || XE(), (0, aX.i)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, DX.jsx)(XX.d, {
          name: "gift"
        }), " ", uE("store:sendGift")]
      }) : null
    }

    function gM(EE, mE, XE) {
      let uE = null;
      return null !== XE && (uE = XE.unlocked[mE] ? 0 : EE.superGems - XE.superGems), {
        pack: EE.pack,
        earnedBy: (0, DX.jsx)(ju.f, {
          amount: EE.superGems
        }),
        toGo: uE
      }
    }

    function WM(EE, mE) {
      (0, cM.l)((0, DX.jsx)(xM, {
        prize: EE,
        accruing: mE
      }))
    }

    function xM(EE) {
      let {
        prize: {
          pack: mE,
          earnedBy: XE,
          toGo: OE,
          topPlaces: pE
        },
        accruing: lE
      } = EE;
      const {
        t: UE
      } = (0, qE.F)(), DE = BM(mE, UE), CE = (0, uE.useMemo)((() => null === mE ? null : (0, dI.l)(mE)), [mE]), IE = function(EE, mE, XE) {
        if (null === mE) return null;
        if (0 === mE) return EE("seasonPass:giftingUnlocked");
        return XE ? EE("seasonPass:giftingPreviewLocked", {
          superGems: mE.toLocaleString()
        }) : EE("seasonPass:seasonOver")
      }(UE, OE, lE);
      return (0, DX.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, DX.jsx)(qL.b, {
          children: DE.name
        }), (0, DX.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, DX.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: XE
          }), (0, DX.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, DX.jsx)(XX.d, {
              name: "gift"
            }), UE("seasonPass:giftingTab")]
          })]
        }), (0, DX.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== CE && (0, DX.jsx)(cM.d, {
            outfit: CE
          }), null === CE && (0, DX.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, DX.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== DE.previewUrl && (0, DX.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: DE.previewUrl,
                alt: "",
                draggable: !1
              }), null === DE.previewUrl && (0, DX.jsx)(XX.d, {
                name: "crown"
              })]
            })
          })]
        }), null === mE && (0, DX.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: UE("seasonPass:giftingUltraCharacterText")
        }), null !== mE && void 0 !== pE && (0, DX.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, DX.jsx)(Xc.b, {
            tier: II.d[mE].tier
          }), UE("seasonPass:giftingTopPrizeText", {
            places: pE
          })]
        }), null !== IE && (0, DX.jsxs)("div", {
          className: Iu()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === OE
          }),
          children: [(0, DX.jsx)(XX.d, {
            name: 0 === OE ? "check" : "lock"
          }), IE]
        }), 0 !== OE && lE && (0, DX.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, DX.jsx)(KM, {
            onBeforeOpen: cM.h
          })
        })]
      })
    }
    var NM = XE(5309);

    function FM(EE) {
      let {
        config: mE,
        own: XE,
        accruing: uE
      } = EE;
      const {
        t: OE
      } = (0, qE.F)(), pE = (0, Eu.usePurchasesAllowed)(), lE = (0, NM.d)(uE && pE);
      return (0, DX.jsxs)(Lu.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, DX.jsxs)("div", {
          children: [(0, DX.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, DX.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: OE("seasonPass:giftingExplainerTitle")
            }), (0, DX.jsx)(QL.e, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, DX.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, DX.jsx)("li", {
                  children: OE("seasonPass:giftingUltraCharacterText")
                }), (0, DX.jsx)("li", {
                  children: OE("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, DX.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: OE("seasonPass:giftingExplainerText")
          })]
        }), (0, DX.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [mE.tiers.map(((EE, mE) => (0, DX.jsx)(wM, {
            prize: gM(EE, mE, XE),
            accruing: uE
          }, EE.pack))), (0, DX.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), mE.topPacks.map(((EE, mE) => {
            let {
              pack: pE,
              places: lE
            } = EE;
            return (0, DX.jsx)(wM, {
              prize: {
                pack: pE,
                earnedBy: OE("seasonPass:giftingTopPlaces", {
                  places: lE
                }),
                toGo: null !== XE && void 0 !== XE && XE.topPacksOwned[mE] ? 0 : null,
                topPlaces: lE
              },
              accruing: uE
            }, pE)
          })), (0, DX.jsx)(wM, {
            prize: {
              pack: null,
              earnedBy: OE("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: uE
          })]
        }), uE && (0, DX.jsx)(KM, {
          className: "SeasonGiftingExplainerCta"
        }), lE && (0, DX.jsx)(NM.b, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function wM(EE) {
      let {
        prize: mE,
        accruing: XE
      } = EE;
      const {
        t: uE
      } = (0, qE.F)(), OE = BM(mE.pack, uE);
      return (0, DX.jsxs)("button", {
        type: "button",
        className: Iu()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === mE.pack
        }),
        onClick: () => {
          WM(mE, XE)
        },
        children: [(0, DX.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== OE.previewUrl && (0, DX.jsx)("img", {
            src: OE.previewUrl,
            alt: "",
            draggable: !1
          }), null === OE.previewUrl && (0, DX.jsx)(XX.d, {
            name: "crown"
          })]
        }), (0, DX.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: OE.name
        }), (0, DX.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: mE.earnedBy
        })]
      })
    }
    XE(38999);
    var GM = XE(7155),
      vM = XE(5180),
      nM = XE(4915);

    function VM(EE) {
      var mE, XE;
      let {
        leaderboard: uE,
        config: OE,
        accruing: lE
      } = EE;
      const {
        t: UE
      } = (0, qE.F)(), DE = (0, sM.i)(uE), CE = (0, RM.c)((0, GM.e)(OE).pack), {
        userContext: IE
      } = (0, pE.d)(), cE = (0, GM.h)(OE.tiers, uE.own.superGems, IE.playerHasRank("developer"), !0 === uE.totalsForAll) ? uE.own.superGems : null, LE = OE.tiers.length, ME = void 0 !== uE.around && uE.around.length > 0 ? uE.around : null, eE = null !== ME && ME[0].rank > (null !== (mE = null === (XE = uE.entries.at(-1)) || void 0 === XE ? void 0 : XE.rank) && void 0 !== mE ? mE : 0) + 1;
      return (0, DX.jsxs)(Lu.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, DX.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: UE("seasonPass:giftingLeaderboard")
        }), 0 === uE.entries.length && (0, DX.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: UE("seasonPass:giftingEmpty")
        }), uE.entries.length > 0 && (0, DX.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: uE.entries.map((EE => (0, DX.jsx)(YM, {
            entry: EE,
            totalsForAll: !0 === uE.totalsForAll,
            config: OE,
            accruing: lE,
            topPackUrl: CE,
            lastTier: LE
          }, EE.player.name)))
        }), null !== ME && (0, DX.jsxs)("div", {
          className: Iu()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === uE.totalsForAll
          }),
          children: [eE && (0, DX.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, DX.jsx)(XX.d, {
              name: "ellipsis"
            })
          }), (0, DX.jsx)("ol", {
            className: Iu()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !eE
            }),
            role: "list",
            children: ME.map((EE => (0, DX.jsx)(YM, {
              entry: EE,
              totalsForAll: !0 === uE.totalsForAll,
              config: OE,
              accruing: lE,
              topPackUrl: CE,
              lastTier: LE
            }, EE.player.name)))
          })]
        }), null === ME && null !== DE && (0, DX.jsxs)("div", {
          className: Iu()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === uE.totalsForAll
          }),
          children: ["number" === typeof DE && (0, DX.jsxs)(DX.Fragment, {
            children: [(0, DX.jsx)("span", {
              className: "SeasonGiftingRank",
              children: DE.toLocaleString()
            }), (0, DX.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: UE("seasonPass:giftingYou")
            })]
          }), "unnumbered" === DE && (0, DX.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: UE("seasonPass:giftingYou")
          }), "unranked" === DE && (0, DX.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: UE("seasonPass:giftingNotRanked", {
              places: vM.f.toLocaleString()
            })
          }), (0, DX.jsx)(ZM, {
            superGems: cE,
            lastTier: LE
          })]
        })]
      })
    }

    function YM(EE) {
      let {
        entry: mE,
        totalsForAll: XE,
        config: uE,
        accruing: OE,
        topPackUrl: pE,
        lastTier: lE
      } = EE;
      const {
        t: UE
      } = (0, qE.F)();
      return (0, DX.jsxs)("li", {
        className: Iu()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: mE.isOwn,
          SeasonGiftingRowTop: null !== mE.topPlace
        }),
        children: [(0, DX.jsx)("span", {
          className: "SeasonGiftingRank",
          children: mE.rank.toLocaleString()
        }), (0, DX.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, DX.jsx)(nM.h, {
            playerSocialPreview: {
              ...mE.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), XE && (0, DX.jsx)(rM, {
          topPlace: mE.topPlace,
          config: uE,
          accruing: OE
        }), !XE && (0, DX.jsxs)(DX.Fragment, {
          children: [1 === mE.topPlace && (0, DX.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: UE("seasonPass:giftingWinsCharacter"),
            "aria-label": UE("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, DX.jsx)(XX.d, {
              name: "crown"
            })
          }), null !== mE.topPlace && null !== pE && (0, DX.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: pE,
            alt: UE("seasonPass:giftingWinsCape"),
            title: UE("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, DX.jsx)(ZM, {
          superGems: mE.superGems,
          lastTier: lE
        })]
      })
    }
    const kM = {
      seasonGifting1GiftBot: "robot"
    };

    function rM(EE) {
      let {
        topPlace: mE,
        config: XE,
        accruing: uE
      } = EE;
      const {
        t: OE
      } = (0, qE.F)(), lE = (0, pE.d)().userContext.getOwnedCosmeticPacks();
      if (null === mE) return null;
      const UE = [];
      1 === mE && UE.push({
        key: "ultra",
        name: OE("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: OE("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const DE = [...XE.topPacks].sort(((EE, mE) => EE.places - mE.places));
      for (const {
          pack: pE,
          places: qE
        }
        of DE)
        if (mE <= qE) {
          var CE;
          const EE = fM(pE);
          UE.push({
            key: pE,
            name: EE.name,
            previewUrl: EE.previewUrl,
            icon: null !== (CE = kM[pE]) && void 0 !== CE ? CE : null,
            prize: {
              pack: pE,
              earnedBy: OE("seasonPass:giftingTopPlaces", {
                places: qE
              }),
              toGo: lE.includes(pE) ? 0 : null,
              topPlaces: qE
            }
          })
        } return (0, DX.jsx)(DX.Fragment, {
        children: UE.map((EE => {
          let {
            key: mE,
            name: XE,
            previewUrl: OE,
            icon: pE,
            prize: lE
          } = EE;
          return (0, DX.jsxs)("button", {
            type: "button",
            className: Iu()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === pE
            }),
            title: XE,
            "aria-label": XE,
            onClick: () => {
              WM(lE, uE)
            },
            children: [null !== pE && (0, DX.jsx)(XX.d, {
              name: pE
            }), null === pE && null !== OE && (0, DX.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: OE,
              alt: "",
              draggable: !1
            })]
          }, mE)
        }))
      })
    }

    function ZM(EE) {
      let {
        superGems: mE,
        lastTier: XE
      } = EE;
      const {
        t: uE
      } = (0, qE.F)();
      return null === mE ? (0, DX.jsx)(QL.e, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: uE("seasonPass:giftingTotalsHidden", {
          tier: XE
        })
      }) : (0, DX.jsx)(ju.f, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: mE
      })
    }

    function dM(EE) {
      var mE, XE;
      let {
        config: OE,
        own: pE,
        accruing: lE
      } = EE;
      const {
        t: UE
      } = (0, qE.F)(), DE = null !== (mE = null === pE || void 0 === pE ? void 0 : pE.superGems) && void 0 !== mE ? mE : 0, CE = null !== (XE = null === pE || void 0 === pE ? void 0 : pE.unlocked) && void 0 !== XE ? XE : [], IE = OE.tiers[OE.tiers.length - 1], cE = null !== pE && CE.every(Boolean), LE = Math.min((0, GM.b)(OE.tiers, DE), OE.tiers.length - 1);
      return (0, DX.jsxs)(Lu.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, DX.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, DX.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: UE("seasonPass:giftingYourGifts")
          }), cE && lE && (0, DX.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: UE("seasonPass:giftingAllUnlocked")
          }), !lE && (0, DX.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: UE("seasonPass:seasonOver")
          })]
        }), null !== pE && (0, DX.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": UE("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": IE.superGems,
          "aria-valuenow": Math.min(DE, IE.superGems),
          "aria-valuetext": UE("seasonPass:giftingTotalA11y", {
            superGems: DE.toLocaleString()
          })
        }), (0, DX.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: OE.tiers.map(((EE, mE) => {
            const XE = fM(EE.pack),
              qE = (0, sM.e)(OE.tiers, mE, DE);
            return (0, DX.jsxs)(uE.Fragment, {
              children: [(0, DX.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, DX.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * qE + "%"
                  }
                }), null !== pE && mE === LE && (0, DX.jsx)(Lu.e, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": qE
                  },
                  children: (0, DX.jsx)(ju.f, {
                    amount: DE
                  })
                })]
              }), (0, DX.jsxs)("button", {
                type: "button",
                className: Iu()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: CE[mE]
                }),
                onClick: () => {
                  WM(gM(EE, mE, pE), lE)
                },
                children: [(0, DX.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, DX.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: UE("seasonPass:previewTier", {
                      tier: mE + 1
                    })
                  }), null !== XE.previewUrl && (0, DX.jsx)("img", {
                    src: XE.previewUrl,
                    alt: "",
                    draggable: !1
                  }), CE[mE] && (0, DX.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: UE("seasonPass:giftingUnlocked"),
                    children: (0, DX.jsx)(XX.d, {
                      name: "check"
                    })
                  })]
                }), (0, DX.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: XE.name
                }), (0, DX.jsx)(ju.f, {
                  className: "SeasonGiftingRoadAmount",
                  amount: EE.superGems
                })]
              })]
            }, EE.pack)
          }))
        })]
      })
    }

    function aM(EE) {
      let {
        message: mE,
        onRetry: XE
      } = EE;
      const {
        t: uE
      } = (0, qE.F)();
      return (0, DX.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, DX.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: mE
        }), (0, DX.jsx)(mX.f, {
          className: "SeasonPassScreenRetry",
          onClick: XE,
          children: uE("seasonPass:retry")
        })]
      })
    }
    var tM = XE(7163);

    function Ee(EE) {
      let {
        seasonId: mE,
        config: XE,
        accruing: uE
      } = EE;
      const {
        t: OE
      } = (0, qE.F)(), {
        state: lE,
        retry: UE
      } = (0, tM.e)(mE, !0), DE = (0, pE.d)().userContext.getOwnedCosmeticPacks(), CE = "loaded" === lE.status ? {
        superGems: lE.leaderboard.own.superGems,
        unlocked: (0, sM.l)(XE.tiers, lE.leaderboard.own.superGems, DE),
        topPacksOwned: XE.topPacks.map((EE => {
          let {
            pack: mE
          } = EE;
          return DE.includes(mE)
        }))
      } : null;
      return (0, DX.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, DX.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === lE.status && (0, DX.jsxs)(DX.Fragment, {
            children: [(0, DX.jsx)(dM, {
              config: XE,
              own: null,
              accruing: uE
            }), (0, DX.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, DX.jsx)(uX.b, {})
            })]
          }), "error" === lE.status && (0, DX.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, DX.jsx)(aM, {
              message: OE("seasonPass:errorLoadGifting"),
              onRetry: UE
            })
          }), "loaded" === lE.status && null !== CE && (0, DX.jsxs)(DX.Fragment, {
            children: [(0, DX.jsx)(dM, {
              config: XE,
              own: CE,
              accruing: uE
            }), (0, DX.jsx)(VM, {
              leaderboard: lE.leaderboard,
              config: XE,
              accruing: uE
            })]
          })]
        }), (0, DX.jsx)(FM, {
          config: XE,
          own: CE,
          accruing: uE
        })]
      })
    }
    var me = XE(10185);

    function Xe(EE) {
      let {
        show: mE
      } = EE;
      const {
        keys: XE,
        shownKey: uE
      } = TM(mE);
      return (0, DX.jsx)(DX.Fragment, {
        children: XE.map((EE => (0, DX.jsx)(ue, {
          show: EE === uE
        }, EE)))
      })
    }

    function ue(EE) {
      let {
        show: mE
      } = EE;
      const {
        t: XE
      } = (0, qE.F)(), OE = (0, kl.e)();
      (0, uE.useEffect)((() => mE ? cM.h : void 0), [mE]);
      const [lE, UE] = (0, EM.g)(mE, (EE => {
        (0, KE.reportAnalyticsClick)({
          id: "season_pass.open",
          value: EE
        })
      })), {
        userContext: DE
      } = (0, pE.d)(), CE = "loaded" === OE.status ? OE.view : "noSeason" === OE.status ? null : function(EE) {
        var mE;
        let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const uE = (0, pc.C)(XE),
          OE = (0, XM.f)(uE);
        if (null === OE) return null;
        if ((null === (mE = uM) || void 0 === mE ? void 0 : mE.config) !== OE || uM.state.hasHyperRank !== EE || OM !== (0, pc.h)()) {
          OM = (0, pc.h)();
          const mE = {
            seasonId: OE.seasonId,
            seasonNumber: OE.seasonNumber,
            xp: 0,
            endsInMs: OE.endsAtMs - uE,
            claimEndsInMs: OE.endsAtMs + OE.claimGraceMs - uE,
            hasHyperRank: EE,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          uM = {
            ...(0, mM.g)(OE, mE, XE),
            claimable: [],
            placeholder: !0
          }
        }
        return uM
      }(DE.getPlayerRanks().includes("hyper"));
      return (0, DX.jsxs)(EX.b, {
        className: "SeasonPassScreen",
        style: mE ? void 0 : JM,
        bleed: !0,
        children: [null === CE && "loading" === OE.status && (0, DX.jsx)(uX.b, {}), null === CE && "error" === OE.status && (0, DX.jsx)(Oe, {}), "noSeason" === OE.status && (0, DX.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, DX.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, dI.f)(XE)
          })
        }), null !== CE && (0, DX.jsx)(le, {
          show: mE,
          view: CE,
          claimingKeys: "loaded" === OE.status ? OE.claimingKeys : pe,
          loadFailed: "error" === OE.status,
          tab: lE,
          onTabChange: UE
        })]
      })
    }

    function Oe() {
      const {
        t: EE
      } = (0, qE.F)();
      return (0, DX.jsx)(aM, {
        message: EE("seasonPass:errorLoad"),
        onRetry: () => {
          kl.b.retry()
        }
      })
    }
    const pe = new Set;

    function le(EE) {
      let {
        show: mE,
        view: XE,
        claimingKeys: OE,
        loadFailed: pE,
        tab: lE,
        onTabChange: UE
      } = EE;
      const {
        t: DE
      } = (0, qE.F)(), CE = XE.config.gifting, IE = null !== CE && "gifting" === lE, cE = XE.config.tiers.filter((EE => "needsHyper" === XE.tileState({
        tier: EE.tier,
        track: "hyper"
      }))).length, LE = OE.size > 0, ME = (0, iM.H)(), eE = (0, uE.useRef)({
        view: XE,
        itemsEnabled: ME
      });
      eE.current = {
        view: XE,
        itemsEnabled: ME
      };
      const AE = (0, uE.useCallback)((EE => {
          const {
            view: mE,
            itemsEnabled: XE
          } = eE.current, uE = (0, tL.f)(mE.config, EE);
          null !== uE && (0, mM.p)(uE, mE, XE) ? (0, cM.p)(uE, EE) : function(EE) {
            kl.b.claim(EE).catch((EE => {
              console.error("Failed to claim season pass reward", EE)
            }))
          }(EE)
        }), []),
        {
          body: PE,
          pageTabs: oE
        } = (0, uE.useContext)(tm.f);
      (0, me.f)(PE, mE && null !== CE && oE, (EE => {
        UE(1 === EE ? "gifting" : "pass")
      }));
      const {
        keys: JE,
        shownKey: TE
      } = TM(!IE && !pE);
      return (0, DX.jsxs)("div", {
        className: Iu()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: IE,
          SeasonPassScreenPlaceholder: XE.placeholder
        }),
        children: [(0, DX.jsx)(qM, {
          view: XE,
          claiming: LE
        }), mE && null !== CE && !oE && (0, DX.jsx)(DC.d, {
          tabs: [{
            value: "pass",
            icon: "ticket-perforated",
            label: DE("seasonPass:passTab")
          }, {
            value: "gifting",
            icon: "gift",
            label: DE("seasonPass:giftingTab")
          }],
          value: lE,
          ariaLabel: DE("seasonPass:title"),
          onChange: UE,
          swipeable: !0
        }), IE && (0, DX.jsx)(Ee, {
          seasonId: XE.state.seasonId,
          config: CE,
          accruing: (0, mM.m)(XE)
        }, XE.state.seasonId), !IE && pE && (0, DX.jsx)(Oe, {}), JE.map((EE => {
          const pE = !mE || EE !== TE;
          return (0, DX.jsxs)(uE.Fragment, {
            children: [(0, DX.jsx)(HM, {
              view: XE,
              claimingKeys: OE,
              hyperWaitingCount: cE,
              onClaim: AE,
              hidden: pE
            }), (0, DX.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: pE ? JM : void 0,
              children: [(0, DX.jsx)(DM, {
                count: XE.claimable.length,
                claiming: LE
              }), (0, DX.jsx)(LM.b, {
                waitingCount: cE,
                hasHyperRank: XE.state.hasHyperRank,
                accruing: (0, mM.m)(XE)
              })]
            })]
          }, EE)
        }))]
      })
    }
    var Ue = XE(4627);

    function De() {
      return (0, DX.jsx)(Ue.c, {
        source: "menuWallet",
        className: "MenuBarWallet"
      })
    }
    var qe = XE(1617);

    function Ce(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return XE => (0, DX.jsxs)(DX.Fragment, {
        children: [(0, DX.jsx)("span", {
          className: XE,
          children: EE
        }), mE]
      })
    }

    function Ie(EE) {
      return (0, eE.q)((0, eE.z)(EE))
    }

    function ce() {
      const {
        t: EE
      } = (0, qE.F)(), {
        gameState: mE
      } = (0, LE.m)(["gameState"]), XE = (0, kl.i)(), uE = wC(), OE = !!(0, UE.l)("canCustomiseChar"), pE = (0, nC.e)(), lE = "inGame" === mE, CE = EE => () => {
        ME.f.openPage(EE)
      }, IE = [{
        key: Ie(PE.o.SETTINGS),
        page: PE.o.SETTINGS,
        seasonPassTab: null,
        icon: "gear",
        title: EE("general:settings"),
        name: Ce(EE("general:settings")),
        open: CE(PE.o.SETTINGS),
        Shown: null
      }];
      if (lE && !OE || IE.push({
          key: Ie(PE.o.CUSTOMISATION),
          page: PE.o.CUSTOMISATION,
          seasonPassTab: null,
          icon: "shirt",
          title: EE("general:customize"),
          name: Ce(EE("general:customize")),
          open: CE(PE.o.CUSTOMISATION),
          Shown: null
        }), DE.featureFlags.useSocialFeatures && IE.push({
          key: Ie(PE.o.SOCIAL),
          page: PE.o.SOCIAL,
          seasonPassTab: null,
          icon: "user-group",
          title: EE("socialBar:social"),
          name: Ce(EE("socialBar:social"), (0, DX.jsx)(lI.d, {})),
          open: () => {
            (0, KE.reportAnalyticsClick)({
              id: "social.open_menu",
              value: "menu_tab"
            }), ME.f.openPage(PE.o.SOCIAL)
          },
          Shown: null
        }), XE) {
        const mE = null !== XE.gifting;
        IE.push({
          key: Ie(PE.o.SEASON_PASS),
          page: PE.o.SEASON_PASS,
          seasonPassTab: mE ? "pass" : null,
          icon: "ticket-perforated",
          title: EE("seasonPass:title"),
          name: Ce(EE("seasonPass:title")),
          open: () => {
            (0, EM.e)("menuTab")
          },
          Shown: null
        }), mE && IE.push({
          key: `${Ie(PE.o.SEASON_PASS)}_gifting`,
          page: PE.o.SEASON_PASS,
          seasonPassTab: "gifting",
          icon: "gift",
          title: EE("seasonPass:giftingTab"),
          name: Ce(EE("seasonPass:giftingTab")),
          open: () => {
            (0, EM.e)("menuTab", "gifting")
          },
          Shown: null
        })
      }
      if (AC) {
        const {
          Label: EE,
          Shown: mE
        } = AC;
        IE.push({
          key: Ie(PE.D),
          page: PE.D,
          seasonPassTab: null,
          icon: "trophy",
          title: null,
          name: mE => (0, DX.jsx)(EE, {
            nameClassName: mE
          }),
          open: CE(PE.D),
          Shown: mE
        })
      }
      return uE.shown && IE.push({
        key: Ie(PE.o.COSMETIC_SHOP),
        page: PE.o.COSMETIC_SHOP,
        seasonPassTab: null,
        icon: "store",
        title: EE("store:title"),
        name: Ce(EE("store:title"), (0, DX.jsx)(GC, {
          badge: uE.badge
        })),
        open: CE(PE.o.COSMETIC_SHOP),
        Shown: null
      }), pE && IE.push({
        key: Ie(PE.o.LOBBY_LEADERBOARD),
        page: PE.o.LOBBY_LEADERBOARD,
        seasonPassTab: null,
        icon: vC.i.icon,
        title: EE("general:lobby"),
        name: Ce(EE("general:lobby")),
        open: vC.i.open,
        Shown: null
      }), IE
    }

    function Le(EE) {
      let {
        entry: mE,
        children: XE
      } = EE;
      const {
        Shown: uE
      } = mE;
      return null === uE ? (0, DX.jsx)(DX.Fragment, {
        children: XE
      }) : (0, DX.jsx)(uE, {
        children: XE
      })
    }

    function Me(EE, mE, XE) {
      return EE.page === mE && (null === EE.seasonPassTab || EE.seasonPassTab === XE)
    }
    var ee = XE(1433);
    const Ae = ["full", "named", "compact", "icons"];

    function Pe(EE) {
      var mE;
      let {
        entry: XE,
        open: uE,
        joined: OE,
        inGame: pE
      } = EE;
      const lE = {
          ...pE ? {
            role: "button"
          } : (0, mX.db)({
            focusOnClick: !1
          }),
          ...qe.e
        },
        UE = (0, oq.c)((EE => {
          (0, mX._)(EE.currentTarget), uE || XE.open()
        }), "pointerup");
      return (0, DX.jsxs)("div", {
        ...lE,
        ...(0, KE.getAnalyticsClickAttributes)({
          id: "menu.page_tab",
          value: XE.key
        }, uE),
        onPointerDown: EE => {
          lE.onPointerDown(EE), UE.onPointerDown(EE)
        },
        onPointerUp: EE => {
          lE.onPointerUp(EE), UE.onPointerUp(EE)
        },
        onClick: UE.onClick,
        title: null !== (mE = XE.title) && void 0 !== mE ? mE : void 0,
        "aria-current": uE ? "page" : void 0,
        "data-pad-tab": !0,
        "data-pad-selected": uE ? "true" : void 0,
        className: Iu()("MenuPageTab", {
          MenuPageTabOpen: uE,
          MenuPageTabJoined: OE
        }),
        children: [(0, DX.jsx)(XX.d, {
          name: XE.icon,
          fixedWidth: !0
        }), XE.name("MenuPageTabName")]
      })
    }

    function oe(EE) {
      let {
        page: mE
      } = EE;
      const {
        t: XE
      } = (0, qE.F)(), {
        gameState: OE
      } = (0, LE.m)(["gameState"]), pE = ce(), lE = (0, EM.j)(), [UE, DE] = (0, uE.useState)(null), [CE, IE] = (0, uE.useState)(null);
      ! function(EE, mE) {
        (0, uE.useLayoutEffect)((() => {
          if (!EE || !mE) return;
          const XE = EE.parentElement,
            uE = () => mE.offsetWidth <= EE.clientWidth + 1,
            OE = new ResizeObserver((() => {
              var EE;
              if ((0, ee.r)(window.innerWidth, window.innerHeight)) return void(XE.dataset.pageTabs = "dropdown");
              let mE = Ae.indexOf(null !== (EE = XE.dataset.pageTabs) && void 0 !== EE ? EE : "");
              if (-1 === mE && (mE = void 0 === XE.dataset.pageTabs ? 0 : Ae.length - 1, XE.dataset.pageTabs = Ae[mE]), uE()) {
                for (; mE > 0; mE--)
                  if (XE.dataset.pageTabs = Ae[mE - 1], !uE()) return void(XE.dataset.pageTabs = Ae[mE])
              } else {
                for (mE++; mE < Ae.length; mE++)
                  if (XE.dataset.pageTabs = Ae[mE], uE()) return;
                XE.dataset.pageTabs = "dropdown"
              }
            }));
          OE.observe(XE), OE.observe(EE), OE.observe(mE);
          for (const mE of XE.children)
            if (mE !== EE) {
              OE.observe(mE);
              for (const EE of mE.children) OE.observe(EE)
            } return () => {
            OE.disconnect(), delete XE.dataset.pageTabs
          }
        }), [EE, mE])
      }(UE, CE);
      const cE = "inGame" === OE;
      return (0, DX.jsx)("div", {
        ref: DE,
        className: "MenuPageTabs",
        children: (0, DX.jsx)("div", {
          ref: IE,
          className: "MenuPageTabsRow",
          role: "group",
          "aria-label": XE("settingsMenu:menuPages"),
          "data-pad-tabs": "1",
          children: pE.map(((EE, XE) => (0, DX.jsx)(Le, {
            entry: EE,
            children: (0, DX.jsx)(Pe, {
              entry: EE,
              open: Me(EE, mE, lE),
              joined: XE > 0 && pE[XE - 1].page === EE.page,
              inGame: cE
            })
          }, EE.key)))
        })
      })
    }
    var Je = XE(2200);

    function Te(EE) {
      let {
        entryKey: mE,
        onCount: XE
      } = EE;
      return (0, uE.useEffect)((() => (XE(mE, 1), () => {
        XE(mE, -1)
      })), [mE, XE]), null
    }

    function ye(EE) {
      let {
        entry: mE,
        onTouchPick: XE
      } = EE;
      const uE = (0, oq.c)((() => {
        XE(mE)
      }), "pointerup");
      return (0, DX.jsxs)("div", {
        ...qe.e,
        onPointerDown: EE => {
          qe.e.onPointerDown(EE), uE.onPointerDown(EE)
        },
        onPointerUp: EE => {
          qe.e.onPointerUp(EE), uE.onPointerUp(EE)
        },
        className: "MenuPageTabsDropdownRow",
        children: [(0, DX.jsx)(XX.d, {
          name: mE.icon,
          fixedWidth: !0
        }), mE.name("MenuPageTabsDropdownRowName")]
      })
    }

    function be(EE) {
      var mE, XE;
      let {
        page: OE
      } = EE;
      const {
        t: pE
      } = (0, qE.F)(), {
        gameState: lE
      } = (0, LE.m)(["gameState"]), UE = ce(), DE = (0, EM.j)(), CE = (0, uE.useRef)(null), [IE, cE] = (0, uE.useState)((() => new Map)), ME = (0, uE.useCallback)(((EE, mE) => {
        cE((XE => {
          var uE;
          return new Map(XE).set(EE, (null !== (uE = XE.get(EE)) && void 0 !== uE ? uE : 0) + mE)
        }))
      }), []);
      (0, uE.useEffect)((() => {
        const EE = CE.current;
        return (0, Je.d)((() => (0, Je.y)() && (0, uO.g)(EE)))
      }), []), (0, uE.useEffect)((() => {
        const EE = CE.current,
          mE = new ResizeObserver((mE => {
            let [XE] = mE;
            0 === XE.contentRect.height && (0, uO.g)(EE)
          }));
        return mE.observe(EE), () => {
          mE.disconnect()
        }
      }), []);
      const eE = UE.filter((EE => null !== EE.Shown)),
        AE = UE.filter((EE => {
          var mE;
          return null === EE.Shown || (null !== (mE = IE.get(EE.key)) && void 0 !== mE ? mE : 0) > 0
        })),
        PE = UE.find((EE => Me(EE, OE, DE))),
        oE = EE => {
          EE !== PE && ((0, KE.reportAnalyticsClick)({
            id: "menu.page_tab",
            value: EE.key
          }), EE.open())
        },
        JE = EE => {
          (0, uO.g)(CE.current), oE(EE)
        };
      return (0, DX.jsxs)("div", {
        ref: CE,
        className: "MenuPageTabsDropdown",
        onPointerDownCapture: EE => {
          (0, mX._)(EE.currentTarget)
        },
        children: [eE.map((EE => (0, DX.jsx)(Le, {
          entry: EE,
          children: (0, DX.jsx)(Te, {
            entryKey: EE.key,
            onCount: ME
          })
        }, EE.key))), (0, DX.jsx)(uO.e, {
          options: AE.map((EE => ({
            value: EE.key,
            label: (0, DX.jsx)(ye, {
              entry: EE,
              onTouchPick: JE
            })
          }))),
          value: null !== (mE = null === PE || void 0 === PE ? void 0 : PE.key) && void 0 !== mE ? mE : "",
          label: (0, DX.jsxs)(DX.Fragment, {
            children: [(0, DX.jsx)(XX.d, {
              name: null !== (XE = null === PE || void 0 === PE ? void 0 : PE.icon) && void 0 !== XE ? XE : "layer-group",
              fixedWidth: !0
            }), (0, DX.jsxs)("span", {
              className: "MenuPageTabsDropdownCurrent",
              children: [null === PE || void 0 === PE ? void 0 : PE.name("MenuPageTabsDropdownName"), void 0 === PE && (0, DX.jsx)("span", {
                className: "MenuPageTabsDropdownName",
                children: pE("settingsMenu:menuPages")
              })]
            })]
          }),
          keyboard: "inGame" !== lE,
          controlClassName: "MenuPageTabsDropdownControl",
          menuClassName: "MenuPageTabsDropdownMenu",
          onChange: EE => {
            const mE = AE.find((mE => mE.key === EE.value));
            oE(mE)
          }
        })]
      })
    }
    var He = XE(39006),
      he = XE(4124),
      je = XE(39010),
      ze = XE(39014),
      Qe = XE(5951),
      Se = XE(39021),
      ie = XE(1403);
    const se = (0, uE.lazy)((() => Promise.all([XE.e(147), XE.e(253), XE.e(254)]).then((() => XE(42080))).then((EE => ({
      default: EE.CodeEditor
    })))));

    function Re() {
      ME.f.openPage(PE.o.WORLD_CODE)
    }

    function Be() {
      null === ME.f.topDialog() ? ME.f.close() : ME.f.closePage(PE.o.WORLD_CODE)
    }
    const fe = (0, uE.memo)((function(EE) {
        let {
          show: mE
        } = EE;
        const {
          gameState: XE
        } = (0, LE.m)(["gameState"]);
        return "inGame" === XE && (0, DX.jsx)(uE.Suspense, {
          fallback: null,
          children: (0, DX.jsx)(se, {
            show: mE,
            onOpen: Re,
            onClose: Be,
            isLobbyCode: !0
          })
        })
      })),
      Ke = (0, MC.b)() ? (0, uE.lazy)((() => Promise.all([XE.e(307), XE.e(301), XE.e(305), XE.e(309), XE.e(344), XE.e(345)]).then((() => XE(44092))))) : null,
      ge = (0, uE.memo)((function() {
        const {
          t: EE
        } = (0, qE.F)(), {
          gameState: mE,
          crosshairGameView: XE,
          everythingMenuOverLoadingScreen: lE,
          worldPanelHud: UE
        } = (0, LE.m)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), CE = (0, He.d)("legacyNavigationBar"), IE = (0, ME.j)(), cE = (0, ie.c)(IE), AE = (0, eE.x)(cE), oE = (0, eE.p)(cE), TE = (0, eE.o)(IE), yE = (0, eE.h)(IE), bE = "inGame" === mE, {
          userContext: HE
        } = (0, pE.d)(), hE = (0, Eu.usePurchasesAllowed)(), [jE, zE] = (0, uE.useState)(null), QE = (0, uE.useRef)(null), SE = (0, eE.l)(IE, PE.o.CUSTOMISATION);
        (0, uE.useEffect)((() => {
          SE && (0, KE.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, he.e)()
          })
        }), [SE]), (0, uE.useEffect)((() => {
          !yE && LE.e.get("everythingMenuOverLoadingScreen") && LE.e.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [yE]);
        const iE = AE === PE.o.SHOP,
          sE = (0, uE.useRef)(null),
          RE = (0, uE.useCallback)((() => null !== sE.current && (0, hL.h)(sE.current)), []);
        (0, uE.useEffect)((() => ME.f.registerStepBack(RE)), [RE]);
        const BE = yE && !XE && null === (0, eE.J)(IE),
          fE = !(0, DE.isMobileApp)() && (0, Qe.l)() && (0, mU.g)(HE.getPlayerRanks()),
          gE = fE && BE && AE !== PE.o.COSMETIC_SHOP && AE !== PE.o.WORLD_CODE,
          WE = !bE,
          xE = BE && WE;
        let NE = WE || AE === PE.D ? "1" : "0.85";
        null !== UE && (NE = "0"), (0, uE.useLayoutEffect)((() => {
          if (xE) return LE.e.set({
            menuCoversPage: !0
          }), () => {
            LE.e.set({
              menuCoversPage: !1
            })
          }
        }), [xE]), (0, ze.b)("EverythingMenuShown", BE), (0, ze.b)("EverythingMenuCoversPage", xE);
        const FE = (0, uE.useRef)(null),
          wE = BE && bE;
        (0, je.h)(FE, wE && oE, ".PauseMenuLeave", "leave"), (0, je.h)(FE, wE, ".EverythingMenuBody", "menu");
        const GE = null !== AE && !iE,
          vE = GE && AE !== PE.o.WORLD_CODE && CE,
          [nE, VE] = (0, uE.useState)(null),
          [YE, kE] = (0, uE.useState)(null),
          rE = (0, uE.useMemo)((() => ({
            page: nE,
            tabs: YE,
            body: sE,
            pageTabs: vE
          })), [nE, YE, vE]),
          [ZE, dE] = (0, uE.useState)(0),
          aE = ZE > 0;
        (0, je.h)(FE, wE && GE, aE ? ".MenuPageLeaveOnTabs" : ".MenuPageLeaveInBar", "pageLeave");
        const tE = (0, DX.jsx)("div", {
            className: "EverythingMenuBarTabs",
            ref: kE
          }),
          Em = (0, DX.jsx)("div", {
            className: Iu()("EverythingMenuCloseButtonClickZone", {
              EverythingMenuCloseButtonInSlot: null !== jE,
              EverythingMenuCloseButtonInBar: GE
            }),
            onClick: () => {
              ME.f.closeTop()
            },
            children: (0, DX.jsx)(mX.l, {
              className: "EverythingMenuCloseButton",
              padBack: null === jE
            })
          });
        return (0, DX.jsx)(al.c, {
          showing: yE,
          globallyUniqueKey: LC.c,
          alwaysMountChildren: !0,
          keepsMovement: iE,
          doGameplayStartStopOnShow: bE && AE !== PE.o.WORLD_CODE,
          children: (0, DX.jsx)(EU.e, {
            className: Iu()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: lE,
              EverythingMenuWorldTouchControl: "touchControls" === UE
            }),
            show: BE,
            children: (0, DX.jsx)(tl.b, {
              close: () => {
                ME.f.back()
              },
              escDoesExit: AE !== PE.o.WORLD_CODE,
              togglePointerLock: !1,
              closeClassnameList: null !== jE ? Fq : void 0,
              closeOnPressBackground: Gq,
              children: (0, DX.jsxs)("div", {
                className: Iu()("EverythingMenu", {
                  EverythingMenuWithBar: GE && !aE,
                  EverythingMenuWithAd: gE
                }),
                ref: FE,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": NE
                },
                children: [(null !== AE && !GE || oE && !bE) && null === jE && Em, null !== AE && null !== jE && (0, OE.createPortal)(Em, jE), (0, DX.jsx)("div", {
                  ref: sE,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  "data-pad-tab-panel": !0,
                  children: (0, DX.jsx)(tm.f.Provider, {
                    value: rE,
                    children: (0, DX.jsxs)(tm.b.Provider, {
                      value: dE,
                      children: [(TE || bE) && (0, DX.jsx)(qI, {
                        open: TE,
                        show: oE
                      }), (0, DX.jsx)(wl, {
                        show: AE === PE.o.SETTINGS
                      }), (0, DX.jsx)(dl, {
                        show: AE === PE.o.CUSTOMISATION
                      }), (0, DX.jsx)(Cq.Provider, {
                        value: zE,
                        children: (0, DX.jsx)(uE.Suspense, {
                          fallback: null,
                          children: (0, DX.jsx)(mC, {
                            show: iE
                          })
                        })
                      }), (0, DX.jsx)(IC, {
                        show: AE === PE.o.LOBBY_LEADERBOARD
                      }), hE && (0, DX.jsx)(HL, {
                        show: AE === PE.o.COSMETIC_SHOP
                      }), !hE && (0, DX.jsx)(pL, {
                        show: AE === PE.o.COSMETIC_SHOP
                      }), (0, DX.jsx)(dL, {
                        show: AE === PE.o.SOCIAL
                      }), (0, DX.jsx)(Xe, {
                        show: AE === PE.o.SEASON_PASS
                      }), (0, DX.jsx)(fe, {
                        show: AE === PE.o.WORLD_CODE
                      }), Ke && AE === PE.D && (0, DX.jsx)(uE.Suspense, {
                        fallback: null,
                        children: (0, DX.jsx)(Ke, {})
                      })]
                    })
                  })
                }), GE && (0, DX.jsxs)("div", {
                  className: Iu()("EverythingMenuBar", {
                    EverythingMenuBarCornerOnly: aE,
                    EverythingMenuBarWithPageTabs: vE
                  }),
                  "data-taps-while-playing": "touchControls" === UE ? "" : void 0,
                  children: [(0, DX.jsxs)("div", {
                    className: "EverythingMenuBarStart",
                    children: [!aE && (0, DX.jsx)(PC.d, {
                      place: "bar"
                    }), vE && (0, DX.jsx)(be, {
                      page: AE
                    }), vE && tE, (0, DX.jsx)("div", {
                      className: "EverythingMenuBarPage",
                      ref: VE
                    })]
                  }), !vE && tE, vE && (0, DX.jsx)(oe, {
                    page: AE
                  }), (0, DX.jsxs)("div", {
                    className: "EverythingMenuBarControls",
                    children: [!bE && (0, JE.isDiscordClient)() && (0, DX.jsx)(mX.P, {
                      className: "EverythingMenuDiscordExit",
                      onClick: () => {
                        (0, Nu.s)()
                      },
                      children: EE("settingsMenu:exitGame")
                    }), hE && (0, DX.jsx)(De, {}), null === jE && Em]
                  })]
                }), (0, DX.jsx)(uE.Suspense, {
                  fallback: null,
                  children: (0, DX.jsx)(Se.d, {})
                }), fE && (0, DX.jsx)(EU.e, {
                  ref: QE,
                  className: Iu()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: iE
                  }),
                  show: gE,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, DX.jsx)(jL.c, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: QE
                    },
                    showing: gE,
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
  38924: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => qE,
      e: () => CE
    });
    const uE = XE.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      OE = XE.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      pE = XE.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      lE = XE.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      UE = XE.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      DE = new Map([
        [2100, uE],
        [5250, pE],
        [11e3, lE],
        [22e3, UE]
      ]);

    function qE(EE) {
      return DE.get(EE)
    }
    const CE = OE
  },
  38952: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => eE,
      f: () => PE
    });
    XE(38957);
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(1530),
      UE = XE(1607),
      DE = XE(1991),
      qE = XE(4623),
      CE = XE(1897),
      IE = XE(4216),
      cE = XE(4998),
      LE = XE(3229),
      ME = XE(1412);

    function eE(EE) {
      let {
        endsAt: mE,
        className: XE,
        children: uE
      } = EE;
      return (0, ME.jsxs)(UE.e, {
        level: 2,
        as: "span",
        className: pE()("NewPlayerDealClock", XE),
        children: [(0, ME.jsx)(CE.d, {
          name: "hourglass"
        }), (0, ME.jsx)(qE.g, {
          toTime: mE
        }), uE]
      })
    }

    function AE(EE) {
      let {
        offered: mE,
        needsLogin: XE,
        busy: uE,
        highlight: OE,
        lit: qE,
        onBuy: CE
      } = EE;
      const {
        t: eE
      } = (0, lE.F)(), {
        pack: AE
      } = mE, PE = (0, cE.g)(mE.package), oE = eE("newPlayerDeal:split", {
        usual: AE.usualGems.toLocaleString(),
        bonus: (AE.gems - AE.usualGems).toLocaleString()
      });
      return (0, ME.jsxs)(UE.e, {
        level: 2,
        className: pE()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: OE
        }),
        children: [(0, ME.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [qE && (0, ME.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, ME.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, ME.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, ME.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, ME.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, ME.jsx)("img", {
            src: LE.b[mE.tier],
            alt: "",
            draggable: !1
          }), (0, ME.jsx)(UE.e, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: eE("newPlayerDeal:tag")
          })]
        }), (0, ME.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, ME.jsx)(IE.f, {
            className: "NewPlayerDealPackAmount",
            amount: AE.gems
          }), qE && (0, ME.jsx)(UE.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: oE
          }), !qE && (0, ME.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: oE
          })]
        }), (0, ME.jsx)(DE.o, {
          className: "NewPlayerDealBuy",
          loading: uE,
          onClick: CE,
          ariaLabel: eE("newPlayerDeal:buyLabel", {
            amount: AE.gems.toLocaleString(),
            price: PE
          }),
          children: eE(XE ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: PE
          })
        })]
      })
    }

    function PE(EE) {
      let {
        view: mE,
        needsLogin: XE,
        busy: OE,
        highlight: DE,
        lit: qE = !1,
        limitBelow: CE = !0,
        onBuy: IE
      } = EE;
      const {
        t: cE
      } = (0, lE.F)();
      return (0, ME.jsxs)("div", {
        className: pE()("NewPlayerDealPacks", mE.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [mE.packs.map(((EE, mE) => (0, ME.jsxs)(uE.Fragment, {
          children: [mE > 0 && (0, ME.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, ME.jsx)("i", {})
          }), (0, ME.jsx)(AE, {
            offered: EE,
            needsLogin: XE,
            busy: OE,
            highlight: DE === EE.pack.packageId,
            lit: qE,
            onBuy: () => {
              IE(EE)
            }
          })]
        }, EE.pack.packageId))), CE && (0, ME.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, ME.jsx)(UE.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: cE("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  38964: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => QE,
      c: () => iE,
      f: () => zE
    });
    XE(38957);
    var uE = XE(4711),
      OE = XE(2018),
      pE = XE(4699),
      lE = XE(4763),
      UE = XE(4838),
      DE = XE(4820),
      qE = XE(4735),
      CE = XE(1530),
      IE = XE(1850),
      cE = XE(1441),
      LE = XE(1991),
      ME = XE(1897),
      eE = XE(4216),
      AE = XE(4636),
      PE = XE(4772),
      oE = XE(4604),
      JE = XE(4609),
      TE = XE(4612),
      yE = XE(1412);
    const bE = new UE.b(qE.getBillingClient, qE.addPurchaseRecordListener);

    function HE(EE, mE) {
      return (null === EE || !(0, oE.p)(EE)) && ((0, OE.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${mE.pack.packageId}`
      }), null !== EE && (0, oE.u)(EE), (0, PE.y)() || QE(mE.pack.gems), !0)
    }
    const hE = "newPlayerDeal";

    function jE(EE, mE) {
      const XE = EE.packs[mE];
      return void 0 === XE ? null : {
        pkg: XE.package,
        hostInput: (0, DE.e)(hE, null)
      }
    }

    function zE(EE, mE) {
      const XE = null === (0, JE.k)() && !mE;
      (0, DE.h)(XE ? jE(EE, 0) : null), (0, DE.h)(XE ? jE(EE, 1) : null)
    }

    function QE(EE) {
      IE.NotificationProvider.showCustomPopup({
        body: mE => (0, yE.jsx)(SE, {
          gems: EE,
          close: mE
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function SE(EE) {
      let {
        gems: mE,
        close: XE
      } = EE;
      const {
        t: uE
      } = (0, CE.F)();
      return (0, yE.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, yE.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, yE.jsx)(ME.d, {
            name: "circle-check"
          }), (0, yE.jsx)(eE.f, {
            amount: mE
          }), (0, yE.jsx)("span", {
            children: uE("newPlayerDeal:added")
          })]
        }), (0, yE.jsx)(LE.o, {
          className: "NewPlayerDealAddedOk",
          onClick: XE,
          children: uE("general:ok")
        })]
      })
    }

    function iE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: XE
      } = (0, cE.d)(), OE = (EE, XE) => {
        mE(), (0, pE.e)(EE, XE, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: UE,
        notice: DE,
        buy: CE
      } = (0, lE.d)(OE), IE = (0, qE.usePageBillingEligible)(XE), LE = (0, JE.k)(), ME = null === LE ? !IE : LE.guest && !XE.isLoggedIn();
      return {
        purchaseUnderWay: UE,
        notice: DE,
        needsLogin: ME,
        buyPack: function(mE, pE) {
          (0, oE.y)("new_player_deal.buy", (0, TE.e)(mE.arm, EE, pE.pack.packageId)), null === LE ? CE(function(EE) {
            return {
              sku: EE.pack.packageId,
              tier: EE.tier,
              amount: EE.pack.gems,
              bonusPercent: 0,
              package: EE.package
            }
          }(pE), null, hE, {
            followPending: !1
          }).then((EE => {
            ! function(EE, mE, XE) {
              const OE = (0, oE.e)(mE);
              switch (EE.kind) {
                case "completed":
                  HE(OE, XE);
                  break;
                case "pending":
                case "blocked":
                  bE.followForPage(EE.intentId, (() => {
                    AE.premiumCurrencyWalletStore.refresh(), HE(OE, XE)
                  }));
                  break;
                case "unknownPackage":
                  (0, oE.E)(mE, null);
                  break;
                case "failed":
                  EE.errorKey === uE.f.newPlayerDealUnavailable && (0, oE.E)(mE, null)
              }
            }(EE, XE, pE)
          })) : ME ? OE(pE.pack.packageId, null) : HE((0, oE.e)(XE), pE) && (0, PE.y)() && (0, PE.E)({
            amount: pE.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: pE.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39021: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => bE,
      g: () => hE,
      j: () => HE
    });
    var uE = XE(86),
      OE = XE(452),
      pE = XE(4247),
      lE = XE(1607),
      UE = XE(1991),
      DE = XE(1897),
      qE = XE(1530),
      CE = XE(25),
      IE = XE(1401),
      cE = XE(39030),
      LE = XE(39038),
      ME = XE(39072);
    const eE = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function AE(EE, mE) {
      const XE = 0 === EE.kills ? null : mE(1 === EE.kills && EE.finalKill ? "postMatch:potgFinalKill" : eE[Math.min(EE.kills, eE.length - 1)]);
      if (0 === EE.beds) return null !== XE && void 0 !== XE ? XE : "";
      if (null === XE) return 1 === EE.beds ? mE("postMatch:potgBedBreak") : mE("postMatch:potgBedBreaks", {
        count: String(EE.beds)
      });
      const uE = 1 === EE.beds ? mE("postMatch:potgBedBreakJoined") : mE("postMatch:potgBedBreaks", {
        count: String(EE.beds)
      });
      return mE("postMatch:potgKillsAndBeds", {
        kills: XE,
        beds: uE
      })
    }
    var PE = XE(39076),
      oE = XE(1412);
    let JE = null;
    const TE = new Set;

    function yE() {
      const EE = HE(),
        mE = function() {
          const [EE, mE] = (0, uE.useState)(JE);
          return (0, uE.useEffect)((() => {
            const EE = () => {
              mE(JE)
            };
            return TE.add(EE), EE(), () => {
              TE.delete(EE)
            }
          }), []), EE
        }(),
        XE = (0, PE.f)(),
        OE = (0, cE.b)(),
        {
          isUiHidden: pE
        } = (0, CE.m)(["isUiHidden"]);
      return null === EE || mE === EE.key || XE || OE || pE ? null : EE
    }

    function bE() {
      const EE = yE(),
        mE = function() {
          const {
            isTouchScreen: EE,
            menuStack: mE
          } = (0, CE.m)(["isTouchScreen", "menuStack"]);
          return !EE && (0, IE.h)(mE) && !(0, IE.l)(mE, OE.o.SHOP) && !(0, IE.l)(mE, OE.o.WORLD_CODE)
        }(),
        {
          crosshairGameView: XE
        } = (0, CE.m)(["crosshairGameView"]);
      return null === EE || !mE || XE ? null : (0, oE.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, oE.jsx)(hE, {
          offer: EE,
          close: () => {
            ! function(EE) {
              JE = EE;
              for (const mE of TE) mE()
            }(EE.key)
          }
        })
      })
    }

    function HE() {
      const EE = (0, pE.l)("matchReplay");
      return null !== EE && (0, LE.e)(EE.key) ? null : EE
    }

    function hE(EE) {
      let {
        offer: mE,
        close: XE
      } = EE;
      const {
        t: uE
      } = (0, qE.F)();
      return (0, oE.jsxs)(lE.e, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== mE.play && (0, oE.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, oE.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: uE("postMatch:playOfTheGame", {
              name: mE.play.name
            })
          }), (0, oE.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: AE(mE.play, uE)
          })]
        }), (0, oE.jsxs)(UE.j, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var EE, XE;
            (0, LE.k)(mE.key, null !== (EE = null === (XE = mE.play) || void 0 === XE ? void 0 : XE.playerEntityId) && void 0 !== EE ? EE : null).catch(ME.f)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, oE.jsx)(DE.d, {
            name: "play"
          }), " ", null !== mE.play ? uE("postMatch:watch") : uE("postMatch:watchMatch")]
        }), void 0 !== XE && (0, oE.jsx)(UE.l, {
          className: "MatchReplayCardClose",
          onClick: XE,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  38364: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => LE
    });
    var uE = XE(86),
      OE = XE(1595),
      pE = XE(1530),
      lE = XE(129),
      UE = XE(38366),
      DE = XE(1441),
      qE = XE(1991),
      CE = XE(2306),
      IE = XE(1897),
      cE = XE(1412);

    function LE(EE) {
      var mE;
      let {
        onRenamed: XE,
        passEscape: LE = !1,
        autoFocus: ME = !1
      } = EE;
      const {
        t: eE
      } = (0, pE.F)(), {
        userContext: AE
      } = (0, DE.d)(), [PE, oE] = (0, uE.useState)(null !== (mE = AE.getPlayerName()) && void 0 !== mE ? mE : ""), [JE, TE] = (0, uE.useState)(null), [yE, bE] = (0, uE.useState)(!1), HE = (0, uE.useRef)(null), hE = (0, uE.useRef)(XE);
      hE.current = XE;
      const jE = (0, uE.useRef)(!0);

      function zE(EE) {
        EE !== PE && ((0, OE.l)(EE) ? (EE = (0, OE.p)(EE), TE(eE("homePage:nameCharacters"))) : TE(null), HE.current && (HE.current.value = EE), oE(EE))
      }
      return (0, uE.useEffect)((() => (jE.current = !0, () => {
        jE.current = !1
      })), []), (0, uE.useEffect)((() => {
        var EE;
        oE(null !== (EE = AE.getPlayerName()) && void 0 !== EE ? EE : "")
      }), [AE]), (0, uE.useEffect)((() => {
        const EE = HE.current;
        ME && EE && (EE.focus(), EE.setSelectionRange(EE.value.length, EE.value.length))
      }), []), (0, cE.jsxs)(cE.Fragment, {
        children: [(0, cE.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, cE.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [lE.featureFlags.canChangeName && (0, cE.jsx)(CE.e, {
              className: "EnterName",
              placeholderText: eE("homePage:enterName"),
              maxLength: OE.j,
              defaultValue: PE,
              onValueChange: EE => {
                zE(EE)
              },
              forcedText: yE || !lE.featureFlags.canChangeName ? PE : null,
              blurOnEnter: !0,
              passEscape: LE,
              domRef: HE
            }), (0, cE.jsx)(qE.f, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                zE((0, OE.f)())
              },
              children: (0, cE.jsx)(IE.d, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !lE.featureFlags.canChangeName && (0, cE.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, OE.e)(PE, !lE.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, cE.jsx)(qE.f, {
            className: "ChooseNameButton",
            disabled: yE || PE === AE.getPlayerName(),
            onClick: () => {
              PE.length < OE.k ? TE(eE("homePage:changeNameMinLengthError", {
                length: OE.k
              })) : PE.length > OE.j ? TE(eE("homePage:changeNameMaxLengthError", {
                length: OE.j
              })) : (bE(!0), TE(null), (0, UE.e)(AE, PE).then((EE => {
                var mE;
                "changed" === EE.outcome && (null === (mE = hE.current) || void 0 === mE || mE.call(hE, EE.name));
                jE.current && (bE(!1), "taken" === EE.outcome ? TE(eE("homePage:nameTaken")) : "refused" === EE.outcome ? TE(EE.message) : "failed" === EE.outcome && TE(eE((0, UE.c)(EE.failure))))
              })))
            },
            children: eE("general:choose")
          })]
        }), JE && (0, cE.jsx)("div", {
          className: "ChooseAccNameError",
          children: JE
        })]
      })
    }
  },
  38840: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => cE
    });
    var uE = XE(1607),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(2018),
      UE = XE(2015),
      DE = XE(2804),
      qE = XE(2599),
      CE = XE(1412);

    function IE(EE) {
      return Array.isArray(EE) ? EE.map((EE => "object" === typeof EE && "style" in EE && EE.style ? {
        ...EE,
        style: {
          ...EE.style,
          colour: void 0,
          color: void 0
        }
      } : EE)) : EE
    }

    function cE(EE) {
      var mE, XE;
      let {
        title: OE,
        buttonText: cE,
        onClick: LE,
        analyticsClick: ME,
        touchPressOn: eE,
        compact: AE = !1
      } = EE;
      return (0, CE.jsxs)(uE.e, {
        level: 2,
        className: pE()("ShopHyperOffer", {
          Compact: AE
        }),
        "data-pad-focusable": !0,
        ...(0, lE.getAnalyticsClickAttributes)(ME),
        ...eE ? (0, UE.c)(LE, eE) : {
          onClick: LE
        },
        children: [(0, CE.jsx)(DE.e, {
          className: "ShopHyperOfferLogo"
        }), (0, CE.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, CE.jsx)(qE.c, {
            text: null !== (mE = IE(OE)) && void 0 !== mE ? mE : ""
          })
        }), !AE && void 0 !== cE && (0, CE.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, CE.jsx)(qE.c, {
            text: null !== (XE = IE(cE)) && void 0 !== XE ? XE : ""
          })
        })]
      })
    }
  },
  38382: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => IE,
      e: () => CE
    });
    var uE = XE(1530),
      OE = XE(129),
      pE = XE(7252),
      lE = XE(1441),
      UE = XE(1991),
      DE = XE(1897),
      qE = XE(1412);

    function CE(EE) {
      return OE.featureFlags.useLogin && (null !== EE.loggedInInfo || EE.isLoggedIn())
    }

    function IE(EE) {
      let {
        className: mE
      } = EE;
      const {
        t: XE
      } = (0, uE.F)(), {
        userContext: OE
      } = (0, lE.d)();
      return CE(OE) ? (0, qE.jsxs)(UE.P, {
        onClick: () => {
          (0, pE.d)(OE.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: OE.type
        },
        className: mE,
        children: [(0, qE.jsx)(DE.d, {
          name: "right-from-bracket"
        }), XE("auth:signOut")]
      }) : null
    }
  },
  38386: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => PE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(7103),
      lE = XE(1530),
      UE = XE(1897),
      DE = XE(1991),
      qE = XE(2032),
      CE = XE(1850),
      IE = XE(4416),
      cE = XE(1607),
      LE = XE(1412);
    const ME = {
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

    function eE(EE) {
      let {
        platform: mE
      } = EE;
      const XE = "youtube" === mE;
      return (0, LE.jsxs)("span", {
        className: OE()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: XE
        }),
        children: [XE && (0, LE.jsx)(IE.d, {
          variant: "white"
        }), !XE && (0, LE.jsx)(UE.d, {
          name: ME[mE].icon,
          kit: "brands"
        })]
      })
    }

    function AE(EE) {
      let {
        platform: mE,
        link: XE,
        editable: uE,
        userContext: OE,
        onLinksUpdated: IE
      } = EE;
      const {
        t: AE
      } = (0, lE.F)(), PE = ME[mE];
      if (!XE && !uE) return null;

      function oE() {
        var EE;
        if (!OE || !IE) return;
        CE.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: PE.name
            }
          },
          prefixText: pE.r[mE],
          placeholderText: "playBloxd",
          initialValue: null !== (EE = null === XE || void 0 === XE ? void 0 : XE.handle) && void 0 !== EE ? EE : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: XE ? "general:remove" : void 0
        }).getResult().then((async EE => {
          if ("notificationTornDown" !== EE && null !== EE) try {
            "submit" === EE.type ? await qE.b.setSocialLink(OE, mE, EE.value) : await qE.b.clearSocialLink(OE, mE), IE()
          } catch (XE) {
            console.error("Failed to update social link", XE), CE.NotificationProvider.showAlertPopup({
              title: XE.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (XE) {
        const EE = `@${XE.handle}`;
        return (0, LE.jsxs)(cE.e, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": PE.color
          },
          href: XE.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, LE.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, LE.jsx)(eE, {
              platform: mE
            }), (0, LE.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, LE.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: EE
              })
            })]
          }), uE && (0, LE.jsx)(cE.e, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, DE.db)({
              stopPropagation: !0
            }),
            onClick: EE => {
              EE.stopPropagation(), EE.preventDefault(), oE()
            },
            children: (0, LE.jsx)(UE.d, {
              name: "pen-to-square"
            })
          }), !uE && (0, LE.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, LE.jsx)(UE.d, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, LE.jsxs)(cE.e, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": PE.color
        },
        ...(0, DE.db)(),
        onClick: () => {
          oE()
        },
        children: [(0, LE.jsx)(eE, {
          platform: mE
        }), (0, LE.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, LE.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: PE.name
          }), (0, LE.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: AE("homePage:profileSocialLinkAdd")
          })]
        }), (0, LE.jsx)(cE.e, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, LE.jsx)(UE.d, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function PE(EE) {
      let {
        socialLinks: mE,
        editable: XE = !1,
        userContext: uE,
        onLinksUpdated: OE
      } = EE;
      if (!XE && 0 === mE.length) return null;
      const lE = new Map(mE.map((EE => [EE.platform, EE]))),
        UE = XE ? pE.q : mE.map((EE => EE.platform));
      return (0, LE.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, LE.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: UE.map((EE => (0, LE.jsx)(AE, {
            platform: EE,
            link: lE.get(EE),
            editable: XE,
            userContext: uE,
            onLinksUpdated: OE
          }, EE)))
        })
      })
    }
  },
  38355: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE,
      f: () => OE
    });
    const uE = {
      editOwnName: !0
    };

    function OE(EE) {
      return !0 === (null === EE || void 0 === EE ? void 0 : EE.editOwnName)
    }
  },
  38921: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => OE
    });
    var uE = XE(1412);

    function OE(EE) {
      let {
        title: mE
      } = EE;
      return (0, uE.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, uE.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: mE
        })
      })
    }
  },
  38322: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      prefetchStoreOffers: () => UE
    });
    var uE = XE(25),
      OE = XE(4731),
      pE = XE(2407),
      lE = XE(9968);

    function UE(EE) {
      let mE = !1;
      (0, pE.d)((() => {
        (0, OE.k)();
        (mE || void 0 === EE ? "landingPage" === uE.e.get("gameState") : EE) && (0, lE.c)()
      })), mE = !0
    }
  },
  38865: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(1412);

    function lE(EE) {
      let {
        owned: mE,
        total: XE
      } = EE;
      return XE <= 1 ? null : (0, pE.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: XE
        }, ((EE, XE) => (0, pE.jsx)("span", {
          className: OE()("TierPip", {
            Filled: XE < mE
          })
        }, XE)))
      })
    }
  },
  38807: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => IE,
      g: () => eE,
      j: () => AE
    });
    var uE = XE(86),
      OE = XE(452),
      pE = XE(25),
      lE = XE(1401),
      UE = XE(4559),
      DE = XE(4566),
      qE = XE(33);
    let CE = null;

    function IE() {
      CE = null
    }

    function cE(EE) {
      const mE = EE.getOwnedCosmeticPacks(),
        XE = (0, DE.c)(EE.dailyDrop, mE);
      return (EE, uE) => (0, UE.y)(EE, uE, mE) || (0, DE.f)(XE, EE, uE)
    }

    function LE(EE, mE) {
      const XE = {};
      for (const uE of Object.keys(EE)) {
        const OE = EE[uE];
        void 0 !== OE && mE(uE, OE) && (XE[uE] = OE)
      }
      return XE
    }

    function ME(EE, mE) {
      return null === CE || (0, lE.x)(EE) !== OE.o.CUSTOMISATION || CE.account !== mE ? null : CE
    }

    function eE(EE) {
      (0, uE.useEffect)((() => {
        IE()
      }), []);
      const [mE] = (0, uE.useState)((() => {
        const mE = ME(pE.e.get("menuStack"), EE.whamm);
        if (null === mE) return null;
        const XE = function(EE, mE, XE, uE, OE) {
          const pE = {},
            lE = {};
          let UE = !1,
            DE = !1;
          for (const CE of Object.keys(EE)) {
            const qE = EE[CE];
            if (void 0 === qE || XE[CE] !== uE[CE]) continue;
            const IE = OE(CE, qE);
            mE[CE] !== qE || IE ? (pE[CE] = qE, lE[CE] = IE, UE ||= IE) : DE = !0
          }
          if (!UE) return {};
          if (!DE) return pE;
          const qE = {};
          for (const CE of Object.keys(pE)) lE[CE] && (qE[CE] = pE[CE]);
          return qE
        }(mE.triedOn, mE.lockedThen, mE.worn, EE.getPlayerCosmetics(), cE(EE));
        return {
          ...mE,
          triedOn: XE
        }
      }));
      return mE
    }

    function AE(EE, mE, XE) {
      const UE = (0, uE.useRef)({
        userContext: EE,
        state: mE,
        scrollTop: XE
      });
      UE.current = {
        userContext: EE,
        state: mE,
        scrollTop: XE
      }, (0, uE.useEffect)((() => () => {
        const EE = UE.current;
        ! function(EE, mE) {
          const XE = (0, lE.l)(EE, OE.o.CUSTOMISATION) && (0, lE.x)(EE) !== OE.o.CUSTOMISATION;
          CE = XE ? mE : null
        }(pE.e.get("menuStack"), function(EE, mE, XE, uE) {
          return {
            ...mE,
            account: EE.whamm,
            scrollTop: XE,
            worn: {
              ...EE.getPlayerCosmetics()
            },
            lockedThen: LE(mE.triedOn, uE)
          }
        }(EE.userContext, EE.state, EE.scrollTop(), cE(EE.userContext)))
      }), [])
    }
    qE.n.subscribe("appManagerUpdated|menuStack", (EE => {
      ! function(EE) {
        null === CE || (0, lE.l)(EE, OE.o.CUSTOMISATION) || (CE = null)
      }(EE)
    }))
  },
  38891: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => qE,
      g: () => DE,
      k: () => UE
    });
    var uE = XE(170);
    const OE = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let pE = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      lE = OE;
    new Map, new Map, new Map;

    function UE(EE) {
      var mE;
      return null !== (mE = (0, uE.e)(pE, EE)) && void 0 !== mE ? mE : null
    }

    function DE(EE) {
      var mE;
      return null !== (mE = (0, uE.e)(lE, EE)) && void 0 !== mE ? mE : null
    }

    function qE(EE, mE) {
      const XE = EE[mE];
      return void 0 === XE || null === ("pet" === mE ? UE(XE) : DE(XE)) ? null : XE
    }
  },
  38801: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => pE,
      c: () => lE,
      e: () => DE,
      f: () => qE,
      g: () => UE
    });
    var uE = XE(129),
      OE = XE(2401);
    const pE = ".bloxdreplay",
      lE = "application/octet-stream";

    function UE() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${pE}`
    }

    function DE() {
      return !(0, uE.isMobileApp)()
    }

    function qE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UE();
      return (0, OE.b)(new Blob([EE], {
        type: lE
      }), mE), mE
    }
  },
  39050: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE,
      g: () => pE
    });
    var uE = XE(12875);
    let OE = {
      open: async () => {
        throw new Error(uE.c.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function pE(EE) {
      OE = EE
    }

    function lE() {
      return OE
    }
  },
  12875: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE,
      f: () => qE,
      h: () => CE,
      l: () => DE
    });
    var uE = XE(33);
    const OE = 1500,
      pE = 1e3,
      lE = {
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
      UE = new Set(Object.values(lE).filter((EE => "Error" === EE.type)).map((EE => EE.text)));

    function DE(EE) {
      return EE instanceof Error && UE.has(EE.message) ? EE.message : void 0
    }

    function qE(EE) {
      uE.n.DI("hideBottomMessage", EE.text)
    }

    function CE(EE) {
      var mE;
      const XE = null !== (mE = EE.timeoutMs) && void 0 !== mE ? mE : "Error" === EE.type ? OE : pE;
      uE.n.DI("showBottomMessage", {
        message: EE.text,
        timeoutLength: XE,
        type: EE.type
      })
    }
  },
  38760: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE,
      d: () => OE
    });
    var uE = XE(25);

    function OE(EE, mE) {
      return EE && !mE
    }

    function pE() {
      return OE(uE.e.get("isTouchScreen"), uE.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  38879: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => uE
    });
    const uE = (0, XE(1931).k)((EE => EE.PadLobbyShortcuts))
  },
  38868: (EE, mE, XE) => {
    XE.d(mE, {
      B: () => LE,
      D: () => cE,
      F: () => DE,
      J: () => CE,
      K: () => oE,
      c: () => pE,
      e: () => OE,
      i: () => UE,
      k: () => IE,
      m: () => qE,
      q: () => lE,
      s: () => eE,
      w: () => AE,
      z: () => JE
    });
    var uE = XE(460);
    const OE = "bedwarsHud:",
      pE = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function lE(EE) {
      if ("" !== EE) return {
        "--team": (0, uE.D)(EE),
        "--teamText": (0, uE.G)(EE)
      }
    }

    function UE(EE) {
      return `${(0,uE.C)(EE)} Bed`
    }

    function DE(EE) {
      const mE = /^_?(\w+) Bed$/.exec(EE);
      return mE ? (0, uE.u)(mE[1]) : null
    }

    function qE(EE, mE) {
      return EE(`${OE}team_${mE}`)
    }

    function CE(EE, mE) {
      return [...EE.filter((EE => {
        let [XE] = EE;
        return XE === mE
      })), ...EE.filter((EE => {
        let [XE] = EE;
        return XE !== mE
      }))]
    }

    function IE(EE, mE) {
      return EE(`${OE}phase_${mE}`)
    }

    function cE(EE) {
      switch (EE) {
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

    function LE(EE) {
      return "slowerRespawns" === EE ? "hourglass" : "shield-halved"
    }
    const ME = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function eE(EE, mE, XE) {
      return ME.has(mE) ? EE(`${OE}upgrade_${mE}`, {
        level: (0, uE.v)(XE)
      }) : EE("alarm" === mE && XE >= 2 ? `${OE}upgrade_recallAlarm` : `${OE}upgrade_${mE}`)
    }

    function AE(EE) {
      return EE.chest ? null : pE.map((mE => {
        let XE = 0;
        for (const OE of EE.player) {
          var uE;
          if ((null === OE || void 0 === OE ? void 0 : OE.name) === mE) XE += null !== (uE = OE.amount) && void 0 !== uE ? uE : 1
        }
        return XE
      })).join(",")
    }

    function PE(EE) {
      return EE.split(",").map(Number)
    }

    function oE(EE, mE) {
      const XE = null === mE ? void 0 : PE(mE);
      return Object.fromEntries(pE.map(((mE, uE) => {
        var OE;
        const pE = EE[mE],
          lE = null !== (OE = null === pE || void 0 === pE ? void 0 : pE.amount) && void 0 !== OE ? OE : 0,
          UE = null === pE || void 0 === pE ? void 0 : pE.inventoryAmount;
        return [mE, XE && void 0 !== UE ? Math.max(0, lE + XE[uE] - UE) : lE]
      })))
    }

    function JE(EE, mE) {
      const XE = PE(mE);
      return pE.every(((mE, uE) => {
        var OE;
        return (null === (OE = EE[mE]) || void 0 === OE ? void 0 : OE.inventoryAmount) === XE[uE]
      }))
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
  38366: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => oE,
      c: () => qE,
      e: () => eE,
      h: () => ME
    });
    var uE = XE(739),
      OE = XE(1595),
      pE = XE(1547),
      lE = XE(1448),
      UE = XE(2387);
    const DE = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function qE(EE) {
      return DE[EE]
    }

    function CE(EE) {
      return (0, UE.b)(EE) ? "outdated" : EE instanceof uE.d ? 429 === EE.httpCode ? "busy" : "server" : "offline"
    }

    function IE(EE, mE, XE) {
      return (0, lE.postJsonWithMetricsCookiesAndJsonResponse)(`${pE.clientSideServerUrls.indexUrl}${mE}`, XE, {
        retries: 3
      }, EE.getMetricsCookies()).catch((EE => (console.error("Bad response from the server when trying to change name:", mE, EE), {
        outcome: "failed",
        failure: CE(EE)
      })))
    }

    function cE(EE) {
      return "outcome" in EE && "failed" === EE.outcome
    }

    function LE(EE) {
      return console.error("Error when trying to get with new name from DB", EE), {
        outcome: "refused",
        message: EE
      }
    }
    async function ME(EE) {
      const mE = await IE(EE, "/index/name/random", {});
      return cE(mE) ? mE : "err" in mE ? LE(mE.err) : (EE.setPlayerName(mE.name), {
        outcome: "changed",
        name: mE.name
      })
    }
    async function eE(EE, mE) {
      const XE = await IE(EE, "/index/name/update", {
        name: mE
      });
      return cE(XE) ? XE : "err" in XE ? LE(XE.err) : XE.nameExists ? {
        outcome: "taken"
      } : (EE.setPlayerName(mE), {
        outcome: "changed",
        name: mE
      })
    }

    function AE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const uE = 1 === mE ? 1 : 10 ** (mE - 1),
        pE = String(uE + Math.floor(XE() * (10 ** mE - uE)));
      return `${EE.slice(0,OE.j-mE)}${pE}`
    }
    const PE = [1, 2, 3, 4];
    async function oE(EE, mE) {
      const XE = await eE(EE, mE);
      if ("taken" !== XE.outcome) return XE;
      for (const uE of PE) {
        const XE = AE(mE, uE),
          OE = await eE(EE, XE);
        if ("taken" !== OE.outcome) return OE
      }
      return {
        outcome: "taken"
      }
    }
  },
  38752: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE,
      f: () => pE,
      j: () => lE
    });
    var uE = XE(38573);
    let OE = null;

    function pE(EE) {
      OE = null === EE ? null : {
        ...EE
      }
    }

    function lE(EE) {
      return null === OE ? EE : {
        horizontal: Math.min(EE.horizontal, OE.horizontal),
        vertical: Math.min(EE.vertical, OE.vertical)
      }
    }

    function UE(EE) {
      const [mE, XE] = (0, uE.d)(EE);
      return null === OE ? [mE, XE] : [Math.max(EE[0], Math.min(mE, OE.horizontal)), Math.max(EE[1], Math.min(XE, OE.vertical))]
    }
  },
  38747: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE,
      f: () => DE
    });
    var uE = XE(25);
    const OE = 24,
      pE = "farNametags",
      lE = 1e5;

    function UE() {
      var EE;
      return null === (EE = uE.e.get("showDistantNametags")) || void 0 === EE || EE
    }

    function DE() {
      var EE;
      return null !== (EE = function() {
        const EE = new URLSearchParams(window.location.search).get(pE),
          mE = null === EE || "" === EE ? NaN : Number(EE);
        return Number.isFinite(mE) && mE >= 0 ? Math.min(mE, lE) : null
      }()) && void 0 !== EE ? EE : UE() ? 0 : OE
    }
  },
  38755: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => DE,
      i: () => CE,
      l: () => qE
    });
    var uE = XE(981),
      OE = XE(129),
      pE = XE(812),
      lE = XE(1081);
    const UE = new Set;

    function DE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UE;
      if (lE.f) return;
      const mE = (0, OE.pageOperatingSystem)();
      if ("android" !== mE && "windows" !== mE) return;
      if ("windows" === mE) {
        if ((0, lE.b)("webgl_default")) return;
        return EE => "qualcomm" === (0, OE.normaliseGpuVendor)((0, pE.e)(EE).vendor)
      }
      const XE = (0, uE.u)();
      return null !== XE && EE.has(XE) ? EE => (0, uE.s)((0, pE.e)(EE).vendor, XE) : void 0
    }

    function qE(EE, mE) {
      return "override" === EE ? () => !0 : mE()
    }
    async function CE() {
      try {
        const EE = DE(),
          mE = navigator.gpu;
        if (void 0 === EE || void 0 === mE) return !1;
        const XE = await (0, pE.p)(mE, {
          seed: !1,
          compatibility: EE
        });
        return "string" !== typeof XE && XE.compatibility && !(0, pE.k)(XE.adapter)
      } catch (EE) {
        return console.error("WebGPU compatibility-mode adapter request failed.", EE), !1
      }
    }
  },
  9696: (EE, mE, XE) => {
    function uE(EE) {
      let mE = pE[EE];
      const XE = EE.split(" ");
      if (XE.splice(XE.length - 2, 2), XE.length > 0) {
        const EE = XE.join(" "),
          uE = OE[EE];
        uE && (mE = uE)
      }
      return mE
    }
    XE.d(mE, {
      d: () => pE,
      f: () => uE
    });
    const OE = {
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
      pE = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  9835: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => uE
    });
    const uE = {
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
  38871: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => OE,
      e: () => lE
    });
    const uE = [{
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

    function OE(EE) {
      let mE, XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof EE) {
        if (!Number.isFinite(EE)) return "0";
        if (Math.abs(EE) < 100) {
          const mE = EE < 0 ? "-" : "",
            XE = Math.abs(EE);
          return XE >= 10 ? `${mE}${XE.toFixed(1).replace(/\.0$/,"")}` : `${mE}${XE.toFixed(2).replace(/\.?0+$/,"")}`
        }
        mE = BigInt(Math.floor(EE))
      } else mE = EE;
      const OE = mE < 0n ? -mE : mE,
        pE = mE < 0n ? "-" : "",
        lE = OE.toString();
      if (lE.length <= XE) return `${pE}${lE}`;
      const UE = 3 * Math.floor((lE.length - 1) / 3);
      if (UE < 3) return `${pE}${lE}`;
      if (UE > 3 * uE.length) {
        const EE = lE[0],
          mE = lE.slice(1, 3).replace(/0+$/, "");
        return `${pE}${mE?`${EE}.${mE}`:EE}e${lE.length-1}`
      }
      const {
        threshold: DE,
        suffix: qE
      } = uE[uE.length - UE / 3], CE = OE / DE, IE = Number(1000n * (OE % DE) / DE), cE = Number(CE) + IE / 1e3;
      let LE;
      return LE = cE >= 100 ? Math.floor(cE).toString() : cE >= 10 ? cE.toFixed(1).replace(/\.0$/, "") : cE.toFixed(2).replace(/\.?0+$/, ""), `${pE}${LE}${qE}`
    }
    const pE = uE.map((EE => {
      let {
        threshold: mE,
        suffix: XE
      } = EE;
      return {
        threshold: Number(mE),
        suffix: XE
      }
    })).filter((EE => {
      let {
        threshold: mE
      } = EE;
      return Number.isFinite(mE)
    }));

    function lE(EE) {
      const mE = Math.abs(EE),
        XE = EE < 0 ? "-" : "";
      for (const {
          threshold: uE,
          suffix: OE
        }
        of pE)
        if (mE >= uE) {
          const EE = mE / uE;
          if (EE >= 1e3) return `${XE}${mE.toExponential(2).replace("e+","e")}`;
          let pE;
          return pE = EE >= 100 ? Math.floor(EE).toString() : EE >= 10 ? EE.toFixed(1).replace(/\.0$/, "") : EE.toFixed(2).replace(/\.?0+$/, ""), `${XE}${pE}${OE}`
        } return `${XE}${mE}`
    }
  },
  38573: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE
    });
    var uE = XE(939);

    function OE(EE) {
      return [Math.max(uE.f.maxChunkHorizAddDistance, EE[0]), Math.max(uE.f.maxChunkVertAddDistance, EE[1])]
    }
  },
  9682: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => AE,
      f: () => PE,
      h: () => ME,
      k: () => IE,
      l: () => cE
    });
    var uE = XE(9691),
      OE = XE(9701),
      pE = XE(9696),
      lE = XE(170);
    const UE = new Set(["Air", "Unloaded", "temp"]),
      DE = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      qE = new Set(uE.f);

    function CE(EE) {
      var mE;
      return !UE.has(EE) && !DE.test(EE) && (null === (mE = (0, lE.e)(OE.f, EE)) || void 0 === mE ? void 0 : mE.name) === EE
    }

    function IE(EE) {
      return qE.has(EE)
    }

    function cE(EE) {
      return CE(EE) || IE(EE)
    }
    const LE = ["SuperGem", "MemberCore"];

    function ME(EE) {
      return LE.includes(EE)
    }
    let eE = null;

    function AE() {
      return eE ??= Object.keys(OE.f).filter(CE).sort(((EE, mE) => Number(void 0 === OE.f[EE].type) - Number(void 0 === OE.f[mE].type))), eE
    }

    function PE(EE) {
      var mE, XE;
      return ("GrayscaleArmour" === (null === (mE = (0, lE.e)(OE.f, EE)) || void 0 === mE ? void 0 : mE.type) || Object.hasOwn(pE.d, EE)) && null !== (XE = (0, pE.f)(EE)) && void 0 !== XE ? XE : null
    }
  },
  38819: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => IE,
      e: () => lE,
      h: () => qE,
      i: () => DE
    });
    var uE = XE(460);
    const OE = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      pE = {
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

    function lE(EE) {
      var mE;
      return null !== (mE = pE[EE]) && void 0 !== mE ? mE : {
        translationKey: ""
      }
    }
    const UE = {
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

    function DE(EE) {
      return OE.includes(EE)
    }

    function qE(EE) {
      var mE;
      return !0 === (null === EE || void 0 === EE || null === (mE = EE.customAttributes) || void 0 === mE ? void 0 : mE.cannotEnchant)
    }

    function CE(EE) {
      const mE = Math.sin(EE / 80),
        XE = EE => {
          if (EE <= 0) return 0;
          if (EE > 1) return 1;
          let mE = 0;
          const XE = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let uE = 0; uE < XE.length; uE++) {
            mE += (uE % 2 === 0 ? 1 : -1) * XE[uE] * Math.pow(EE, 2 + uE) / (2 + uE)
          }
          return 72 * mE
        },
        uE = .3 - .78 * mE,
        OE = .5 - .78 * mE,
        pE = .6 - .7 * mE,
        lE = .8 - .6 * mE;
      let UE = XE(uE),
        DE = XE(OE) - UE,
        qE = XE(pE) - DE - UE,
        CE = XE(lE) - qE - DE - UE;
      uE < .041 && (DE /= 1 - UE, qE /= 1 - UE, CE /= 1 - UE, UE = 0), OE < .041 && (UE /= 1 - DE, qE /= 1 - DE, CE /= 1 - DE, DE = 0), pE < .041 && (UE /= 1 - qE, DE /= 1 - qE, CE /= 1 - qE, qE = 0), lE < .041 && (UE /= 1 - CE, DE /= 1 - CE, qE /= 1 - CE, CE = 0);
      return {
        commonProb: UE,
        uncommonProb: DE,
        rareProb: qE,
        epicProb: CE,
        legendaryProb: 1 - (CE + qE + DE + UE)
      }
    }

    function IE(EE, mE) {
      const {
        min: XE,
        max: OE
      } = UE[EE][mE], pE = uE.c.sampleUniformIntDistribution(XE, OE, "includeMax");
      return {
        ...CE(pE),
        level: pE
      }
    }
  },
  9691: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE,
      f: () => OE
    });
    const uE = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      OE = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wifi", "wrench", "x", "xmark"]
  },
  9813: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE,
      g: () => pE
    });
    var uE = XE(9741);
    const OE = "Air",
      pE = Object.freeze(new uE.i(OE, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  38971: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => uE
    });
    const uE = 10
  },
  38584: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => uE,
      d: () => OE,
      e: () => UE,
      f: () => pE,
      h: () => lE
    });
    const uE = 4194304,
      OE = 16777216,
      pE = 25,
      lE = 4096,
      UE = 8192
  },
  38576: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => pE,
      f: () => DE,
      h: () => OE,
      k: () => UE,
      n: () => lE,
      q: () => CE,
      u: () => qE,
      y: () => IE
    });
    var uE = XE(38584);
    const OE = "/v1/part",
      pE = "/v1/finish",
      lE = "/v1/release",
      UE = "/v1/relay",
      DE = uE.b,
      qE = 6e4,
      CE = 15e3;

    function IE(EE) {
      return Math.ceil(EE / 16384 * 1e3)
    }
  },
  38957: () => {}
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);