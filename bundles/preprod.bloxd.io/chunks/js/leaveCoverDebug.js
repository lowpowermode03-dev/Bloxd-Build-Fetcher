export const id = 54;
export const ids = [54];
export const modules = {
  8117: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      HOTBAR_SELECTOR: () => AZ,
      POINTER_MARGIN_PX: () => cZ,
      RECHECK_MS: () => JZ,
      iframeHost: () => SZ,
      isNear: () => EZ,
      leaveCoverLine: () => MZ,
      overlaps: () => dZ,
      resetLeaveCoverDebugForTest: () => HZ,
      startLeaveCoverDebug: () => UZ,
      startLeaveCoverProbe: () => PZ,
      whereIs: () => eZ
    });
    var aZ = QZ(8123),
      sZ = QZ(2275),
      GZ = QZ(8131),
      pZ = QZ(2319);
    const yZ = 80;

    function rZ(ZZ) {
      const fZ = ZZ.trim().replace(/[\s=]+/g, ".").slice(0, yZ);
      return "" === fZ ? "-" : fZ
    }

    function NZ(ZZ) {
      const fZ = Number.parseFloat(ZZ.opacity);
      return Number.isNaN(fZ) ? 1 : fZ
    }

    function gZ(ZZ, fZ) {
      return String(Number(ZZ.toFixed(fZ)))
    }
    const IZ = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function CZ(ZZ, fZ) {
      const QZ = fZ.getComputedStyle(ZZ);
      let aZ = NZ(QZ);
      for (let sZ = ZZ.parentElement; null !== sZ; sZ = sZ.parentElement) aZ *= NZ(fZ.getComputedStyle(sZ));
      return {
        opacity: `${rZ(QZ.opacity)}/${gZ(aZ,2)}`,
        visibility: rZ(QZ.visibility),
        display: rZ(QZ.display)
      }
    }

    function KZ(ZZ) {
      const fZ = ZZ.getBoundingClientRect();
      return `${Math.round(fZ.width)}x${Math.round(fZ.height)}`
    }

    function vZ() {
      if ((0, pZ.f)()) return "showing";
      const ZZ = (0, pZ.e)();
      return null === ZZ ? "-" : qZ(ZZ.endedAt)
    }

    function uZ() {
      const ZZ = (0, pZ.p)();
      return null === ZZ ? "-" : gZ(ZZ / 1e3, 1)
    }

    function qZ(ZZ) {
      return gZ(Math.max(0, performance.now() - ZZ) / 1e3, 1)
    }

    function zZ() {
      const {
        waiting: ZZ,
        newest: fZ
      } = (0, GZ.e)();
      if (ZZ) return "waiting";
      if (null === fZ || null === fZ.opened) return "-";
      const QZ = `${fZ.opened.why}.${qZ(fZ.opened.at)}`;
      return null === fZ.shown ? QZ : `${QZ}>${fZ.shown.why}.${qZ(fZ.shown.at)}`
    }
    const hZ = 3;

    function oZ() {
      const ZZ = (0, GZ.k)();
      if (null === ZZ) return "-";
      if (0 === ZZ.length) return "none";
      const fZ = ZZ.slice(0, hZ).map((ZZ => `${ZZ.width}x${ZZ.height}.${ZZ.state}.${gZ(ZZ.playedS,1)}`)),
        QZ = ZZ.length - fZ.length;
      return fZ.join("+") + (QZ > 0 ? `+${QZ}more` : "")
    }

    function nZ(ZZ) {
      const fZ = ZZ.getElementById(GZ.g),
        QZ = ZZ.defaultView;
      if (null === fZ || null === QZ) return "-";
      const aZ = CZ(fZ, QZ),
        sZ = rZ(QZ.getComputedStyle(fZ).pointerEvents || "auto"),
        pZ = fZ.hasAttribute(GZ.l) ? ".waiting" : "";
      return `${KZ(fZ)}.${aZ.display}.${aZ.visibility}.${aZ.opacity}.${sZ}${pZ}`
    }
    const JZ = 2e3,
      cZ = 32,
      bZ = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      AZ = ".HotBarContainer",
      WZ = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function SZ(ZZ, fZ) {
      const QZ = ZZ.getAttribute("src");
      if (null === QZ || "" === QZ.trim()) return "none";
      try {
        const ZZ = new URL(QZ, fZ);
        return "http:" === ZZ.protocol || "https:" === ZZ.protocol ? ZZ.hostname : ZZ.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function LZ(ZZ) {
      const fZ = ZZ.closest(`#${GZ.g}`);
      return null === fZ ? "no" : fZ === ZZ ? "self" : "inside"
    }

    function eZ(ZZ, fZ) {
      return null !== ZZ.closest(bZ) ? "banner" : null !== fZ && fZ.contains(ZZ) ? "app" : "body"
    }

    function MZ(ZZ, fZ, QZ, aZ, sZ) {
      var GZ, pZ, yZ;
      if (null === ZZ || function(ZZ, fZ, QZ) {
          return ZZ === fZ || fZ.contains(ZZ) || "hotbar" === QZ && null !== ZZ.closest(WZ)
        }(ZZ, fZ, sZ)) return null;
      const NZ = ZZ.ownerDocument.defaultView,
        gZ = null === NZ || void 0 === NZ ? void 0 : NZ.getComputedStyle(ZZ),
        qZ = null === NZ ? IZ : CZ(ZZ, NZ),
        hZ = "IFRAME" === ZZ.tagName ? ZZ : ZZ.contains(fZ) ? null : ZZ.querySelector("iframe"),
        JZ = null === hZ || null === NZ ? IZ : CZ(hZ, NZ);
      var cZ;
      return `${sZ} covered ${[["trigger",aZ],["where",eZ(ZZ,QZ)],["tag",ZZ.tagName.toLowerCase()],["id",rZ(ZZ.id)],["class",rZ(null!==(GZ=ZZ.getAttribute("class"))&&void 0!==GZ?GZ:"")],["z",rZ(null!==(pZ=null===gZ||void 0===gZ?void 0:gZ.zIndex)&&void 0!==pZ?pZ:"")],["position",rZ(null!==(yZ=null===gZ||void 0===gZ?void 0:gZ.position)&&void 0!==yZ?yZ:"")],["size",KZ(ZZ)],["iframe",null===hZ?"-":rZ(SZ(hZ,ZZ.ownerDocument.baseURI))],["preroll",LZ(ZZ)],["opacity",qZ.opacity],["visibility",qZ.visibility],["display",qZ.display],["frameSize",null===hZ?"-":KZ(hZ)],["frameOpacity",JZ.opacity],["frameVisibility",JZ.visibility],["frameDisplay",JZ.display],...(cZ=ZZ.ownerDocument,[["adEndedAgo",vZ()],["adRequestedAgo",uZ()],["gate",zZ()],["adVideo",oZ()],["prerollLayer",nZ(cZ)]])].map((ZZ=>{let[fZ,QZ]=ZZ;return`${fZ}=${QZ}`})).join(" ")}`
    }

    function XZ(ZZ) {
      const fZ = ZZ.getBoundingClientRect();
      return 0 === fZ.width || 0 === fZ.height ? null : {
        x: fZ.left + fZ.width / 2,
        y: fZ.top + fZ.height / 2
      }
    }

    function dZ(ZZ, fZ) {
      const QZ = ZZ.getBoundingClientRect(),
        aZ = fZ.getBoundingClientRect();
      return Math.max(QZ.left, aZ.left) < Math.min(QZ.right, aZ.right) && Math.max(QZ.top, aZ.top) < Math.min(QZ.bottom, aZ.bottom)
    }

    function EZ(ZZ, fZ, QZ, aZ) {
      const sZ = ZZ.getBoundingClientRect();
      return fZ >= sZ.left - aZ && fZ <= sZ.right + aZ && QZ >= sZ.top - aZ && QZ <= sZ.bottom + aZ
    }

    function tZ(ZZ) {
      (0, sZ.i)("leavecover", ZZ)
    }
    const iZ = new Set;

    function HZ() {
      iZ.clear()
    }

    function PZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tZ;
      const aZ = ZZ.ownerDocument,
        sZ = aZ.defaultView;
      if (null === sZ) return () => {};
      const GZ = (ZZ, fZ, sZ, GZ) => {
          if (null === ZZ) return;
          const pZ = aZ.getElementById("root"),
            yZ = `${GZ}.${eZ(ZZ,pZ)}`,
            rZ = MZ(ZZ, fZ, pZ, sZ, GZ);
          null === rZ || iZ.has(yZ) || (iZ.add(yZ), QZ(rZ))
        },
        pZ = QZ => {
          const sZ = ZZ.isConnected ? XZ(ZZ) : null;
          null !== sZ && GZ(aZ.elementFromPoint(sZ.x, sZ.y), ZZ, QZ, fZ)
        };
      let yZ = null;
      const rZ = ZZ => {
          yZ = {
            x: ZZ.clientX,
            y: ZZ.clientY
          }
        },
        NZ = "inventory" === fZ || "chest" === fZ,
        gZ = (ZZ, fZ, QZ) => {
          const aZ = XZ(fZ),
            sZ = null !== aZ && EZ(ZZ, aZ.x, aZ.y, 0),
            pZ = yZ,
            rZ = null !== pZ && EZ(fZ, pZ.x, pZ.y, cZ);
          dZ(ZZ, fZ) && (sZ || rZ) && GZ(ZZ, fZ, "blurIframe", QZ)
        };
      let IZ = null;
      const CZ = () => {
          IZ = setTimeout((() => {
            IZ = null;
            const QZ = aZ.activeElement;
            if ("IFRAME" !== (null === QZ || void 0 === QZ ? void 0 : QZ.tagName) || !ZZ.isConnected) return;
            gZ(QZ, ZZ, fZ);
            const sZ = NZ ? aZ.querySelector(AZ) : null;
            null !== sZ && gZ(QZ, sZ, "hotbar")
          }), 0)
        },
        KZ = sZ.requestAnimationFrame((() => {
          pZ("open")
        })),
        vZ = setTimeout((() => {
          pZ("recheck")
        }), JZ),
        uZ = NZ ? ZZ => {
          rZ(ZZ);
          const fZ = aZ.querySelector(AZ);
          null !== fZ && EZ(fZ, ZZ.clientX, ZZ.clientY, 0) && GZ(aZ.elementFromPoint(ZZ.clientX, ZZ.clientY), fZ, "pointerup" === ZZ.type ? "pointerup" : "pointerdown", "hotbar")
        } : rZ;
      return sZ.addEventListener("pointermove", rZ, {
        capture: !0,
        passive: !0
      }), sZ.addEventListener("pointerdown", uZ, {
        capture: !0,
        passive: !0
      }), sZ.addEventListener("pointerup", uZ, {
        capture: !0,
        passive: !0
      }), sZ.addEventListener("blur", CZ), () => {
        sZ.cancelAnimationFrame(KZ), clearTimeout(vZ), null !== IZ && clearTimeout(IZ), sZ.removeEventListener("pointermove", rZ, {
          capture: !0
        }), sZ.removeEventListener("pointerdown", uZ, {
          capture: !0
        }), sZ.removeEventListener("pointerup", uZ, {
          capture: !0
        }), sZ.removeEventListener("blur", CZ)
      }
    }

    function UZ() {
      (0, aZ.d)(((ZZ, fZ) => PZ(ZZ, fZ)))
    }
  },
  8123: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ,
      d: () => sZ
    });
    let aZ = null;

    function sZ(ZZ) {
      aZ = ZZ
    }

    function GZ() {
      return aZ
    }
  },
  8131: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => oZ,
      e: () => IZ,
      g: () => sZ,
      k: () => CZ,
      l: () => GZ,
      o: () => qZ
    });
    var aZ = QZ(8136);
    const sZ = "preroll",
      GZ = "data-preroll-waiting",
      pZ = 1e4,
      yZ = /click the play icon/i,
      rZ = 200;
    let NZ = 0,
      gZ = null;

    function IZ() {
      return {
        waiting: NZ > 0,
        newest: gZ
      }
    }

    function CZ() {
      const ZZ = document.getElementById(sZ);
      return null === ZZ ? null : KZ(ZZ).filter(vZ).map((ZZ => ({
        width: ZZ.clientWidth,
        height: ZZ.clientHeight,
        state: ZZ.ended ? "ended" : uZ(ZZ) ? "playing" : "paused",
        playedS: ZZ.currentTime
      })))
    }

    function KZ(ZZ) {
      const fZ = [...ZZ.querySelectorAll("video")];
      for (const QZ of ZZ.querySelectorAll("iframe")) {
        let ZZ = null;
        try {
          ZZ = QZ.contentDocument
        } catch {}
        null !== ZZ && fZ.push(...KZ(ZZ))
      }
      return fZ
    }

    function vZ(ZZ) {
      return ZZ.clientWidth > 1 && ZZ.clientHeight > 1
    }

    function uZ(ZZ) {
      return !ZZ.paused && ZZ.currentTime > 0
    }
    const qZ = 6e4,
      zZ = 1e3,
      hZ = 5e3;

    function oZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pZ,
        QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qZ;
      const IZ = document.getElementById(sZ);
      if (null === IZ) return ZZ(!0), () => {};
      const CZ = {
        opened: null,
        shown: null
      };
      gZ = CZ;
      let oZ = !1;
      const nZ = ZZ => {
        oZ || (oZ = !0, CZ.opened = {
          why: ZZ,
          at: performance.now()
        }, clearTimeout(VZ), NZ--, 0 === NZ && IZ.removeAttribute(GZ))
      };
      let JZ = !1;
      const cZ = fZ => {
          if (JZ) return;
          JZ = !0, clearInterval(EZ), clearTimeout(DZ), dZ.disconnect(), WZ.clear();
          for (const ZZ of HZ) ZZ.removeEventListener("resize", iZ);
          window.removeEventListener("orientationchange", iZ), eZ.abort();
          const QZ = oZ;
          nZ(fZ), "ended" !== fZ && (QZ && (CZ.shown = {
            why: fZ,
            at: performance.now()
          }), ZZ(!0))
        },
        bZ = new WeakSet,
        AZ = new WeakSet,
        WZ = new Set,
        SZ = ZZ => {
          dZ.observe(ZZ, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        LZ = new WeakSet,
        eZ = new AbortController,
        MZ = ZZ => {
          if (JZ) return;
          LZ.has(ZZ) || (LZ.add(ZZ), ZZ.addEventListener("load", (() => {
            MZ(ZZ)
          }), {
            signal: eZ.signal
          }));
          let fZ = null;
          try {
            fZ = ZZ.contentDocument
          } catch {}
          if (null !== fZ && !WZ.has(fZ)) {
            WZ.add(fZ), SZ(fZ);
            for (const ZZ of fZ.querySelectorAll("iframe")) MZ(ZZ)
          }
        },
        XZ = ZZ => {
          let fZ = !1;
          for (const sZ of ZZ) {
            var QZ;
            "characterData" === sZ.type && yZ.test(null !== (QZ = sZ.target.textContent) && void 0 !== QZ ? QZ : "") && (fZ = !0), "attributes" === sZ.type && (null === sZ.oldValue || sZ.target.hasAttribute("autoplay") || bZ.add(sZ.target));
            for (const ZZ of sZ.addedNodes) {
              var aZ;
              if (yZ.test(null !== (aZ = ZZ.textContent) && void 0 !== aZ ? aZ : "") && (fZ = !0), "IFRAME" === ZZ.nodeName) MZ(ZZ);
              else if (ZZ.nodeType === Node.ELEMENT_NODE)
                for (const fZ of ZZ.querySelectorAll("iframe")) MZ(fZ)
            }
          }
          fZ && cZ("clickToPlay")
        },
        dZ = new MutationObserver(XZ);
      SZ(IZ);
      for (const aZ of IZ.querySelectorAll("iframe")) MZ(aZ);
      NZ++, IZ.setAttribute(GZ, "");
      const EZ = setInterval((() => {
        if (XZ(dZ.takeRecords()), !JZ) {
          for (const ZZ of IZ.querySelectorAll("iframe")) MZ(ZZ);
          if ((0, aZ.c)(IZ)) cZ("frame");
          else
            for (const ZZ of KZ(IZ))
              if (ZZ.autoplay ? AZ.add(ZZ) : AZ.has(ZZ) && bZ.add(ZZ), vZ(ZZ) && (uZ(ZZ) || bZ.has(ZZ) && !ZZ.autoplay)) return void cZ("video")
        }
      }), rZ);
      let tZ = -1 / 0;
      const iZ = () => {
          tZ = Date.now()
        },
        HZ = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const aZ of HZ) aZ.addEventListener("resize", iZ);
      window.addEventListener("orientationchange", iZ);
      const PZ = Date.now(),
        UZ = PZ + fZ + hZ,
        kZ = () => {
          const fZ = tZ + zZ - Date.now();
          fZ > 0 && Date.now() < UZ ? VZ = setTimeout(kZ, Math.min(fZ, UZ - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-PZ)/1e3}s, letting it take clicks`), nZ("bound"), ZZ(!1))
        };
      let VZ = setTimeout(kZ, fZ);
      const DZ = setTimeout((() => {
        cZ("ended")
      }), Math.max(fZ, QZ));
      return () => {
        cZ("ended")
      }
    }
  },
  8136: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ,
      d: () => GZ,
      g: () => aZ
    });
    const aZ = .05,
      sZ = .25;

    function GZ(ZZ, fZ) {
      const QZ = Number.parseFloat(fZ.getComputedStyle(ZZ).opacity);
      return Number.isNaN(QZ) ? 1 : QZ
    }

    function pZ(ZZ, fZ, QZ) {
      let aZ = 1,
        sZ = ZZ;
      for (; null !== sZ;) aZ *= GZ(sZ, QZ), sZ = sZ === fZ ? null : sZ.parentElement;
      return aZ
    }

    function yZ(ZZ) {
      const fZ = ZZ.ownerDocument.defaultView;
      if (null === fZ) return !1;
      const QZ = fZ.innerWidth * fZ.innerHeight * sZ;
      for (const sZ of ZZ.querySelectorAll("iframe")) {
        var GZ;
        if (!(sZ.clientWidth * sZ.clientHeight < QZ || !1 === (null === (GZ = sZ.checkVisibility) || void 0 === GZ ? void 0 : GZ.call(sZ, {
            visibilityProperty: !0
          }))) && pZ(sZ, ZZ, fZ) >= aZ) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);