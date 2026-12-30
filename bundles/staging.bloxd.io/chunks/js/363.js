export const id = 363;
export const ids = [363];
export const modules = {
  55273: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => Ow,
      e: () => Hw,
      h: () => uw,
      l: () => rK,
      p: () => dw,
      q: () => QK,
      u: () => vw
    });
    var pK = iK(55280),
      aK = iK(55282),
      AK = iK(55303);
    class XK {
      constructor(KK, wK, iK, pK) {
        this.state = KK, this.pos = wK, this.explicit = iK, this.view = pK, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(KK) {
        let wK = (0, AK.db)(this.state).resolveInner(this.pos, -1);
        for (; wK && KK.indexOf(wK.name) < 0;) wK = wK.parent;
        return wK ? {
          from: wK.from,
          to: this.pos,
          text: this.state.sliceDoc(wK.from, this.pos),
          type: wK.type
        } : null
      }
      matchBefore(KK) {
        let wK = this.state.doc.lineAt(this.pos),
          iK = Math.max(wK.from, this.pos - 250),
          pK = wK.text.slice(iK - wK.from, this.pos - wK.from),
          aK = pK.search(vK(KK, !1));
        return aK < 0 ? null : {
          from: iK + aK,
          to: this.pos,
          text: pK.slice(aK)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(KK, wK, iK) {
        "abort" == KK && this.abortListeners && (this.abortListeners.push(wK), iK && iK.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function VK(KK) {
      let wK = Object.keys(KK).join(""),
        iK = /\w/.test(wK);
      return iK && (wK = wK.replace(/\w/g, "")), `[${iK?"\\w":""}${wK.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function rK(KK) {
      let wK = KK.map((KK => "string" == typeof KK ? {
          label: KK
        } : KK)),
        [iK, pK] = wK.every((KK => /^\w+$/.test(KK.label))) ? [/\w*$/, /\w+$/] : function(KK) {
          let wK = Object.create(null),
            iK = Object.create(null);
          for (let {
              label: aK
            }
            of KK) {
            wK[aK[0]] = !0;
            for (let KK = 1; KK < aK.length; KK++) iK[aK[KK]] = !0
          }
          let pK = VK(wK) + VK(iK) + "*$";
          return [new RegExp("^" + pK), new RegExp(pK)]
        }(wK);
      return KK => {
        let aK = KK.matchBefore(pK);
        return aK || KK.explicit ? {
          from: aK ? aK.from : KK.pos,
          options: wK,
          validFor: iK
        } : null
      }
    }

    function QK(KK, wK) {
      return iK => {
        for (let wK = (0, AK.db)(iK.state).resolveInner(iK.pos, -1); wK; wK = wK.parent) {
          if (KK.indexOf(wK.name) > -1) return null;
          if (wK.type.isTop) break
        }
        return wK(iK)
      }
    }
    class WK {
      constructor(KK, wK, iK, pK) {
        this.completion = KK, this.source = wK, this.match = iK, this.score = pK
      }
    }

    function UK(KK) {
      return KK.selection.main.from
    }

    function vK(KK, wK) {
      var iK;
      let {
        source: pK
      } = KK, aK = wK && "^" != pK[0], AK = "$" != pK[pK.length - 1];
      return aK || AK ? new RegExp(`${aK?"^":""}(?:${pK})${AK?"$":""}`, null !== (iK = KK.flags) && void 0 !== iK ? iK : KK.ignoreCase ? "i" : "") : KK
    }
    const sK = pK.b.define();

    function jK(KK, wK, iK, aK) {
      let {
        main: AK
      } = KK.selection, XK = iK - AK.from, VK = aK - AK.from;
      return {
        ...KK.changeByRange((rK => {
          if (rK != AK && iK != aK && KK.sliceDoc(rK.from + XK, rK.from + VK) != KK.sliceDoc(iK, aK)) return {
            range: rK
          };
          let QK = KK.toText(wK);
          return {
            changes: {
              from: rK.from + XK,
              to: aK == AK.from ? rK.to : rK.from + VK,
              insert: QK
            },
            range: pK.i.cursor(rK.from + XK + QK.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const tK = new WeakMap;

    function RK(KK) {
      if (!Array.isArray(KK)) return KK;
      let wK = tK.get(KK);
      return wK || tK.set(KK, wK = rK(KK)), wK
    }
    const cK = pK.E.define(),
      PK = pK.E.define();
    class uK {
      constructor(KK) {
        this.pattern = KK, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let wK = 0; wK < KK.length;) {
          let iK = (0, pK.L)(KK, wK),
            aK = (0, pK.P)(iK);
          this.chars.push(iK);
          let AK = KK.slice(wK, wK + aK),
            XK = AK.toUpperCase();
          this.folded.push((0, pK.L)(XK == AK ? AK.toLowerCase() : XK, 0)), wK += aK
        }
        this.astral = KK.length != this.chars.length
      }
      ret(KK, wK) {
        return this.score = KK, this.matched = wK, this
      }
      match(KK) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (KK.length < this.pattern.length) return null;
        let {
          chars: wK,
          folded: iK,
          any: aK,
          precise: AK,
          byWord: XK
        } = this;
        if (1 == wK.length) {
          let aK = (0, pK.L)(KK, 0),
            AK = (0, pK.P)(aK),
            XK = AK == KK.length ? 0 : -100;
          if (aK == wK[0]);
          else {
            if (aK != iK[0]) return null;
            XK += -200
          }
          return this.ret(XK, [0, AK])
        }
        let VK = KK.indexOf(this.pattern);
        if (0 == VK) return this.ret(KK.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let rK = wK.length,
          QK = 0;
        if (VK < 0) {
          for (let AK = 0, XK = Math.min(KK.length, 200); AK < XK && QK < rK;) {
            let XK = (0, pK.L)(KK, AK);
            XK != wK[QK] && XK != iK[QK] || (aK[QK++] = AK), AK += (0, pK.P)(XK)
          }
          if (QK < rK) return null
        }
        let WK = 0,
          UK = 0,
          vK = !1,
          sK = 0,
          jK = -1,
          tK = -1,
          RK = /[a-z]/.test(KK),
          cK = !0;
        for (let PK = 0, uK = Math.min(KK.length, 200), YK = 0; PK < uK && UK < rK;) {
          let aK = (0, pK.L)(KK, PK);
          VK < 0 && (WK < rK && aK == wK[WK] && (AK[WK++] = PK), sK < rK && (aK == wK[sK] || aK == iK[sK] ? (0 == sK && (jK = PK), tK = PK + 1, sK++) : sK = 0));
          let QK, uK = aK < 255 ? aK >= 48 && aK <= 57 || aK >= 97 && aK <= 122 ? 2 : aK >= 65 && aK <= 90 ? 1 : 0 : (QK = (0, pK.cb)(aK)) != QK.toLowerCase() ? 1 : QK != QK.toUpperCase() ? 2 : 0;
          (!PK || 1 == uK && RK || 0 == YK && 0 != uK) && (wK[UK] == aK || iK[UK] == aK && (vK = !0) ? XK[UK++] = PK : XK.length && (cK = !1)), YK = uK, PK += (0, pK.P)(aK)
        }
        return UK == rK && 0 == XK[0] && cK ? this.result((vK ? -200 : 0) - 100, XK, KK) : sK == rK && 0 == jK ? this.ret(-200 - KK.length + (tK == KK.length ? 0 : -100), [0, tK]) : VK > -1 ? this.ret(-700 - KK.length, [VK, VK + this.pattern.length]) : sK == rK ? this.ret(-900 - KK.length, [jK, tK]) : UK == rK ? this.result((vK ? -200 : 0) - 100 - 700 + (cK ? 0 : -1100), XK, KK) : 2 == wK.length ? null : this.result((aK[0] ? -700 : 0) - 200 - 1100, aK, KK)
      }
      result(KK, wK, iK) {
        let aK = [],
          AK = 0;
        for (let XK of wK) {
          let KK = XK + (this.astral ? (0, pK.P)((0, pK.L)(iK, XK)) : 1);
          AK && aK[AK - 1] == XK ? aK[AK - 1] = KK : (aK[AK++] = XK, aK[AK++] = KK)
        }
        return this.ret(KK - iK.length, aK)
      }
    }
    class YK {
      constructor(KK) {
        this.pattern = KK, this.matched = [], this.score = 0, this.folded = KK.toLowerCase()
      }
      match(KK) {
        if (KK.length < this.pattern.length) return null;
        let wK = KK.slice(0, this.pattern.length),
          iK = wK == this.pattern ? 0 : wK.toLowerCase() == this.folded ? -200 : null;
        return null == iK ? null : (this.matched = [0, wK.length], this.score = iK + (KK.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const qK = pK.p.define({
      combine: KK => (0, pK.R)(KK, {
        activateOnTyping: !0,
        activateOnCompletion: () => !1,
        activateOnTypingDelay: 100,
        selectOnOpen: !0,
        override: null,
        closeOnBlur: !0,
        maxRenderedOptions: 100,
        defaultKeymap: !0,
        tooltipClass: () => "",
        optionClass: () => "",
        aboveCursor: !1,
        icons: !0,
        addToOptions: [],
        positionInfo: IK,
        filterStrict: !1,
        compareCompletions: (KK, wK) => (KK.sortText || KK.label).localeCompare(wK.sortText || wK.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (KK, wK) => KK && wK,
        closeOnBlur: (KK, wK) => KK && wK,
        icons: (KK, wK) => KK && wK,
        tooltipClass: (KK, wK) => iK => gK(KK(iK), wK(iK)),
        optionClass: (KK, wK) => iK => gK(KK(iK), wK(iK)),
        addToOptions: (KK, wK) => KK.concat(wK),
        filterStrict: (KK, wK) => KK || wK
      })
    });

    function gK(KK, wK) {
      return KK ? wK ? KK + " " + wK : KK : wK
    }

    function IK(KK, wK, iK, pK, AK, XK) {
      let VK, rK, QK = KK.textDirection == aK.e.RTL,
        WK = QK,
        UK = !1,
        vK = "top",
        sK = wK.left - AK.left,
        jK = AK.right - wK.right,
        tK = pK.right - pK.left,
        RK = pK.bottom - pK.top;
      if (WK && sK < Math.min(tK, jK) ? WK = !1 : !WK && jK < Math.min(tK, sK) && (WK = !0), tK <= (WK ? sK : jK)) VK = Math.max(AK.top, Math.min(iK.top, AK.bottom - RK)) - wK.top, rK = Math.min(400, WK ? sK : jK);
      else {
        UK = !0, rK = Math.min(400, (QK ? wK.right : AK.right - wK.left) - 30);
        let KK = AK.bottom - wK.bottom;
        KK >= RK || KK > wK.top ? VK = iK.bottom - wK.top : (vK = "bottom", VK = wK.bottom - iK.top)
      }
      return {
        style: `${vK}: ${VK/((wK.bottom-wK.top)/XK.offsetHeight)}px; max-width: ${rK/((wK.right-wK.left)/XK.offsetWidth)}px`,
        class: "cm-completionInfo-" + (UK ? QK ? "left-narrow" : "right-narrow" : WK ? "left" : "right")
      }
    }
    const LK = pK.E.define();

    function HK(KK, wK, iK) {
      if (KK <= iK) return {
        from: 0,
        to: KK
      };
      if (wK < 0 && (wK = 0), wK <= KK >> 1) {
        let KK = Math.floor(wK / iK);
        return {
          from: KK * iK,
          to: (KK + 1) * iK
        }
      }
      let pK = Math.floor((KK - wK) / iK);
      return {
        from: KK - (pK + 1) * iK,
        to: KK - pK * iK
      }
    }
    class hK {
      constructor(KK, wK, iK) {
        this.view = KK, this.stateField = wK, this.applyCompletion = iK, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: KK => this.placeInfo(KK),
          key: this
        }, this.space = null, this.currentClass = "";
        let pK = KK.state.field(wK),
          {
            options: aK,
            selected: AK
          } = pK.open,
          XK = KK.state.facet(qK);
        this.optionContent = function(KK) {
          let wK = KK.addToOptions.slice();
          return KK.icons && wK.push({
            render(KK) {
              let wK = document.createElement("div");
              return wK.classList.add("cm-completionIcon"), KK.type && wK.classList.add(...KK.type.split(/\s+/g).map((KK => "cm-completionIcon-" + KK))), wK.setAttribute("aria-hidden", "true"), wK
            },
            position: 20
          }), wK.push({
            render(KK, wK, iK, pK) {
              let aK = document.createElement("span");
              aK.className = "cm-completionLabel";
              let AK = KK.displayLabel || KK.label,
                XK = 0;
              for (let VK = 0; VK < pK.length;) {
                let KK = pK[VK++],
                  wK = pK[VK++];
                KK > XK && aK.appendChild(document.createTextNode(AK.slice(XK, KK)));
                let iK = aK.appendChild(document.createElement("span"));
                iK.appendChild(document.createTextNode(AK.slice(KK, wK))), iK.className = "cm-completionMatchedText", XK = wK
              }
              return XK < AK.length && aK.appendChild(document.createTextNode(AK.slice(XK))), aK
            },
            position: 50
          }, {
            render(KK) {
              if (!KK.detail) return null;
              let wK = document.createElement("span");
              return wK.className = "cm-completionDetail", wK.textContent = KK.detail, wK
            },
            position: 80
          }), wK.sort(((KK, wK) => KK.position - wK.position)).map((KK => KK.render))
        }(XK), this.optionClass = XK.optionClass, this.tooltipClass = XK.tooltipClass, this.range = HK(aK.length, AK, XK.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(KK.state), this.dom.addEventListener("mousedown", (iK => {
          let {
            options: pK
          } = KK.state.field(wK).open;
          for (let wK, aK = iK.target; aK && aK != this.dom; aK = aK.parentNode)
            if ("LI" == aK.nodeName && (wK = /-(\d+)$/.exec(aK.id)) && +wK[1] < pK.length) return this.applyCompletion(KK, pK[+wK[1]]), void iK.preventDefault();
          if (iK.target == this.list) {
            let wK = this.list.classList.contains("cm-completionListIncompleteTop") && iK.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && iK.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != wK && (KK.dispatch({
              effects: LK.of(wK)
            }), iK.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (wK => {
          let iK = KK.state.field(this.stateField, !1);
          iK && iK.tooltip && KK.state.facet(qK).closeOnBlur && wK.relatedTarget != KK.contentDOM && KK.dispatch({
            effects: PK.of(null)
          })
        })), this.showOptions(aK, pK.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(KK, wK) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(KK, wK, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(KK) {
        var wK;
        let iK = KK.state.field(this.stateField),
          pK = KK.startState.field(this.stateField);
        if (this.updateTooltipClass(KK.state), iK != pK) {
          let {
            options: aK,
            selected: AK,
            disabled: XK
          } = iK.open;
          pK.open && pK.open.options == aK || (this.range = HK(aK.length, AK, KK.state.facet(qK).maxRenderedOptions), this.showOptions(aK, iK.id)), this.updateSel(), XK != (null === (wK = pK.open) || void 0 === wK ? void 0 : wK.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!XK)
        }
      }
      updateTooltipClass(KK) {
        let wK = this.tooltipClass(KK);
        if (wK != this.currentClass) {
          for (let KK of this.currentClass.split(" ")) KK && this.dom.classList.remove(KK);
          for (let KK of wK.split(" ")) KK && this.dom.classList.add(KK);
          this.currentClass = wK
        }
      }
      positioned(KK) {
        this.space = KK, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let KK = this.view.state.field(this.stateField),
          wK = KK.open;
        (wK.selected > -1 && wK.selected < this.range.from || wK.selected >= this.range.to) && (this.range = HK(wK.options.length, wK.selected, this.view.state.facet(qK).maxRenderedOptions), this.showOptions(wK.options, KK.id));
        let iK = this.updateSelectedOption(wK.selected);
        if (iK) {
          this.destroyInfo();
          let {
            completion: pK
          } = wK.options[wK.selected], {
            info: AK
          } = pK;
          if (!AK) return;
          let XK = "string" === typeof AK ? document.createTextNode(AK) : AK(pK);
          if (!XK) return;
          "then" in XK ? XK.then((wK => {
            wK && this.view.state.field(this.stateField, !1) == KK && this.addInfoPane(wK, pK)
          })).catch((KK => (0, aK.M)(this.view.state, KK, "completion info"))) : (this.addInfoPane(XK, pK), iK.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(KK, wK) {
        this.destroyInfo();
        let iK = this.info = document.createElement("div");
        if (iK.className = "cm-tooltip cm-completionInfo", iK.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != KK.nodeType) iK.appendChild(KK), this.infoDestroy = null;
        else {
          let {
            dom: wK,
            destroy: pK
          } = KK;
          iK.appendChild(wK), this.infoDestroy = pK || null
        }
        this.dom.appendChild(iK), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(KK) {
        let wK = null;
        for (let iK = this.list.firstChild, pK = this.range.from; iK; iK = iK.nextSibling, pK++) "LI" == iK.nodeName && iK.id ? pK == KK ? iK.hasAttribute("aria-selected") || (iK.setAttribute("aria-selected", "true"), wK = iK) : iK.hasAttribute("aria-selected") && (iK.removeAttribute("aria-selected"), iK.removeAttribute("aria-describedby")) : pK--;
        return wK && function(KK, wK) {
          let iK = KK.getBoundingClientRect(),
            pK = wK.getBoundingClientRect(),
            aK = iK.height / KK.offsetHeight;
          pK.top < iK.top ? KK.scrollTop -= (iK.top - pK.top) / aK : pK.bottom > iK.bottom && (KK.scrollTop += (pK.bottom - iK.bottom) / aK)
        }(this.list, wK), wK
      }
      measureInfo() {
        let KK = this.dom.querySelector("[aria-selected]");
        if (!KK || !this.info) return null;
        let wK = this.dom.getBoundingClientRect(),
          iK = this.info.getBoundingClientRect(),
          pK = KK.getBoundingClientRect(),
          aK = this.space;
        if (!aK) {
          let KK = this.dom.ownerDocument.documentElement;
          aK = {
            left: 0,
            top: 0,
            right: KK.clientWidth,
            bottom: KK.clientHeight
          }
        }
        return pK.top > Math.min(aK.bottom, wK.bottom) - 10 || pK.bottom < Math.max(aK.top, wK.top) + 10 ? null : this.view.state.facet(qK).positionInfo(this.view, wK, pK, iK, aK, this.dom)
      }
      placeInfo(KK) {
        this.info && (KK ? (KK.style && (this.info.style.cssText = KK.style), this.info.className = "cm-tooltip cm-completionInfo " + (KK.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(KK, wK, iK) {
        const pK = document.createElement("ul");
        pK.id = wK, pK.setAttribute("role", "listbox"), pK.setAttribute("aria-expanded", "true"), pK.setAttribute("aria-label", this.view.state.phrase("Completions")), pK.addEventListener("mousedown", (KK => {
          KK.target == pK && KK.preventDefault()
        }));
        let aK = null;
        for (let AK = iK.from; AK < iK.to; AK++) {
          let {
            completion: XK,
            match: VK
          } = KK[AK], {
            section: rK
          } = XK;
          if (rK) {
            let KK = "string" == typeof rK ? rK : rK.name;
            if (KK != aK && (AK > iK.from || 0 == iK.from))
              if (aK = KK, "string" != typeof rK && rK.header) pK.appendChild(rK.header(rK));
              else {
                pK.appendChild(document.createElement("completion-section")).textContent = KK
              }
          }
          const QK = pK.appendChild(document.createElement("li"));
          QK.id = wK + "-" + AK, QK.setAttribute("role", "option");
          let WK = this.optionClass(XK);
          WK && (QK.className = WK);
          for (let KK of this.optionContent) {
            let wK = KK(XK, this.view.state, this.view, VK);
            wK && QK.appendChild(wK)
          }
        }
        return iK.from && pK.classList.add("cm-completionListIncompleteTop"), iK.to < KK.length && pK.classList.add("cm-completionListIncompleteBottom"), pK
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function NK(KK, wK) {
      return iK => new hK(iK, KK, wK)
    }

    function bK(KK) {
      return 100 * (KK.boost || 0) + (KK.apply ? 10 : 0) + (KK.info ? 5 : 0) + (KK.type ? 1 : 0)
    }
    class CK {
      constructor(KK, wK, iK, pK, aK, AK) {
        this.options = KK, this.attrs = wK, this.tooltip = iK, this.timestamp = pK, this.selected = aK, this.disabled = AK
      }
      setSelected(KK, wK) {
        return KK == this.selected || KK >= this.options.length ? this : new CK(this.options, OK(wK, KK), this.tooltip, this.timestamp, KK, this.disabled)
      }
      static build(KK, wK, iK, pK, aK, AK) {
        if (pK && !AK && KK.some((KK => KK.isPending))) return pK.setDisabled();
        let XK = function(KK, wK) {
          let iK = [],
            pK = null,
            aK = null,
            AK = KK => {
              iK.push(KK);
              let {
                section: wK
              } = KK.completion;
              if (wK) {
                pK || (pK = []);
                let KK = "string" == typeof wK ? wK : wK.name;
                pK.some((wK => wK.name == KK)) || pK.push("string" == typeof wK ? {
                  name: KK
                } : wK)
              }
            },
            XK = wK.facet(qK);
          for (let UK of KK)
            if (UK.hasResult()) {
              let KK = UK.result.getMatch;
              if (!1 === UK.result.filter)
                for (let wK of UK.result.options) AK(new WK(wK, UK.source, KK ? KK(wK) : [], 1e9 - iK.length));
              else {
                let iK, pK = wK.sliceDoc(UK.from, UK.to),
                  VK = XK.filterStrict ? new YK(pK) : new uK(pK);
                for (let wK of UK.result.options)
                  if (iK = VK.match(wK.label)) {
                    let pK = wK.displayLabel ? KK ? KK(wK, iK.matched) : [] : iK.matched,
                      XK = iK.score + (wK.boost || 0);
                    if (AK(new WK(wK, UK.source, pK, XK)), "object" == typeof wK.section && "dynamic" === wK.section.rank) {
                      let {
                        name: KK
                      } = wK.section;
                      aK || (aK = Object.create(null)), aK[KK] = Math.max(XK, aK[KK] || -1e9)
                    }
                  }
              }
            } if (pK) {
            let KK = Object.create(null),
              wK = 0,
              AK = (KK, wK) => ("dynamic" === KK.rank && "dynamic" === wK.rank ? aK[wK.name] - aK[KK.name] : 0) || ("number" == typeof KK.rank ? KK.rank : 1e9) - ("number" == typeof wK.rank ? wK.rank : 1e9) || (KK.name < wK.name ? -1 : 1);
            for (let iK of pK.sort(AK)) wK -= 1e5, KK[iK.name] = wK;
            for (let pK of iK) {
              let {
                section: wK
              } = pK.completion;
              wK && (pK.score += KK["string" == typeof wK ? wK : wK.name])
            }
          }
          let VK = [],
            rK = null,
            QK = XK.compareCompletions;
          for (let WK of iK.sort(((KK, wK) => wK.score - KK.score || QK(KK.completion, wK.completion)))) {
            let KK = WK.completion;
            !rK || rK.label != KK.label || rK.detail != KK.detail || null != rK.type && null != KK.type && rK.type != KK.type || rK.apply != KK.apply || rK.boost != KK.boost ? VK.push(WK) : bK(WK.completion) > bK(rK) && (VK[VK.length - 1] = WK), rK = WK.completion
          }
          return VK
        }(KK, wK);
        if (!XK.length) return pK && KK.some((KK => KK.isPending)) ? pK.setDisabled() : null;
        let VK = wK.facet(qK).selectOnOpen ? 0 : -1;
        if (pK && pK.selected != VK && -1 != pK.selected) {
          let KK = pK.options[pK.selected].completion;
          for (let wK = 0; wK < XK.length; wK++)
            if (XK[wK].completion == KK) {
              VK = wK;
              break
            }
        }
        return new CK(XK, OK(iK, VK), {
          pos: KK.reduce(((KK, wK) => wK.hasResult() ? Math.min(KK, wK.from) : KK), 1e8),
          create: yK,
          above: aK.aboveCursor
        }, pK ? pK.timestamp : Date.now(), VK, !1)
      }
      map(KK) {
        return new CK(this.options, this.attrs, {
          ...this.tooltip,
          pos: KK.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new CK(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class DK {
      constructor(KK, wK, iK) {
        this.active = KK, this.id = wK, this.open = iK
      }
      static start() {
        return new DK(dK, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(KK) {
        let {
          state: wK
        } = KK, iK = wK.facet(qK), pK = (iK.override || wK.languageDataAt("autocomplete", UK(wK)).map(RK)).map((wK => (this.active.find((KK => KK.source == wK)) || new eK(wK, this.active.some((KK => 0 != KK.state)) ? 1 : 0)).update(KK, iK)));
        pK.length == this.active.length && pK.every(((KK, wK) => KK == this.active[wK])) && (pK = this.active);
        let aK = this.open,
          AK = KK.effects.some((KK => KK.is(FK)));
        aK && KK.docChanged && (aK = aK.map(KK.changes)), KK.selection || pK.some((wK => wK.hasResult() && KK.changes.touchesRange(wK.from, wK.to))) || ! function(KK, wK) {
          if (KK == wK) return !0;
          for (let iK = 0, pK = 0;;) {
            for (; iK < KK.length && !KK[iK].hasResult();) iK++;
            for (; pK < wK.length && !wK[pK].hasResult();) pK++;
            let aK = iK == KK.length,
              AK = pK == wK.length;
            if (aK || AK) return aK == AK;
            if (KK[iK++].result != wK[pK++].result) return !1
          }
        }(pK, this.active) || AK ? aK = CK.build(pK, wK, this.id, aK, iK, AK) : aK && aK.disabled && !pK.some((KK => KK.isPending)) && (aK = null), !aK && pK.every((KK => !KK.isPending)) && pK.some((KK => KK.hasResult())) && (pK = pK.map((KK => KK.hasResult() ? new eK(KK.source, 0) : KK)));
        for (let XK of KK.effects) XK.is(LK) && (aK = aK && aK.setSelected(XK.value, this.id));
        return pK == this.active && aK == this.open ? this : new DK(pK, this.id, aK)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? JK : MK
      }
    }
    const JK = {
        "aria-autocomplete": "list"
      },
      MK = {};

    function OK(KK, wK) {
      let iK = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": KK
      };
      return wK > -1 && (iK["aria-activedescendant"] = KK + "-" + wK), iK
    }
    const dK = [];

    function fK(KK, wK) {
      if (KK.isUserEvent("input.complete")) {
        let iK = KK.annotation(sK);
        if (iK && wK.activateOnCompletion(iK)) return 12
      }
      let iK = KK.isUserEvent("input.type");
      return iK && wK.activateOnTyping ? 5 : iK ? 1 : KK.isUserEvent("delete.backward") ? 2 : KK.selection ? 8 : KK.docChanged ? 16 : 0
    }
    class eK {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = KK, this.state = wK, this.explicit = iK
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(KK, wK) {
        let iK = fK(KK, wK),
          pK = this;
        (8 & iK || 16 & iK && this.touches(KK)) && (pK = new eK(pK.source, 0)), 4 & iK && 0 == pK.state && (pK = new eK(this.source, 1)), pK = pK.updateFor(KK, iK);
        for (let aK of KK.effects)
          if (aK.is(cK)) pK = new eK(pK.source, 1, aK.value);
          else if (aK.is(PK)) pK = new eK(pK.source, 0);
        else if (aK.is(FK))
          for (let KK of aK.value) KK.source == pK.source && (pK = KK);
        return pK
      }
      updateFor(KK, wK) {
        return this.map(KK.changes)
      }
      map(KK) {
        return this
      }
      touches(KK) {
        return KK.changes.touchesRange(UK(KK.state))
      }
    }
    class oK extends eK {
      constructor(KK, wK, iK, pK, aK, AK) {
        super(KK, 3, wK), this.limit = iK, this.result = pK, this.from = aK, this.to = AK
      }
      hasResult() {
        return !0
      }
      updateFor(KK, wK) {
        var iK;
        if (!(3 & wK)) return this.map(KK.changes);
        let pK = this.result;
        pK.map && !KK.changes.empty && (pK = pK.map(pK, KK.changes));
        let aK = KK.changes.mapPos(this.from),
          AK = KK.changes.mapPos(this.to, 1),
          VK = UK(KK.state);
        if (VK > AK || !pK || 2 & wK && (UK(KK.startState) == this.from || VK < this.limit)) return new eK(this.source, 4 & wK ? 1 : 0);
        let rK = KK.changes.mapPos(this.limit);
        return function(KK, wK, iK, pK) {
          if (!KK) return !1;
          let aK = wK.sliceDoc(iK, pK);
          return "function" == typeof KK ? KK(aK, iK, pK, wK) : vK(KK, !0).test(aK)
        }(pK.validFor, KK.state, aK, AK) ? new oK(this.source, this.explicit, rK, pK, aK, AK) : pK.update && (pK = pK.update(pK, aK, AK, new XK(KK.state, VK, !1))) ? new oK(this.source, this.explicit, rK, pK, pK.from, null !== (iK = pK.to) && void 0 !== iK ? iK : UK(KK.state)) : new eK(this.source, 1, this.explicit)
      }
      map(KK) {
        if (KK.empty) return this;
        return (this.result.map ? this.result.map(this.result, KK) : this.result) ? new oK(this.source, this.explicit, KK.mapPos(this.limit), this.result, KK.mapPos(this.from), KK.mapPos(this.to, 1)) : new eK(this.source, 0)
      }
      touches(KK) {
        return KK.changes.touchesRange(this.from, this.to)
      }
    }
    const FK = pK.E.define({
        map: (KK, wK) => KK.map((KK => KK.map(wK)))
      }),
      ZK = pK.H.define({
        create: () => DK.start(),
        update: (KK, wK) => KK.update(wK),
        provide: KK => [aK.bb.from(KK, (KK => KK.tooltip)), aK.h.contentAttributes.from(KK, (KK => KK.attrs))]
      });

    function xK(KK, wK) {
      const iK = wK.completion.apply || wK.completion.label;
      let pK = KK.state.field(ZK).active.find((KK => KK.source == wK.source));
      return pK instanceof oK && ("string" == typeof iK ? KK.dispatch({
        ...jK(KK.state, iK, pK.from, pK.to),
        annotations: sK.of(wK.completion)
      }) : iK(KK, wK.completion, pK.from, pK.to), !0)
    }
    const yK = NK(ZK, xK);

    function zK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return iK => {
        let pK = iK.state.field(ZK, !1);
        if (!pK || !pK.open || pK.open.disabled || Date.now() - pK.open.timestamp < iK.state.facet(qK).interactionDelay) return !1;
        let AK, XK = 1;
        "page" == wK && (AK = (0, aK.w)(iK, pK.open.tooltip)) && (XK = Math.max(2, Math.floor(AK.dom.offsetHeight / AK.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: VK
        } = pK.open.options, rK = pK.open.selected > -1 ? pK.open.selected + XK * (KK ? 1 : -1) : KK ? 0 : VK - 1;
        return rK < 0 ? rK = "page" == wK ? 0 : VK - 1 : rK >= VK && (rK = "page" == wK ? VK - 1 : 0), iK.dispatch({
          effects: LK.of(rK)
        }), !0
      }
    }
    const SK = KK => !!KK.state.field(ZK, !1) && (KK.dispatch({
      effects: cK.of(!0)
    }), !0);
    class mK {
      constructor(KK, wK) {
        this.active = KK, this.context = wK, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const TK = aK.k.fromClass(class {
        constructor(KK) {
          this.view = KK, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let wK of KK.state.field(ZK).active) wK.isPending && this.startQuery(wK)
        }
        update(KK) {
          let wK = KK.state.field(ZK),
            iK = KK.state.facet(qK);
          if (!KK.selectionSet && !KK.docChanged && KK.startState.field(ZK) == wK) return;
          let pK = KK.transactions.some((KK => {
            let wK = fK(KK, iK);
            return 8 & wK || (KK.selection || KK.docChanged) && !(3 & wK)
          }));
          for (let VK = 0; VK < this.running.length; VK++) {
            let wK = this.running[VK];
            if (pK || wK.context.abortOnDocChange && KK.docChanged || wK.updates.length + KK.transactions.length > 50 && Date.now() - wK.time > 1e3) {
              for (let KK of wK.context.abortListeners) try {
                KK()
              } catch (XK) {
                (0, aK.M)(this.view.state, XK)
              }
              wK.context.abortListeners = null, this.running.splice(VK--, 1)
            } else wK.updates.push(...KK.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), KK.transactions.some((KK => KK.effects.some((KK => KK.is(cK))))) && (this.pendingStart = !0);
          let AK = this.pendingStart ? 50 : iK.activateOnTypingDelay;
          if (this.debounceUpdate = wK.active.some((KK => KK.isPending && !this.running.some((wK => wK.active.source == KK.source)))) ? setTimeout((() => this.startUpdate()), AK) : -1, 0 != this.composing)
            for (let aK of KK.transactions) aK.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && aK.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: KK
          } = this.view, wK = KK.field(ZK);
          for (let iK of wK.active) iK.isPending && !this.running.some((KK => KK.active.source == iK.source)) && this.startQuery(iK);
          this.running.length && wK.open && wK.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(qK).updateSyncTime))
        }
        startQuery(KK) {
          let {
            state: wK
          } = this.view, iK = UK(wK), pK = new XK(wK, iK, KK.explicit, this.view), AK = new mK(KK, pK);
          this.running.push(AK), Promise.resolve(KK.source(pK)).then((KK => {
            AK.context.aborted || (AK.done = KK || null, this.scheduleAccept())
          }), (KK => {
            this.view.dispatch({
              effects: PK.of(null)
            }), (0, aK.M)(this.view.state, KK)
          }))
        }
        scheduleAccept() {
          this.running.every((KK => void 0 !== KK.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(qK).updateSyncTime))
        }
        accept() {
          var KK;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let wK = [],
            iK = this.view.state.facet(qK),
            pK = this.view.state.field(ZK);
          for (let aK = 0; aK < this.running.length; aK++) {
            let AK = this.running[aK];
            if (void 0 === AK.done) continue;
            if (this.running.splice(aK--, 1), AK.done) {
              let pK = UK(AK.updates.length ? AK.updates[0].startState : this.view.state),
                aK = Math.min(pK, AK.done.from + (AK.active.explicit ? 0 : 1)),
                XK = new oK(AK.active.source, AK.active.explicit, aK, AK.done, AK.done.from, null !== (KK = AK.done.to) && void 0 !== KK ? KK : pK);
              for (let KK of AK.updates) XK = XK.update(KK, iK);
              if (XK.hasResult()) {
                wK.push(XK);
                continue
              }
            }
            let XK = pK.active.find((KK => KK.source == AK.active.source));
            if (XK && XK.isPending)
              if (null == AK.done) {
                let KK = new eK(AK.active.source, 0);
                for (let wK of AK.updates) KK = KK.update(wK, iK);
                KK.isPending || wK.push(KK)
              } else this.startQuery(XK)
          }(wK.length || pK.open && pK.open.disabled) && this.view.dispatch({
            effects: FK.of(wK)
          })
        }
      }, {
        eventHandlers: {
          blur(KK) {
            let wK = this.view.state.field(ZK, !1);
            if (wK && wK.tooltip && this.view.state.facet(qK).closeOnBlur) {
              let iK = wK.open && (0, aK.w)(this.view, wK.open.tooltip);
              iK && iK.dom.contains(KK.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: PK.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: cK.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      GK = "object" == typeof navigator && /Win/.test(navigator.platform),
      EK = pK.w.highest(aK.h.domEventHandlers({
        keydown(KK, wK) {
          let iK = wK.state.field(ZK, !1);
          if (!iK || !iK.open || iK.open.disabled || iK.open.selected < 0 || KK.key.length > 1 || KK.ctrlKey && (!GK || !KK.altKey) || KK.metaKey) return !1;
          let pK = iK.open.options[iK.open.selected],
            aK = iK.active.find((KK => KK.source == pK.source)),
            AK = pK.completion.commitCharacters || aK.result.commitCharacters;
          return AK && AK.indexOf(KK.key) > -1 && xK(wK, pK), !1
        }
      })),
      kK = aK.h.baseTheme({
        ".cm-tooltip.cm-tooltip-autocomplete": {
          "& > ul": {
            fontFamily: "monospace",
            whiteSpace: "nowrap",
            overflow: "hidden auto",
            maxWidth_fallback: "700px",
            maxWidth: "min(700px, 95vw)",
            minWidth: "250px",
            maxHeight: "10em",
            height: "100%",
            listStyle: "none",
            margin: 0,
            padding: 0,
            "& > li, & > completion-section": {
              padding: "1px 3px",
              lineHeight: 1.2
            },
            "& > li": {
              overflowX: "hidden",
              textOverflow: "ellipsis",
              cursor: "pointer"
            },
            "& > completion-section": {
              display: "list-item",
              borderBottom: "1px solid silver",
              paddingLeft: "0.5em",
              opacity: .7
            }
          }
        },
        "&light .cm-tooltip-autocomplete ul li[aria-selected]": {
          background: "#17c",
          color: "white"
        },
        "&light .cm-tooltip-autocomplete-disabled ul li[aria-selected]": {
          background: "#777"
        },
        "&dark .cm-tooltip-autocomplete ul li[aria-selected]": {
          background: "#347",
          color: "white"
        },
        "&dark .cm-tooltip-autocomplete-disabled ul li[aria-selected]": {
          background: "#444"
        },
        ".cm-completionListIncompleteTop:before, .cm-completionListIncompleteBottom:after": {
          content: '"\xb7\xb7\xb7"',
          opacity: .5,
          display: "block",
          textAlign: "center"
        },
        ".cm-tooltip.cm-completionInfo": {
          position: "absolute",
          padding: "3px 9px",
          width: "max-content",
          maxWidth: "400px",
          boxSizing: "border-box",
          whiteSpace: "pre-line"
        },
        ".cm-completionInfo.cm-completionInfo-left": {
          right: "100%"
        },
        ".cm-completionInfo.cm-completionInfo-right": {
          left: "100%"
        },
        ".cm-completionInfo.cm-completionInfo-left-narrow": {
          right: "30px"
        },
        ".cm-completionInfo.cm-completionInfo-right-narrow": {
          left: "30px"
        },
        "&light .cm-snippetField": {
          backgroundColor: "#00000022"
        },
        "&dark .cm-snippetField": {
          backgroundColor: "#ffffff22"
        },
        ".cm-snippetFieldPosition": {
          verticalAlign: "text-top",
          width: 0,
          height: "1.15em",
          display: "inline-block",
          margin: "0 -0.7px -.7em",
          borderLeft: "1.4px dotted #888"
        },
        ".cm-completionMatchedText": {
          textDecoration: "underline"
        },
        ".cm-completionDetail": {
          marginLeft: "0.5em",
          fontStyle: "italic"
        },
        ".cm-completionIcon": {
          fontSize: "90%",
          width: ".8em",
          display: "inline-block",
          textAlign: "center",
          paddingRight: ".6em",
          opacity: "0.6",
          boxSizing: "content-box"
        },
        ".cm-completionIcon-function, .cm-completionIcon-method": {
          "&:after": {
            content: "'\u0192'"
          }
        },
        ".cm-completionIcon-class": {
          "&:after": {
            content: "'\u25cb'"
          }
        },
        ".cm-completionIcon-interface": {
          "&:after": {
            content: "'\u25cc'"
          }
        },
        ".cm-completionIcon-variable": {
          "&:after": {
            content: "'\ud835\udc65'"
          }
        },
        ".cm-completionIcon-constant": {
          "&:after": {
            content: "'\ud835\udc36'"
          }
        },
        ".cm-completionIcon-type": {
          "&:after": {
            content: "'\ud835\udc61'"
          }
        },
        ".cm-completionIcon-enum": {
          "&:after": {
            content: "'\u222a'"
          }
        },
        ".cm-completionIcon-property": {
          "&:after": {
            content: "'\u25a1'"
          }
        },
        ".cm-completionIcon-keyword": {
          "&:after": {
            content: "'\ud83d\udd11\ufe0e'"
          }
        },
        ".cm-completionIcon-namespace": {
          "&:after": {
            content: "'\u25a2'"
          }
        },
        ".cm-completionIcon-text": {
          "&:after": {
            content: "'abc'",
            fontSize: "50%",
            verticalAlign: "middle"
          }
        }
      });
    class lK {
      constructor(KK, wK, iK, pK) {
        this.field = KK, this.line = wK, this.from = iK, this.to = pK
      }
    }
    class nK {
      constructor(KK, wK, iK) {
        this.field = KK, this.from = wK, this.to = iK
      }
      map(KK) {
        let wK = KK.mapPos(this.from, -1, pK.t.TrackDel),
          iK = KK.mapPos(this.to, 1, pK.t.TrackDel);
        return null == wK || null == iK ? null : new nK(this.field, wK, iK)
      }
    }
    class BK {
      constructor(KK, wK) {
        this.lines = KK, this.fieldPositions = wK
      }
      instantiate(KK, wK) {
        let iK = [],
          pK = [wK],
          aK = KK.doc.lineAt(wK),
          XK = /^\s*/.exec(aK.text)[0];
        for (let rK of this.lines) {
          if (iK.length) {
            let iK = XK,
              aK = /^\t*/.exec(rK)[0].length;
            for (let wK = 0; wK < aK; wK++) iK += KK.facet(AK.T);
            pK.push(wK + iK.length - aK), rK = iK + rK.slice(aK)
          }
          iK.push(rK), wK += rK.length + 1
        }
        let VK = this.fieldPositions.map((KK => new nK(KK.field, pK[KK.line] + KK.from, pK[KK.line] + KK.to)));
        return {
          text: iK,
          bv: VK
        }
      }
      static parse(KK) {
        let wK, iK = [],
          pK = [],
          aK = [];
        for (let AK of KK.split(/\r\n?|\n/)) {
          for (; wK = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(AK);) {
            let KK = wK[1] ? +wK[1] : null,
              XK = wK[2] || wK[3] || "",
              VK = -1,
              rK = XK.replace(/\\[{}]/g, (KK => KK[1]));
            for (let wK = 0; wK < iK.length; wK++)(null != KK ? iK[wK].seq == KK : rK && iK[wK].name == rK) && (VK = wK);
            if (VK < 0) {
              let wK = 0;
              for (; wK < iK.length && (null == KK || null != iK[wK].seq && iK[wK].seq < KK);) wK++;
              iK.splice(wK, 0, {
                seq: KK,
                name: rK
              }), VK = wK;
              for (let KK of aK) KK.field >= VK && KK.field++
            }
            for (let iK of aK)
              if (iK.line == pK.length && iK.from > wK.index) {
                let KK = wK[2] ? 3 + (wK[1] || "").length : 2;
                iK.from -= KK, iK.to -= KK
              } aK.push(new lK(VK, pK.length, wK.index, wK.index + rK.length)), AK = AK.slice(0, wK.index) + XK + AK.slice(wK.index + wK[0].length)
          }
          AK = AK.replace(/\\([{}])/g, ((KK, wK, iK) => {
            for (let AK of aK) AK.line == pK.length && AK.from > iK && (AK.from--, AK.to--);
            return wK
          })), pK.push(AK)
        }
        return new BK(pK, aK)
      }
    }
    let Kw = aK.b.widget({
        widget: new class extends aK.m {
          toDOM() {
            let KK = document.createElement("span");
            return KK.className = "cm-snippetFieldPosition", KK
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      ww = aK.b.mark({
        class: "cm-snippetField"
      });
    class iw {
      constructor(KK, wK) {
        this.bv = KK, this.active = wK, this.deco = aK.b.set(KK.map((KK => (KK.from == KK.to ? Kw : ww).range(KK.from, KK.to))), !0)
      }
      map(KK) {
        let wK = [];
        for (let iK of this.bv) {
          let pK = iK.map(KK);
          if (!pK) return null;
          wK.push(pK)
        }
        return new iw(wK, this.active)
      }
      selectionInsideField(KK) {
        return KK.bv.every((KK => this.bv.some((wK => wK.field == this.active && wK.from <= KK.from && wK.to >= KK.to))))
      }
    }
    const pw = pK.E.define({
        map: (KK, wK) => KK && KK.map(wK)
      }),
      aw = pK.E.define(),
      Aw = pK.H.define({
        create: () => null,
        update(KK, wK) {
          for (let iK of wK.effects) {
            if (iK.is(pw)) return iK.value;
            if (iK.is(aw) && KK) return new iw(KK.bv, iK.value)
          }
          return KK && wK.docChanged && (KK = KK.map(wK.changes)), KK && wK.selection && !KK.selectionInsideField(wK.selection) && (KK = null), KK
        },
        provide: KK => aK.h.Yw.from(KK, (KK => KK ? KK.deco : aK.b.none))
      });

    function Xw(KK, wK) {
      return pK.i.create(KK.filter((KK => KK.field == wK)).map((KK => pK.i.range(KK.from, KK.to))))
    }

    function Vw(KK) {
      let wK = BK.parse(KK);
      return (KK, iK, aK, AK) => {
        let {
          text: XK,
          bv: VK
        } = wK.instantiate(KK.state, aK), {
          main: rK
        } = KK.state.selection, QK = {
          changes: {
            from: aK,
            to: AK == rK.from ? rK.to : AK,
            insert: pK.J.of(XK)
          },
          scrollIntoView: !0,
          annotations: iK ? [sK.of(iK), pK.K.userEvent.of("input.complete")] : void 0
        };
        if (VK.length && (QK.selection = Xw(VK, 0)), VK.some((KK => KK.field > 0))) {
          let wK = new iw(VK, 0),
            iK = QK.effects = [pw.of(wK)];
          void 0 === KK.state.field(Aw, !1) && iK.push(pK.E.appendConfig.of([Aw, Uw, sw, kK]))
        }
        KK.dispatch(KK.state.update(QK))
      }
    }

    function rw(KK) {
      return wK => {
        let {
          state: iK,
          dispatch: pK
        } = wK, aK = iK.field(Aw, !1);
        if (!aK || KK < 0 && 0 == aK.active) return !1;
        let AK = aK.active + KK,
          XK = KK > 0 && !aK.bv.some((wK => wK.field == AK + KK));
        return pK(iK.update({
          selection: Xw(aK.bv, AK),
          effects: pw.of(XK ? null : new iw(aK.bv, AK)),
          scrollIntoView: !0
        })), !0
      }
    }
    const Qw = [{
        key: "Tab",
        run: rw(1),
        shift: rw(-1)
      }, {
        key: "Escape",
        run: KK => {
          let {
            state: wK,
            dispatch: iK
          } = KK;
          return !!wK.field(Aw, !1) && (iK(wK.update({
            effects: pw.of(null)
          })), !0)
        }
      }],
      Ww = pK.p.define({
        combine: KK => KK.length ? KK[0] : Qw
      }),
      Uw = pK.w.highest(aK.H.compute([Ww], (KK => KK.facet(Ww))));

    function vw(KK, wK) {
      return {
        ...wK,
        apply: Vw(KK)
      }
    }
    const sw = aK.h.domEventHandlers({
      mousedown(KK, wK) {
        let iK, pK = wK.state.field(Aw, !1);
        if (!pK || null == (iK = wK.posAtCoords({
            x: KK.clientX,
            y: KK.clientY
          }))) return !1;
        let aK = pK.bv.find((KK => KK.from <= iK && KK.to >= iK));
        return !(!aK || aK.field == pK.active) && (wK.dispatch({
          selection: Xw(pK.bv, aK.field),
          effects: pw.of(pK.bv.some((KK => KK.field > aK.field)) ? new iw(pK.bv, aK.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const jw = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      tw = pK.E.define({
        map(KK, wK) {
          let iK = wK.mapPos(KK, -1, pK.t.TrackAfter);
          return null == iK ? void 0 : iK
        }
      }),
      Rw = new class extends pK.C {};
    Rw.startSide = 1, Rw.endSide = -1;
    const Pw = pK.H.define({
      create: () => pK.B.empty,
      update(KK, wK) {
        if (KK = KK.map(wK.changes), wK.selection) {
          let iK = wK.state.doc.lineAt(wK.selection.main.head);
          KK = KK.update({
            filter: KK => KK >= iK.from && KK <= iK.to
          })
        }
        for (let iK of wK.effects) iK.is(tw) && (KK = KK.update({
          add: [Rw.range(iK.value, iK.value + 1)]
        }));
        return KK
      }
    });

    function uw() {
      return [Lw, Pw]
    }
    const Yw = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function qw(KK) {
      for (let wK = 0; wK < 16; wK += 2)
        if (Yw.charCodeAt(wK) == KK) return Yw.charAt(wK + 1);
      return (0, pK.cb)(KK < 128 ? KK : KK + 1)
    }

    function gw(KK, wK) {
      return KK.languageDataAt("closeBrackets", wK)[0] || jw
    }
    const Iw = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      Lw = aK.h.inputHandler.of(((KK, wK, iK, aK) => {
        if ((Iw ? KK.composing : KK.compositionStarted) || KK.state.readOnly) return !1;
        let AK = KK.state.selection.main;
        if (aK.length > 2 || 2 == aK.length && 1 == (0, pK.P)((0, pK.L)(aK, 0)) || wK != AK.from || iK != AK.to) return !1;
        let XK = function(KK, wK) {
          let iK = gw(KK, KK.selection.main.head),
            aK = iK.brackets || jw.brackets;
          for (let AK of aK) {
            let XK = qw((0, pK.L)(AK, 0));
            if (wK == AK) return XK == AK ? Dw(KK, AK, aK.indexOf(AK + AK + AK) > -1, iK) : bw(KK, AK, XK, iK.before || jw.before);
            if (wK == XK && hw(KK, KK.selection.main.from)) return Cw(KK, AK, XK)
          }
          return null
        }(KK.state, aK);
        return !!XK && (KK.dispatch(XK), !0)
      })),
      Hw = [{
        key: "Backspace",
        run: KK => {
          let {
            state: wK,
            dispatch: iK
          } = KK;
          if (wK.readOnly) return !1;
          let aK = gw(wK, wK.selection.main.head).brackets || jw.brackets,
            AK = null,
            XK = wK.changeByRange((KK => {
              if (KK.empty) {
                let iK = function(KK, wK) {
                  let iK = KK.sliceString(wK - 2, wK);
                  return (0, pK.P)((0, pK.L)(iK, 0)) == iK.length ? iK : iK.slice(1)
                }(wK.doc, KK.head);
                for (let AK of aK)
                  if (AK == iK && Nw(wK.doc, KK.head) == qw((0, pK.L)(AK, 0))) return {
                    changes: {
                      from: KK.head - AK.length,
                      to: KK.head + AK.length
                    },
                    range: pK.i.cursor(KK.head - AK.length)
                  }
              }
              return {
                range: AK = KK
              }
            }));
          return AK || iK(wK.update(XK, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !AK
        }
      }];

    function hw(KK, wK) {
      let iK = !1;
      return KK.field(Pw).between(0, KK.doc.length, (KK => {
        KK == wK && (iK = !0)
      })), iK
    }

    function Nw(KK, wK) {
      let iK = KK.sliceString(wK, wK + 2);
      return iK.slice(0, (0, pK.P)((0, pK.L)(iK, 0)))
    }

    function bw(KK, wK, iK, aK) {
      let AK = null,
        XK = KK.changeByRange((XK => {
          if (!XK.empty) return {
            changes: [{
              insert: wK,
              from: XK.from
            }, {
              insert: iK,
              from: XK.to
            }],
            effects: tw.of(XK.to + wK.length),
            range: pK.i.range(XK.anchor + wK.length, XK.head + wK.length)
          };
          let VK = Nw(KK.doc, XK.head);
          return !VK || /\s/.test(VK) || aK.indexOf(VK) > -1 ? {
            changes: {
              insert: wK + iK,
              from: XK.head
            },
            effects: tw.of(XK.head + wK.length),
            range: pK.i.cursor(XK.head + wK.length)
          } : {
            range: AK = XK
          }
        }));
      return AK ? null : KK.update(XK, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Cw(KK, wK, iK) {
      let aK = null,
        AK = KK.changeByRange((wK => wK.empty && Nw(KK.doc, wK.head) == iK ? {
          changes: {
            from: wK.head,
            to: wK.head + iK.length,
            insert: iK
          },
          range: pK.i.cursor(wK.head + iK.length)
        } : aK = {
          range: wK
        }));
      return aK ? null : KK.update(AK, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Dw(KK, wK, iK, aK) {
      let XK = aK.stringPrefixes || jw.stringPrefixes,
        VK = null,
        rK = KK.changeByRange((aK => {
          if (!aK.empty) return {
            changes: [{
              insert: wK,
              from: aK.from
            }, {
              insert: wK,
              from: aK.to
            }],
            effects: tw.of(aK.to + wK.length),
            range: pK.i.range(aK.anchor + wK.length, aK.head + wK.length)
          };
          let rK, QK = aK.head,
            WK = Nw(KK.doc, QK);
          if (WK == wK) {
            if (Jw(KK, QK)) return {
              changes: {
                insert: wK + wK,
                from: QK
              },
              effects: tw.of(QK + wK.length),
              range: pK.i.cursor(QK + wK.length)
            };
            if (hw(KK, QK)) {
              let aK = iK && KK.sliceDoc(QK, QK + 3 * wK.length) == wK + wK + wK ? wK + wK + wK : wK;
              return {
                changes: {
                  from: QK,
                  to: QK + aK.length,
                  insert: aK
                },
                range: pK.i.cursor(QK + aK.length)
              }
            }
          } else {
            if (iK && KK.sliceDoc(QK - 2 * wK.length, QK) == wK + wK && (rK = Mw(KK, QK - 2 * wK.length, XK)) > -1 && Jw(KK, rK)) return {
              changes: {
                insert: wK + wK + wK + wK,
                from: QK
              },
              effects: tw.of(QK + wK.length),
              range: pK.i.cursor(QK + wK.length)
            };
            if (KK.charCategorizer(QK)(WK) != pK.h.Word && Mw(KK, QK, XK) > -1 && ! function(KK, wK, iK, pK) {
                let aK = (0, AK.db)(KK).resolveInner(wK, -1),
                  XK = pK.reduce(((KK, wK) => Math.max(KK, wK.length)), 0);
                for (let AK = 0; AK < 5; AK++) {
                  let AK = KK.sliceDoc(aK.from, Math.min(aK.to, aK.from + iK.length + XK)),
                    VK = AK.indexOf(iK);
                  if (!VK || VK > -1 && pK.indexOf(AK.slice(0, VK)) > -1) {
                    let wK = aK.firstChild;
                    for (; wK && wK.from == aK.from && wK.to - wK.from > iK.length + VK;) {
                      if (KK.sliceDoc(wK.to - iK.length, wK.to) == iK) return !1;
                      wK = wK.firstChild
                    }
                    return !0
                  }
                  let rK = aK.to == wK && aK.parent;
                  if (!rK) break;
                  aK = rK
                }
                return !1
              }(KK, QK, wK, XK)) return {
              changes: {
                insert: wK + wK,
                from: QK
              },
              effects: tw.of(QK + wK.length),
              range: pK.i.cursor(QK + wK.length)
            }
          }
          return {
            range: VK = aK
          }
        }));
      return VK ? null : KK.update(rK, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Jw(KK, wK) {
      let iK = (0, AK.db)(KK).resolveInner(wK + 1);
      return iK.parent && iK.from == wK
    }

    function Mw(KK, wK, iK) {
      let aK = KK.charCategorizer(wK);
      if (aK(KK.sliceDoc(wK - 1, wK)) != pK.h.Word) return wK;
      for (let AK of iK) {
        let iK = wK - AK.length;
        if (KK.sliceDoc(iK, wK) == AK && aK(KK.sliceDoc(iK - 1, iK)) != pK.h.Word) return iK
      }
      return -1
    }

    function Ow() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [EK, ZK, qK.of(KK), TK, fw, kK]
    }
    const dw = [{
        key: "Ctrl-Space",
        run: SK
      }, {
        mac: "Alt-`",
        run: SK
      }, {
        mac: "Alt-i",
        run: SK
      }, {
        key: "Escape",
        run: KK => {
          let wK = KK.state.field(ZK, !1);
          return !(!wK || !wK.active.some((KK => 0 != KK.state))) && (KK.dispatch({
            effects: PK.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: zK(!0)
      }, {
        key: "ArrowUp",
        run: zK(!1)
      }, {
        key: "PageDown",
        run: zK(!0, "page")
      }, {
        key: "PageUp",
        run: zK(!1, "page")
      }, {
        key: "Enter",
        run: KK => {
          let wK = KK.state.field(ZK, !1);
          return !(KK.state.readOnly || !wK || !wK.open || wK.open.selected < 0 || wK.open.disabled || Date.now() - wK.open.timestamp < KK.state.facet(qK).interactionDelay) && xK(KK, wK.open.options[wK.open.selected])
        }
      }],
      fw = pK.w.highest(aK.H.computeN([qK], (KK => KK.facet(qK).defaultKeymap ? [dw] : [])))
  },
  55444: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => QK,
      g: () => vK,
      h: () => WK,
      i: () => UK
    });
    var pK = iK(55280);
    class aK {
      constructor(KK, wK, iK, pK) {
        this.origin = KK, this.changes = wK, this.effects = iK, this.clientID = pK
      }
    }
    class AK {
      constructor(KK, wK) {
        this.version = KK, this.unconfirmed = wK
      }
    }
    const XK = pK.p.define({
        combine(KK) {
          let wK = (0, pK.R)(KK, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: KK => KK
          });
          return null == wK.clientID && (wK.clientID = KK.length && KK[0].generatedID || ""), wK
        }
      }),
      VK = pK.b.define(),
      rK = pK.H.define({
        create: KK => new AK(KK.facet(XK).startVersion, []),
        update(KK, wK) {
          let iK = wK.annotation(VK);
          if (iK) return iK;
          let {
            sharedEffects: pK,
            clientID: rK
          } = wK.startState.facet(XK), QK = pK(wK);
          return QK.length || !wK.changes.empty ? new AK(KK.version, KK.unconfirmed.concat(new aK(wK, wK.changes, QK, rK))) : KK
        }
      });

    function QK() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [rK, XK.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, KK))]
    }

    function WK(KK, wK) {
      let {
        version: iK,
        unconfirmed: QK
      } = KK.field(rK), {
        clientID: WK
      } = KK.facet(XK);
      iK += wK.length;
      let UK = [],
        vK = null,
        sK = 0;
      for (let aK of wK) {
        let KK = sK < QK.length ? QK[sK] : null;
        KK && KK.clientID == aK.clientID ? (vK && (vK = vK.map(KK.changes, !0)), UK = pK.E.mapEffects(UK, aK.changes), sK++) : (UK = pK.E.mapEffects(UK, aK.changes), aK.effects && (UK = UK.concat(aK.effects)), vK = vK ? vK.compose(aK.changes) : aK.changes)
      }
      if (sK && (QK = QK.slice(sK)), QK.length && (vK && (QK = QK.map((KK => {
          let wK = KK.changes.map(vK);
          return vK = vK.map(KK.changes, !0), new aK(KK.origin, wK, pK.E.mapEffects(KK.effects, vK), WK)
        }))), UK.length)) {
        let KK = QK.reduce(((KK, wK) => KK.compose(wK.changes)), pK.ChangeSet.empty(QK[0].changes.length));
        UK = pK.E.mapEffects(UK, KK)
      }
      return vK ? KK.update({
        changes: vK,
        effects: UK,
        annotations: [pK.K.addToHistory.of(!1), pK.K.remote.of(!0), VK.of(new AK(iK, QK))],
        filter: !1
      }) : KK.update({
        annotations: [VK.of(new AK(iK, QK))]
      })
    }

    function UK(KK) {
      return KK.field(rK).unconfirmed
    }

    function vK(KK) {
      return KK.field(rK).version
    }
  },
  55327: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => tw
    });
    var pK = iK(55310);
    class aK {
      constructor(KK, wK, iK, pK, aK, AK, XK, VK, rK) {
        let QK = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          WK = arguments.length > 10 ? arguments[10] : void 0;
        this.p = KK, this.stack = wK, this.state = iK, this.reducePos = pK, this.pos = aK, this.score = AK, this.buffer = XK, this.bufferBase = VK, this.curContext = rK, this.lookAhead = QK, this.parent = WK
      }
      toString() {
        return `[${this.stack.filter(((KK,wK)=>wK%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pK = KK.parser.context;
        return new aK(KK, [], wK, iK, iK, 0, [], 0, pK ? new AK(pK, pK.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(KK, wK) {
        this.stack.push(this.state, wK, this.bufferBase + this.buffer.length), this.state = KK
      }
      reduce(KK) {
        var wK;
        let iK = KK >> 19,
          pK = 65535 & KK,
          {
            parser: aK
          } = this.p,
          AK = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          XK = aK.dynamicPrecedence(pK);
        if (XK && (this.score += XK), 0 == iK) return this.pushState(aK.getGoto(this.state, pK, !0), this.reducePos), pK < aK.minRepeatTerm && this.storeNode(pK, this.reducePos, this.reducePos, AK ? 8 : 4, !0), void this.reduceContext(pK, this.reducePos);
        let VK = this.stack.length - 3 * (iK - 1) - (262144 & KK ? 6 : 0),
          rK = VK ? this.stack[VK - 2] : this.p.bv[0].from,
          QK = this.reducePos - rK;
        QK >= 2e3 && !(null === (wK = this.p.parser.nodeSet.types[pK]) || void 0 === wK ? void 0 : wK.isAnonymous) && (rK == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = QK) : this.p.lastBigReductionSize < QK && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = rK, this.p.lastBigReductionSize = QK));
        let WK = VK ? this.stack[VK - 1] : 0,
          UK = this.bufferBase + this.buffer.length - WK;
        if (pK < aK.minRepeatTerm || 131072 & KK) {
          let KK = aK.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(pK, rK, KK, UK + 4, !0)
        }
        if (262144 & KK) this.state = this.stack[VK];
        else {
          let KK = this.stack[VK - 3];
          this.state = aK.getGoto(KK, pK, !0)
        }
        for (; this.stack.length > VK;) this.stack.pop();
        this.reduceContext(pK, rK)
      }
      storeNode(KK, wK, iK) {
        let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          aK = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == KK && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let KK = this,
            pK = this.buffer.length;
          if (0 == pK && KK.parent && (pK = KK.bufferBase - KK.parent.bufferBase, KK = KK.parent), pK > 0 && 0 == KK.buffer[pK - 4] && KK.buffer[pK - 1] > -1) {
            if (wK == iK) return;
            if (KK.buffer[pK - 2] >= wK) return void(KK.buffer[pK - 2] = iK)
          }
        }
        if (aK && this.pos != iK) {
          let aK = this.buffer.length;
          if (aK > 0 && (0 != this.buffer[aK - 4] || this.buffer[aK - 1] < 0)) {
            let KK = !1;
            for (let wK = aK; wK > 0 && this.buffer[wK - 2] > iK; wK -= 4)
              if (this.buffer[wK - 1] >= 0) {
                KK = !0;
                break
              } if (KK)
              for (; aK > 0 && this.buffer[aK - 2] > iK;) this.buffer[aK] = this.buffer[aK - 4], this.buffer[aK + 1] = this.buffer[aK - 3], this.buffer[aK + 2] = this.buffer[aK - 2], this.buffer[aK + 3] = this.buffer[aK - 1], aK -= 4, pK > 4 && (pK -= 4)
          }
          this.buffer[aK] = KK, this.buffer[aK + 1] = wK, this.buffer[aK + 2] = iK, this.buffer[aK + 3] = pK
        } else this.buffer.push(KK, wK, iK, pK)
      }
      shift(KK, wK, iK, pK) {
        if (131072 & KK) this.pushState(65535 & KK, this.pos);
        else if (0 == (262144 & KK)) {
          let aK = KK,
            {
              parser: AK
            } = this.p;
          this.pos = pK;
          let XK = AK.stateFlag(aK, 1);
          !XK && (pK > iK || wK <= AK.maxNode) && (this.reducePos = pK), this.pushState(aK, XK ? iK : Math.min(iK, this.reducePos)), this.shiftContext(wK, iK), wK <= AK.maxNode && this.buffer.push(wK, iK, pK, 4)
        } else this.pos = pK, this.shiftContext(wK, iK), wK <= this.p.parser.maxNode && this.buffer.push(wK, iK, pK, 4)
      }
      apply(KK, wK, iK, pK) {
        65536 & KK ? this.reduce(KK) : this.shift(KK, wK, iK, pK)
      }
      useNode(KK, wK) {
        let iK = this.p.reused.length - 1;
        (iK < 0 || this.p.reused[iK] != KK) && (this.p.reused.push(KK), iK++);
        let pK = this.pos;
        this.reducePos = this.pos = pK + KK.length, this.pushState(wK, pK), this.buffer.push(iK, pK, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, KK, this, this.p.stream.reset(this.pos - KK.length)))
      }
      split() {
        let KK = this,
          wK = KK.buffer.length;
        for (; wK > 0 && KK.buffer[wK - 2] > KK.reducePos;) wK -= 4;
        let iK = KK.buffer.slice(wK),
          pK = KK.bufferBase + wK;
        for (; KK && pK == KK.bufferBase;) KK = KK.parent;
        return new aK(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, iK, pK, this.curContext, this.lookAhead, KK)
      }
      recoverByDelete(KK, wK) {
        let iK = KK <= this.p.parser.maxNode;
        iK && this.storeNode(KK, this.pos, wK, 4), this.storeNode(0, this.pos, wK, iK ? 8 : 4), this.pos = this.reducePos = wK, this.score -= 190
      }
      canShift(KK) {
        for (let wK = new XK(this);;) {
          let iK = this.p.parser.stateSlot(wK.state, 4) || this.p.parser.hasAction(wK.state, KK);
          if (0 == iK) return !1;
          if (0 == (65536 & iK)) return !0;
          wK.reduce(iK)
        }
      }
      recoverByInsert(KK) {
        if (this.stack.length >= 300) return [];
        let wK = this.p.parser.nextStates(this.state);
        if (wK.length > 8 || this.stack.length >= 120) {
          let iK = [];
          for (let pK, aK = 0; aK < wK.length; aK += 2)(pK = wK[aK + 1]) != this.state && this.p.parser.hasAction(pK, KK) && iK.push(wK[aK], pK);
          if (this.stack.length < 120)
            for (let KK = 0; iK.length < 8 && KK < wK.length; KK += 2) {
              let pK = wK[KK + 1];
              iK.some(((KK, wK) => 1 & wK && KK == pK)) || iK.push(wK[KK], pK)
            }
          wK = iK
        }
        let iK = [];
        for (let pK = 0; pK < wK.length && iK.length < 4; pK += 2) {
          let KK = wK[pK + 1];
          if (KK == this.state) continue;
          let aK = this.split();
          aK.pushState(KK, this.pos), aK.storeNode(0, aK.pos, aK.pos, 4, !0), aK.shiftContext(wK[pK], this.pos), aK.reducePos = this.pos, aK.score -= 200, iK.push(aK)
        }
        return iK
      }
      forceReduce() {
        let {
          parser: KK
        } = this.p, wK = KK.stateSlot(this.state, 5);
        if (0 == (65536 & wK)) return !1;
        if (!KK.validAction(this.state, wK)) {
          let iK = wK >> 19,
            pK = 65535 & wK,
            aK = this.stack.length - 3 * iK;
          if (aK < 0 || KK.getGoto(this.stack[aK], pK, !1) < 0) {
            let KK = this.findForcedReduction();
            if (null == KK) return !1;
            wK = KK
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(wK), !0
      }
      findForcedReduction() {
        let {
          parser: KK
        } = this.p, wK = [], iK = (pK, aK) => {
          if (!wK.includes(pK)) return wK.push(pK), KK.allActions(pK, (wK => {
            if (393216 & wK);
            else if (65536 & wK) {
              let iK = (wK >> 19) - aK;
              if (iK > 1) {
                let pK = 65535 & wK,
                  aK = this.stack.length - 3 * iK;
                if (aK >= 0 && KK.getGoto(this.stack[aK], pK, !1) >= 0) return iK << 19 | 65536 | pK
              }
            } else {
              let KK = iK(wK, aK + 1);
              if (null != KK) return KK
            }
          }))
        };
        return iK(this.state, 0)
      }
      forceAll() {
        for (; !this.p.parser.stateFlag(this.state, 2);)
          if (!this.forceReduce()) {
            this.storeNode(0, this.pos, this.pos, 4, !0);
            break
          } return this
      }
      get deadEnd() {
        if (3 != this.stack.length) return !1;
        let {
          parser: KK
        } = this.p;
        return 65535 == KK.data[KK.stateSlot(this.state, 1)] && !KK.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(KK) {
        if (this.state != KK.state || this.stack.length != KK.stack.length) return !1;
        for (let wK = 0; wK < this.stack.length; wK += 3)
          if (this.stack[wK] != KK.stack[wK]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(KK) {
        return this.p.parser.dialect.flags[KK]
      }
      shiftContext(KK, wK) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, KK, this, this.p.stream.reset(wK)))
      }
      reduceContext(KK, wK) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, KK, this, this.p.stream.reset(wK)))
      }
      emitContext() {
        let KK = this.buffer.length - 1;
        (KK < 0 || -3 != this.buffer[KK]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let KK = this.buffer.length - 1;
        (KK < 0 || -4 != this.buffer[KK]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(KK) {
        if (KK != this.curContext.context) {
          let wK = new AK(this.curContext.tracker, KK);
          wK.hash != this.curContext.hash && this.emitContext(), this.curContext = wK
        }
      }
      setLookAhead(KK) {
        return !(KK <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = KK, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class AK {
      constructor(KK, wK) {
        this.tracker = KK, this.context = wK, this.hash = KK.strict ? KK.hash(wK) : 0
      }
    }
    class XK {
      constructor(KK) {
        this.start = KK, this.state = KK.state, this.stack = KK.stack, this.base = this.stack.length
      }
      reduce(KK) {
        let wK = 65535 & KK,
          iK = KK >> 19;
        0 == iK ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (iK - 1);
        let pK = this.start.p.parser.getGoto(this.stack[this.base - 3], wK, !0);
        this.state = pK
      }
    }
    class VK {
      constructor(KK, wK, iK) {
        this.stack = KK, this.pos = wK, this.index = iK, this.buffer = KK.buffer, 0 == this.index && this.maybeNext()
      }
      static create(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KK.bufferBase + KK.buffer.length;
        return new VK(KK, wK, wK - KK.bufferBase)
      }
      maybeNext() {
        let KK = this.stack.parent;
        null != KK && (this.index = this.stack.bufferBase - KK.bufferBase, this.stack = KK, this.buffer = KK.buffer)
      }
      get id() {
        return this.buffer[this.index - 4]
      }
      get start() {
        return this.buffer[this.index - 3]
      }
      get end() {
        return this.buffer[this.index - 2]
      }
      get size() {
        return this.buffer[this.index - 1]
      }
      next() {
        this.index -= 4, this.pos -= 4, 0 == this.index && this.maybeNext()
      }
      fork() {
        return new VK(this.stack, this.pos, this.index)
      }
    }

    function rK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof KK) return KK;
      let iK = null;
      for (let pK = 0, aK = 0; pK < KK.length;) {
        let AK = 0;
        for (;;) {
          let wK = KK.charCodeAt(pK++),
            iK = !1;
          if (126 == wK) {
            AK = 65535;
            break
          }
          wK >= 92 && wK--, wK >= 34 && wK--;
          let aK = wK - 32;
          if (aK >= 46 && (aK -= 46, iK = !0), AK += aK, iK) break;
          AK *= 46
        }
        iK ? iK[aK++] = AK : iK = new wK(AK)
      }
      return iK
    }
    class QK {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const WK = new QK;
    class UK {
      constructor(KK, wK) {
        this.input = KK, this.bv = wK, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = WK, this.rangeIndex = 0, this.pos = this.chunkPos = wK[0].from, this.range = wK[0], this.end = wK[wK.length - 1].to, this.readNext()
      }
      resolveOffset(KK, wK) {
        let iK = this.range,
          pK = this.rangeIndex,
          aK = this.pos + KK;
        for (; aK < iK.from;) {
          if (!pK) return null;
          let KK = this.bv[--pK];
          aK -= iK.from - KK.to, iK = KK
        }
        for (; wK < 0 ? aK > iK.to : aK >= iK.to;) {
          if (pK == this.bv.length - 1) return null;
          let KK = this.bv[++pK];
          aK += KK.from - iK.to, iK = KK
        }
        return aK
      }
      clipPos(KK) {
        if (KK >= this.range.from && KK < this.range.to) return KK;
        for (let wK of this.bv)
          if (wK.to > KK) return Math.max(KK, wK.from);
        return this.end
      }
      peek(KK) {
        let wK, iK, pK = this.chunkOff + KK;
        if (pK >= 0 && pK < this.chunk.length) wK = this.pos + KK, iK = this.chunk.charCodeAt(pK);
        else {
          let pK = this.resolveOffset(KK, 1);
          if (null == pK) return -1;
          if (wK = pK, wK >= this.chunk2Pos && wK < this.chunk2Pos + this.chunk2.length) iK = this.chunk2.charCodeAt(wK - this.chunk2Pos);
          else {
            let KK = this.rangeIndex,
              pK = this.range;
            for (; pK.to <= wK;) pK = this.bv[++KK];
            this.chunk2 = this.input.chunk(this.chunk2Pos = wK), wK + this.chunk2.length > pK.to && (this.chunk2 = this.chunk2.slice(0, pK.to - wK)), iK = this.chunk2.charCodeAt(0)
          }
        }
        return wK >= this.token.lookAhead && (this.token.lookAhead = wK + 1), iK
      }
      acceptToken(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iK = wK ? this.resolveOffset(wK, -1) : this.pos;
        if (null == iK || iK < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = KK, this.token.end = iK
      }
      acceptTokenTo(KK, wK) {
        this.token.value = KK, this.token.end = wK
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: KK,
            chunkPos: wK
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = KK, this.chunk2Pos = wK, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let KK = this.input.chunk(this.pos),
            wK = this.pos + KK.length;
          this.chunk = wK > this.range.to ? KK.slice(0, this.range.to - this.pos) : KK, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += KK; this.pos + KK >= this.range.to;) {
          if (this.rangeIndex == this.bv.length - 1) return this.setDone();
          KK -= this.range.to - this.pos, this.range = this.bv[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += KK, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.bv[this.rangeIndex = this.bv.length - 1], this.chunk = "", this.next = -1
      }
      reset(KK, wK) {
        if (wK ? (this.token = wK, wK.start = KK, wK.lookAhead = KK + 1, wK.value = wK.extended = -1) : this.token = WK, this.pos != KK) {
          if (this.pos = KK, KK == this.end) return this.setDone(), this;
          for (; KK < this.range.from;) this.range = this.bv[--this.rangeIndex];
          for (; KK >= this.range.to;) this.range = this.bv[++this.rangeIndex];
          KK >= this.chunkPos && KK < this.chunkPos + this.chunk.length ? this.chunkOff = KK - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(KK, wK) {
        if (KK >= this.chunkPos && wK <= this.chunkPos + this.chunk.length) return this.chunk.slice(KK - this.chunkPos, wK - this.chunkPos);
        if (KK >= this.chunk2Pos && wK <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(KK - this.chunk2Pos, wK - this.chunk2Pos);
        if (KK >= this.range.from && wK <= this.range.to) return this.input.read(KK, wK);
        let iK = "";
        for (let pK of this.bv) {
          if (pK.from >= wK) break;
          pK.to > KK && (iK += this.input.read(Math.max(pK.from, KK), Math.min(pK.to, wK)))
        }
        return iK
      }
    }
    class vK {
      constructor(KK, wK) {
        this.data = KK, this.id = wK
      }
      token(KK, wK) {
        let {
          parser: iK
        } = wK.p;
        tK(this.data, KK, wK, this.id, iK.data, iK.tokenPrecTable)
      }
    }
    vK.prototype.contextual = vK.prototype.fallback = vK.prototype.extend = !1;
    class sK {
      constructor(KK, wK, iK) {
        this.precTable = wK, this.elseToken = iK, this.data = "string" == typeof KK ? rK(KK) : KK
      }
      token(KK, wK) {
        let iK = KK.pos,
          pK = 0;
        for (;;) {
          let iK = KK.next < 0,
            aK = KK.resolveOffset(1, 1);
          if (tK(this.data, KK, wK, 0, this.data, this.precTable), KK.token.value > -1) break;
          if (null == this.elseToken) return;
          if (iK || pK++, null == aK) break;
          KK.reset(aK, KK.token)
        }
        pK && (KK.reset(iK, KK.token), KK.acceptToken(this.elseToken, pK))
      }
    }
    sK.prototype.contextual = vK.prototype.fallback = vK.prototype.extend = !1;
    class jK {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = KK, this.contextual = !!wK.contextual, this.fallback = !!wK.fallback, this.extend = !!wK.extend
      }
    }

    function tK(KK, wK, iK, pK, aK, AK) {
      let XK = 0,
        VK = 1 << pK,
        {
          dialect: rK
        } = iK.p.parser;
      KK: for (; 0 != (VK & KK[XK]);) {
        let iK = KK[XK + 1];
        for (let UK = XK + 3; UK < iK; UK += 2)
          if ((KK[UK + 1] & VK) > 0) {
            let iK = KK[UK];
            if (rK.allows(iK) && (-1 == wK.token.value || wK.token.value == iK || cK(iK, wK.token.value, aK, AK))) {
              wK.acceptToken(iK);
              break
            }
          } let pK = wK.next,
          QK = 0,
          WK = KK[XK + 2];
        if (!(wK.next < 0 && WK > QK && 65535 == KK[iK + 3 * WK - 3])) {
          for (; QK < WK;) {
            let aK = QK + WK >> 1,
              AK = iK + aK + (aK << 1),
              VK = KK[AK],
              rK = KK[AK + 1] || 65536;
            if (pK < VK) WK = aK;
            else {
              if (!(pK >= rK)) {
                XK = KK[AK + 2], wK.advance();
                continue KK
              }
              QK = aK + 1
            }
          }
          break
        }
        XK = KK[iK + 3 * WK - 1]
      }
    }

    function RK(KK, wK, iK) {
      for (let pK, aK = wK; 65535 != (pK = KK[aK]); aK++)
        if (pK == iK) return aK - wK;
      return -1
    }

    function cK(KK, wK, iK, pK) {
      let aK = RK(iK, pK, wK);
      return aK < 0 || RK(iK, pK, KK) < aK
    }
    const PK = "undefined" != typeof process && {
      NODE_ENV: "production",
      PUBLIC_URL: "",
      WDS_SOCKET_HOST: void 0,
      WDS_SOCKET_PATH: void 0,
      WDS_SOCKET_PORT: void 0,
      FAST_REFRESH: !0,
      REACT_APP_DEV_URLS: "false"
    } && /\bparse\b/.test({
      NODE_ENV: "production",
      PUBLIC_URL: "",
      WDS_SOCKET_HOST: void 0,
      WDS_SOCKET_PATH: void 0,
      WDS_SOCKET_PORT: void 0,
      FAST_REFRESH: !0,
      REACT_APP_DEV_URLS: "false"
    }.LOG);
    let uK = null;

    function YK(KK, wK, iK) {
      let aK = KK.cursor(pK.e.IncludeAnonymous);
      for (aK.moveTo(wK);;)
        if (!(iK < 0 ? aK.childBefore(wK) : aK.childAfter(wK)))
          for (;;) {
            if ((iK < 0 ? aK.to < wK : aK.from > wK) && !aK.type.isError) return iK < 0 ? Math.max(0, Math.min(aK.to - 1, wK - 25)) : Math.min(KK.length, Math.max(aK.from + 1, wK + 25));
            if (iK < 0 ? aK.prevSibling() : aK.nextSibling()) break;
            if (!aK.parent()) return iK < 0 ? 0 : KK.length
          }
    }
    class qK {
      constructor(KK, wK) {
        this.fragments = KK, this.nodeSet = wK, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let KK = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (KK) {
          for (this.safeFrom = KK.openStart ? YK(KK.tree, KK.from + KK.offset, 1) - KK.offset : KK.from, this.safeTo = KK.openEnd ? YK(KK.tree, KK.to + KK.offset, -1) - KK.offset : KK.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(KK.tree), this.start.push(-KK.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(KK) {
        if (KK < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= KK;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let wK = this.trees.length - 1;
          if (wK < 0) return this.nextFragment(), null;
          let iK = this.trees[wK],
            aK = this.index[wK];
          if (aK == iK.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let AK = iK.children[aK],
            XK = this.start[wK] + iK.positions[aK];
          if (XK > KK) return this.nextStart = XK, null;
          if (AK instanceof pK.w) {
            if (XK == KK) {
              if (XK < this.safeFrom) return null;
              let KK = XK + AK.length;
              if (KK <= this.safeTo) {
                let wK = AK.prop(pK.i.lookAhead);
                if (!wK || KK + wK < this.fragment.to) return AK
              }
            }
            this.index[wK]++, XK + AK.length >= Math.max(this.safeFrom, KK) && (this.trees.push(AK), this.start.push(XK), this.index.push(0))
          } else this.index[wK]++, this.nextStart = XK + AK.length
        }
      }
    }
    class gK {
      constructor(KK, wK) {
        this.stream = wK, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = KK.tokenizers.map((KK => new QK))
      }
      getActions(KK) {
        let wK = 0,
          iK = null,
          {
            parser: pK
          } = KK.p,
          {
            tokenizers: aK
          } = pK,
          AK = pK.stateSlot(KK.state, 3),
          XK = KK.curContext ? KK.curContext.hash : 0,
          VK = 0;
        for (let rK = 0; rK < aK.length; rK++) {
          if (0 == (1 << rK & AK)) continue;
          let pK = aK[rK],
            QK = this.tokens[rK];
          if ((!iK || pK.fallback) && ((pK.contextual || QK.start != KK.pos || QK.mask != AK || QK.context != XK) && (this.updateCachedToken(QK, pK, KK), QK.mask = AK, QK.context = XK), QK.lookAhead > QK.end + 25 && (VK = Math.max(QK.lookAhead, VK)), 0 != QK.value)) {
            let aK = wK;
            if (QK.extended > -1 && (wK = this.addActions(KK, QK.extended, QK.end, wK)), wK = this.addActions(KK, QK.value, QK.end, wK), !pK.extend && (iK = QK, wK > aK)) break
          }
        }
        for (; this.actions.length > wK;) this.actions.pop();
        return VK && KK.setLookAhead(VK), iK || KK.pos != this.stream.end || (iK = new QK, iK.value = KK.p.parser.eofTerm, iK.start = iK.end = KK.pos, wK = this.addActions(KK, iK.value, iK.end, wK)), this.mainToken = iK, this.actions
      }
      getMainToken(KK) {
        if (this.mainToken) return this.mainToken;
        let wK = new QK,
          {
            pos: iK,
            p: pK
          } = KK;
        return wK.start = iK, wK.end = Math.min(iK + 1, pK.stream.end), wK.value = iK == pK.stream.end ? pK.parser.eofTerm : 0, wK
      }
      updateCachedToken(KK, wK, iK) {
        let pK = this.stream.clipPos(iK.pos);
        if (wK.token(this.stream.reset(pK, KK), iK), KK.value > -1) {
          let {
            parser: wK
          } = iK.p;
          for (let pK = 0; pK < wK.specialized.length; pK++)
            if (wK.specialized[pK] == KK.value) {
              let aK = wK.specializers[pK](this.stream.read(KK.start, KK.end), iK);
              if (aK >= 0 && iK.p.parser.dialect.allows(aK >> 1)) {
                0 == (1 & aK) ? KK.value = aK >> 1 : KK.extended = aK >> 1;
                break
              }
            }
        } else KK.value = 0, KK.end = this.stream.clipPos(pK + 1)
      }
      putAction(KK, wK, iK, pK) {
        for (let aK = 0; aK < pK; aK += 3)
          if (this.actions[aK] == KK) return pK;
        return this.actions[pK++] = KK, this.actions[pK++] = wK, this.actions[pK++] = iK, pK
      }
      addActions(KK, wK, iK, pK) {
        let {
          state: aK
        } = KK, {
          parser: AK
        } = KK.p, {
          data: XK
        } = AK;
        for (let VK = 0; VK < 2; VK++)
          for (let KK = AK.stateSlot(aK, VK ? 2 : 1);; KK += 3) {
            if (65535 == XK[KK]) {
              if (1 != XK[KK + 1]) {
                0 == pK && 2 == XK[KK + 1] && (pK = this.putAction(bK(XK, KK + 2), wK, iK, pK));
                break
              }
              KK = bK(XK, KK + 2)
            }
            XK[KK] == wK && (pK = this.putAction(bK(XK, KK + 1), wK, iK, pK))
          }
        return pK
      }
    }
    class IK {
      constructor(KK, wK, iK, pK) {
        this.parser = KK, this.input = wK, this.bv = pK, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new UK(wK, pK), this.tokens = new gK(KK, this.stream), this.topTerm = KK.top[1];
        let {
          from: AK
        } = pK[0];
        this.stacks = [aK.start(this, KK.top[0], AK)], this.fragments = iK.length && this.stream.end - AK > 4 * KK.bufferLength ? new qK(iK, KK.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let KK, wK, iK = this.stacks,
          pK = this.minStackPos,
          aK = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == iK.length) {
          let [KK] = iK;
          for (; KK.forceReduce() && KK.stack.length && KK.stack[KK.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let AK = 0; AK < iK.length; AK++) {
          let XK = iK[AK];
          for (;;) {
            if (this.tokens.mainToken = null, XK.pos > pK) aK.push(XK);
            else {
              if (this.advanceStack(XK, aK, iK)) continue;
              {
                KK || (KK = [], wK = []), KK.push(XK);
                let iK = this.tokens.getMainToken(XK);
                wK.push(iK.value, iK.end)
              }
            }
            break
          }
        }
        if (!aK.length) {
          let wK = KK && function(KK) {
            let wK = null;
            for (let iK of KK) {
              let KK = iK.p.stoppedAt;
              (iK.pos == iK.p.stream.end || null != KK && iK.pos > KK) && iK.p.parser.stateFlag(iK.state, 2) && (!wK || wK.score < iK.score) && (wK = iK)
            }
            return wK
          }(KK);
          if (wK) return PK && console.log("Finish with " + this.stackID(wK)), this.stackToTree(wK);
          if (this.parser.strict) throw PK && KK && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + pK);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && KK) {
          let iK = null != this.stoppedAt && KK[0].pos > this.stoppedAt ? KK[0] : this.runRecovery(KK, wK, aK);
          if (iK) return PK && console.log("Force-finish " + this.stackID(iK)), this.stackToTree(iK.forceAll())
        }
        if (this.recovering) {
          let KK = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (aK.length > KK)
            for (aK.sort(((KK, wK) => wK.score - KK.score)); aK.length > KK;) aK.pop();
          aK.some((KK => KK.reducePos > pK)) && this.recovering--
        } else if (aK.length > 1) {
          KK: for (let KK = 0; KK < aK.length - 1; KK++) {
            let wK = aK[KK];
            for (let iK = KK + 1; iK < aK.length; iK++) {
              let pK = aK[iK];
              if (wK.sameState(pK) || wK.buffer.length > 500 && pK.buffer.length > 500) {
                if (!((wK.score - pK.score || wK.buffer.length - pK.buffer.length) > 0)) {
                  aK.splice(KK--, 1);
                  continue KK
                }
                aK.splice(iK--, 1)
              }
            }
          }
          aK.length > 12 && (aK.sort(((KK, wK) => wK.score - KK.score)), aK.splice(12, aK.length - 12))
        }
        this.minStackPos = aK[0].pos;
        for (let AK = 1; AK < aK.length; AK++) aK[AK].pos < this.minStackPos && (this.minStackPos = aK[AK].pos);
        return null
      }
      stopAt(KK) {
        if (null != this.stoppedAt && this.stoppedAt < KK) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = KK
      }
      advanceStack(KK, wK, iK) {
        let aK = KK.pos,
          {
            parser: AK
          } = this,
          XK = PK ? this.stackID(KK) + " -> " : "";
        if (null != this.stoppedAt && aK > this.stoppedAt) return KK.forceReduce() ? KK : null;
        if (this.fragments) {
          let wK = KK.curContext && KK.curContext.tracker.strict,
            iK = wK ? KK.curContext.hash : 0;
          for (let VK = this.fragments.nodeAt(aK); VK;) {
            let aK = this.parser.nodeSet.types[VK.type.id] == VK.type ? AK.getGoto(KK.state, VK.type.id) : -1;
            if (aK > -1 && VK.length && (!wK || (VK.prop(pK.i.contextHash) || 0) == iK)) return KK.useNode(VK, aK), PK && console.log(XK + this.stackID(KK) + ` (via reuse of ${AK.getName(VK.type.id)})`), !0;
            if (!(VK instanceof pK.w) || 0 == VK.children.length || VK.positions[0] > 0) break;
            let rK = VK.children[0];
            if (!(rK instanceof pK.w && 0 == VK.positions[0])) break;
            VK = rK
          }
        }
        let VK = AK.stateSlot(KK.state, 4);
        if (VK > 0) return KK.reduce(VK), PK && console.log(XK + this.stackID(KK) + ` (via always-reduce ${AK.getName(65535&VK)})`), !0;
        if (KK.stack.length >= 8400)
          for (; KK.stack.length > 6e3 && KK.forceReduce(););
        let rK = this.tokens.getActions(KK);
        for (let pK = 0; pK < rK.length;) {
          let VK = rK[pK++],
            QK = rK[pK++],
            WK = rK[pK++],
            UK = pK == rK.length || !iK,
            vK = UK ? KK : KK.split(),
            sK = this.tokens.mainToken;
          if (vK.apply(VK, QK, sK ? sK.start : vK.pos, WK), PK && console.log(XK + this.stackID(vK) + ` (via ${0==(65536&VK)?"shift":`reduce of ${AK.getName(65535&VK)}`} for ${AK.getName(QK)} @ ${aK}${vK==KK?"":", split"})`), UK) return !0;
          vK.pos > aK ? wK.push(vK) : iK.push(vK)
        }
        return !1
      }
      advanceFully(KK, wK) {
        let iK = KK.pos;
        for (;;) {
          if (!this.advanceStack(KK, null, null)) return !1;
          if (KK.pos > iK) return LK(KK, wK), !0
        }
      }
      runRecovery(KK, wK, iK) {
        let pK = null,
          aK = !1;
        for (let AK = 0; AK < KK.length; AK++) {
          let XK = KK[AK],
            VK = wK[AK << 1],
            rK = wK[1 + (AK << 1)],
            QK = PK ? this.stackID(XK) + " -> " : "";
          if (XK.deadEnd) {
            if (aK) continue;
            if (aK = !0, XK.restart(), PK && console.log(QK + this.stackID(XK) + " (restarted)"), this.advanceFully(XK, iK)) continue
          }
          let WK = XK.split(),
            UK = QK;
          for (let KK = 0; KK < 10 && WK.forceReduce(); KK++) {
            if (PK && console.log(UK + this.stackID(WK) + " (via force-reduce)"), this.advanceFully(WK, iK)) break;
            PK && (UK = this.stackID(WK) + " -> ")
          }
          for (let KK of XK.recoverByInsert(VK)) PK && console.log(QK + this.stackID(KK) + " (via recover-insert)"), this.advanceFully(KK, iK);
          this.stream.end > XK.pos ? (rK == XK.pos && (rK++, VK = 0), XK.recoverByDelete(VK, rK), PK && console.log(QK + this.stackID(XK) + ` (via recover-delete ${this.parser.getName(VK)})`), LK(XK, iK)) : (!pK || pK.score < WK.score) && (pK = WK)
        }
        return pK
      }
      stackToTree(KK) {
        return KK.close(), pK.w.build({
          buffer: VK.create(KK),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.bv[0].from,
          length: KK.pos - this.bv[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(KK) {
        let wK = (uK || (uK = new WeakMap)).get(KK);
        return wK || uK.set(KK, wK = String.fromCodePoint(this.nextStackID++)), wK + KK
      }
    }

    function LK(KK, wK) {
      for (let iK = 0; iK < wK.length; iK++) {
        let pK = wK[iK];
        if (pK.pos == KK.pos && pK.sameState(KK)) return void(wK[iK].score < KK.score && (wK[iK] = KK))
      }
      wK.push(KK)
    }
    class HK {
      constructor(KK, wK, iK) {
        this.source = KK, this.flags = wK, this.disabled = iK
      }
      allows(KK) {
        return !this.disabled || 0 == this.disabled[KK]
      }
    }
    const hK = KK => KK;
    class NK extends pK.u {
      constructor(KK) {
        if (super(), this.wrappers = [], 14 != KK.version) throw new RangeError(`Parser version (${KK.version}) doesn't match runtime version (14)`);
        let wK = KK.nodeNames.split(" ");
        this.minRepeatTerm = wK.length;
        for (let pK = 0; pK < KK.repeatNodeCount; pK++) wK.push("");
        let iK = Object.keys(KK.topRules).map((wK => KK.topRules[wK][1])),
          aK = [];
        for (let pK = 0; pK < wK.length; pK++) aK.push([]);

        function AK(KK, wK, iK) {
          aK[KK].push([wK, wK.deserialize(String(iK))])
        }
        if (KK.nodeProps)
          for (let VK of KK.nodeProps) {
            let KK = VK[0];
            "string" == typeof KK && (KK = pK.i[KK]);
            for (let wK = 1; wK < VK.length;) {
              let iK = VK[wK++];
              if (iK >= 0) AK(iK, KK, VK[wK++]);
              else {
                let pK = VK[wK + -iK];
                for (let aK = -iK; aK > 0; aK--) AK(VK[wK++], KK, pK);
                wK++
              }
            }
          }
        this.nodeSet = new pK.m(wK.map(((wK, AK) => pK.o.define({
          name: AK >= this.minRepeatTerm ? void 0 : wK,
          id: AK,
          props: aK[AK],
          top: iK.indexOf(AK) > -1,
          error: 0 == AK,
          skipped: KK.skippedNodes && KK.skippedNodes.indexOf(AK) > -1
        })))), KK.propSources && (this.nodeSet = this.nodeSet.extend(...KK.propSources)), this.strict = !1, this.bufferLength = pK.c;
        let XK = rK(KK.tokenData);
        this.context = KK.context, this.specializerSpecs = KK.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let pK = 0; pK < this.specializerSpecs.length; pK++) this.specialized[pK] = this.specializerSpecs[pK].term;
        this.specializers = this.specializerSpecs.map(CK), this.states = rK(KK.states, Uint32Array), this.data = rK(KK.stateData), this.goto = rK(KK.goto), this.maxTerm = KK.maxTerm, this.tokenizers = KK.tokenizers.map((KK => "number" == typeof KK ? new vK(XK, KK) : KK)), this.topRules = KK.topRules, this.dialects = KK.dialects || {}, this.dynamicPrecedences = KK.dynamicPrecedences || null, this.tokenPrecTable = KK.tokenPrec, this.termNames = KK.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(KK, wK, iK) {
        let pK = new IK(this, KK, wK, iK);
        for (let aK of this.wrappers) pK = aK(pK, KK, wK, iK);
        return pK
      }
      getGoto(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pK = this.goto;
        if (wK >= pK[0]) return -1;
        for (let aK = pK[wK + 1];;) {
          let wK = pK[aK++],
            AK = 1 & wK,
            XK = pK[aK++];
          if (AK && iK) return XK;
          for (let iK = aK + (wK >> 1); aK < iK; aK++)
            if (pK[aK] == KK) return XK;
          if (AK) return -1
        }
      }
      hasAction(KK, wK) {
        let iK = this.data;
        for (let pK = 0; pK < 2; pK++)
          for (let aK, AK = this.stateSlot(KK, pK ? 2 : 1);; AK += 3) {
            if (65535 == (aK = iK[AK])) {
              if (1 != iK[AK + 1]) {
                if (2 == iK[AK + 1]) return bK(iK, AK + 2);
                break
              }
              aK = iK[AK = bK(iK, AK + 2)]
            }
            if (aK == wK || 0 == aK) return bK(iK, AK + 1)
          }
        return 0
      }
      stateSlot(KK, wK) {
        return this.states[6 * KK + wK]
      }
      stateFlag(KK, wK) {
        return (this.stateSlot(KK, 0) & wK) > 0
      }
      validAction(KK, wK) {
        return !!this.allActions(KK, (KK => KK == wK || null))
      }
      allActions(KK, wK) {
        let iK = this.stateSlot(KK, 4),
          pK = iK ? wK(iK) : void 0;
        for (let aK = this.stateSlot(KK, 1); null == pK; aK += 3) {
          if (65535 == this.data[aK]) {
            if (1 != this.data[aK + 1]) break;
            aK = bK(this.data, aK + 2)
          }
          pK = wK(bK(this.data, aK + 1))
        }
        return pK
      }
      nextStates(KK) {
        let wK = [];
        for (let iK = this.stateSlot(KK, 1);; iK += 3) {
          if (65535 == this.data[iK]) {
            if (1 != this.data[iK + 1]) break;
            iK = bK(this.data, iK + 2)
          }
          if (0 == (1 & this.data[iK + 2])) {
            let KK = this.data[iK + 1];
            wK.some(((wK, iK) => 1 & iK && wK == KK)) || wK.push(this.data[iK], KK)
          }
        }
        return wK
      }
      configure(KK) {
        let wK = Object.assign(Object.create(NK.prototype), this);
        if (KK.props && (wK.nodeSet = this.nodeSet.extend(...KK.props)), KK.top) {
          let iK = this.topRules[KK.top];
          if (!iK) throw new RangeError(`Invalid top rule name ${KK.top}`);
          wK.top = iK
        }
        return KK.tokenizers && (wK.tokenizers = this.tokenizers.map((wK => {
          let iK = KK.tokenizers.find((KK => KK.from == wK));
          return iK ? iK.to : wK
        }))), KK.specializers && (wK.specializers = this.specializers.slice(), wK.specializerSpecs = this.specializerSpecs.map(((iK, pK) => {
          let aK = KK.specializers.find((KK => KK.from == iK.external));
          if (!aK) return iK;
          let AK = Object.assign(Object.assign({}, iK), {
            external: aK.to
          });
          return wK.specializers[pK] = CK(AK), AK
        }))), KK.contextTracker && (wK.context = KK.contextTracker), KK.dialect && (wK.dialect = this.parseDialect(KK.dialect)), null != KK.strict && (wK.strict = KK.strict), KK.wrap && (wK.wrappers = wK.wrappers.concat(KK.wrap)), null != KK.bufferLength && (wK.bufferLength = KK.bufferLength), wK
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(KK) {
        return this.termNames ? this.termNames[KK] : String(KK <= this.maxNode && this.nodeSet.types[KK].name || KK)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(KK) {
        let wK = this.dynamicPrecedences;
        return null == wK ? 0 : wK[KK] || 0
      }
      parseDialect(KK) {
        let wK = Object.keys(this.dialects),
          iK = wK.map((() => !1));
        if (KK)
          for (let aK of KK.split(" ")) {
            let KK = wK.indexOf(aK);
            KK >= 0 && (iK[KK] = !0)
          }
        let pK = null;
        for (let aK = 0; aK < wK.length; aK++)
          if (!iK[aK])
            for (let KK, iK = this.dialects[wK[aK]]; 65535 != (KK = this.data[iK++]);)(pK || (pK = new Uint8Array(this.maxTerm + 1)))[KK] = 1;
        return new HK(KK, iK, pK)
      }
      static deserialize(KK) {
        return new NK(KK)
      }
    }

    function bK(KK, wK) {
      return KK[wK] | KK[wK + 1] << 16
    }

    function CK(KK) {
      if (KK.external) {
        let wK = KK.extend ? 1 : 0;
        return (iK, pK) => KK.external(iK, pK) << 1 | wK
      }
      return KK.get
    }
    var DK = iK(55319);
    const JK = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      MK = new class {
        constructor(KK) {
          this.start = KK.start, this.shift = KK.shift || hK, this.reduce = KK.reduce || hK, this.reuse = KK.reuse || hK, this.hash = KK.hash || (() => 0), this.strict = !1 !== KK.strict
        }
      }({
        start: !1,
        shift: (KK, wK) => 5 == wK || 6 == wK || 320 == wK ? KK : 321 == wK,
        strict: !1
      }),
      OK = new jK(((KK, wK) => {
        let {
          next: iK
        } = KK;
        (125 == iK || -1 == iK || wK.context) && KK.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      dK = new jK(((KK, wK) => {
        let iK, {
          next: pK
        } = KK;
        JK.indexOf(pK) > -1 || (47 != pK || 47 != (iK = KK.peek(1)) && 42 != iK) && (125 == pK || 59 == pK || -1 == pK || wK.context || KK.acceptToken(316))
      }), {
        contextual: !0
      }),
      fK = new jK(((KK, wK) => {
        91 != KK.next || wK.context || KK.acceptToken(317)
      }), {
        contextual: !0
      }),
      eK = new jK(((KK, wK) => {
        let {
          next: iK
        } = KK;
        if (43 == iK || 45 == iK) {
          if (KK.advance(), iK == KK.next) {
            KK.advance();
            let iK = !wK.context && wK.canShift(1);
            KK.acceptToken(iK ? 1 : 2)
          }
        } else 63 == iK && 46 == KK.peek(1) && (KK.advance(), KK.advance(), (KK.next < 48 || KK.next > 57) && KK.acceptToken(3))
      }), {
        contextual: !0
      });

    function oK(KK, wK) {
      return KK >= 65 && KK <= 90 || KK >= 97 && KK <= 122 || 95 == KK || KK >= 192 || !wK && KK >= 48 && KK <= 57
    }
    const FK = new jK(((KK, wK) => {
        if (60 != KK.next || !wK.dialectEnabled(0)) return;
        if (KK.advance(), 47 == KK.next) return;
        let iK = 0;
        for (; JK.indexOf(KK.next) > -1;) KK.advance(), iK++;
        if (oK(KK.next, !0)) {
          for (KK.advance(), iK++; oK(KK.next, !1);) KK.advance(), iK++;
          for (; JK.indexOf(KK.next) > -1;) KK.advance(), iK++;
          if (44 == KK.next) return;
          for (let wK = 0;; wK++) {
            if (7 == wK) {
              if (!oK(KK.next, !0)) return;
              break
            }
            if (KK.next != "extends".charCodeAt(wK)) break;
            KK.advance(), iK++
          }
        }
        KK.acceptToken(4, -iK)
      })),
      ZK = (0, DK.g)({
        "get set async static": DK.l.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": DK.l.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": DK.l.operatorKeyword,
        "let var const using function class extends": DK.l.definitionKeyword,
        "import export from": DK.l.moduleKeyword,
        "with debugger new": DK.l.keyword,
        TemplateString: DK.l.special(DK.l.string),
        super: DK.l.atom,
        BooleanLiteral: DK.l.bool,
        this: DK.l.self,
        null: DK.l.null,
        Star: DK.l.modifier,
        VariableName: DK.l.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": DK.l.function(DK.l.variableName),
        VariableDefinition: DK.l.definition(DK.l.variableName),
        Label: DK.l.labelName,
        PropertyName: DK.l.propertyName,
        PrivatePropertyName: DK.l.special(DK.l.propertyName),
        "CallExpression/MemberExpression/PropertyName": DK.l.function(DK.l.propertyName),
        "FunctionDeclaration/VariableDefinition": DK.l.function(DK.l.definition(DK.l.variableName)),
        "ClassDeclaration/VariableDefinition": DK.l.definition(DK.l.className),
        "NewExpression/VariableName": DK.l.className,
        PropertyDefinition: DK.l.definition(DK.l.propertyName),
        PrivatePropertyDefinition: DK.l.definition(DK.l.special(DK.l.propertyName)),
        UpdateOp: DK.l.updateOperator,
        "LineComment Hashbang": DK.l.lineComment,
        BlockComment: DK.l.blockComment,
        Number: DK.l.number,
        String: DK.l.string,
        Escape: DK.l.escape,
        ArithOp: DK.l.arithmeticOperator,
        LogicOp: DK.l.logicOperator,
        BitOp: DK.l.bitwiseOperator,
        CompareOp: DK.l.compareOperator,
        RegExp: DK.l.regexp,
        Equals: DK.l.definitionOperator,
        Arrow: DK.l.function(DK.l.punctuation),
        ": Spread": DK.l.punctuation,
        "( )": DK.l.paren,
        "[ ]": DK.l.squareBracket,
        "{ }": DK.l.brace,
        "InterpolationStart InterpolationEnd": DK.l.special(DK.l.brace),
        ".": DK.l.derefOperator,
        ", ;": DK.l.separator,
        "@": DK.l.meta,
        TypeName: DK.l.typeName,
        TypeDefinition: DK.l.definition(DK.l.typeName),
        "type enum interface implements namespace module declare": DK.l.definitionKeyword,
        "abstract global Privacy readonly override": DK.l.modifier,
        "is keyof unique infer asserts": DK.l.operatorKeyword,
        JSXAttributeValue: DK.l.attributeValue,
        JSXText: DK.l.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": DK.l.angleBracket,
        "JSXIdentifier JSXNameSpacedName": DK.l.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": DK.l.attributeName,
        "JSXBuiltin/JSXIdentifier": DK.l.standard(DK.l.tagName)
      }),
      xK = {
        __proto__: null,
        export: 20,
        as: 25,
        from: 33,
        default: 36,
        async: 41,
        function: 42,
        in: 52,
        out: 55,
        const: 56,
        extends: 60,
        this: 64,
        true: 72,
        false: 72,
        null: 84,
        void: 88,
        typeof: 92,
        super: 108,
        new: 142,
        delete: 154,
        yield: 163,
        await: 167,
        class: 172,
        public: 235,
        private: 235,
        protected: 235,
        readonly: 237,
        instanceof: 256,
        satisfies: 259,
        import: 292,
        keyof: 349,
        unique: 353,
        infer: 359,
        asserts: 395,
        is: 397,
        abstract: 417,
        implements: 419,
        type: 421,
        let: 424,
        var: 426,
        using: 429,
        interface: 435,
        enum: 439,
        namespace: 445,
        module: 447,
        declare: 451,
        global: 455,
        defer: 471,
        for: 476,
        of: 485,
        while: 488,
        with: 492,
        do: 496,
        if: 500,
        else: 502,
        switch: 506,
        case: 512,
        try: 518,
        catch: 522,
        finally: 526,
        return: 530,
        throw: 534,
        break: 538,
        continue: 542,
        debugger: 546
      },
      yK = {
        __proto__: null,
        async: 129,
        get: 131,
        set: 133,
        declare: 195,
        public: 197,
        private: 197,
        protected: 197,
        static: 199,
        abstract: 201,
        override: 203,
        readonly: 209,
        accessor: 211,
        new: 401
      },
      zK = {
        __proto__: null,
        "<": 193
      },
      SK = NK.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: MK,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [ZK],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [dK, fK, eK, FK, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, OK, new sK("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new sK("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
        topRules: {
          Script: [0, 7],
          SingleExpression: [1, 276],
          SingleClassItem: [2, 277]
        },
        dialects: {
          jsx: 0,
          ts: 15175
        },
        dynamicPrecedences: {
          80: 1,
          82: 1,
          94: 1,
          169: 1,
          199: 1
        },
        specialized: [{
          term: 327,
          get: KK => xK[KK] || -1
        }, {
          term: 343,
          get: KK => yK[KK] || -1
        }, {
          term: 95,
          get: KK => zK[KK] || -1
        }],
        tokenPrec: 15201
      });
    var mK = iK(55303),
      TK = iK(55280),
      GK = iK(55282),
      EK = iK(55273);
    const kK = [(0, EK.u)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, EK.u)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, EK.u)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, EK.u)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, EK.u)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, EK.u)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, EK.u)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, EK.u)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, EK.u)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, EK.u)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, EK.u)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      lK = kK.concat([(0, EK.u)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, EK.u)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, EK.u)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      nK = new pK.s,
      BK = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function Kw(KK) {
      return (wK, iK) => {
        let pK = wK.node.getChild("VariableDefinition");
        return pK && iK(pK, KK), !0
      }
    }
    const ww = ["FunctionDeclaration"],
      iw = {
        FunctionDeclaration: Kw("function"),
        ClassDeclaration: Kw("class"),
        ClassExpression: () => !0,
        EnumDeclaration: Kw("constant"),
        TypeAliasDeclaration: Kw("type"),
        NamespaceDeclaration: Kw("namespace"),
        VariableDefinition(KK, wK) {
          KK.matchContext(ww) || wK(KK, "variable")
        },
        TypeDefinition(KK, wK) {
          wK(KK, "type")
        },
        __proto__: null
      };

    function pw(KK, wK) {
      let iK = nK.get(wK);
      if (iK) return iK;
      let aK = [],
        AK = !0;

      function XK(wK, iK) {
        let pK = KK.sliceString(wK.from, wK.to);
        aK.push({
          label: pK,
          type: iK
        })
      }
      return wK.cursor(pK.e.IncludeAnonymous).iterate((wK => {
        if (AK) AK = !1;
        else if (wK.name) {
          let KK = iw[wK.name];
          if (KK && KK(wK, XK) || BK.has(wK.name)) return !1
        } else if (wK.to - wK.from > 8192) {
          for (let iK of pw(KK, wK.node)) aK.push(iK);
          return !1
        }
      })), nK.set(wK, aK), aK
    }
    const aw = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      Aw = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function Xw(KK) {
      let wK = (0, mK.db)(KK.state).resolveInner(KK.pos, -1);
      if (Aw.indexOf(wK.name) > -1) return null;
      let iK = "VariableName" == wK.name || wK.to - wK.from < 20 && aw.test(KK.state.sliceDoc(wK.from, wK.to));
      if (!iK && !KK.explicit) return null;
      let pK = [];
      for (let aK = wK; aK; aK = aK.parent) BK.has(aK.name) && (pK = pK.concat(pw(KK.state.doc, aK)));
      return {
        options: pK,
        from: iK ? wK.from : KK.pos,
        validFor: aw
      }
    }
    const Vw = mK.i.define({
        name: "javascript",
        parser: SK.configure({
          props: [mK.Q.add({
            IfStatement: (0, mK.n)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, mK.n)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: mK.x,
            SwitchBody: KK => {
              let wK = KK.textAfter,
                iK = /^\s*\}/.test(wK),
                pK = /^\s*(case|default)\b/.test(wK);
              return KK.baseIndent + (iK ? 0 : pK ? 1 : 2) * KK.unit
            },
            Block: (0, mK.v)({
              closing: "}"
            }),
            ArrowFunction: KK => KK.baseIndent + KK.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, mK.n)({
              except: /^\s*{/
            }),
            JSXElement(KK) {
              let wK = /^\s*<\//.test(KK.textAfter);
              return KK.lineIndent(KK.node.from) + (wK ? 0 : KK.unit)
            },
            JSXEscape(KK) {
              let wK = /\s*\}/.test(KK.textAfter);
              return KK.lineIndent(KK.node.from) + (wK ? 0 : KK.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": KK => KK.column(KK.node.from) + KK.unit
          }), mK.D.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": mK.A,
            BlockComment: KK => ({
              from: KK.from + 2,
              to: KK.to - 2
            }),
            JSXElement(KK) {
              let wK = KK.firstChild;
              if (!wK || "JSXSelfClosingTag" == wK.name) return null;
              let iK = KK.lastChild;
              return {
                from: wK.to,
                to: iK.type.isError ? KK.to : iK.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(KK) {
              var wK;
              let iK = null === (wK = KK.firstChild) || void 0 === wK ? void 0 : wK.nextSibling,
                pK = KK.lastChild;
              return !iK || iK.type.isError ? null : {
                from: iK.to,
                to: pK.type.isError ? KK.to : pK.from
              }
            }
          })]
        }),
        languageData: {
          closeBrackets: {
            brackets: ["(", "[", "{", "'", '"', "`"]
          },
          commentTokens: {
            line: "//",
            block: {
              open: "/*",
              close: "*/"
            }
          },
          indentOnInput: /^\s*(?:case |default:|\{|\}|<\/)$/,
          wordChars: "$"
        }
      }),
      rw = {
        test: KK => /^JSX/.test(KK.name),
        facet: (0, mK.s)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      Qw = Vw.configure({
        dialect: "ts"
      }, "typescript"),
      Ww = Vw.configure({
        dialect: "jsx",
        props: [mK.Z.add((KK => KK.isTop ? [rw] : void 0))]
      }),
      Uw = Vw.configure({
        dialect: "jsx ts",
        props: [mK.Z.add((KK => KK.isTop ? [rw] : void 0))]
      }, "typescript");
    let vw = KK => ({
      label: KK,
      type: "keyword"
    });
    const sw = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(vw),
      jw = sw.concat(["declare", "implements", "private", "protected", "public"].map(vw));

    function tw() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        wK = KK.jsx ? KK.typescript ? Uw : Ww : KK.typescript ? Qw : Vw,
        iK = KK.typescript ? lK.concat(jw) : kK.concat(sw);
      return new mK.k(wK, [Vw.data.of({
        autocomplete: (0, EK.q)(Aw, (0, EK.l)(iK))
      }), Vw.data.of({
        autocomplete: Xw
      }), KK.jsx ? uw : []])
    }

    function Rw(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : KK.length;
      for (let pK = null === wK || void 0 === wK ? void 0 : wK.firstChild; pK; pK = pK.nextSibling)
        if ("JSXIdentifier" == pK.name || "JSXBuiltin" == pK.name || "JSXNamespacedName" == pK.name || "JSXMemberExpression" == pK.name) return KK.sliceString(pK.from, Math.min(pK.to, iK));
      return ""
    }
    const Pw = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      uw = GK.h.inputHandler.of(((KK, wK, iK, pK, aK) => {
        if ((Pw ? KK.composing : KK.compositionStarted) || KK.state.readOnly || wK != iK || ">" != pK && "/" != pK || !Vw.isActiveAt(KK.state, wK, -1)) return !1;
        let AK = aK(),
          {
            state: XK
          } = AK,
          VK = XK.changeByRange((KK => {
            var wK;
            let iK, {
                head: aK
              } = KK,
              AK = (0, mK.db)(XK).resolveInner(aK - 1, -1);
            if ("JSXStartTag" == AK.name && (AK = AK.parent), XK.doc.sliceString(aK - 1, aK) != pK || "JSXAttributeValue" == AK.name && AK.to > aK);
            else {
              if (">" == pK && "JSXFragmentTag" == AK.name) return {
                range: KK,
                changes: {
                  from: aK,
                  insert: "</>"
                }
              };
              if ("/" == pK && "JSXStartCloseTag" == AK.name) {
                let KK = AK.parent,
                  pK = KK.parent;
                if (pK && KK.from == aK - 2 && ((iK = Rw(XK.doc, pK.firstChild, aK)) || "JSXFragmentTag" == (null === (wK = pK.firstChild) || void 0 === wK ? void 0 : wK.name))) {
                  let KK = `${iK}>`;
                  return {
                    range: TK.i.cursor(aK + KK.length, -1),
                    changes: {
                      from: aK,
                      insert: KK
                    }
                  }
                }
              } else if (">" == pK) {
                let wK = function(KK) {
                  for (;;) {
                    if ("JSXOpenTag" == KK.name || "JSXSelfClosingTag" == KK.name || "JSXFragmentTag" == KK.name) return KK;
                    if ("JSXEscape" == KK.name || !KK.parent) return null;
                    KK = KK.parent
                  }
                }(AK);
                if (wK && "JSXOpenTag" == wK.name && !/^\/?>|^<\//.test(XK.doc.sliceString(aK, aK + 2)) && (iK = Rw(XK.doc, wK, aK))) return {
                  range: KK,
                  changes: {
                    from: aK,
                    insert: `</${iK}>`
                  }
                }
              }
            }
            return {
              range: KK
            }
          }));
        return !VK.changes.empty && (KK.dispatch([AK, XK.update(VK, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  55303: (KK, wK, iK) => {
    iK.d(wK, {
      $: () => Hw,
      A: () => kK,
      B: () => Qw,
      D: () => EK,
      H: () => cK,
      K: () => DK,
      O: () => MK,
      Q: () => dK,
      R: () => TK,
      S: () => JK,
      T: () => CK,
      W: () => zw,
      Z: () => UK,
      bb: () => RK,
      d: () => qw,
      db: () => tK,
      h: () => OK,
      i: () => jK,
      k: () => NK,
      l: () => Fw,
      n: () => SK,
      p: () => bw,
      s: () => WK,
      v: () => xK,
      x: () => zK,
      z: () => uw
    });
    var pK, aK = iK(55310),
      AK = iK(55280),
      XK = iK(55282),
      VK = iK(55319),
      rK = iK(55285);
    const QK = new aK.i;

    function WK(KK) {
      return AK.p.define({
        combine: KK ? wK => wK.concat(KK) : void 0
      })
    }
    const UK = new aK.i;
    class vK {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = KK, this.name = pK, AK.m.prototype.hasOwnProperty("tree") || Object.defineProperty(AK.m.prototype, "tree", {
          get() {
            return tK(this)
          }
        }), this.parser = wK, this.extension = [hK.of(this), AK.m.languageData.of(((KK, wK, iK) => {
          let pK = sK(KK, wK, iK),
            aK = pK.type.prop(QK);
          if (!aK) return [];
          let AK = KK.facet(aK),
            XK = pK.type.prop(UK);
          if (XK) {
            let aK = pK.resolve(wK - pK.from, iK);
            for (let wK of XK)
              if (wK.test(aK, KK)) {
                let iK = KK.facet(wK.facet);
                return "replace" == wK.type ? iK : iK.concat(AK)
              }
          }
          return AK
        }))].concat(iK)
      }
      isActiveAt(KK, wK) {
        return sK(KK, wK, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(QK) == this.data
      }
      findRegions(KK) {
        let wK = KK.facet(hK);
        if ((null === wK || void 0 === wK ? void 0 : wK.data) == this.data) return [{
          from: 0,
          to: KK.doc.length
        }];
        if (!wK || !wK.allowsNesting) return [];
        let iK = [],
          pK = (KK, wK) => {
            if (KK.prop(QK) == this.data) return void iK.push({
              from: wK,
              to: wK + KK.length
            });
            let AK = KK.prop(aK.i.mounted);
            if (AK) {
              if (AK.tree.prop(QK) == this.data) {
                if (AK.overlay)
                  for (let KK of AK.overlay) iK.push({
                    from: KK.from + wK,
                    to: KK.to + wK
                  });
                else iK.push({
                  from: wK,
                  to: wK + KK.length
                });
                return
              }
              if (AK.overlay) {
                let KK = iK.length;
                if (pK(AK.tree, AK.overlay[0].from + wK), iK.length > KK) return
              }
            }
            for (let iK = 0; iK < KK.children.length; iK++) {
              let AK = KK.children[iK];
              AK instanceof aK.w && pK(AK, KK.positions[iK] + wK)
            }
          };
        return pK(tK(KK), 0), iK
      }
      get allowsNesting() {
        return !0
      }
    }

    function sK(KK, wK, iK) {
      let pK = KK.facet(hK),
        AK = tK(KK).topNode;
      if (!pK || pK.allowsNesting)
        for (let XK = AK; XK; XK = XK.enter(wK, iK, aK.e.ExcludeBuffers | aK.e.EnterBracketed)) XK.type.isTop && (AK = XK);
      return AK
    }
    vK.setState = AK.E.define();
    class jK extends vK {
      constructor(KK, wK, iK) {
        super(KK, wK, [], iK), this.parser = wK
      }
      static define(KK) {
        let wK = WK(KK.languageData);
        return new jK(wK, KK.parser.configure({
          props: [QK.add((KK => KK.isTop ? wK : void 0))]
        }), KK.name)
      }
      configure(KK, wK) {
        return new jK(this.data, this.parser.configure(KK), wK || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function tK(KK) {
      let wK = KK.field(vK.state, !1);
      return wK ? wK.tree : aK.w.empty
    }

    function RK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KK.doc.length;
      var iK;
      return (null === (iK = KK.field(vK.state, !1)) || void 0 === iK ? void 0 : iK.context.isDone(wK)) || !1
    }

    function cK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KK.viewport.to,
        iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        pK = function(KK, wK) {
          let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var pK;
          let aK = null === (pK = KK.field(vK.state, !1)) || void 0 === pK ? void 0 : pK.context;
          if (!aK) return null;
          let AK = aK.viewport;
          aK.updateViewport({
            from: 0,
            to: wK
          });
          let XK = aK.isDone(wK) || aK.work(iK, wK) ? aK.tree : null;
          return aK.updateViewport(AK), XK
        }(KK.state, wK, iK);
      return pK != tK(KK.state) && KK.dispatch({}), !!pK
    }
    class PK {
      constructor(KK) {
        this.doc = KK, this.cursorPos = 0, this.string = "", this.cursor = KK.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(KK) {
        return this.string = this.cursor.next(KK - this.cursorPos).value, this.cursorPos = KK + this.string.length, this.cursorPos - this.string.length
      }
      chunk(KK) {
        return this.syncTo(KK), this.string
      }
      get lineChunks() {
        return !0
      }
      read(KK, wK) {
        let iK = this.cursorPos - this.string.length;
        return KK < iK || wK >= this.cursorPos ? this.doc.sliceString(KK, wK) : this.string.slice(KK - iK, wK - iK)
      }
    }
    let uK = null;
    class YK {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          pK = arguments.length > 3 ? arguments[3] : void 0,
          aK = arguments.length > 4 ? arguments[4] : void 0,
          AK = arguments.length > 5 ? arguments[5] : void 0,
          XK = arguments.length > 6 ? arguments[6] : void 0,
          VK = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = KK, this.state = wK, this.fragments = iK, this.tree = pK, this.treeLen = aK, this.viewport = AK, this.skipped = XK, this.scheduleOn = VK, this.parse = null, this.tempSkipped = []
      }
      static create(KK, wK, iK) {
        return new YK(KK, wK, [], aK.w.empty, 0, iK, [], null)
      }
      startParse() {
        return this.parser.startParse(new PK(this.state.doc), this.fragments)
      }
      work(KK, wK) {
        return null != wK && wK >= this.state.doc.length && (wK = void 0), this.tree != aK.w.empty && this.isDone(null !== wK && void 0 !== wK ? wK : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var iK;
          if ("number" == typeof KK) {
            let wK = Date.now() + KK;
            KK = () => Date.now() > wK
          }
          for (this.parse || (this.parse = this.startParse()), null != wK && (null == this.parse.stoppedAt || this.parse.stoppedAt > wK) && wK < this.state.doc.length && this.parse.stopAt(wK);;) {
            let pK = this.parse.advance();
            if (pK) {
              if (this.fragments = this.withoutTempSkipped(aK.v.addTree(pK, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (iK = this.parse.stoppedAt) && void 0 !== iK ? iK : this.state.doc.length, this.tree = pK, this.parse = null, !(this.treeLen < (null !== wK && void 0 !== wK ? wK : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (KK()) return !1
          }
        }))
      }
      takeTree() {
        let KK, wK;
        this.parse && (KK = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > KK) && this.parse.stopAt(KK), this.withContext((() => {
          for (; !(wK = this.parse.advance()););
        })), this.treeLen = KK, this.tree = wK, this.fragments = this.withoutTempSkipped(aK.v.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(KK) {
        let wK = uK;
        uK = this;
        try {
          return KK()
        } finally {
          uK = wK
        }
      }
      withoutTempSkipped(KK) {
        for (let wK; wK = this.tempSkipped.pop();) KK = qK(KK, wK.from, wK.to);
        return KK
      }
      changes(KK, wK) {
        let {
          fragments: iK,
          tree: pK,
          treeLen: AK,
          viewport: XK,
          skipped: VK
        } = this;
        if (this.takeTree(), !KK.empty) {
          let wK = [];
          if (KK.iterChangedRanges(((KK, iK, pK, aK) => wK.push({
              fromA: KK,
              toA: iK,
              fromB: pK,
              toB: aK
            }))), iK = aK.v.applyChanges(iK, wK), pK = aK.w.empty, AK = 0, XK = {
              from: KK.mapPos(XK.from, -1),
              to: KK.mapPos(XK.to, 1)
            }, this.skipped.length) {
            VK = [];
            for (let wK of this.skipped) {
              let iK = KK.mapPos(wK.from, 1),
                pK = KK.mapPos(wK.to, -1);
              iK < pK && VK.push({
                from: iK,
                to: pK
              })
            }
          }
        }
        return new YK(this.parser, wK, iK, pK, AK, XK, VK, this.scheduleOn)
      }
      updateViewport(KK) {
        if (this.viewport.from == KK.from && this.viewport.to == KK.to) return !1;
        this.viewport = KK;
        let wK = this.skipped.length;
        for (let iK = 0; iK < this.skipped.length; iK++) {
          let {
            from: wK,
            to: pK
          } = this.skipped[iK];
          wK < KK.to && pK > KK.from && (this.fragments = qK(this.fragments, wK, pK), this.skipped.splice(iK--, 1))
        }
        return !(this.skipped.length >= wK) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(KK, wK) {
        this.skipped.push({
          from: KK,
          to: wK
        })
      }
      static getSkippingParser(KK) {
        return new class extends aK.u {
          createParse(wK, iK, pK) {
            let AK = pK[0].from,
              XK = pK[pK.length - 1].to;
            return {
              parsedPos: AK,
              advance() {
                let wK = uK;
                if (wK) {
                  for (let KK of pK) wK.tempSkipped.push(KK);
                  KK && (wK.scheduleOn = wK.scheduleOn ? Promise.all([wK.scheduleOn, KK]) : KK)
                }
                return this.parsedPos = XK, new aK.w(aK.o.none, [], [], XK - AK)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(KK) {
        KK = Math.min(KK, this.state.doc.length);
        let wK = this.fragments;
        return this.treeLen >= KK && wK.length && 0 == wK[0].from && wK[0].to >= KK
      }
      static get() {
        return uK
      }
    }

    function qK(KK, wK, iK) {
      return aK.v.applyChanges(KK, [{
        fromA: wK,
        toA: iK,
        fromB: wK,
        toB: iK
      }])
    }
    class gK {
      constructor(KK) {
        this.context = KK, this.tree = KK.tree
      }
      apply(KK) {
        if (!KK.docChanged && this.tree == this.context.tree) return this;
        let wK = this.context.changes(KK.changes, KK.state),
          iK = this.context.treeLen == KK.startState.doc.length ? void 0 : Math.max(KK.changes.mapPos(this.context.treeLen), wK.viewport.to);
        return wK.work(20, iK) || wK.takeTree(), new gK(wK)
      }
      static init(KK) {
        let wK = Math.min(3e3, KK.doc.length),
          iK = YK.create(KK.facet(hK).parser, KK, {
            from: 0,
            to: wK
          });
        return iK.work(20, wK) || iK.takeTree(), new gK(iK)
      }
    }
    vK.state = AK.H.define({
      create: gK.init,
      update(KK, wK) {
        for (let iK of wK.effects)
          if (iK.is(vK.setState)) return iK.value;
        return wK.startState.facet(hK) != wK.state.facet(hK) ? gK.init(wK.state) : KK.apply(wK)
      }
    });
    let IK = KK => {
      let wK = setTimeout((() => KK()), 500);
      return () => clearTimeout(wK)
    };
    "undefined" != typeof requestIdleCallback && (IK = KK => {
      let wK = -1,
        iK = setTimeout((() => {
          wK = requestIdleCallback(KK, {
            timeout: 400
          })
        }), 100);
      return () => wK < 0 ? clearTimeout(iK) : cancelIdleCallback(wK)
    });
    const LK = "undefined" != typeof navigator && (null === (pK = navigator.scheduling) || void 0 === pK ? void 0 : pK.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      HK = XK.k.fromClass(class {
        constructor(KK) {
          this.view = KK, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(KK) {
          let wK = this.view.state.field(vK.state).context;
          (wK.updateViewport(KK.view.viewport) || this.view.viewport.to > wK.treeLen) && this.scheduleWork(), (KK.docChanged || KK.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(wK)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: KK
          } = this.view, wK = KK.field(vK.state);
          wK.tree == wK.context.tree && wK.context.isDone(KK.doc.length) || (this.working = IK(this.work))
        }
        work(KK) {
          this.working = null;
          let wK = Date.now();
          if (this.chunkEnd < wK && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = wK + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: iK,
            viewport: {
              to: pK
            }
          } = this.view, aK = iK.field(vK.state);
          if (aK.tree == aK.context.tree && aK.context.isDone(pK + 1e5)) return;
          let AK = Date.now() + Math.min(this.chunkBudget, 100, KK && !LK ? Math.max(25, KK.timeRemaining() - 5) : 1e9),
            XK = aK.context.treeLen < pK && iK.doc.length > pK + 1e3,
            VK = aK.context.work((() => LK && LK() || Date.now() > AK), pK + (XK ? 0 : 1e5));
          this.chunkBudget -= Date.now() - wK, (VK || this.chunkBudget <= 0) && (aK.context.takeTree(), this.view.dispatch({
            effects: vK.setState.of(new gK(aK.context))
          })), this.chunkBudget > 0 && (!VK || XK) && this.scheduleWork(), this.checkAsyncSchedule(aK.context)
        }
        checkAsyncSchedule(KK) {
          KK.scheduleOn && (this.workScheduled++, KK.scheduleOn.then((() => this.scheduleWork())).catch((KK => (0, XK.M)(this.view.state, KK))).then((() => this.workScheduled--)), KK.scheduleOn = null)
        }
        destroy() {
          this.working && this.working()
        }
        isWorking() {
          return !!(this.working || this.workScheduled > 0)
        }
      }, {
        eventHandlers: {
          focus() {
            this.scheduleWork()
          }
        }
      }),
      hK = AK.p.define({
        combine: KK => KK.length ? KK[0] : null,
        enables: KK => [vK.state, HK, XK.h.contentAttributes.compute([KK], (wK => {
          let iK = wK.facet(KK);
          return iK && iK.name ? {
            "data-language": iK.name
          } : {}
        }))]
      });
    class NK {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = KK, this.support = wK, this.extension = [KK, wK]
      }
    }
    const bK = AK.p.define(),
      CK = AK.p.define({
        combine: KK => {
          if (!KK.length) return "  ";
          let wK = KK[0];
          if (!wK || /\S/.test(wK) || Array.from(wK).some((KK => KK != wK[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(KK[0]));
          return wK
        }
      });

    function DK(KK) {
      let wK = KK.facet(CK);
      return 9 == wK.charCodeAt(0) ? KK.tabSize * wK.length : wK.length
    }

    function JK(KK, wK) {
      let iK = "",
        pK = KK.tabSize,
        aK = KK.facet(CK)[0];
      if ("\t" == aK) {
        for (; wK >= pK;) iK += "\t", wK -= pK;
        aK = " "
      }
      for (let AK = 0; AK < wK; AK++) iK += aK;
      return iK
    }

    function MK(KK, wK) {
      KK instanceof AK.m && (KK = new OK(KK));
      for (let pK of KK.state.facet(bK)) {
        let iK = pK(KK, wK);
        if (void 0 !== iK) return iK
      }
      let iK = tK(KK.state);
      return iK.length >= wK ? function(KK, wK, iK) {
        let pK = wK.resolveStack(iK),
          aK = wK.resolveInner(iK, -1).resolve(iK, 0).enterUnfinishedNodesBefore(iK);
        if (aK != pK.node) {
          let KK = [];
          for (let wK = aK; wK && !(wK.from < pK.node.from || wK.to > pK.node.to || wK.from == pK.node.from && wK.type == pK.node.type); wK = wK.parent) KK.push(wK);
          for (let wK = KK.length - 1; wK >= 0; wK--) pK = {
            node: KK[wK],
            next: pK
          }
        }
        return fK(pK, KK, iK)
      }(KK, iK, wK) : null
    }
    class OK {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = KK, this.options = wK, this.unit = DK(KK)
      }
      lineAt(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          iK = this.state.doc.lineAt(KK),
          {
            simulateBreak: pK,
            simulateDoubleBreak: aK
          } = this.options;
        return null != pK && pK >= iK.from && pK <= iK.to ? aK && pK == KK ? {
          text: "",
          from: KK
        } : (wK < 0 ? pK < KK : pK <= KK) ? {
          text: iK.text.slice(pK - iK.from),
          from: pK
        } : {
          text: iK.text.slice(0, pK - iK.from),
          from: iK.from
        } : iK
      }
      textAfterPos(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && KK == this.options.simulateBreak) return "";
        let {
          text: iK,
          from: pK
        } = this.lineAt(KK, wK);
        return iK.slice(KK - pK, Math.min(iK.length, KK + 100 - pK))
      }
      column(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: iK,
            from: pK
          } = this.lineAt(KK, wK),
          aK = this.countColumn(iK, KK - pK),
          AK = this.options.overrideIndentation ? this.options.overrideIndentation(pK) : -1;
        return AK > -1 && (aK += AK - this.countColumn(iK, iK.search(/\S|$/))), aK
      }
      countColumn(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KK.length;
        return (0, AK.U)(KK, this.state.tabSize, wK)
      }
      lineIndent(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: iK,
            from: pK
          } = this.lineAt(KK, wK),
          aK = this.options.overrideIndentation;
        if (aK) {
          let KK = aK(pK);
          if (KK > -1) return KK
        }
        return this.countColumn(iK, iK.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const dK = new aK.i;

    function fK(KK, wK, iK) {
      for (let pK = KK; pK; pK = pK.next) {
        let KK = eK(pK.node);
        if (KK) return KK(FK.create(wK, iK, pK))
      }
      return 0
    }

    function eK(KK) {
      let wK = KK.type.prop(dK);
      if (wK) return wK;
      let iK, pK = KK.firstChild;
      if (pK && (iK = pK.type.prop(aK.i.closedBy))) {
        let wK = KK.lastChild,
          pK = wK && iK.indexOf(wK.name) > -1;
        return KK => yK(KK, !0, 1, void 0, pK && ! function(KK) {
          return KK.pos == KK.options.simulateBreak && KK.options.simulateDoubleBreak
        }(KK) ? wK.from : void 0)
      }
      return null == KK.parent ? oK : null
    }

    function oK() {
      return 0
    }
    class FK extends OK {
      constructor(KK, wK, iK) {
        super(KK.state, KK.options), this.base = KK, this.pos = wK, this.context = iK
      }
      get node() {
        return this.context.node
      }
      static create(KK, wK, iK) {
        return new FK(KK, wK, iK)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(KK) {
        let wK = this.state.doc.lineAt(KK.from);
        for (;;) {
          let iK = KK.resolve(wK.from);
          for (; iK.parent && iK.parent.from == iK.from;) iK = iK.parent;
          if (ZK(iK, KK)) break;
          wK = this.state.doc.lineAt(iK.from)
        }
        return this.lineIndent(wK.from)
      }
      continue () {
        return fK(this.context.next, this.base, this.pos)
      }
    }

    function ZK(KK, wK) {
      for (let iK = wK; iK; iK = iK.parent)
        if (KK == iK) return !0;
      return !1
    }

    function xK(KK) {
      let {
        closing: wK,
        align: iK = !0,
        units: pK = 1
      } = KK;
      return KK => yK(KK, iK, pK, wK)
    }

    function yK(KK, wK, iK, pK, aK) {
      let AK = KK.textAfter,
        XK = AK.match(/^\s*/)[0].length,
        VK = pK && AK.slice(XK, XK + pK.length) == pK || aK == KK.pos + XK,
        rK = wK ? function(KK) {
          let wK = KK.node,
            iK = wK.childAfter(wK.from),
            pK = wK.lastChild;
          if (!iK) return null;
          let aK = KK.options.simulateBreak,
            AK = KK.state.doc.lineAt(iK.from),
            XK = null == aK || aK <= AK.from ? AK.to : Math.min(AK.to, aK);
          for (let VK = iK.to;;) {
            let KK = wK.childAfter(VK);
            if (!KK || KK == pK) return null;
            if (!KK.type.isSkipped) {
              if (KK.from >= XK) return null;
              let wK = /^ */.exec(AK.text.slice(iK.to - AK.from))[0].length;
              return {
                from: iK.from,
                to: iK.to + wK
              }
            }
            VK = KK.to
          }
        }(KK) : null;
      return rK ? VK ? KK.column(rK.from) : KK.column(rK.to) : KK.baseIndent + (VK ? 0 : KK.unit * iK)
    }
    const zK = KK => KK.baseIndent;

    function SK() {
      let {
        except: KK,
        units: wK = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return iK => {
        let pK = KK && KK.test(iK.textAfter);
        return iK.baseIndent + (pK ? 0 : wK * iK.unit)
      }
    }
    const mK = 200;

    function TK() {
      return AK.m.transactionFilter.of((KK => {
        if (!KK.docChanged || !KK.isUserEvent("input.type") && !KK.isUserEvent("input.complete")) return KK;
        let wK = KK.startState.languageDataAt("indentOnInput", KK.startState.selection.main.head);
        if (!wK.length) return KK;
        let iK = KK.newDoc,
          {
            head: pK
          } = KK.newSelection.main,
          aK = iK.lineAt(pK);
        if (pK > aK.from + mK) return KK;
        let AK = iK.sliceString(aK.from, pK);
        if (!wK.some((KK => KK.test(AK)))) return KK;
        let {
          state: XK
        } = KK, VK = -1, rK = [];
        for (let {
            head: QK
          }
          of XK.selection.bv) {
          let KK = XK.doc.lineAt(QK);
          if (KK.from == VK) continue;
          VK = KK.from;
          let wK = MK(XK, KK.from);
          if (null == wK) continue;
          let iK = /^\s*/.exec(KK.text)[0],
            pK = JK(XK, wK);
          iK != pK && rK.push({
            from: KK.from,
            to: KK.from + iK.length,
            insert: pK
          })
        }
        return rK.length ? [KK, {
          changes: rK,
          sequential: !0
        }] : KK
      }))
    }
    const GK = AK.p.define(),
      EK = new aK.i;

    function kK(KK) {
      let wK = KK.firstChild,
        iK = KK.lastChild;
      return wK && wK.to < iK.from ? {
        from: wK.to,
        to: iK.type.isError ? KK.to : iK.from
      } : null
    }

    function lK(KK) {
      let wK = KK.lastChild;
      return wK && wK.to == KK.to && wK.type.isError
    }

    function nK(KK, wK, iK) {
      for (let pK of KK.facet(GK)) {
        let aK = pK(KK, wK, iK);
        if (aK) return aK
      }
      return function(KK, wK, iK) {
        let pK = tK(KK);
        if (pK.length < iK) return null;
        let aK = null;
        for (let AK = pK.resolveStack(iK, 1); AK; AK = AK.next) {
          let XK = AK.node;
          if (XK.to <= iK || XK.from > iK) continue;
          if (aK && XK.from < wK) break;
          let VK = XK.type.prop(EK);
          if (VK && (XK.to < pK.length - 50 || pK.length == KK.doc.length || !lK(XK))) {
            let pK = VK(XK, KK);
            pK && pK.from <= iK && pK.from >= wK && pK.to > iK && (aK = pK)
          }
        }
        return aK
      }(KK, wK, iK)
    }

    function BK(KK, wK) {
      let iK = wK.mapPos(KK.from, 1),
        pK = wK.mapPos(KK.to, -1);
      return iK >= pK ? void 0 : {
        from: iK,
        to: pK
      }
    }
    const Kw = AK.E.define({
        map: BK
      }),
      ww = AK.E.define({
        map: BK
      });

    function iw(KK) {
      let wK = [];
      for (let {
          head: iK
        }
        of KK.state.selection.bv) wK.some((KK => KK.from <= iK && KK.to >= iK)) || wK.push(KK.lineBlockAt(iK));
      return wK
    }
    const pw = AK.H.define({
      create: () => XK.b.none,
      update(KK, wK) {
        wK.isUserEvent("delete") && wK.changes.iterChangedRanges(((wK, iK) => KK = aw(KK, wK, iK))), KK = KK.map(wK.changes);
        for (let iK of wK.effects)
          if (iK.is(Kw) && !Xw(KK, iK.value.from, iK.value.to)) {
            let {
              preparePlaceholder: pK
            } = wK.state.facet(Uw), aK = pK ? XK.b.replace({
              widget: new tw(pK(wK.state, iK.value))
            }) : jw;
            KK = KK.update({
              add: [aK.range(iK.value.from, iK.value.to)]
            })
          } else iK.is(ww) && (KK = KK.update({
            filter: (KK, wK) => iK.value.from != KK || iK.value.to != wK,
            filterFrom: iK.value.from,
            filterTo: iK.value.to
          }));
        return wK.selection && (KK = aw(KK, wK.selection.main.head)), KK
      },
      provide: KK => XK.h.Yw.from(KK),
      toJSON(KK, wK) {
        let iK = [];
        return KK.between(0, wK.doc.length, ((KK, wK) => {
          iK.push(KK, wK)
        })), iK
      },
      fromJSON(KK) {
        if (!Array.isArray(KK) || KK.length % 2) throw new RangeError("Invalid JSON for fold state");
        let wK = [];
        for (let iK = 0; iK < KK.length;) {
          let pK = KK[iK++],
            aK = KK[iK++];
          if ("number" != typeof pK || "number" != typeof aK) throw new RangeError("Invalid JSON for fold state");
          wK.push(jw.range(pK, aK))
        }
        return XK.b.set(wK, !0)
      }
    });

    function aw(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wK,
        pK = !1;
      return KK.between(wK, iK, ((KK, aK) => {
        KK < iK && aK > wK && (pK = !0)
      })), pK ? KK.update({
        filterFrom: wK,
        filterTo: iK,
        filter: (KK, pK) => KK >= iK || pK <= wK
      }) : KK
    }

    function Aw(KK, wK, iK) {
      var pK;
      let aK = null;
      return null === (pK = KK.field(pw, !1)) || void 0 === pK || pK.between(wK, iK, ((KK, wK) => {
        (!aK || aK.from > KK) && (aK = {
          from: KK,
          to: wK
        })
      })), aK
    }

    function Xw(KK, wK, iK) {
      let pK = !1;
      return KK.between(wK, wK, ((KK, aK) => {
        KK == wK && aK == iK && (pK = !0)
      })), pK
    }

    function Vw(KK, wK) {
      return KK.field(pw, !1) ? wK : wK.concat(AK.E.appendConfig.of(vw()))
    }

    function rw(KK, wK) {
      let iK = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        pK = KK.state.doc.lineAt(wK.from).number,
        aK = KK.state.doc.lineAt(wK.to).number;
      return XK.h.announce.of(`${KK.state.phrase(iK?"Folded lines":"Unfolded lines")} ${pK} ${KK.state.phrase("to")} ${aK}.`)
    }
    const Qw = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: KK => {
          for (let wK of iw(KK)) {
            let iK = nK(KK.state, wK.from, wK.to);
            if (iK) return KK.dispatch({
              effects: Vw(KK.state, [Kw.of(iK), rw(KK, iK)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: KK => {
          if (!KK.state.field(pw, !1)) return !1;
          let wK = [];
          for (let iK of iw(KK)) {
            let pK = Aw(KK.state, iK.from, iK.to);
            pK && wK.push(ww.of(pK), rw(KK, pK, !1))
          }
          return wK.length && KK.dispatch({
            effects: wK
          }), wK.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: KK => {
          let {
            state: wK
          } = KK, iK = [];
          for (let pK = 0; pK < wK.doc.length;) {
            let aK = KK.lineBlockAt(pK),
              AK = nK(wK, aK.from, aK.to);
            AK && iK.push(Kw.of(AK)), pK = (AK ? KK.lineBlockAt(AK.to) : aK).to + 1
          }
          return iK.length && KK.dispatch({
            effects: Vw(KK.state, iK)
          }), !!iK.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: KK => {
          let wK = KK.state.field(pw, !1);
          if (!wK || !wK.size) return !1;
          let iK = [];
          return wK.between(0, KK.state.doc.length, ((KK, wK) => {
            iK.push(ww.of({
              from: KK,
              to: wK
            }))
          })), KK.dispatch({
            effects: iK
          }), !0
        }
      }],
      Ww = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      Uw = AK.p.define({
        combine: KK => (0, AK.R)(KK, Ww)
      });

    function vw(KK) {
      let wK = [pw, Yw];
      return KK && wK.push(Uw.of(KK)), wK
    }

    function sw(KK, wK) {
      let {
        state: iK
      } = KK, pK = iK.facet(Uw), aK = wK => {
        let iK = KK.lineBlockAt(KK.posAtDOM(wK.target)),
          pK = Aw(KK.state, iK.from, iK.to);
        pK && KK.dispatch({
          effects: ww.of(pK)
        }), wK.preventDefault()
      };
      if (pK.placeholderDOM) return pK.placeholderDOM(KK, aK, wK);
      let AK = document.createElement("span");
      return AK.textContent = pK.placeholderText, AK.setAttribute("aria-label", iK.phrase("folded code")), AK.title = iK.phrase("unfold"), AK.className = "cm-foldPlaceholder", AK.onclick = aK, AK
    }
    const jw = XK.b.replace({
      widget: new class extends XK.m {
        toDOM(KK) {
          return sw(KK, null)
        }
      }
    });
    class tw extends XK.m {
      constructor(KK) {
        super(), this.value = KK
      }
      eq(KK) {
        return this.value == KK.value
      }
      toDOM(KK) {
        return sw(KK, this.value)
      }
    }
    const Rw = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class Pw extends XK.j {
      constructor(KK, wK) {
        super(), this.config = KK, this.open = wK
      }
      eq(KK) {
        return this.config == KK.config && this.open == KK.open
      }
      toDOM(KK) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let wK = document.createElement("span");
        return wK.textContent = this.open ? this.config.openText : this.config.closedText, wK.title = KK.state.phrase(this.open ? "Fold line" : "Unfold line"), wK
      }
    }

    function uw() {
      let KK = {
          ...Rw,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        wK = new Pw(KK, !0),
        iK = new Pw(KK, !1),
        pK = XK.k.fromClass(class {
          constructor(KK) {
            this.from = KK.viewport.from, this.markers = this.buildMarkers(KK)
          }
          update(wK) {
            (wK.docChanged || wK.viewportChanged || wK.startState.facet(hK) != wK.state.facet(hK) || wK.startState.field(pw, !1) != wK.state.field(pw, !1) || tK(wK.startState) != tK(wK.state) || KK.foldingChanged(wK)) && (this.markers = this.buildMarkers(wK.view))
          }
          buildMarkers(KK) {
            let pK = new AK.x;
            for (let aK of KK.viewportLineBlocks) {
              let AK = Aw(KK.state, aK.from, aK.to) ? iK : nK(KK.state, aK.from, aK.to) ? wK : null;
              AK && pK.add(aK.from, aK.from, AK)
            }
            return pK.finish()
          }
        }),
        {
          domEventHandlers: aK
        } = KK;
      return [pK, (0, XK.y)({
        class: "cm-foldGutter",
        markers(KK) {
          var wK;
          return (null === (wK = KK.plugin(pK)) || void 0 === wK ? void 0 : wK.markers) || AK.B.empty
        },
        initialSpacer: () => new Pw(KK, !1),
        domEventHandlers: {
          ...aK,
          click: (KK, wK, iK) => {
            if (aK.click && aK.click(KK, wK, iK)) return !0;
            let pK = Aw(KK.state, wK.from, wK.to);
            if (pK) return KK.dispatch({
              effects: ww.of(pK)
            }), !0;
            let AK = nK(KK.state, wK.from, wK.to);
            return !!AK && (KK.dispatch({
              effects: Kw.of(AK)
            }), !0)
          }
        }
      }), vw()]
    }
    const Yw = XK.h.baseTheme({
      ".cm-foldPlaceholder": {
        backgroundColor: "#eee",
        border: "1px solid #ddd",
        color: "#888",
        borderRadius: ".2em",
        margin: "0 1px",
        padding: "0 1px",
        cursor: "pointer"
      },
      ".cm-foldGutter span": {
        padding: "0 1px",
        cursor: "pointer"
      }
    });
    class qw {
      constructor(KK, wK) {
        let iK;

        function pK(KK) {
          let wK = rK.e.newName();
          return (iK || (iK = Object.create(null)))["." + wK] = KK, wK
        }
        this.specs = KK;
        const aK = "string" == typeof wK.all ? wK.all : wK.all ? pK(wK.all) : void 0,
          AK = wK.scope;
        this.scope = AK instanceof vK ? KK => KK.prop(QK) == AK.data : AK ? KK => KK == AK : void 0, this.style = (0, VK.i)(KK.map((KK => ({
          tag: KK.tag,
          class: KK.class || pK(Object.assign({}, KK, {
            tag: null
          }))
        }))), {
          all: aK
        }).style, this.module = iK ? new rK.e(iK) : null, this.themeType = wK.themeType
      }
      static define(KK, wK) {
        return new qw(KK, wK || {})
      }
    }
    const gw = AK.p.define(),
      Iw = AK.p.define({
        combine: KK => KK.length ? [KK[0]] : null
      });

    function Lw(KK) {
      let wK = KK.facet(gw);
      return wK.length ? wK : KK.facet(Iw)
    }

    function Hw(KK, wK) {
      let iK, pK = [Nw];
      return KK instanceof qw && (KK.module && pK.push(XK.h.styleModule.of(KK.module)), iK = KK.themeType), (null === wK || void 0 === wK ? void 0 : wK.fallback) ? pK.push(Iw.of(KK)) : iK ? pK.push(gw.computeN([XK.h.darkTheme], (wK => wK.facet(XK.h.darkTheme) == ("dark" == iK) ? [KK] : []))) : pK.push(gw.of(KK)), pK
    }
    class hw {
      constructor(KK) {
        this.markCache = Object.create(null), this.tree = tK(KK.state), this.Yw = this.buildDeco(KK, Lw(KK.state)), this.decoratedTo = KK.viewport.to
      }
      update(KK) {
        let wK = tK(KK.state),
          iK = Lw(KK.state),
          pK = iK != Lw(KK.startState),
          {
            viewport: aK
          } = KK.view,
          AK = KK.changes.mapPos(this.decoratedTo, 1);
        wK.length < aK.to && !pK && wK.type == this.tree.type && AK >= aK.to ? (this.Yw = this.Yw.map(KK.changes), this.decoratedTo = AK) : (wK != this.tree || KK.viewportChanged || pK) && (this.tree = wK, this.Yw = this.buildDeco(KK.view, iK), this.decoratedTo = aK.to)
      }
      buildDeco(KK, wK) {
        if (!wK || !this.tree.length) return XK.b.none;
        let iK = new AK.x;
        for (let {
            from: pK,
            to: aK
          }
          of KK.lwK)(0, VK.c)(this.tree, wK, ((KK, wK, pK) => {
          iK.add(KK, wK, this.markCache[pK] || (this.markCache[pK] = XK.b.mark({
            class: pK
          })))
        }), pK, aK);
        return iK.finish()
      }
    }
    const Nw = AK.w.high(XK.k.fromClass(hw, {
        Yw: KK => KK.Yw
      })),
      bw = qw.define([{
        tag: VK.l.meta,
        color: "#404740"
      }, {
        tag: VK.l.link,
        textDecoration: "underline"
      }, {
        tag: VK.l.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: VK.l.emphasis,
        fontStyle: "italic"
      }, {
        tag: VK.l.strong,
        fontWeight: "bold"
      }, {
        tag: VK.l.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: VK.l.keyword,
        color: "#708"
      }, {
        tag: [VK.l.atom, VK.l.bool, VK.l.url, VK.l.contentSeparator, VK.l.labelName],
        color: "#219"
      }, {
        tag: [VK.l.literal, VK.l.inserted],
        color: "#164"
      }, {
        tag: [VK.l.string, VK.l.deleted],
        color: "#a11"
      }, {
        tag: [VK.l.regexp, VK.l.escape, VK.l.special(VK.l.string)],
        color: "#e40"
      }, {
        tag: VK.l.definition(VK.l.variableName),
        color: "#00f"
      }, {
        tag: VK.l.local(VK.l.variableName),
        color: "#30a"
      }, {
        tag: [VK.l.typeName, VK.l.namespace],
        color: "#085"
      }, {
        tag: VK.l.className,
        color: "#167"
      }, {
        tag: [VK.l.special(VK.l.variableName), VK.l.macroName],
        color: "#256"
      }, {
        tag: VK.l.definition(VK.l.propertyName),
        color: "#00c"
      }, {
        tag: VK.l.comment,
        color: "#940"
      }, {
        tag: VK.l.invalid,
        color: "#f00"
      }]),
      Cw = XK.h.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      Dw = 1e4,
      Jw = "()[]{}",
      Mw = AK.p.define({
        combine: KK => (0, AK.R)(KK, {
          afterCursor: !0,
          brackets: Jw,
          maxScanDistance: Dw,
          renderMatch: fw
        })
      }),
      Ow = XK.b.mark({
        class: "cm-matchingBracket"
      }),
      dw = XK.b.mark({
        class: "cm-nonmatchingBracket"
      });

    function fw(KK) {
      let wK = [],
        iK = KK.matched ? Ow : dw;
      return wK.push(iK.range(KK.start.from, KK.start.to)), KK.end && wK.push(iK.range(KK.end.from, KK.end.to)), wK
    }

    function ew(KK) {
      let wK = [],
        iK = KK.facet(Mw);
      for (let pK of KK.selection.bv) {
        if (!pK.empty) continue;
        let aK = zw(KK, pK.head, -1, iK) || pK.head > 0 && zw(KK, pK.head - 1, 1, iK) || iK.afterCursor && (zw(KK, pK.head, 1, iK) || pK.head < KK.doc.length && zw(KK, pK.head + 1, -1, iK));
        aK && (wK = wK.concat(iK.renderMatch(aK, KK)))
      }
      return XK.b.set(wK, !0)
    }
    const ow = [XK.k.fromClass(class {
      constructor(KK) {
        this.paused = !1, this.Yw = ew(KK.state)
      }
      update(KK) {
        (KK.docChanged || KK.selectionSet || this.paused) && (KK.view.composing ? (this.Yw = this.Yw.map(KK.changes), this.paused = !0) : (this.Yw = ew(KK.state), this.paused = !1))
      }
    }, {
      Yw: KK => KK.Yw
    }), Cw];

    function Fw() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Mw.of(KK), ow]
    }
    const Zw = new aK.i;

    function xw(KK, wK, iK) {
      let pK = KK.prop(wK < 0 ? aK.i.openedBy : aK.i.closedBy);
      if (pK) return pK;
      if (1 == KK.name.length) {
        let pK = iK.indexOf(KK.name);
        if (pK > -1 && pK % 2 == (wK < 0 ? 1 : 0)) return [iK[pK + wK]]
      }
      return null
    }

    function yw(KK) {
      let wK = KK.type.prop(Zw);
      return wK ? wK(KK.node) : KK
    }

    function zw(KK, wK, iK) {
      let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        aK = pK.maxScanDistance || Dw,
        AK = pK.brackets || Jw,
        XK = tK(KK),
        VK = XK.resolveInner(wK, iK);
      for (let rK = VK; rK; rK = rK.parent) {
        let pK = xw(rK.type, iK, AK);
        if (pK && rK.from < rK.to) {
          let aK = yw(rK);
          if (aK && (iK > 0 ? wK >= aK.from && wK < aK.to : wK > aK.from && wK <= aK.to)) return Sw(KK, wK, iK, rK, aK, pK, AK)
        }
      }
      return function(KK, wK, iK, pK, aK, AK, XK) {
        if (iK < 0 ? !wK : wK == KK.doc.length) return null;
        let VK = iK < 0 ? KK.sliceDoc(wK - 1, wK) : KK.sliceDoc(wK, wK + 1),
          rK = XK.indexOf(VK);
        if (rK < 0 || rK % 2 == 0 != iK > 0) return null;
        let QK = {
            from: iK < 0 ? wK - 1 : wK,
            to: iK > 0 ? wK + 1 : wK
          },
          WK = KK.doc.iterRange(wK, iK > 0 ? KK.doc.length : 0),
          UK = 0;
        for (let vK = 0; !WK.next().done && vK <= AK;) {
          let KK = WK.value;
          iK < 0 && (vK += KK.length);
          let AK = wK + vK * iK;
          for (let wK = iK > 0 ? 0 : KK.length - 1, VK = iK > 0 ? KK.length : -1; wK != VK; wK += iK) {
            let VK = XK.indexOf(KK[wK]);
            if (!(VK < 0 || pK.resolveInner(AK + wK, 1).type != aK))
              if (VK % 2 == 0 == iK > 0) UK++;
              else {
                if (1 == UK) return {
                  start: QK,
                  end: {
                    from: AK + wK,
                    to: AK + wK + 1
                  },
                  matched: VK >> 1 == rK >> 1
                };
                UK--
              }
          }
          iK > 0 && (vK += KK.length)
        }
        return WK.done ? {
          start: QK,
          matched: !1
        } : null
      }(KK, wK, iK, XK, VK.type, aK, AK)
    }

    function Sw(KK, wK, iK, pK, aK, AK, XK) {
      let VK = pK.parent,
        rK = {
          from: aK.from,
          to: aK.to
        },
        QK = 0,
        WK = null === VK || void 0 === VK ? void 0 : VK.cursor();
      if (WK && (iK < 0 ? WK.childBefore(pK.from) : WK.childAfter(pK.to)))
        do {
          if (iK < 0 ? WK.to <= pK.from : WK.from >= pK.to) {
            if (0 == QK && AK.indexOf(WK.type.name) > -1 && WK.from < WK.to) {
              let KK = yw(WK);
              return {
                start: rK,
                end: KK ? {
                  from: KK.from,
                  to: KK.to
                } : void 0,
                matched: !0
              }
            }
            if (xw(WK.type, iK, XK)) QK++;
            else if (xw(WK.type, -iK, XK)) {
              if (0 == QK) {
                let KK = yw(WK);
                return {
                  start: rK,
                  end: KK && KK.from < KK.to ? {
                    from: KK.from,
                    to: KK.to
                  } : void 0,
                  matched: !1
                }
              }
              QK--
            }
          }
        } while (iK < 0 ? WK.prevSibling() : WK.nextSibling());
      return {
        start: rK,
        matched: !1
      }
    }
    const mw = Object.create(null),
      Tw = [aK.o.none],
      Gw = [],
      Ew = Object.create(null),
      kw = Object.create(null);
    for (let [Bw, Ki] of [
        ["variable", "variableName"],
        ["variable-2", "variableName.special"],
        ["string-2", "string.special"],
        ["def", "variableName.definition"],
        ["tag", "tagName"],
        ["attribute", "attributeName"],
        ["type", "typeName"],
        ["builtin", "variableName.standard"],
        ["qualifier", "modifier"],
        ["error", "invalid"],
        ["header", "heading"],
        ["property", "propertyName"]
      ]) kw[Bw] = nw(mw, Ki);

    function lw(KK, wK) {
      Gw.indexOf(KK) > -1 || (Gw.push(KK), console.warn(wK))
    }

    function nw(KK, wK) {
      let iK = [];
      for (let aK of wK.split(" ")) {
        let wK = [];
        for (let iK of aK.split(".")) {
          let pK = KK[iK] || VK.l[iK];
          pK ? "function" == typeof pK ? wK.length ? wK = wK.map(pK) : lw(iK, `Modifier ${iK} used at start of tag`) : wK.length ? lw(iK, `Tag ${iK} used as modifier`) : wK = Array.isArray(pK) ? pK : [pK] : lw(iK, `Unknown highlighting tag ${iK}`)
        }
        for (let KK of wK) iK.push(KK)
      }
      if (!iK.length) return 0;
      let pK = wK.replace(/ /g, "_"),
        AK = pK + " " + iK.map((KK => KK.id)),
        XK = Ew[AK];
      if (XK) return XK.id;
      let rK = Ew[AK] = aK.o.define({
        id: Tw.length,
        name: pK,
        props: [(0, VK.g)({
          [pK]: iK
        })]
      });
      return Tw.push(rK), rK.id
    }
    XK.e.RTL, XK.e.LTR
  },
  55347: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => uK,
      e: () => IK
    });
    var pK = iK(55282),
      aK = iK(55280),
      AK = iK(55294);
    class XK {
      constructor(KK, wK, iK) {
        this.from = KK, this.to = wK, this.diagnostic = iK
      }
    }
    class VK {
      constructor(KK, wK, iK) {
        this.diagnostics = KK, this.panel = wK, this.selected = iK
      }
      static init(KK, wK, iK) {
        let AK = iK.facet(qK).markerFilter;
        AK && (KK = AK(KK, iK));
        let XK = KK.slice().sort(((KK, wK) => KK.from - wK.from || KK.to - wK.to)),
          QK = new aK.x,
          WK = [],
          UK = 0,
          vK = iK.doc.iter(),
          sK = 0,
          jK = iK.doc.length;
        for (let aK = 0;;) {
          let KK, wK, iK = aK == XK.length ? null : XK[aK];
          if (!iK && !WK.length) break;
          if (WK.length) KK = UK, wK = WK.reduce(((KK, wK) => Math.min(KK, wK.to)), iK && iK.from > KK ? iK.from : 1e8);
          else {
            if (KK = iK.from, KK > jK) break;
            wK = iK.to, WK.push(iK), aK++
          }
          for (; aK < XK.length;) {
            let iK = XK[aK];
            if (iK.from != KK || !(iK.to > iK.from || iK.to == KK)) {
              wK = Math.min(iK.from, wK);
              break
            }
            WK.push(iK), aK++, wK = Math.min(iK.to, wK)
          }
          wK = Math.min(wK, jK);
          let AK = !1;
          if (WK.some((iK => iK.from == KK && (iK.to == wK || wK == jK))) && (AK = KK == wK, !AK && wK - KK < 10)) {
            let iK = KK - (sK + vK.value.length);
            iK > 0 && (vK.next(iK), sK = KK);
            for (let pK = KK;;) {
              if (pK >= wK) {
                AK = !0;
                break
              }
              if (!vK.lineBreak && sK + vK.value.length > pK) break;
              pK = sK + vK.value.length, sK += vK.value.length, vK.next()
            }
          }
          let VK = OK(WK);
          if (AK) QK.add(KK, KK, pK.b.widget({
            widget: new hK(VK),
            diagnostics: WK.slice()
          }));
          else {
            let iK = WK.reduce(((KK, wK) => wK.markClass ? KK + " " + wK.markClass : KK), "");
            QK.add(KK, wK, pK.b.mark({
              class: "cm-lintRange cm-lintRange-" + VK + iK,
              diagnostics: WK.slice(),
              inclusiveEnd: WK.some((KK => KK.to > wK))
            }))
          }
          if (UK = wK, UK == jK) break;
          for (let pK = 0; pK < WK.length; pK++) WK[pK].to <= UK && WK.splice(pK--, 1)
        }
        let tK = QK.finish();
        return new VK(tK, wK, rK(tK))
      }
    }

    function rK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        pK = null;
      return KK.between(iK, 1e9, ((KK, iK, aK) => {
        let {
          spec: AK
        } = aK;
        if (!(wK && AK.diagnostics.indexOf(wK) < 0))
          if (pK) {
            if (AK.diagnostics.indexOf(pK.diagnostic) < 0) return !1;
            pK = new XK(pK.from, iK, pK.diagnostic)
          } else pK = new XK(KK, iK, wK || AK.diagnostics[0])
      })), pK
    }

    function QK(KK, wK) {
      let iK = wK.pos,
        pK = wK.end || iK,
        aK = KK.state.facet(qK).hideOn(KK, iK, pK);
      if (null != aK) return aK;
      let AK = KK.startState.doc.lineAt(wK.pos);
      return !(!KK.effects.some((KK => KK.is(UK))) && !KK.changes.touchesRange(AK.from, Math.max(AK.to, pK)))
    }

    function WK(KK, wK) {
      return KK.field(jK, !1) ? wK : wK.concat(aK.E.appendConfig.of(dK))
    }
    const UK = aK.E.define(),
      vK = aK.E.define(),
      sK = aK.E.define(),
      jK = aK.H.define({
        create: () => new VK(pK.b.none, null, null),
        update(KK, wK) {
          if (wK.docChanged && KK.diagnostics.size) {
            let iK = KK.diagnostics.map(wK.changes),
              pK = null,
              aK = KK.panel;
            if (KK.selected) {
              let aK = wK.changes.mapPos(KK.selected.from, 1);
              pK = rK(iK, KK.selected.diagnostic, aK) || rK(iK, null, aK)
            }!iK.size && aK && wK.state.facet(qK).autoPanel && (aK = null), KK = new VK(iK, aK, pK)
          }
          for (let iK of wK.effects)
            if (iK.is(UK)) {
              let pK = wK.state.facet(qK).autoPanel ? iK.value.length ? bK.open : null : KK.panel;
              KK = VK.init(iK.value, pK, wK.state)
            } else iK.is(vK) ? KK = new VK(KK.diagnostics, iK.value ? bK.open : null, KK.selected) : iK.is(sK) && (KK = new VK(KK.diagnostics, KK.panel, iK.value));
          return KK
        },
        provide: KK => [pK.$.from(KK, (KK => KK.panel)), pK.h.Yw.from(KK, (KK => KK.diagnostics))]
      });
    const tK = pK.b.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function RK(KK, wK, iK) {
      let pK, {
          diagnostics: aK
        } = KK.state.field(jK),
        AK = -1,
        XK = -1;
      aK.between(wK - (iK < 0 ? 1 : 0), wK + (iK > 0 ? 1 : 0), ((KK, aK, VK) => {
        let {
          spec: rK
        } = VK;
        if (wK >= KK && wK <= aK && (KK == aK || (wK > KK || iK > 0) && (wK < aK || iK < 0))) return pK = rK.diagnostics, AK = KK, XK = aK, !1
      }));
      let VK = KK.state.facet(qK).tooltipFilter;
      return pK && VK && (pK = VK(pK, KK.state)), pK ? {
        pos: AK,
        end: XK,
        above: KK.state.doc.lineAt(AK).to < XK,
        create: () => ({
          dom: cK(KK, pK)
        })
      } : null
    }

    function cK(KK, wK) {
      return (0, AK.e)("ul", {
        class: "cm-tooltip-lint"
      }, wK.map((wK => HK(KK, wK, !1))))
    }
    const PK = KK => {
        let wK = KK.state.field(jK, !1);
        return !(!wK || !wK.panel) && (KK.dispatch({
          effects: vK.of(!1)
        }), !0)
      },
      uK = [{
        key: "Mod-Shift-m",
        run: KK => {
          let wK = KK.state.field(jK, !1);
          wK && wK.panel || KK.dispatch({
            effects: WK(KK.state, [vK.of(!0)])
          });
          let iK = (0, pK.u)(KK, bK.open);
          return iK && iK.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: KK => {
          let wK = KK.state.field(jK, !1);
          if (!wK) return !1;
          let iK = KK.state.selection.main,
            pK = rK(wK.diagnostics, null, iK.to + 1);
          return !(!pK && (pK = rK(wK.diagnostics, null, 0), !pK || pK.from == iK.from && pK.to == iK.to)) && (KK.dispatch({
            selection: {
              anchor: pK.from,
              head: pK.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      YK = pK.k.fromClass(class {
        constructor(KK) {
          this.view = KK, this.timeout = -1, this.set = !0;
          let {
            delay: wK
          } = KK.state.facet(qK);
          this.lintTime = Date.now() + wK, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, wK)
        }
        run() {
          clearTimeout(this.timeout);
          let KK = Date.now();
          if (KK < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - KK);
          else {
            this.set = !1;
            let {
              state: KK
            } = this.view, {
              sources: wK
            } = KK.facet(qK);
            wK.length && function(KK, wK, iK) {
              let pK = [],
                aK = -1;
              for (let AK of KK) AK.then((iK => {
                pK.push(iK), clearTimeout(aK), pK.length == KK.length ? wK(pK) : aK = setTimeout((() => wK(pK)), 200)
              }), iK)
            }(wK.map((KK => Promise.resolve(KK(this.view)))), (wK => {
              this.view.state.doc == KK.doc && this.view.dispatch(function(KK, wK) {
                return {
                  effects: WK(KK, [UK.of(wK)])
                }
              }(this.view.state, wK.reduce(((KK, wK) => KK.concat(wK)))))
            }), (KK => {
              (0, pK.M)(this.view.state, KK)
            }))
          }
        }
        update(KK) {
          let wK = KK.state.facet(qK);
          (KK.docChanged || wK != KK.startState.facet(qK) || wK.needsRefresh && wK.needsRefresh(KK)) && (this.lintTime = Date.now() + wK.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, wK.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const qK = aK.p.define({
      combine: KK => ({
        sources: KK.map((KK => KK.source)).filter((KK => null != KK)),
        ...(0, aK.R)(KK.map((KK => KK.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: gK,
          tooltipFilter: gK,
          needsRefresh: (KK, wK) => KK ? wK ? iK => KK(iK) || wK(iK) : KK : wK,
          hideOn: (KK, wK) => KK ? wK ? (iK, pK, aK) => KK(iK, pK, aK) || wK(iK, pK, aK) : KK : wK,
          autoPanel: (KK, wK) => KK || wK
        })
      })
    });

    function gK(KK, wK) {
      return KK ? wK ? (iK, pK) => wK(KK(iK, pK), pK) : KK : wK
    }

    function IK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [qK.of({
        source: KK,
        config: wK
      }), YK, dK]
    }

    function LK(KK) {
      let wK = [];
      if (KK) KK: for (let {
          name: iK
        }
        of KK) {
        for (let KK = 0; KK < iK.length; KK++) {
          let pK = iK[KK];
          if (/[a-zA-Z]/.test(pK) && !wK.some((KK => KK.toLowerCase() == pK.toLowerCase()))) {
            wK.push(pK);
            continue KK
          }
        }
        wK.push("")
      }
      return wK
    }

    function HK(KK, wK, iK) {
      var pK;
      let aK = iK ? LK(wK.actions) : [];
      return (0, AK.e)("li", {
        class: "cm-diagnostic cm-diagnostic-" + wK.severity
      }, (0, AK.e)("span", {
        class: "cm-diagnosticText"
      }, wK.renderMessage ? wK.renderMessage(KK) : wK.message), null === (pK = wK.actions) || void 0 === pK ? void 0 : pK.map(((iK, pK) => {
        let XK = !1,
          VK = pK => {
            if (pK.preventDefault(), XK) return;
            XK = !0;
            let aK = rK(KK.state.field(jK).diagnostics, wK);
            aK && iK.apply(KK, aK.from, aK.to)
          },
          {
            name: QK
          } = iK,
          WK = aK[pK] ? QK.indexOf(aK[pK]) : -1,
          UK = WK < 0 ? QK : [QK.slice(0, WK), (0, AK.e)("u", QK.slice(WK, WK + 1)), QK.slice(WK + 1)],
          vK = iK.markClass ? " " + iK.markClass : "";
        return (0, AK.e)("button", {
          type: "button",
          class: "cm-diagnosticAction" + vK,
          onclick: VK,
          onmousedown: VK,
          "aria-label": ` Action: ${QK}${WK<0?"":` (access key "${aK[pK]})"`}.`
        }, UK)
      })), wK.source && (0, AK.e)("div", {
        class: "cm-diagnosticSource"
      }, wK.source))
    }
    class hK extends pK.m {
      constructor(KK) {
        super(), this.sev = KK
      }
      eq(KK) {
        return KK.sev == this.sev
      }
      toDOM() {
        return (0, AK.e)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class NK {
      constructor(KK, wK) {
        this.diagnostic = wK, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = HK(KK, wK, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class bK {
      constructor(KK) {
        this.view = KK, this.items = [];
        this.list = (0, AK.e)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: wK => {
            if (!(wK.ctrlKey || wK.altKey || wK.metaKey)) {
              if (27 == wK.keyCode) PK(this.view), this.view.focus();
              else if (38 == wK.keyCode || 33 == wK.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == wK.keyCode || 34 == wK.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == wK.keyCode) this.moveSelection(0);
              else if (35 == wK.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == wK.keyCode) this.view.focus();
              else {
                if (!(wK.keyCode >= 65 && wK.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: iK
                  } = this.items[this.selectedIndex], pK = LK(iK.actions);
                  for (let aK = 0; aK < pK.length; aK++)
                    if (pK[aK].toUpperCase().charCodeAt(0) == wK.keyCode) {
                      let wK = rK(this.view.state.field(jK).diagnostics, iK);
                      wK && iK.actions[aK].apply(KK, wK.from, wK.to)
                    }
                }
              }
              wK.preventDefault()
            }
          },
          onclick: KK => {
            for (let wK = 0; wK < this.items.length; wK++) this.items[wK].dom.contains(KK.target) && this.moveSelection(wK)
          }
        }), this.dom = (0, AK.e)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, AK.e)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => PK(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let KK = this.view.state.field(jK).selected;
        if (!KK) return -1;
        for (let wK = 0; wK < this.items.length; wK++)
          if (this.items[wK].diagnostic == KK.diagnostic) return wK;
        return -1
      }
      update() {
        let {
          diagnostics: KK,
          selected: wK
        } = this.view.state.field(jK), iK = 0, pK = !1, aK = null, AK = new Set;
        for (KK.between(0, this.view.state.doc.length, ((KK, XK, VK) => {
            let {
              spec: rK
            } = VK;
            for (let QK of rK.diagnostics) {
              if (AK.has(QK)) continue;
              AK.add(QK);
              let KK, XK = -1;
              for (let wK = iK; wK < this.items.length; wK++)
                if (this.items[wK].diagnostic == QK) {
                  XK = wK;
                  break
                } XK < 0 ? (KK = new NK(this.view, QK), this.items.splice(iK, 0, KK), pK = !0) : (KK = this.items[XK], XK > iK && (this.items.splice(iK, XK - iK), pK = !0)), wK && KK.diagnostic == wK.diagnostic ? KK.dom.hasAttribute("aria-selected") || (KK.dom.setAttribute("aria-selected", "true"), aK = KK) : KK.dom.hasAttribute("aria-selected") && KK.dom.removeAttribute("aria-selected"), iK++
            }
          })); iK < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) pK = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new NK(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), pK = !0), aK ? (this.list.setAttribute("aria-activedescendant", aK.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: aK.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: KK => {
            let {
              sel: wK,
              panel: iK
            } = KK, pK = iK.height / this.list.offsetHeight;
            wK.top < iK.top ? this.list.scrollTop -= (iK.top - wK.top) / pK : wK.bottom > iK.bottom && (this.list.scrollTop += (wK.bottom - iK.bottom) / pK)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), pK && this.sync()
      }
      sync() {
        let KK = this.list.firstChild;

        function wK() {
          let wK = KK;
          KK = wK.nextSibling, wK.remove()
        }
        for (let iK of this.items)
          if (iK.dom.parentNode == this.list) {
            for (; KK != iK.dom;) wK();
            KK = iK.dom.nextSibling
          } else this.list.insertBefore(iK.dom, KK);
        for (; KK;) wK()
      }
      moveSelection(KK) {
        if (this.selectedIndex < 0) return;
        let wK = rK(this.view.state.field(jK).diagnostics, this.items[KK].diagnostic);
        wK && this.view.dispatch({
          selection: {
            anchor: wK.from,
            head: wK.to
          },
          scrollIntoView: !0,
          effects: sK.of(wK)
        })
      }
      static open(KK) {
        return new bK(KK)
      }
    }

    function CK(KK) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(KK)}</svg>')`
    }

    function DK(KK) {
      return CK(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${KK}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const JK = pK.h.baseTheme({
      ".cm-diagnostic": {
        padding: "3px 6px 3px 8px",
        marginLeft: "-1px",
        display: "block",
        whiteSpace: "pre-wrap"
      },
      ".cm-diagnostic-error": {
        borderLeft: "5px solid #d11"
      },
      ".cm-diagnostic-warning": {
        borderLeft: "5px solid orange"
      },
      ".cm-diagnostic-info": {
        borderLeft: "5px solid #999"
      },
      ".cm-diagnostic-hint": {
        borderLeft: "5px solid #66d"
      },
      ".cm-diagnosticAction": {
        font: "inherit",
        border: "none",
        padding: "2px 4px",
        backgroundColor: "#444",
        color: "white",
        borderRadius: "3px",
        marginLeft: "8px",
        cursor: "pointer"
      },
      ".cm-diagnosticSource": {
        fontSize: "70%",
        opacity: .7
      },
      ".cm-lintRange": {
        backgroundPosition: "left bottom",
        backgroundRepeat: "repeat-x",
        paddingBottom: "0.7px"
      },
      ".cm-lintRange-error": {
        backgroundImage: DK("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: DK("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: DK("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: DK("#66d")
      },
      ".cm-lintRange-active": {
        backgroundColor: "#ffdd9980"
      },
      ".cm-tooltip-lint": {
        padding: 0,
        margin: 0
      },
      ".cm-lintPoint": {
        position: "relative",
        "&:after": {
          content: '""',
          position: "absolute",
          bottom: 0,
          left: "-2px",
          borderLeft: "3px solid transparent",
          borderRight: "3px solid transparent",
          borderBottom: "4px solid #d11"
        }
      },
      ".cm-lintPoint-warning": {
        "&:after": {
          borderBottomColor: "orange"
        }
      },
      ".cm-lintPoint-info": {
        "&:after": {
          borderBottomColor: "#999"
        }
      },
      ".cm-lintPoint-hint": {
        "&:after": {
          borderBottomColor: "#66d"
        }
      },
      ".cm-panel.cm-panel-lint": {
        position: "relative",
        "& ul": {
          maxHeight: "100px",
          overflowY: "auto",
          "& [aria-selected]": {
            backgroundColor: "#ddd",
            "& u": {
              textDecoration: "underline"
            }
          },
          "&:focus [aria-selected]": {
            background_fallback: "#bdf",
            backgroundColor: "Highlight",
            color_fallback: "white",
            color: "HighlightText"
          },
          "& u": {
            textDecoration: "none"
          },
          padding: 0,
          margin: 0
        },
        "& [name=close]": {
          position: "absolute",
          top: "0",
          right: "2px",
          background: "inherit",
          border: "none",
          font: "inherit",
          padding: 0,
          margin: 0
        }
      },
      "&dark .cm-lintRange-active": {
        backgroundColor: "#86714a80"
      },
      "&dark .cm-panel.cm-panel-lint ul": {
        "& [aria-selected]": {
          backgroundColor: "#2e343e"
        }
      }
    });

    function MK(KK) {
      return "error" == KK ? 4 : "warning" == KK ? 3 : "info" == KK ? 2 : 1
    }

    function OK(KK) {
      let wK = "hint",
        iK = 1;
      for (let pK of KK) {
        let KK = MK(pK.severity);
        KK > iK && (iK = KK, wK = pK.severity)
      }
      return wK
    }
    pK.j;
    const dK = [jK, pK.h.Yw.compute([jK], (KK => {
      let {
        selected: wK,
        panel: iK
      } = KK.field(jK);
      return wK && iK && wK.from != wK.to ? pK.b.set([tK.range(wK.from, wK.to)]) : pK.b.none
    })), (0, pK.G)(RK, {
      hideOn: QK
    }), JK]
  },
  55338: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => nK,
      e: () => cK,
      g: () => BK
    });
    var pK = iK(55282),
      aK = iK(55280),
      AK = iK(55294);
    const XK = "function" == typeof String.prototype.normalize ? KK => KK.normalize("NFKD") : KK => KK;
    class VK {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : KK.length,
          aK = arguments.length > 4 ? arguments[4] : void 0,
          AK = arguments.length > 5 ? arguments[5] : void 0;
        this.test = AK, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = KK.iterRange(iK, pK), this.bufferStart = iK, this.normalize = aK ? KK => aK(XK(KK)) : XK, this.query = this.normalize(wK)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, aK.L)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let KK = this.peek();
          if (KK < 0) return this.done = !0, this;
          let wK = (0, aK.cb)(KK),
            iK = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, aK.P)(KK);
          let pK = this.normalize(wK);
          if (pK.length)
            for (let aK = 0, AK = iK;; aK++) {
              let KK = pK.charCodeAt(aK),
                XK = this.match(KK, AK, this.bufferPos + this.bufferStart);
              if (aK == pK.length - 1) {
                if (XK) return this.value = XK, this;
                break
              }
              AK == iK && aK < wK.length && wK.charCodeAt(aK) == KK && AK++
            }
        }
      }
      match(KK, wK, iK) {
        let pK = null;
        for (let aK = 0; aK < this.matches.length; aK += 2) {
          let wK = this.matches[aK],
            AK = !1;
          this.query.charCodeAt(wK) == KK && (wK == this.query.length - 1 ? pK = {
            from: this.matches[aK + 1],
            to: iK
          } : (this.matches[aK]++, AK = !0)), AK || (this.matches.splice(aK, 2), aK -= 2)
        }
        return this.query.charCodeAt(0) == KK && (1 == this.query.length ? pK = {
          from: wK,
          to: iK
        } : this.matches.push(1, wK)), pK && this.test && !this.test(pK.from, pK.to, this.buffer, this.bufferStart) && (pK = null), pK
      }
    }
    "undefined" != typeof Symbol && (VK.prototype[Symbol.iterator] = function() {
      return this
    });
    const rK = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      QK = "gm" + (null == /x/.unicode ? "" : "u");
    class WK {
      constructor(KK, wK, iK) {
        let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : KK.length;
        if (this.text = KK, this.to = aK, this.curLine = "", this.done = !1, this.value = rK, /\\[sWDnr]|\n|\r|\[\^/.test(wK)) return new sK(KK, wK, iK, pK, aK);
        this.re = new RegExp(wK, QK + ((null === iK || void 0 === iK ? void 0 : iK.ignoreCase) ? "i" : "")), this.test = null === iK || void 0 === iK ? void 0 : iK.test, this.iter = KK.iter();
        let AK = KK.lineAt(pK);
        this.curLineStart = AK.from, this.matchPos = jK(KK, pK), this.getLine(this.curLineStart)
      }
      getLine(KK) {
        this.iter.next(KK), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let KK = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = KK;
          let wK = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (wK) {
            let iK = this.curLineStart + wK.index,
              pK = iK + wK[0].length;
            if (this.matchPos = jK(this.text, pK + (iK == pK ? 1 : 0)), iK == this.curLineStart + this.curLine.length && this.nextLine(), (iK < pK || iK > this.value.to) && (!this.test || this.test(iK, pK, wK))) return this.value = {
              from: iK,
              to: pK,
              match: wK
            }, this;
            KK = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), KK = 0
          }
        }
      }
    }
    const UK = new WeakMap;
    class vK {
      constructor(KK, wK) {
        this.from = KK, this.text = wK
      }
      get to() {
        return this.from + this.text.length
      }
      static get(KK, wK, iK) {
        let pK = UK.get(KK);
        if (!pK || pK.from >= iK || pK.to <= wK) {
          let pK = new vK(wK, KK.sliceString(wK, iK));
          return UK.set(KK, pK), pK
        }
        if (pK.from == wK && pK.to == iK) return pK;
        let {
          text: aK,
          from: AK
        } = pK;
        return AK > wK && (aK = KK.sliceString(wK, AK) + aK, AK = wK), pK.to < iK && (aK += KK.sliceString(pK.to, iK)), UK.set(KK, new vK(AK, aK)), new vK(wK, aK.slice(wK - AK, iK - AK))
      }
    }
    class sK {
      constructor(KK, wK, iK, pK, aK) {
        this.text = KK, this.to = aK, this.done = !1, this.value = rK, this.matchPos = jK(KK, pK), this.re = new RegExp(wK, QK + ((null === iK || void 0 === iK ? void 0 : iK.ignoreCase) ? "i" : "")), this.test = null === iK || void 0 === iK ? void 0 : iK.test, this.flat = vK.get(KK, pK, this.chunkEnd(pK + 5e3))
      }
      chunkEnd(KK) {
        return KK >= this.to ? this.to : this.text.lineAt(KK).to
      }
      next() {
        for (;;) {
          let KK = this.re.lastIndex = this.matchPos - this.flat.from,
            wK = this.re.exec(this.flat.text);
          if (wK && !wK[0] && wK.index == KK && (this.re.lastIndex = KK + 1, wK = this.re.exec(this.flat.text)), wK) {
            let KK = this.flat.from + wK.index,
              iK = KK + wK[0].length;
            if ((this.flat.to >= this.to || wK.index + wK[0].length <= this.flat.text.length - 10) && (!this.test || this.test(KK, iK, wK))) return this.value = {
              from: KK,
              to: iK,
              match: wK
            }, this.matchPos = jK(this.text, iK + (KK == iK ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = vK.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function jK(KK, wK) {
      if (wK >= KK.length) return wK;
      let iK, pK = KK.lineAt(wK);
      for (; wK < pK.to && (iK = pK.text.charCodeAt(wK - pK.from)) >= 56320 && iK < 57344;) wK++;
      return wK
    }
    "undefined" != typeof Symbol && (WK.prototype[Symbol.iterator] = sK.prototype[Symbol.iterator] = function() {
      return this
    });
    const tK = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      RK = aK.p.define({
        combine: KK => (0, aK.R)(KK, tK, {
          highlightWordAroundCursor: (KK, wK) => KK || wK,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function cK(KK) {
      let wK = [gK, qK];
      return KK && wK.push(RK.of(KK)), wK
    }
    const PK = pK.b.mark({
        class: "cm-selectionMatch"
      }),
      uK = pK.b.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function YK(KK, wK, iK, pK) {
      return (0 == iK || KK(wK.sliceDoc(iK - 1, iK)) != aK.h.Word) && (pK == wK.doc.length || KK(wK.sliceDoc(pK, pK + 1)) != aK.h.Word)
    }
    const qK = pK.k.fromClass(class {
        constructor(KK) {
          this.Yw = this.getDeco(KK)
        }
        update(KK) {
          (KK.selectionSet || KK.docChanged || KK.viewportChanged) && (this.Yw = this.getDeco(KK.view))
        }
        getDeco(KK) {
          let wK = KK.state.facet(RK),
            {
              state: iK
            } = KK,
            AK = iK.selection;
          if (AK.bv.length > 1) return pK.b.none;
          let XK, rK = AK.main,
            QK = null;
          if (rK.empty) {
            if (!wK.highlightWordAroundCursor) return pK.b.none;
            let KK = iK.wordAt(rK.head);
            if (!KK) return pK.b.none;
            QK = iK.charCategorizer(rK.head), XK = iK.sliceDoc(KK.from, KK.to)
          } else {
            let KK = rK.to - rK.from;
            if (KK < wK.minSelectionLength || KK > 200) return pK.b.none;
            if (wK.wholeWords) {
              if (XK = iK.sliceDoc(rK.from, rK.to), QK = iK.charCategorizer(rK.head), !YK(QK, iK, rK.from, rK.to) || ! function(KK, wK, iK, pK) {
                  return KK(wK.sliceDoc(iK, iK + 1)) == aK.h.Word && KK(wK.sliceDoc(pK - 1, pK)) == aK.h.Word
                }(QK, iK, rK.from, rK.to)) return pK.b.none
            } else if (XK = iK.sliceDoc(rK.from, rK.to), !XK) return pK.b.none
          }
          let WK = [];
          for (let aK of KK.lwK) {
            let KK = new VK(iK.doc, XK, aK.from, aK.to);
            for (; !KK.next().done;) {
              let {
                from: aK,
                to: AK
              } = KK.value;
              if ((!QK || YK(QK, iK, aK, AK)) && (rK.empty && aK <= rK.from && AK >= rK.to ? WK.push(uK.range(aK, AK)) : (aK >= rK.to || AK <= rK.from) && WK.push(PK.range(aK, AK)), WK.length > wK.maxMatches)) return pK.b.none
            }
          }
          return pK.b.set(WK)
        }
      }, {
        Yw: KK => KK.Yw
      }),
      gK = pK.h.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const IK = aK.p.define({
      combine: KK => (0, aK.R)(KK, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: KK => new Kw(KK),
        scrollToMatch: KK => pK.h.scrollIntoView(KK)
      })
    });
    class LK {
      constructor(KK) {
        this.search = KK.search, this.caseSensitive = !!KK.caseSensitive, this.literal = !!KK.literal, this.regexp = !!KK.regexp, this.replace = KK.replace || "", this.valid = !!this.search && (!this.regexp || function(KK) {
          try {
            return new RegExp(KK, QK), !0
          } catch (wK) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!KK.wholeWord, this.test = KK.test
      }
      unquote(KK) {
        return this.literal ? KK : KK.replace(/\\([nrt\\])/g, ((KK, wK) => "n" == wK ? "\n" : "r" == wK ? "\r" : "t" == wK ? "\t" : "\\"))
      }
      eq(KK) {
        return this.search == KK.search && this.replace == KK.replace && this.caseSensitive == KK.caseSensitive && this.regexp == KK.regexp && this.wholeWord == KK.wholeWord && this.test == KK.test
      }
      create() {
        return this.regexp ? new JK(this) : new NK(this)
      }
      getCursor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iK = arguments.length > 2 ? arguments[2] : void 0,
          pK = KK.doc ? KK : aK.m.create({
            doc: KK
          });
        return null == iK && (iK = pK.doc.length), this.regexp ? bK(this, pK, wK, iK) : hK(this, pK, wK, iK)
      }
    }
    class HK {
      constructor(KK) {
        this.spec = KK
      }
    }

    function hK(KK, wK, iK, pK) {
      let AK;
      var XK, rK;
      return KK.wholeWord && (XK = wK.doc, rK = wK.charCategorizer(wK.selection.main.head), AK = (KK, wK, iK, pK) => ((pK > KK || pK + iK.length < wK) && (pK = Math.max(0, KK - 2), iK = XK.sliceString(pK, Math.min(XK.length, wK + 2))), (rK(CK(iK, KK - pK)) != aK.h.Word || rK(DK(iK, KK - pK)) != aK.h.Word) && (rK(DK(iK, wK - pK)) != aK.h.Word || rK(CK(iK, wK - pK)) != aK.h.Word))), KK.test && (AK = function(KK, wK, iK) {
        return (pK, aK, AK, XK) => {
          if (iK && !iK(pK, aK, AK, XK)) return !1;
          let VK = pK >= XK && aK <= XK + AK.length ? AK.slice(pK - XK, aK - XK) : wK.doc.sliceString(pK, aK);
          return KK(VK, wK, pK, aK)
        }
      }(KK.test, wK, AK)), new VK(wK.doc, KK.unquoted, iK, pK, KK.caseSensitive ? void 0 : KK => KK.toLowerCase(), AK)
    }
    class NK extends HK {
      constructor(KK) {
        super(KK)
      }
      nextMatch(KK, wK, iK) {
        let pK = hK(this.spec, KK, iK, KK.doc.length).nextOverlapping();
        if (pK.done) {
          let iK = Math.min(KK.doc.length, wK + this.spec.unquoted.length);
          pK = hK(this.spec, KK, 0, iK).nextOverlapping()
        }
        return pK.done || pK.value.from == wK && pK.value.to == iK ? null : pK.value
      }
      prevMatchInRange(KK, wK, iK) {
        for (let pK = iK;;) {
          let iK = Math.max(wK, pK - 1e4 - this.spec.unquoted.length),
            aK = hK(this.spec, KK, iK, pK),
            AK = null;
          for (; !aK.nextOverlapping().done;) AK = aK.value;
          if (AK) return AK;
          if (iK == wK) return null;
          pK -= 1e4
        }
      }
      prevMatch(KK, wK, iK) {
        let pK = this.prevMatchInRange(KK, 0, wK);
        return pK || (pK = this.prevMatchInRange(KK, Math.max(0, iK - this.spec.unquoted.length), KK.doc.length)), !pK || pK.from == wK && pK.to == iK ? null : pK
      }
      getReplacement(KK) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(KK, wK) {
        let iK = hK(this.spec, KK, 0, KK.doc.length),
          pK = [];
        for (; !iK.next().done;) {
          if (pK.length >= wK) return null;
          pK.push(iK.value)
        }
        return pK
      }
      highlight(KK, wK, iK, pK) {
        let aK = hK(this.spec, KK, Math.max(0, wK - this.spec.unquoted.length), Math.min(iK + this.spec.unquoted.length, KK.doc.length));
        for (; !aK.next().done;) pK(aK.value.from, aK.value.to)
      }
    }

    function bK(KK, wK, iK, pK) {
      let AK;
      var XK;
      return KK.wholeWord && (XK = wK.charCategorizer(wK.selection.main.head), AK = (KK, wK, iK) => !iK[0].length || (XK(CK(iK.input, iK.index)) != aK.h.Word || XK(DK(iK.input, iK.index)) != aK.h.Word) && (XK(DK(iK.input, iK.index + iK[0].length)) != aK.h.Word || XK(CK(iK.input, iK.index + iK[0].length)) != aK.h.Word)), KK.test && (AK = function(KK, wK, iK) {
        return (pK, aK, AK) => (!iK || iK(pK, aK, AK)) && KK(AK[0], wK, pK, aK)
      }(KK.test, wK, AK)), new WK(wK.doc, KK.search, {
        ignoreCase: !KK.caseSensitive,
        test: AK
      }, iK, pK)
    }

    function CK(KK, wK) {
      return KK.slice((0, aK.X)(KK, wK, !1), wK)
    }

    function DK(KK, wK) {
      return KK.slice(wK, (0, aK.X)(KK, wK))
    }
    class JK extends HK {
      nextMatch(KK, wK, iK) {
        let pK = bK(this.spec, KK, iK, KK.doc.length).next();
        return pK.done && (pK = bK(this.spec, KK, 0, wK).next()), pK.done ? null : pK.value
      }
      prevMatchInRange(KK, wK, iK) {
        for (let pK = 1;; pK++) {
          let aK = Math.max(wK, iK - 1e4 * pK),
            AK = bK(this.spec, KK, aK, iK),
            XK = null;
          for (; !AK.next().done;) XK = AK.value;
          if (XK && (aK == wK || XK.from > aK + 10)) return XK;
          if (aK == wK) return null
        }
      }
      prevMatch(KK, wK, iK) {
        return this.prevMatchInRange(KK, 0, wK) || this.prevMatchInRange(KK, iK, KK.doc.length)
      }
      getReplacement(KK) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((wK, iK) => {
          if ("&" == iK) return KK.match[0];
          if ("$" == iK) return "$";
          for (let pK = iK.length; pK > 0; pK--) {
            let wK = +iK.slice(0, pK);
            if (wK > 0 && wK < KK.match.length) return KK.match[wK] + iK.slice(pK)
          }
          return wK
        }))
      }
      matchAll(KK, wK) {
        let iK = bK(this.spec, KK, 0, KK.doc.length),
          pK = [];
        for (; !iK.next().done;) {
          if (pK.length >= wK) return null;
          pK.push(iK.value)
        }
        return pK
      }
      highlight(KK, wK, iK, pK) {
        let aK = bK(this.spec, KK, Math.max(0, wK - 250), Math.min(iK + 250, KK.doc.length));
        for (; !aK.next().done;) pK(aK.value.from, aK.value.to)
      }
    }
    const MK = aK.E.define(),
      OK = aK.E.define(),
      dK = aK.H.define({
        create: KK => new fK(GK(KK).create(), null),
        update(KK, wK) {
          for (let iK of wK.effects) iK.is(MK) ? KK = new fK(iK.value.create(), KK.panel) : iK.is(OK) && (KK = new fK(KK.query, iK.value ? TK : null));
          return KK
        },
        provide: KK => pK.$.from(KK, (KK => KK.panel))
      });
    class fK {
      constructor(KK, wK) {
        this.query = KK, this.panel = wK
      }
    }
    const eK = pK.b.mark({
        class: "cm-searchMatch"
      }),
      oK = pK.b.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      FK = pK.k.fromClass(class {
        constructor(KK) {
          this.view = KK, this.Yw = this.highlight(KK.state.field(dK))
        }
        update(KK) {
          let wK = KK.state.field(dK);
          (wK != KK.startState.field(dK) || KK.docChanged || KK.selectionSet || KK.viewportChanged) && (this.Yw = this.highlight(wK))
        }
        highlight(KK) {
          let {
            query: wK,
            panel: iK
          } = KK;
          if (!iK || !wK.spec.valid) return pK.b.none;
          let {
            view: AK
          } = this, XK = new aK.x;
          for (let pK = 0, aK = AK.lwK, VK = aK.length; pK < VK; pK++) {
            let {
              from: KK,
              to: iK
            } = aK[pK];
            for (; pK < VK - 1 && iK > aK[pK + 1].from - 500;) iK = aK[++pK].to;
            wK.highlight(AK.state, KK, iK, ((KK, wK) => {
              let iK = AK.state.selection.bv.some((iK => iK.from == KK && iK.to == wK));
              XK.add(KK, wK, iK ? oK : eK)
            }))
          }
          return XK.finish()
        }
      }, {
        Yw: KK => KK.Yw
      });

    function ZK(KK) {
      return wK => {
        let iK = wK.state.field(dK, !1);
        return iK && iK.query.spec.valid ? KK(wK, iK) : lK(wK)
      }
    }
    const xK = ZK(((KK, wK) => {
        let {
          query: iK
        } = wK, {
          to: pK
        } = KK.state.selection.main, AK = iK.nextMatch(KK.state, pK, pK);
        if (!AK) return !1;
        let XK = aK.i.single(AK.from, AK.to),
          VK = KK.state.facet(IK);
        return KK.dispatch({
          selection: XK,
          effects: [aw(KK, AK), VK.scrollToMatch(XK.main, KK)],
          userEvent: "select.search"
        }), kK(KK), !0
      })),
      yK = ZK(((KK, wK) => {
        let {
          query: iK
        } = wK, {
          state: pK
        } = KK, {
          from: AK
        } = pK.selection.main, XK = iK.prevMatch(pK, AK, AK);
        if (!XK) return !1;
        let VK = aK.i.single(XK.from, XK.to),
          rK = KK.state.facet(IK);
        return KK.dispatch({
          selection: VK,
          effects: [aw(KK, XK), rK.scrollToMatch(VK.main, KK)],
          userEvent: "select.search"
        }), kK(KK), !0
      })),
      zK = ZK(((KK, wK) => {
        let {
          query: iK
        } = wK, pK = iK.matchAll(KK.state, 1e3);
        return !(!pK || !pK.length) && (KK.dispatch({
          selection: aK.i.create(pK.map((KK => aK.i.range(KK.from, KK.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      SK = ZK(((KK, wK) => {
        let {
          query: iK
        } = wK, {
          state: AK
        } = KK, {
          from: XK,
          to: VK
        } = AK.selection.main;
        if (AK.readOnly) return !1;
        let rK = iK.nextMatch(AK, XK, XK);
        if (!rK) return !1;
        let QK, WK, UK = rK,
          vK = [],
          sK = [];
        UK.from == XK && UK.to == VK && (WK = AK.toText(iK.getReplacement(UK)), vK.push({
          from: UK.from,
          to: UK.to,
          insert: WK
        }), UK = iK.nextMatch(AK, UK.from, UK.to), sK.push(pK.h.announce.of(AK.phrase("replaced match on line $", AK.doc.lineAt(XK).number) + ".")));
        let jK = KK.state.changes(vK);
        return UK && (QK = aK.i.single(UK.from, UK.to).map(jK), sK.push(aw(KK, UK)), sK.push(AK.facet(IK).scrollToMatch(QK.main, KK))), KK.dispatch({
          changes: jK,
          selection: QK,
          effects: sK,
          userEvent: "input.replace"
        }), !0
      })),
      mK = ZK(((KK, wK) => {
        let {
          query: iK
        } = wK;
        if (KK.state.readOnly) return !1;
        let aK = iK.matchAll(KK.state, 1e9).map((KK => {
          let {
            from: wK,
            to: pK
          } = KK;
          return {
            from: wK,
            to: pK,
            insert: iK.getReplacement(KK)
          }
        }));
        if (!aK.length) return !1;
        let AK = KK.state.phrase("replaced $ matches", aK.length) + ".";
        return KK.dispatch({
          changes: aK,
          effects: pK.h.announce.of(AK),
          userEvent: "input.replace.all"
        }), !0
      }));

    function TK(KK) {
      return KK.state.facet(IK).createPanel(KK)
    }

    function GK(KK, wK) {
      var iK, pK, aK, AK, XK;
      let VK = KK.selection.main,
        rK = VK.empty || VK.to > VK.from + 100 ? "" : KK.sliceDoc(VK.from, VK.to);
      if (wK && !rK) return wK;
      let QK = KK.facet(IK);
      return new LK({
        search: (null !== (iK = null === wK || void 0 === wK ? void 0 : wK.literal) && void 0 !== iK ? iK : QK.literal) ? rK : rK.replace(/\n/g, "\\n"),
        caseSensitive: null !== (pK = null === wK || void 0 === wK ? void 0 : wK.caseSensitive) && void 0 !== pK ? pK : QK.caseSensitive,
        literal: null !== (aK = null === wK || void 0 === wK ? void 0 : wK.literal) && void 0 !== aK ? aK : QK.literal,
        regexp: null !== (AK = null === wK || void 0 === wK ? void 0 : wK.regexp) && void 0 !== AK ? AK : QK.regexp,
        wholeWord: null !== (XK = null === wK || void 0 === wK ? void 0 : wK.wholeWord) && void 0 !== XK ? XK : QK.wholeWord
      })
    }

    function EK(KK) {
      let wK = (0, pK.u)(KK, TK);
      return wK && wK.dom.querySelector("[main-field]")
    }

    function kK(KK) {
      let wK = EK(KK);
      wK && wK == KK.root.activeElement && wK.select()
    }
    const lK = KK => {
        let wK = KK.state.field(dK, !1);
        if (wK && wK.panel) {
          let iK = EK(KK);
          if (iK && iK != KK.root.activeElement) {
            let pK = GK(KK.state, wK.query.spec);
            pK.valid && KK.dispatch({
              effects: MK.of(pK)
            }), iK.focus(), iK.select()
          }
        } else KK.dispatch({
          effects: [OK.of(!0), wK ? MK.of(GK(KK.state, wK.query.spec)) : aK.E.appendConfig.of(Xw)]
        });
        return !0
      },
      nK = KK => {
        let wK = KK.state.field(dK, !1);
        if (!wK || !wK.panel) return !1;
        let iK = (0, pK.u)(KK, TK);
        return iK && iK.dom.contains(KK.root.activeElement) && KK.focus(), KK.dispatch({
          effects: OK.of(!1)
        }), !0
      },
      BK = [{
        key: "Mod-f",
        run: lK,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: xK,
        shift: yK,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: xK,
        shift: yK,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: nK,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: KK => {
          let {
            state: wK,
            dispatch: iK
          } = KK, pK = wK.selection;
          if (pK.bv.length > 1 || pK.main.empty) return !1;
          let {
            from: AK,
            to: XK
          } = pK.main, rK = [], QK = 0;
          for (let WK = new VK(wK.doc, wK.sliceDoc(AK, XK)); !WK.next().done;) {
            if (rK.length > 1e3) return !1;
            WK.value.from == AK && (QK = rK.length), rK.push(aK.i.range(WK.value.from, WK.value.to))
          }
          return iK(wK.update({
            selection: aK.i.create(rK, QK),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: KK => {
          let {
            state: wK
          } = KK, iK = String(wK.doc.lineAt(KK.state.selection.main.head).number), {
            close: AK,
            result: XK
          } = (0, pK.Z)(KK, {
            label: wK.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: iK
            },
            focus: !0,
            submitLabel: wK.phrase("go")
          });
          return XK.then((iK => {
            let XK = iK && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(iK.elements.line.value);
            if (!XK) return void KK.dispatch({
              effects: AK
            });
            let VK = wK.doc.lineAt(wK.selection.main.head),
              [, rK, QK, WK, UK] = XK,
              vK = WK ? +WK.slice(1) : 0,
              sK = QK ? +QK : VK.number;
            if (QK && UK) {
              let KK = sK / 100;
              rK && (KK = KK * ("-" == rK ? -1 : 1) + VK.number / wK.doc.lines), sK = Math.round(wK.doc.lines * KK)
            } else QK && rK && (sK = sK * ("-" == rK ? -1 : 1) + VK.number);
            let jK = wK.doc.line(Math.max(1, Math.min(wK.doc.lines, sK))),
              tK = aK.i.cursor(jK.from + Math.max(0, Math.min(vK, jK.length)));
            KK.dispatch({
              effects: [AK, pK.h.scrollIntoView(tK.from, {
                y: "center"
              })],
              selection: tK
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: KK => {
          let {
            state: wK,
            dispatch: iK
          } = KK, {
            bv: AK
          } = wK.selection;
          if (AK.some((KK => KK.from === KK.to))) return (KK => {
            let {
              state: wK,
              dispatch: iK
            } = KK, {
              selection: pK
            } = wK, AK = aK.i.create(pK.bv.map((KK => wK.wordAt(KK.head) || aK.i.cursor(KK.head))), pK.mainIndex);
            return !AK.eq(pK) && (iK(wK.update({
              selection: AK
            })), !0)
          })({
            state: wK,
            dispatch: iK
          });
          let XK = wK.sliceDoc(AK[0].from, AK[0].to);
          if (wK.selection.bv.some((KK => wK.sliceDoc(KK.from, KK.to) != XK))) return !1;
          let rK = function(KK, wK) {
            let {
              main: iK,
              bv: pK
            } = KK.selection, aK = KK.wordAt(iK.head), AK = aK && aK.from == iK.from && aK.to == iK.to;
            for (let XK = !1, rK = new VK(KK.doc, wK, pK[pK.length - 1].to);;) {
              if (rK.next(), !rK.done) {
                if (XK && pK.some((KK => KK.from == rK.value.from))) continue;
                if (AK) {
                  let wK = KK.wordAt(rK.value.from);
                  if (!wK || wK.from != rK.value.from || wK.to != rK.value.to) continue
                }
                return rK.value
              }
              if (XK) return null;
              rK = new VK(KK.doc, wK, 0, Math.max(0, pK[pK.length - 1].from - 1)), XK = !0
            }
          }(wK, XK);
          return !!rK && (iK(wK.update({
            selection: wK.selection.addRange(aK.i.range(rK.from, rK.to), !1),
            effects: pK.h.scrollIntoView(rK.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class Kw {
      constructor(KK) {
        this.view = KK;
        let wK = this.query = KK.state.field(dK).query.spec;

        function iK(KK, wK, iK) {
          return (0, AK.e)("button", {
            class: "cm-button",
            name: KK,
            onclick: wK,
            type: "button"
          }, iK)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, AK.e)("input", {
          value: wK.search,
          placeholder: ww(KK, "Find"),
          "aria-label": ww(KK, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, AK.e)("input", {
          value: wK.replace,
          placeholder: ww(KK, "Replace"),
          "aria-label": ww(KK, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, AK.e)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: wK.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, AK.e)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: wK.regexp,
          onchange: this.commit
        }), this.wordField = (0, AK.e)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: wK.wholeWord,
          onchange: this.commit
        }), this.dom = (0, AK.e)("div", {
          onkeydown: KK => this.keydown(KK),
          class: "cm-search"
        }, [this.searchField, iK("next", (() => xK(KK)), [ww(KK, "next")]), iK("prev", (() => yK(KK)), [ww(KK, "previous")]), iK("select", (() => zK(KK)), [ww(KK, "all")]), (0, AK.e)("label", null, [this.caseField, ww(KK, "match case")]), (0, AK.e)("label", null, [this.reField, ww(KK, "regexp")]), (0, AK.e)("label", null, [this.wordField, ww(KK, "by word")]), ...KK.state.readOnly ? [] : [(0, AK.e)("br"), this.replaceField, iK("replace", (() => SK(KK)), [ww(KK, "replace")]), iK("replaceAll", (() => mK(KK)), [ww(KK, "replace all")])], (0, AK.e)("button", {
          name: "close",
          onclick: () => nK(KK),
          "aria-label": ww(KK, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let KK = new LK({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        KK.eq(this.query) || (this.query = KK, this.view.dispatch({
          effects: MK.of(KK)
        }))
      }
      keydown(KK) {
        (0, pK.W)(this.view, KK, "search-panel") ? KK.preventDefault(): 13 == KK.keyCode && KK.target == this.searchField ? (KK.preventDefault(), (KK.shiftKey ? yK : xK)(this.view)) : 13 == KK.keyCode && KK.target == this.replaceField && (KK.preventDefault(), SK(this.view))
      }
      update(KK) {
        for (let wK of KK.transactions)
          for (let KK of wK.effects) KK.is(MK) && !KK.value.eq(this.query) && this.setQuery(KK.value)
      }
      setQuery(KK) {
        this.query = KK, this.searchField.value = KK.search, this.replaceField.value = KK.replace, this.caseField.checked = KK.caseSensitive, this.reField.checked = KK.regexp, this.wordField.checked = KK.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(IK).top
      }
    }

    function ww(KK, wK) {
      return KK.state.phrase(wK)
    }
    const iw = 30,
      pw = /[\s\.,:;?!]/;

    function aw(KK, wK) {
      let {
        from: iK,
        to: aK
      } = wK, AK = KK.state.doc.lineAt(iK), XK = KK.state.doc.lineAt(aK).to, VK = Math.max(AK.from, iK - iw), rK = Math.min(XK, aK + iw), QK = KK.state.sliceDoc(VK, rK);
      if (VK != AK.from)
        for (let pK = 0; pK < iw; pK++)
          if (!pw.test(QK[pK + 1]) && pw.test(QK[pK])) {
            QK = QK.slice(pK);
            break
          } if (rK != XK)
        for (let pK = QK.length - 1; pK > QK.length - iw; pK--)
          if (!pw.test(QK[pK - 1]) && pw.test(QK[pK])) {
            QK = QK.slice(0, pK);
            break
          } return pK.h.announce.of(`${KK.state.phrase("current match")}. ${QK} ${KK.state.phrase("on line")} ${AK.number}.`)
    }
    const Aw = pK.h.baseTheme({
        ".cm-panel.cm-search": {
          padding: "2px 6px 4px",
          position: "relative",
          "& [name=close]": {
            position: "absolute",
            top: "0",
            right: "4px",
            backgroundColor: "inherit",
            border: "none",
            font: "inherit",
            padding: 0,
            margin: 0
          },
          "& input, & button, & label": {
            margin: ".2em .6em .2em 0"
          },
          "& input[type=checkbox]": {
            marginRight: ".2em"
          },
          "& label": {
            fontSize: "80%",
            whiteSpace: "pre"
          }
        },
        "&light .cm-searchMatch": {
          backgroundColor: "#ffff0054"
        },
        "&dark .cm-searchMatch": {
          backgroundColor: "#00ffff8a"
        },
        "&light .cm-searchMatch-selected": {
          backgroundColor: "#ff6a0054"
        },
        "&dark .cm-searchMatch-selected": {
          backgroundColor: "#ff00ff8a"
        }
      }),
      Xw = [dK, aK.w.low(FK), Aw]
  },
  55282: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => JK,
      e: () => Qw,
      h: () => Ca,
      j: () => QX,
      k: () => lw,
      m: () => CK,
      o: () => MA,
      p: () => KA,
      t: () => QA,
      u: () => KX,
      w: () => lA,
      y: () => jX,
      B: () => qA,
      A: () => OX,
      D: () => cA,
      G: () => kA,
      H: () => oa,
      K: () => CX,
      M: () => Tw,
      P: () => HA,
      S: () => CA,
      W: () => xa,
      Z: () => AX,
      $: () => aX,
      bb: () => zA
    });
    for (var pK = iK(55280), aK = iK(55285), AK = {
        8: "Backspace",
        9: "Tab",
        10: "Enter",
        12: "NumLock",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        44: "PrintScreen",
        45: "Insert",
        46: "Delete",
        59: ";",
        61: "=",
        91: "Meta",
        92: "Meta",
        106: "*",
        107: "+",
        108: ",",
        109: "-",
        110: ".",
        111: "/",
        144: "NumLock",
        145: "ScrollLock",
        160: "Shift",
        161: "Shift",
        162: "Control",
        163: "Control",
        164: "Alt",
        165: "Alt",
        173: "-",
        186: ";",
        187: "=",
        188: ",",
        189: "-",
        190: ".",
        191: "/",
        192: "`",
        219: "[",
        220: "\\",
        221: "]",
        222: "'"
      }, XK = {
        48: ")",
        49: "!",
        50: "@",
        51: "#",
        52: "$",
        53: "%",
        54: "^",
        55: "&",
        56: "*",
        57: "(",
        59: ":",
        61: "+",
        173: "_",
        186: ":",
        187: "+",
        188: "<",
        189: "_",
        190: ">",
        191: "?",
        192: "~",
        219: "{",
        220: "|",
        221: "}",
        222: '"'
      }, VK = "undefined" != typeof navigator && /Mac/.test(navigator.platform), rK = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), QK = 0; QK < 10; QK++) AK[48 + QK] = AK[96 + QK] = String(QK);
    for (QK = 1; QK <= 24; QK++) AK[QK + 111] = "F" + QK;
    for (QK = 65; QK <= 90; QK++) AK[QK] = String.fromCharCode(QK + 32), XK[QK] = String.fromCharCode(QK);
    for (var WK in AK) XK.hasOwnProperty(WK) || (XK[WK] = AK[WK]);
    var UK = iK(55294);
    let vK = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      sK = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const jK = /Edge\/(\d+)/.exec(vK.userAgent),
      tK = /MSIE \d/.test(vK.userAgent),
      RK = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(vK.userAgent),
      cK = !!(tK || RK || jK),
      PK = !cK && /gecko\/(\d+)/i.test(vK.userAgent),
      uK = !cK && /Chrome\/(\d+)/.exec(vK.userAgent),
      YK = "webkitFontSmoothing" in sK.documentElement.style,
      qK = !cK && /Apple Computer/.test(vK.vendor),
      gK = qK && (/Mobile\/\w+/.test(vK.userAgent) || vK.maxTouchPoints > 2);
    var IK = {
      mac: gK || /Mac/.test(vK.platform),
      windows: /Win/.test(vK.platform),
      linux: /Linux|X11/.test(vK.platform),
      ie: cK,
      ie_version: tK ? sK.documentMode || 6 : RK ? +RK[1] : jK ? +jK[1] : 0,
      gecko: PK,
      gecko_version: PK ? +(/Firefox\/(\d+)/.exec(vK.userAgent) || [0, 0])[1] : 0,
      chrome: !!uK,
      chrome_version: uK ? +uK[1] : 0,
      ios: gK,
      android: /Android\b/.test(vK.userAgent),
      webkit: YK,
      webkit_version: YK ? +(/\bAppleWebKit\/(\d+)/.exec(vK.userAgent) || [0, 0])[1] : 0,
      safari: qK,
      safari_version: qK ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(vK.userAgent) || [0, 0])[1] : 0,
      tabSize: null != sK.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function LK(KK, wK) {
      for (let iK in KK) "class" == iK && wK.class ? wK.class += " " + KK.class : "style" == iK && wK.style ? wK.style += ";" + KK.style : wK[iK] = KK[iK];
      return wK
    }
    const HK = Object.create(null);

    function hK(KK, wK, iK) {
      if (KK == wK) return !0;
      KK || (KK = HK), wK || (wK = HK);
      let pK = Object.keys(KK),
        aK = Object.keys(wK);
      if (pK.length - (iK && pK.indexOf(iK) > -1 ? 1 : 0) != aK.length - (iK && aK.indexOf(iK) > -1 ? 1 : 0)) return !1;
      for (let AK of pK)
        if (AK != iK && (-1 == aK.indexOf(AK) || KK[AK] !== wK[AK])) return !1;
      return !0
    }

    function NK(KK, wK, iK) {
      let pK = !1;
      if (wK)
        for (let aK in wK) iK && aK in iK || (pK = !0, "style" == aK ? KK.style.cssText = "" : KK.removeAttribute(aK));
      if (iK)
        for (let aK in iK) wK && wK[aK] == iK[aK] || (pK = !0, "style" == aK ? KK.style.cssText = iK[aK] : KK.setAttribute(aK, iK[aK]));
      return pK
    }

    function bK(KK) {
      let wK = Object.create(null);
      for (let iK = 0; iK < KK.attributes.length; iK++) {
        let pK = KK.attributes[iK];
        wK[pK.name] = pK.value
      }
      return wK
    }
    class CK {
      eq(KK) {
        return !1
      }
      updateDOM(KK, wK, iK) {
        return !1
      }
      compare(KK) {
        return this == KK || this.constructor == KK.constructor && this.eq(KK)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(KK) {
        return !0
      }
      coordsAt(KK, wK, iK) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(KK) {}
    }
    var DK = function(KK) {
      return KK[KK.Text = 0] = "Text", KK[KK.WidgetBefore = 1] = "WidgetBefore", KK[KK.WidgetAfter = 2] = "WidgetAfter", KK[KK.WidgetRange = 3] = "WidgetRange", KK
    }(DK || (DK = {}));
    class JK extends pK.C {
      constructor(KK, wK, iK, pK) {
        super(), this.startSide = KK, this.endSide = wK, this.widget = iK, this.spec = pK
      }
      get heightRelevant() {
        return !1
      }
      static mark(KK) {
        return new MK(KK)
      }
      static widget(KK) {
        let wK = Math.max(-1e4, Math.min(1e4, KK.side || 0)),
          iK = !!KK.block;
        return wK += iK && !KK.inlineOrder ? wK > 0 ? 3e8 : -4e8 : wK > 0 ? 1e8 : -1e8, new dK(KK, wK, wK, iK, KK.widget || null, !1)
      }
      static replace(KK) {
        let wK, iK, pK = !!KK.block;
        if (KK.isBlockGap) wK = -5e8, iK = 4e8;
        else {
          let {
            start: aK,
            end: AK
          } = fK(KK, pK);
          wK = (aK ? pK ? -3e8 : -1 : 5e8) - 1, iK = 1 + (AK ? pK ? 2e8 : 1 : -6e8)
        }
        return new dK(KK, wK, iK, pK, KK.widget || null, !0)
      }
      static line(KK) {
        return new OK(KK)
      }
      static set(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return pK.B.of(KK, wK)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    JK.none = pK.B.empty;
    class MK extends JK {
      constructor(KK) {
        let {
          start: wK,
          end: iK
        } = fK(KK);
        super(wK ? -1 : 5e8, iK ? 1 : -6e8, null, KK), this.tagName = KK.tagName || "span", this.attrs = KK.class && KK.attributes ? LK(KK.attributes, {
          class: KK.class
        }) : KK.class ? {
          class: KK.class
        } : KK.attributes || HK
      }
      eq(KK) {
        return this == KK || KK instanceof MK && this.tagName == KK.tagName && hK(this.attrs, KK.attrs)
      }
      range(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KK;
        if (KK >= wK) throw new RangeError("Mark decorations may not be empty");
        return super.range(KK, wK)
      }
    }
    MK.prototype.point = !1;
    class OK extends JK {
      constructor(KK) {
        super(-2e8, -2e8, null, KK)
      }
      eq(KK) {
        return KK instanceof OK && this.spec.class == KK.spec.class && hK(this.spec.attributes, KK.spec.attributes)
      }
      range(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KK;
        if (wK != KK) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(KK, wK)
      }
    }
    OK.prototype.mapMode = pK.t.TrackBefore, OK.prototype.point = !0;
    class dK extends JK {
      constructor(KK, wK, iK, aK, AK, XK) {
        super(wK, iK, AK, KK), this.block = aK, this.isReplace = XK, this.mapMode = aK ? wK <= 0 ? pK.t.TrackBefore : pK.t.TrackAfter : pK.t.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? DK.WidgetRange : this.startSide <= 0 ? DK.WidgetBefore : DK.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(KK) {
        return KK instanceof dK && (wK = this.widget, iK = KK.widget, wK == iK || !!(wK && iK && wK.compare(iK))) && this.block == KK.block && this.startSide == KK.startSide && this.endSide == KK.endSide;
        var wK, iK
      }
      range(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KK;
        if (this.isReplace && (KK > wK || KK == wK && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && wK != KK) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(KK, wK)
      }
    }

    function fK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: iK,
          inclusiveEnd: pK
        } = KK;
      return null == iK && (iK = KK.inclusive), null == pK && (pK = KK.inclusive), {
        start: null !== iK && void 0 !== iK ? iK : wK,
        end: null !== pK && void 0 !== pK ? pK : wK
      }
    }

    function eK(KK, wK, iK) {
      let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        aK = iK.length - 1;
      aK >= 0 && iK[aK] + pK >= KK ? iK[aK] = Math.max(iK[aK], wK) : iK.push(KK, wK)
    }
    dK.prototype.point = !0;
    class oK extends pK.C {
      constructor(KK, wK) {
        super(), this.tagName = KK, this.attributes = wK
      }
      eq(KK) {
        return KK == this || KK instanceof oK && this.tagName == KK.tagName && hK(this.attributes, KK.attributes)
      }
      static create(KK) {
        return new oK(KK.tagName, KK.attributes || HK)
      }
      static set(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return pK.B.of(KK, wK)
      }
    }

    function FK(KK) {
      let wK;
      return wK = 11 == KK.nodeType ? KK.getSelection ? KK : KK.ownerDocument : KK, wK.getSelection()
    }

    function ZK(KK, wK) {
      return !!wK && (KK == wK || KK.contains(1 != wK.nodeType ? wK.parentNode : wK))
    }

    function xK(KK, wK) {
      if (!wK.anchorNode) return !1;
      try {
        return ZK(KK, wK.anchorNode)
      } catch (iK) {
        return !1
      }
    }

    function yK(KK) {
      return 3 == KK.nodeType ? pw(KK, 0, KK.nodeValue.length).getClientRects() : 1 == KK.nodeType ? KK.getClientRects() : []
    }

    function zK(KK, wK, iK, pK) {
      return !!iK && (TK(KK, wK, iK, pK, -1) || TK(KK, wK, iK, pK, 1))
    }

    function SK(KK) {
      for (var wK = 0;; wK++)
        if (!(KK = KK.previousSibling)) return wK
    }

    function mK(KK) {
      return 1 == KK.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(KK.nodeName)
    }

    function TK(KK, wK, iK, pK, aK) {
      for (;;) {
        if (KK == iK && wK == pK) return !0;
        if (wK == (aK < 0 ? 0 : GK(KK))) {
          if ("DIV" == KK.nodeName) return !1;
          let iK = KK.parentNode;
          if (!iK || 1 != iK.nodeType) return !1;
          wK = SK(KK) + (aK < 0 ? 0 : 1), KK = iK
        } else {
          if (1 != KK.nodeType) return !1;
          if (1 == (KK = KK.childNodes[wK + (aK < 0 ? -1 : 0)]).nodeType && "false" == KK.contentEditable) return !1;
          wK = aK < 0 ? GK(KK) : 0
        }
      }
    }

    function GK(KK) {
      return 3 == KK.nodeType ? KK.nodeValue.length : KK.childNodes.length
    }

    function EK(KK, wK) {
      let iK = wK ? KK.left : KK.right;
      return {
        left: iK,
        right: iK,
        top: KK.top,
        bottom: KK.bottom
      }
    }

    function kK(KK) {
      let wK = KK.visualViewport;
      return wK ? {
        left: 0,
        right: wK.width,
        top: 0,
        bottom: wK.height
      } : {
        left: 0,
        right: KK.innerWidth,
        top: 0,
        bottom: KK.innerHeight
      }
    }

    function lK(KK, wK) {
      let iK = wK.width / KK.offsetWidth,
        pK = wK.height / KK.offsetHeight;
      return (iK > .995 && iK < 1.005 || !isFinite(iK) || Math.abs(wK.width - KK.offsetWidth) < 1) && (iK = 1), (pK > .995 && pK < 1.005 || !isFinite(pK) || Math.abs(wK.height - KK.offsetHeight) < 1) && (pK = 1), {
        scaleX: iK,
        scaleY: pK
      }
    }

    function nK(KK) {
      let wK = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        iK = KK.ownerDocument,
        pK = null,
        aK = null;
      for (let AK = KK.parentNode; AK && (AK != iK.body && (wK && !pK || !aK));)
        if (1 == AK.nodeType) !aK && AK.scrollHeight > AK.clientHeight && (aK = AK), wK && !pK && AK.scrollWidth > AK.clientWidth && (pK = AK), AK = AK.assignedSlot || AK.parentNode;
        else {
          if (11 != AK.nodeType) break;
          AK = AK.host
        } return {
        x: pK,
        y: aK
      }
    }
    oK.prototype.startSide = oK.prototype.endSide = -1;
    class BK {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(KK) {
        return this.anchorNode == KK.anchorNode && this.anchorOffset == KK.anchorOffset && this.focusNode == KK.focusNode && this.focusOffset == KK.focusOffset
      }
      setRange(KK) {
        let {
          anchorNode: wK,
          focusNode: iK
        } = KK;
        this.set(wK, Math.min(KK.anchorOffset, wK ? GK(wK) : 0), iK, Math.min(KK.focusOffset, iK ? GK(iK) : 0))
      }
      set(KK, wK, iK, pK) {
        this.anchorNode = KK, this.anchorOffset = wK, this.focusNode = iK, this.focusOffset = pK
      }
    }
    let Kw, ww = null;

    function iw(KK) {
      if (KK.setActive) return KK.setActive();
      if (ww) return KK.focus(ww);
      let wK = [];
      for (let iK = KK; iK && (wK.push(iK, iK.scrollTop, iK.scrollLeft), iK != iK.ownerDocument); iK = iK.parentNode);
      if (KK.focus(null == ww ? {
          get preventScroll() {
            return ww = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !ww) {
        ww = !1;
        for (let KK = 0; KK < wK.length;) {
          let iK = wK[KK++],
            pK = wK[KK++],
            aK = wK[KK++];
          iK.scrollTop != pK && (iK.scrollTop = pK), iK.scrollLeft != aK && (iK.scrollLeft = aK)
        }
      }
    }

    function pw(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wK,
        pK = Kw || (Kw = document.createRange());
      return pK.setEnd(KK, iK), pK.setStart(KK, wK), pK
    }

    function aw(KK, wK, iK, pK) {
      let aK = {
        key: wK,
        code: wK,
        keyCode: iK,
        which: iK,
        cancelable: !0
      };
      pK && ({
        altKey: aK.altKey,
        ctrlKey: aK.ctrlKey,
        shiftKey: aK.shiftKey,
        metaKey: aK.metaKey
      } = pK);
      let AK = new KeyboardEvent("keydown", aK);
      AK.synthetic = !0, KK.dispatchEvent(AK);
      let XK = new KeyboardEvent("keyup", aK);
      return XK.synthetic = !0, KK.dispatchEvent(XK), AK.defaultPrevented || XK.defaultPrevented
    }

    function Aw(KK) {
      return KK instanceof Window ? KK.pageYOffset > Math.max(0, KK.document.documentElement.scrollHeight - KK.innerHeight - 4) : KK.scrollTop > Math.max(1, KK.scrollHeight - KK.clientHeight - 4)
    }

    function Xw(KK, wK) {
      for (let iK = KK, pK = wK;;) {
        if (3 == iK.nodeType && pK > 0) return {
          node: iK,
          offset: pK
        };
        if (1 == iK.nodeType && pK > 0) {
          if ("false" == iK.contentEditable) return null;
          iK = iK.childNodes[pK - 1], pK = GK(iK)
        } else {
          if (!iK.parentNode || mK(iK)) return null;
          pK = SK(iK), iK = iK.parentNode
        }
      }
    }

    function Vw(KK, wK) {
      for (let iK = KK, pK = wK;;) {
        if (3 == iK.nodeType && pK < iK.nodeValue.length) return {
          node: iK,
          offset: pK
        };
        if (1 == iK.nodeType && pK < iK.childNodes.length) {
          if ("false" == iK.contentEditable) return null;
          iK = iK.childNodes[pK], pK = 0
        } else {
          if (!iK.parentNode || mK(iK)) return null;
          pK = SK(iK) + 1, iK = iK.parentNode
        }
      }
    }
    IK.safari && IK.safari_version >= 26 && (ww = !1);
    class rw {
      constructor(KK, wK) {
        let iK = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = KK, this.offset = wK, this.precise = iK
      }
      static before(KK, wK) {
        return new rw(KK.parentNode, SK(KK), wK)
      }
      static after(KK, wK) {
        return new rw(KK.parentNode, SK(KK) + 1, wK)
      }
    }
    var Qw = function(KK) {
      return KK[KK.LTR = 0] = "LTR", KK[KK.RTL = 1] = "RTL", KK
    }(Qw || (Qw = {}));
    const Ww = Qw.LTR,
      Uw = Qw.RTL;

    function vw(KK) {
      let wK = [];
      for (let iK = 0; iK < KK.length; iK++) wK.push(1 << +KK[iK]);
      return wK
    }
    const sw = vw("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      jw = vw("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      tw = Object.create(null),
      Rw = [];
    for (let dX of ["()", "[]", "{}"]) {
      let KK = dX.charCodeAt(0),
        wK = dX.charCodeAt(1);
      tw[KK] = wK, tw[wK] = -KK
    }

    function Pw(KK) {
      return KK <= 247 ? sw[KK] : 1424 <= KK && KK <= 1524 ? 2 : 1536 <= KK && KK <= 1785 ? jw[KK - 1536] : 1774 <= KK && KK <= 2220 ? 4 : 8192 <= KK && KK <= 8204 ? 256 : 64336 <= KK && KK <= 65023 ? 4 : 1
    }
    const uw = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class Yw {
      get dir() {
        return this.level % 2 ? Uw : Ww
      }
      constructor(KK, wK, iK) {
        this.from = KK, this.to = wK, this.level = iK
      }
      side(KK, wK) {
        return this.dir == wK == KK ? this.to : this.from
      }
      forward(KK, wK) {
        return KK == (this.dir == wK)
      }
      static find(KK, wK, iK, pK) {
        let aK = -1;
        for (let AK = 0; AK < KK.length; AK++) {
          let XK = KK[AK];
          if (XK.from <= wK && XK.to >= wK) {
            if (XK.level == iK) return AK;
            (aK < 0 || (0 != pK ? pK < 0 ? XK.from < wK : XK.to > wK : KK[aK].level > XK.level)) && (aK = AK)
          }
        }
        if (aK < 0) throw new RangeError("Index out of range");
        return aK
      }
    }

    function qw(KK, wK) {
      if (KK.length != wK.length) return !1;
      for (let iK = 0; iK < KK.length; iK++) {
        let pK = KK[iK],
          aK = wK[iK];
        if (pK.from != aK.from || pK.to != aK.to || pK.direction != aK.direction || !qw(pK.inner, aK.inner)) return !1
      }
      return !0
    }
    const gw = [];

    function Iw(KK, wK, iK, pK, aK, AK, XK) {
      let VK = pK % 2 ? 2 : 1;
      if (pK % 2 == aK % 2)
        for (let rK = wK, QK = 0; rK < iK;) {
          let wK = !0,
            WK = !1;
          if (QK == AK.length || rK < AK[QK].from) {
            let KK = gw[rK];
            KK != VK && (wK = !1, WK = 16 == KK)
          }
          let UK = wK || 1 != VK ? null : [],
            vK = wK ? pK : pK + 1,
            sK = rK;
          KK: for (;;)
            if (QK < AK.length && sK == AK[QK].from) {
              if (WK) break KK;
              let jK = AK[QK];
              if (!wK)
                for (let KK = jK.to, wK = QK + 1;;) {
                  if (KK == iK) break KK;
                  if (!(wK < AK.length && AK[wK].from == KK)) {
                    if (gw[KK] == VK) break KK;
                    break
                  }
                  KK = AK[wK++].to
                }
              if (QK++, UK) UK.push(jK);
              else {
                jK.from > rK && XK.push(new Yw(rK, jK.from, vK)), Lw(KK, jK.direction == Ww != !(vK % 2) ? pK + 1 : pK, aK, jK.inner, jK.from, jK.to, XK), rK = jK.to
              }
              sK = jK.to
            } else {
              if (sK == iK || (wK ? gw[sK] != VK : gw[sK] == VK)) break;
              sK++
            } UK ? Iw(KK, rK, sK, pK + 1, aK, UK, XK) : rK < sK && XK.push(new Yw(rK, sK, vK)), rK = sK
        } else
          for (let rK = iK, QK = AK.length; rK > wK;) {
            let iK = !0,
              WK = !1;
            if (!QK || rK > AK[QK - 1].to) {
              let KK = gw[rK - 1];
              KK != VK && (iK = !1, WK = 16 == KK)
            }
            let UK = iK || 1 != VK ? null : [],
              vK = iK ? pK : pK + 1,
              sK = rK;
            KK: for (;;)
              if (QK && sK == AK[QK - 1].to) {
                if (WK) break KK;
                let jK = AK[--QK];
                if (!iK)
                  for (let KK = jK.from, iK = QK;;) {
                    if (KK == wK) break KK;
                    if (!iK || AK[iK - 1].to != KK) {
                      if (gw[KK - 1] == VK) break KK;
                      break
                    }
                    KK = AK[--iK].from
                  }
                if (UK) UK.push(jK);
                else {
                  jK.to < rK && XK.push(new Yw(jK.to, rK, vK)), Lw(KK, jK.direction == Ww != !(vK % 2) ? pK + 1 : pK, aK, jK.inner, jK.from, jK.to, XK), rK = jK.from
                }
                sK = jK.from
              } else {
                if (sK == wK || (iK ? gw[sK - 1] != VK : gw[sK - 1] == VK)) break;
                sK--
              } UK ? Iw(KK, sK, rK, pK + 1, aK, UK, XK) : sK < rK && XK.push(new Yw(sK, rK, vK)), rK = sK
          }
    }

    function Lw(KK, wK, iK, pK, aK, AK, XK) {
      let VK = wK % 2 ? 2 : 1;
      ! function(KK, wK, iK, pK, aK) {
        for (let AK = 0; AK <= pK.length; AK++) {
          let XK = AK ? pK[AK - 1].to : wK,
            VK = AK < pK.length ? pK[AK].from : iK,
            rK = AK ? 256 : aK;
          for (let wK = XK, iK = rK, pK = rK; wK < VK; wK++) {
            let aK = Pw(KK.charCodeAt(wK));
            512 == aK ? aK = iK : 8 == aK && 4 == pK && (aK = 16), gw[wK] = 4 == aK ? 2 : aK, 7 & aK && (pK = aK), iK = aK
          }
          for (let KK = XK, wK = rK, pK = rK; KK < VK; KK++) {
            let aK = gw[KK];
            if (128 == aK) KK < VK - 1 && wK == gw[KK + 1] && 24 & wK ? aK = gw[KK] = wK : gw[KK] = 256;
            else if (64 == aK) {
              let aK = KK + 1;
              for (; aK < VK && 64 == gw[aK];) aK++;
              let AK = KK && 8 == wK || aK < iK && 8 == gw[aK] ? 1 == pK ? 1 : 8 : 256;
              for (let wK = KK; wK < aK; wK++) gw[wK] = AK;
              KK = aK - 1
            } else 8 == aK && 1 == pK && (gw[KK] = 1);
            wK = aK, 7 & aK && (pK = aK)
          }
        }
      }(KK, aK, AK, pK, VK),
      function(KK, wK, iK, pK, aK) {
        let AK = 1 == aK ? 2 : 1;
        for (let XK = 0, VK = 0, rK = 0; XK <= pK.length; XK++) {
          let QK = XK ? pK[XK - 1].to : wK,
            WK = XK < pK.length ? pK[XK].from : iK;
          for (let wK, iK, pK, XK = QK; XK < WK; XK++)
            if (iK = tw[wK = KK.charCodeAt(XK)])
              if (iK < 0) {
                for (let KK = VK - 3; KK >= 0; KK -= 3)
                  if (Rw[KK + 1] == -iK) {
                    let wK = Rw[KK + 2],
                      iK = 2 & wK ? aK : 4 & wK ? 1 & wK ? AK : aK : 0;
                    iK && (gw[XK] = gw[Rw[KK]] = iK), VK = KK;
                    break
                  }
              } else {
                if (189 == Rw.length) break;
                Rw[VK++] = XK, Rw[VK++] = wK, Rw[VK++] = rK
              }
          else if (2 == (pK = gw[XK]) || 1 == pK) {
            let KK = pK == aK;
            rK = KK ? 0 : 1;
            for (let wK = VK - 3; wK >= 0; wK -= 3) {
              let iK = Rw[wK + 2];
              if (2 & iK) break;
              if (KK) Rw[wK + 2] |= 2;
              else {
                if (4 & iK) break;
                Rw[wK + 2] |= 4
              }
            }
          }
        }
      }(KK, aK, AK, pK, VK),
      function(KK, wK, iK, pK) {
        for (let aK = 0, AK = pK; aK <= iK.length; aK++) {
          let XK = aK ? iK[aK - 1].to : KK,
            VK = aK < iK.length ? iK[aK].from : wK;
          for (let rK = XK; rK < VK;) {
            let XK = gw[rK];
            if (256 == XK) {
              let XK = rK + 1;
              for (;;)
                if (XK == VK) {
                  if (aK == iK.length) break;
                  XK = iK[aK++].to, VK = aK < iK.length ? iK[aK].from : wK
                } else {
                  if (256 != gw[XK]) break;
                  XK++
                } let QK = 1 == AK,
                WK = QK == (1 == (XK < wK ? gw[XK] : pK)) ? QK ? 1 : 2 : pK;
              for (let wK = XK, pK = aK, AK = pK ? iK[pK - 1].to : KK; wK > rK;) wK == AK && (wK = iK[--pK].from, AK = pK ? iK[pK - 1].to : KK), gw[--wK] = WK;
              rK = XK
            } else AK = XK, rK++
          }
        }
      }(aK, AK, pK, VK), Iw(KK, aK, AK, wK, iK, pK, XK)
    }

    function Hw(KK, wK, iK) {
      if (!KK) return [new Yw(0, 0, wK == Uw ? 1 : 0)];
      if (wK == Ww && !iK.length && !uw.test(KK)) return hw(KK.length);
      if (iK.length)
        for (; KK.length > gw.length;) gw[gw.length] = 256;
      let pK = [],
        aK = wK == Ww ? 0 : 1;
      return Lw(KK, aK, aK, iK, 0, KK.length, pK), pK
    }

    function hw(KK) {
      return [new Yw(0, KK, 0)]
    }
    let Nw = "";

    function bw(KK, wK, iK, aK, AK) {
      var XK;
      let VK = aK.head - KK.from,
        rK = Yw.find(wK, VK, null !== (XK = aK.bidiLevel) && void 0 !== XK ? XK : -1, aK.assoc),
        QK = wK[rK],
        WK = QK.side(AK, iK);
      if (VK == WK) {
        let KK = rK += AK ? 1 : -1;
        if (KK < 0 || KK >= wK.length) return null;
        QK = wK[rK = KK], VK = QK.side(!AK, iK), WK = QK.side(AK, iK)
      }
      let UK = (0, pK.X)(KK.text, VK, QK.forward(AK, iK));
      (UK < QK.from || UK > QK.to) && (UK = WK), Nw = KK.text.slice(Math.min(VK, UK), Math.max(VK, UK));
      let vK = rK == (AK ? wK.length - 1 : 0) ? null : wK[rK + (AK ? 1 : -1)];
      return vK && UK == WK && vK.level + (AK ? 0 : 1) < QK.level ? pK.i.cursor(vK.side(!AK, iK) + KK.from, vK.forward(AK, iK) ? 1 : -1, vK.level) : pK.i.cursor(UK + KK.from, QK.forward(AK, iK) ? -1 : 1, QK.level)
    }

    function Cw(KK, wK, iK) {
      for (let pK = wK; pK < iK; pK++) {
        let wK = Pw(KK.charCodeAt(pK));
        if (1 == wK) return Ww;
        if (2 == wK || 4 == wK) return Uw
      }
      return Ww
    }
    const Dw = pK.p.define(),
      Jw = pK.p.define(),
      Mw = pK.p.define(),
      Ow = pK.p.define(),
      dw = pK.p.define(),
      fw = pK.p.define(),
      ew = pK.p.define(),
      ow = pK.p.define(),
      Fw = pK.p.define(),
      Zw = pK.p.define({
        combine: KK => KK.some((KK => KK))
      }),
      xw = pK.p.define({
        combine: KK => KK.some((KK => KK))
      }),
      yw = pK.p.define();
    class zw {
      constructor(KK, wK, iK, pK, aK) {
        let AK = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = KK, this.y = wK, this.x = iK, this.yMargin = pK, this.xMargin = aK, this.isSnapshot = AK
      }
      map(KK) {
        return KK.empty ? this : new zw(this.range.map(KK), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(KK) {
        return this.range.to <= KK.doc.length ? this : new zw(pK.i.cursor(KK.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const Sw = pK.E.define({
        map: (KK, wK) => KK.map(wK)
      }),
      mw = pK.E.define();

    function Tw(KK, wK, iK) {
      let pK = KK.facet(Ow);
      pK.length ? pK[0](wK) : window.onerror && window.onerror(String(wK), iK, void 0, void 0, wK) || (iK ? console.error(iK + ":", wK) : console.error(wK))
    }
    const Gw = pK.p.define({
      combine: KK => !KK.length || KK[0]
    });
    let Ew = 0;
    const kw = pK.p.define({
      combine: KK => KK.filter(((wK, iK) => {
        for (let pK = 0; pK < iK; pK++)
          if (KK[pK].plugin == wK.plugin) return !1;
        return !0
      }))
    });
    class lw {
      constructor(KK, wK, iK, pK, aK) {
        this.id = KK, this.create = wK, this.domEventHandlers = iK, this.domEventObservers = pK, this.baseExtensions = aK(this), this.extension = this.baseExtensions.concat(kw.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(KK) {
        return this.baseExtensions.concat(kw.of({
          plugin: this,
          arg: KK
        }))
      }
      static define(KK, wK) {
        const {
          eventHandlers: iK,
          eventObservers: pK,
          provide: aK,
          Yw: AK
        } = wK || {};
        return new lw(Ew++, KK, iK, pK, (KK => {
          let wK = [];
          return AK && wK.push(wi.of((wK => {
            let iK = wK.plugin(KK);
            return iK ? AK(iK) : JK.none
          }))), aK && wK.push(aK(KK)), wK
        }))
      }
      static fromClass(KK, wK) {
        return lw.define(((wK, iK) => new KK(wK, iK)), wK)
      }
    }
    class nw {
      constructor(KK) {
        this.spec = KK, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(KK) {
        if (this.value) {
          if (this.mustUpdate) {
            let KK = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(KK)
            } catch (wK) {
              if (Tw(KK.state, wK, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (iK) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(KK, this.spec.arg)
        } catch (wK) {
          Tw(KK.state, wK, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(KK) {
        var wK;
        if (null === (wK = this.value) || void 0 === wK ? void 0 : wK.destroy) try {
          this.value.destroy()
        } catch (iK) {
          Tw(KK.state, iK, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const Bw = pK.p.define(),
      Ki = pK.p.define(),
      wi = pK.p.define(),
      ii = pK.p.define(),
      ai = pK.p.define(),
      Ai = pK.p.define(),
      Xi = pK.p.define();

    function Vi(KK, wK) {
      let iK = KK.state.facet(Xi);
      if (!iK.length) return iK;
      let aK = iK.map((wK => wK instanceof Function ? wK(KK) : wK)),
        AK = [];
      return pK.B.spans(aK, wK.from, wK.to, {
        point() {},
        span(KK, iK, pK, aK) {
          let XK = KK - wK.from,
            VK = iK - wK.from,
            rK = AK;
          for (let AK = pK.length - 1; AK >= 0; AK--, aK--) {
            let KK, iK = pK[AK].spec.bidiIsolate;
            if (null == iK && (iK = Cw(wK.text, XK, VK)), aK > 0 && rK.length && (KK = rK[rK.length - 1]).to == XK && KK.direction == iK) KK.to = VK, rK = KK.inner;
            else {
              let KK = {
                from: XK,
                to: VK,
                direction: iK,
                inner: []
              };
              rK.push(KK), rK = KK.inner
            }
          }
        }
      }), AK
    }
    const ri = pK.p.define();

    function Qi(KK) {
      let wK = 0,
        iK = 0,
        pK = 0,
        aK = 0;
      for (let AK of KK.state.facet(ri)) {
        let XK = AK(KK);
        XK && (null != XK.left && (wK = Math.max(wK, XK.left)), null != XK.right && (iK = Math.max(iK, XK.right)), null != XK.top && (pK = Math.max(pK, XK.top)), null != XK.bottom && (aK = Math.max(aK, XK.bottom)))
      }
      return {
        left: wK,
        right: iK,
        top: pK,
        bottom: aK
      }
    }
    const Wi = pK.p.define();
    class Ui {
      constructor(KK, wK, iK, pK) {
        this.fromA = KK, this.toA = wK, this.fromB = iK, this.toB = pK
      }
      join(KK) {
        return new Ui(Math.min(this.fromA, KK.fromA), Math.max(this.toA, KK.toA), Math.min(this.fromB, KK.fromB), Math.max(this.toB, KK.toB))
      }
      addToSet(KK) {
        let wK = KK.length,
          iK = this;
        for (; wK > 0; wK--) {
          let pK = KK[wK - 1];
          if (!(pK.fromA > iK.toA)) {
            if (pK.toA < iK.fromA) break;
            iK = iK.join(pK), KK.splice(wK - 1, 1)
          }
        }
        return KK.splice(wK, 0, iK), KK
      }
      static extendWithRanges(KK, wK) {
        if (0 == wK.length) return KK;
        let iK = [];
        for (let pK = 0, aK = 0, AK = 0;;) {
          let XK = pK < KK.length ? KK[pK].fromB : 1e9,
            VK = aK < wK.length ? wK[aK] : 1e9,
            rK = Math.min(XK, VK);
          if (1e9 == rK) break;
          let QK = rK + AK,
            WK = rK,
            UK = QK;
          for (;;)
            if (aK < wK.length && wK[aK] <= WK) {
              let iK = wK[aK + 1];
              aK += 2, WK = Math.max(WK, iK);
              for (let wK = pK; wK < KK.length && KK[wK].fromB <= WK; wK++) AK = KK[wK].toA - KK[wK].toB;
              UK = Math.max(UK, iK + AK)
            } else {
              if (!(pK < KK.length && KK[pK].fromB <= WK)) break;
              {
                let wK = KK[pK++];
                WK = Math.max(WK, wK.toB), UK = Math.max(UK, wK.toA), AK = wK.toA - wK.toB
              }
            } iK.push(new Ui(QK, UK, rK, WK))
        }
        return iK
      }
    }
    class vi {
      constructor(KK, wK, iK) {
        this.view = KK, this.state = wK, this.transactions = iK, this.flags = 0, this.startState = KK.state, this.changes = pK.ChangeSet.empty(this.startState.doc.length);
        for (let pK of iK) this.changes = this.changes.compose(pK.changes);
        let aK = [];
        this.changes.iterChangedRanges(((KK, wK, iK, pK) => aK.push(new Ui(KK, wK, iK, pK)))), this.changedRanges = aK
      }
      static create(KK, wK, iK) {
        return new vi(KK, wK, iK)
      }
      get viewportChanged() {
        return (4 & this.flags) > 0
      }
      get viewportMoved() {
        return (8 & this.flags) > 0
      }
      get heightChanged() {
        return (2 & this.flags) > 0
      }
      get geometryChanged() {
        return this.docChanged || (18 & this.flags) > 0
      }
      get focusChanged() {
        return (1 & this.flags) > 0
      }
      get docChanged() {
        return !this.changes.empty
      }
      get selectionSet() {
        return this.transactions.some((KK => KK.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const si = [];
    class ji {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = KK, this.length = wK, this.flags = iK, this.parent = null, KK.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return si
      }
      isWidget() {
        return !1
      }
      get isHidden() {
        return !1
      }
      isComposite() {
        return !1
      }
      isLine() {
        return !1
      }
      isText() {
        return !1
      }
      isBlock() {
        return !1
      }
      get domAttrs() {
        return null
      }
      sync(KK) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let KK = this.domAttrs;
          KK && function(KK, wK) {
            for (let iK = KK.attributes.length - 1; iK >= 0; iK--) {
              let pK = KK.attributes[iK].name;
              null == wK[pK] && KK.removeAttribute(pK)
            }
            for (let iK in wK) {
              let pK = wK[iK];
              "style" == iK ? KK.style.cssText = pK : KK.getAttribute(iK) != pK && KK.setAttribute(iK, pK)
            }
          }(this.dom, KK)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(KK) {
        this.dom = KK, KK.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let iK of this.children) {
          if (iK == KK) return wK;
          wK += iK.length + iK.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(KK) {
        return this.posBefore(KK) + KK.length
      }
      covers(KK) {
        return !0
      }
      coordsIn(KK, wK) {
        return null
      }
      domPosFor(KK, wK) {
        let iK = SK(this.dom),
          pK = this.length ? KK > 0 : wK > 0;
        return new rw(this.parent.dom, iK + (pK ? 1 : 0), 0 == KK || KK == this.length)
      }
      markDirty(KK) {
        this.flags &= -3, KK && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let KK = this; KK; KK = KK.parent)
          if (KK instanceof ci) return KK;
        return null
      }
      static get(KK) {
        return KK.cmTile
      }
    }
    class ti extends ji {
      constructor(KK) {
        super(KK, 0), this._children = []
      }
      isComposite() {
        return !0
      }
      get children() {
        return this._children
      }
      get lastChild() {
        return this.children.length ? this.children[this.children.length - 1] : null
      }
      append(KK) {
        this.children.push(KK), KK.parent = this
      }
      sync(KK) {
        if (2 & this.flags) return;
        super.sync(KK);
        let wK, iK = this.dom,
          pK = null,
          aK = (null === KK || void 0 === KK ? void 0 : KK.node) == iK ? KK : null,
          AK = 0;
        for (let XK of this.children) {
          if (XK.sync(KK), AK += XK.length + XK.breakAfter, wK = pK ? pK.nextSibling : iK.firstChild, aK && wK != XK.dom && (aK.written = !0), XK.dom.parentNode == iK)
            for (; wK && wK != XK.dom;) wK = Ri(wK);
          else iK.insertBefore(XK.dom, wK);
          pK = XK.dom
        }
        for (wK = pK ? pK.nextSibling : iK.firstChild, aK && wK && (aK.written = !0); wK;) wK = Ri(wK);
        this.length = AK
      }
    }

    function Ri(KK) {
      let wK = KK.nextSibling;
      return KK.parentNode.removeChild(KK), wK
    }
    class ci extends ti {
      constructor(KK, wK) {
        super(wK), this.view = KK
      }
      owns(KK) {
        for (; KK; KK = KK.parent)
          if (KK == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(KK) {
        for (;;) {
          if (!KK) return null;
          let wK = ji.get(KK);
          if (wK && this.owns(wK)) return wK;
          KK = KK.parentNode
        }
      }
      blockTiles(KK) {
        for (let wK = [], iK = this, pK = 0, aK = 0;;)
          if (pK == iK.children.length) {
            if (!wK.length) return;
            iK = iK.parent, iK.breakAfter && aK++, pK = wK.pop()
          } else {
            let AK = iK.children[pK++];
            if (AK instanceof Pi) wK.push(pK), iK = AK, pK = 0;
            else {
              let wK = aK + AK.length,
                iK = KK(AK, aK);
              if (void 0 !== iK) return iK;
              aK = wK + AK.breakAfter
            }
          }
      }
      resolveBlock(KK, wK) {
        let iK, pK, aK = -1,
          AK = -1;
        if (this.blockTiles(((XK, VK) => {
            let rK = VK + XK.length;
            if (KK >= VK && KK <= rK) {
              if (XK.isWidget() && wK >= -1 && wK <= 1) {
                if (32 & XK.flags) return !0;
                16 & XK.flags && (iK = void 0)
              }(VK < KK || KK == rK && (wK < -1 ? XK.length : XK.covers(1))) && (!iK || !XK.isWidget() && iK.isWidget()) && (iK = XK, aK = KK - VK), (rK > KK || KK == VK && (wK > 1 ? XK.length : XK.covers(-1))) && (!pK || !XK.isWidget() && pK.isWidget()) && (pK = XK, AK = KK - VK)
            }
          })), !iK && !pK) throw new Error("No tile at position " + KK);
        return iK && wK < 0 || !pK ? {
          tile: iK,
          offset: aK
        } : {
          tile: pK,
          offset: AK
        }
      }
    }
    class Pi extends ti {
      constructor(KK, wK) {
        super(KK), this.wrapper = wK
      }
      isBlock() {
        return !0
      }
      covers(KK) {
        return !!this.children.length && (KK < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (KK, wK) {
        let iK = new Pi(wK || document.createElement(KK.tagName), KK);
        return wK || (iK.flags |= 4), iK
      }
    }
    class ui extends ti {
      constructor(KK, wK) {
        super(KK), this.attrs = wK
      }
      isLine() {
        return !0
      }
      static start(KK, wK, iK) {
        let pK = new ui(wK || document.createElement("div"), KK);
        return wK && iK || (pK.flags |= 4), pK
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(KK, wK, iK) {
        let pK = null,
          aK = -1,
          AK = null,
          XK = -1;
        ! function KK(VK, rK) {
          for (let QK = 0, WK = 0; QK < VK.children.length && WK <= rK; QK++) {
            let UK = VK.children[QK],
              vK = WK + UK.length;
            vK >= rK && (UK.isComposite() ? KK(UK, rK - WK) : (!AK || AK.isHidden && (wK > 0 || iK && Yi(AK, UK))) && (vK > rK || 32 & UK.flags) ? (AK = UK, XK = rK - WK) : (WK < rK || 16 & UK.flags && !UK.isHidden) && (pK = UK, aK = rK - WK)), WK = vK
          }
        }(this, KK);
        let VK = (wK < 0 ? pK : AK) || pK || AK;
        return VK ? {
          tile: VK,
          offset: VK == pK ? aK : XK
        } : null
      }
      coordsIn(KK, wK) {
        let iK = this.resolveInline(KK, wK, !0);
        return iK ? iK.tile.coordsIn(Math.max(0, iK.offset), wK) : function(KK) {
          let wK = KK.dom.lastChild;
          if (!wK) return KK.dom.getBoundingClientRect();
          let iK = yK(wK);
          return iK[iK.length - 1] || null
        }(this)
      }
      domIn(KK, wK) {
        let iK = this.resolveInline(KK, wK);
        if (iK) {
          let {
            tile: KK,
            offset: pK
          } = iK;
          if (this.dom.contains(KK.dom)) return KK.isText() ? new rw(KK.dom, Math.min(KK.dom.nodeValue.length, pK)) : KK.domPosFor(pK, 16 & KK.flags ? 1 : 32 & KK.flags ? -1 : wK);
          let aK = iK.tile.parent,
            AK = !1;
          for (let wK of aK.children) {
            if (AK) return new rw(wK.dom, 0);
            wK == iK.tile && (AK = !0)
          }
        }
        return new rw(this.dom, 0)
      }
    }

    function Yi(KK, wK) {
      let iK = KK.coordsIn(0, 1),
        pK = wK.coordsIn(0, 1);
      return iK && pK && pK.top < iK.bottom
    }
    class qi extends ti {
      constructor(KK, wK) {
        super(KK), this.mark = wK
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (KK, wK) {
        let iK = new qi(wK || document.createElement(KK.tagName), KK);
        return wK || (iK.flags |= 4), iK
      }
    }
    class gi extends ji {
      constructor(KK, wK) {
        super(KK, wK.length), this.text = wK
      }
      sync(KK) {
        2 & this.flags || (super.sync(KK), this.dom.nodeValue != this.text && (KK && KK.node == this.dom && (KK.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(KK, wK) {
        let iK = this.dom.nodeValue.length;
        KK > iK && (KK = iK);
        let pK = KK,
          aK = KK,
          AK = 0;
        0 == KK && wK < 0 || KK == iK && wK >= 0 ? IK.chrome || IK.gecko || (KK ? (pK--, AK = 1) : aK < iK && (aK++, AK = -1)) : wK < 0 ? pK-- : aK < iK && aK++;
        let XK = pw(this.dom, pK, aK).getClientRects();
        if (!XK.length) return null;
        let VK = XK[(AK ? AK < 0 : wK >= 0) ? 0 : XK.length - 1];
        return IK.safari && !AK && 0 == VK.width && (VK = Array.prototype.find.call(XK, (KK => KK.width)) || VK), AK ? EK(VK, AK < 0) : VK || null
      }
      static of (KK, wK) {
        let iK = new gi(wK || document.createTextNode(KK), KK);
        return wK || (iK.flags |= 2), iK
      }
    }
    class Ii extends ji {
      constructor(KK, wK, iK, pK) {
        super(KK, wK, pK), this.widget = iK
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(KK) {
        return !(48 & this.flags) && (this.flags & (KK < 0 ? 64 : 128)) > 0
      }
      coordsIn(KK, wK) {
        return this.coordsInWidget(KK, wK, !1)
      }
      coordsInWidget(KK, wK, iK) {
        let pK = this.widget.coordsAt(this.dom, KK, wK);
        if (pK) return pK;
        if (iK) return EK(this.dom.getBoundingClientRect(), this.length ? 0 == KK : wK <= 0);
        {
          let wK = this.dom.getClientRects(),
            iK = null;
          if (!wK.length) return null;
          let pK = !!(16 & this.flags) || !(32 & this.flags) && KK > 0;
          for (let aK = pK ? wK.length - 1 : 0; iK = wK[aK], !(KK > 0 ? 0 == aK : aK == wK.length - 1 || iK.top < iK.bottom); aK += pK ? -1 : 1);
          return EK(iK, !pK)
        }
      }
      get overrideDOMText() {
        if (!this.length) return pK.J.empty;
        let {
          root: KK
        } = this;
        if (!KK) return pK.J.empty;
        let wK = this.posAtStart;
        return KK.view.state.doc.slice(wK, wK + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (KK, wK, iK, pK, aK) {
        return aK || (aK = KK.toDOM(wK), KK.editable || (aK.contentEditable = "false")), new Ii(aK, iK, KK, pK)
      }
    }
    class Li extends ji {
      constructor(KK) {
        let wK = document.createElement("img");
        wK.className = "cm-widgetBuffer", wK.setAttribute("aria-hidden", "true"), super(wK, 0, KK)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return pK.J.empty
      }
      coordsIn(KK) {
        return this.dom.getBoundingClientRect()
      }
    }
    class Hi {
      constructor(KK) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = KK
      }
      advance(KK, wK, iK) {
        let {
          tile: pK,
          index: aK,
          beforeBreak: AK,
          parents: XK
        } = this;
        for (; KK || wK > 0;)
          if (pK.isComposite())
            if (AK) {
              if (!KK) break;
              iK && iK.break(), KK--, AK = !1
            } else if (aK == pK.children.length) {
          if (!KK && !XK.length) break;
          iK && iK.leave(pK), AK = !!pK.breakAfter, ({
            tile: pK,
            index: aK
          } = XK.pop()), aK++
        } else {
          let VK = pK.children[aK],
            rK = VK.breakAfter;
          !(wK > 0 ? VK.length <= KK : VK.length < KK) || iK && !1 === iK.skip(VK, 0, VK.length) && VK.isComposite ? (XK.push({
            tile: pK,
            index: aK
          }), pK = VK, aK = 0, iK && VK.isComposite() && iK.enter(VK)) : (AK = !!rK, aK++, KK -= VK.length)
        } else if (aK == pK.length) AK = !!pK.breakAfter, ({
          tile: pK,
          index: aK
        } = XK.pop()), aK++;
        else {
          if (!KK) break;
          {
            let wK = Math.min(KK, pK.length - aK);
            iK && iK.skip(pK, aK, aK + wK), KK -= wK, aK += wK
          }
        }
        return this.tile = pK, this.index = aK, this.beforeBreak = AK, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class Ni {
      constructor(KK, wK, iK, pK) {
        this.from = KK, this.to = wK, this.wrapper = iK, this.rank = pK
      }
    }
    class bi {
      constructor(KK, wK, iK) {
        this.cache = KK, this.root = wK, this.blockWrappers = iK, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(KK, wK, iK, pK) {
        var aK;
        this.flushBuffer();
        let AK = this.ensureMarks(wK, iK),
          XK = AK.lastChild;
        if (XK && XK.isText() && !(8 & XK.flags) && XK.length + KK.length < 512) {
          this.cache.reused.set(XK, 2), (AK.children[AK.children.length - 1] = new gi(XK.dom, XK.text + KK)).parent = AK
        } else AK.append(pK || gi.of(KK, null === (aK = this.cache.find(gi)) || void 0 === aK ? void 0 : aK.dom));
        this.pos += KK.length, this.afterWidget = null
      }
      addComposition(KK, wK) {
        let iK = this.curLine;
        iK.dom != wK.line.dom && (iK.setDOM(this.cache.reused.has(wK.line) ? fi(wK.line.dom) : wK.line.dom), this.cache.reused.set(wK.line, 2));
        let pK = iK;
        for (let XK = wK.marks.length - 1; XK >= 0; XK--) {
          let KK = wK.marks[XK],
            iK = pK.lastChild;
          if (iK instanceof qi && iK.mark.eq(KK.mark)) iK.dom != KK.dom && iK.setDOM(fi(KK.dom)), pK = iK;
          else {
            if (this.cache.reused.get(KK)) {
              let wK = ji.get(KK.dom);
              wK && wK.setDOM(fi(KK.dom))
            }
            let wK = qi.of(KK.mark, KK.dom);
            pK.append(wK), pK = wK
          }
          this.cache.reused.set(KK, 2)
        }
        let aK = ji.get(KK.text);
        aK && this.cache.reused.set(aK, 2);
        let AK = new gi(KK.text, KK.text.nodeValue);
        AK.flags |= 8, pK.append(AK)
      }
      addInlineWidget(KK, wK, iK) {
        let pK = this.afterWidget && 48 & KK.flags && (48 & this.afterWidget.flags) == (48 & KK.flags);
        pK || this.flushBuffer();
        let aK = this.ensureMarks(wK, iK);
        pK || 16 & KK.flags || aK.append(this.getBuffer(1)), aK.append(KK), this.pos += KK.length, this.afterWidget = KK
      }
      addMark(KK, wK, iK) {
        this.flushBuffer(), this.ensureMarks(wK, iK).append(KK), this.pos += KK.length, this.afterWidget = null
      }
      addBlockWidget(KK) {
        this.getBlockPos().append(KK), this.pos += KK.length, this.lastBlock = KK, this.endLine()
      }
      continueWidget(KK) {
        (this.afterWidget || this.lastBlock).length += KK, this.pos += KK
      }
      addLineStart(KK, wK) {
        var iK;
        KK || (KK = di);
        let pK = ui.start(KK, wK || (null === (iK = this.cache.find(ui)) || void 0 === iK ? void 0 : iK.dom), !!wK);
        this.getBlockPos().append(this.lastBlock = this.curLine = pK)
      }
      addLine(KK) {
        this.getBlockPos().append(KK), this.pos += KK.length, this.lastBlock = KK, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(KK) {
        this.blockPosCovered() || this.addLineStart(KK)
      }
      ensureLine(KK) {
        this.curLine || this.addLineStart(KK)
      }
      ensureMarks(KK, wK) {
        var iK;
        let pK = this.curLine;
        for (let aK = KK.length - 1; aK >= 0; aK--) {
          let AK, XK = KK[aK];
          if (wK > 0 && (AK = pK.lastChild) && AK instanceof qi && AK.mark.eq(XK)) pK = AK, wK--;
          else {
            let KK = qi.of(XK, null === (iK = this.cache.find(qi, (KK => KK.mark.eq(XK)))) || void 0 === iK ? void 0 : iK.dom);
            pK.append(KK), pK = KK, wK = 0
          }
        }
        return pK
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let KK = this.curLine.lastChild;
          KK && Oi(this.curLine, !1) && ("BR" == KK.dom.nodeName || !KK.isWidget() || IK.ios && Oi(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(oi, 0, 32) || new Ii(oi.toDOM(), 0, oi, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let KK = this.wrappers.length - 1; KK >= 0; KK--) this.wrappers[KK].to < this.pos && this.wrappers.splice(KK, 1);
        for (let KK = this.blockWrappers; KK.value && KK.from <= this.pos; KK.next())
          if (KK.to >= this.pos) {
            let wK = new Ni(KK.from, KK.to, KK.value, KK.rank),
              iK = this.wrappers.length;
            for (; iK > 0 && (this.wrappers[iK - 1].rank - wK.rank || this.wrappers[iK - 1].to - wK.to) < 0;) iK--;
            this.wrappers.splice(iK, 0, wK)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var KK;
        this.updateBlockWrappers();
        let wK = this.root;
        for (let iK of this.wrappers) {
          let pK = wK.lastChild;
          if (iK.from < this.pos && pK instanceof Pi && pK.wrapper.eq(iK.wrapper)) wK = pK;
          else {
            let pK = Pi.of(iK.wrapper, null === (KK = this.cache.find(Pi, (KK => KK.wrapper.eq(iK.wrapper)))) || void 0 === KK ? void 0 : KK.dom);
            wK.append(pK), wK = pK
          }
        }
        return wK
      }
      blockPosCovered() {
        let KK = this.lastBlock;
        return null != KK && !KK.breakAfter && (!KK.isWidget() || (160 & KK.flags) > 0)
      }
      getBuffer(KK) {
        let wK = 2 | (KK < 0 ? 16 : 32),
          iK = this.cache.find(Li, void 0, 1);
        return iK && (iK.flags = wK), iK || new Li(wK)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class Ci {
      constructor(KK) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = KK.iter()
      }
      skip(KK) {
        this.textOff + KK <= this.text.length ? this.textOff += KK : (this.skipCount += KK - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(KK) {
        if (this.textOff == this.text.length) {
          let {
            value: wK,
            lineBreak: iK,
            done: pK
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, pK) throw new Error("Ran out of text content when drawing inline views");
          this.text = wK;
          let aK = this.textOff = Math.min(KK, wK.length);
          return iK ? null : wK.slice(0, aK)
        }
        let wK = Math.min(this.text.length, this.textOff + KK),
          iK = this.text.slice(this.textOff, wK);
        return this.textOff = wK, iK
      }
    }
    const Di = [Ii, ui, gi, qi, Li, Pi, ci];
    for (let dX = 0; dX < Di.length; dX++) Di[dX].bucket = dX;
    class Ji {
      constructor(KK) {
        this.view = KK, this.buckets = Di.map((() => [])), this.index = Di.map((() => 0)), this.reused = new Map
      }
      add(KK) {
        let wK = KK.constructor.bucket,
          iK = this.buckets[wK];
        iK.length < 6 ? iK.push(KK) : iK[this.index[wK] = (this.index[wK] + 1) % 6] = KK
      }
      find(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          pK = KK.bucket,
          aK = this.buckets[pK],
          AK = this.index[pK];
        for (let XK = aK.length - 1; XK >= 0; XK--) {
          let KK = (XK + AK) % aK.length,
            VK = aK[KK];
          if ((!wK || wK(VK)) && !this.reused.has(VK)) return aK.splice(KK, 1), KK < AK && this.index[pK]--, this.reused.set(VK, iK), VK
        }
        return null
      }
      findWidget(KK, wK, iK) {
        let pK = this.buckets[0];
        if (pK.length)
          for (let aK = 0, AK = 0;; aK++) {
            if (aK == pK.length) {
              if (AK) return null;
              AK = 1, aK = 0
            }
            let XK = pK[aK];
            if (!this.reused.has(XK) && (0 == AK ? XK.widget.compare(KK) : XK.widget.constructor == KK.constructor && KK.updateDOM(XK.dom, this.view, XK.widget))) return pK.splice(aK, 1), aK < this.index[0] && this.index[0]--, XK.widget == KK && XK.length == wK && (497 & XK.flags) == iK ? (this.reused.set(XK, 1), XK) : (this.reused.set(XK, 2), new Ii(XK.dom, wK, KK, -498 & XK.flags | iK))
          }
      }
      reuse(KK) {
        return this.reused.set(KK, 1), KK
      }
      maybeReuse(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(KK)) return this.reused.set(KK, wK), KK.dom
      }
      clear() {
        for (let KK = 0; KK < this.buckets.length; KK++) this.buckets[KK].length = this.index[KK] = 0
      }
    }
    class Mi {
      constructor(KK, wK, iK, aK, AK) {
        this.view = KK, this.Yw = aK, this.disallowBlockEffectsFor = AK, this.openWidget = !1, this.openMarks = 0, this.cache = new Ji(KK), this.text = new Ci(KK.state.doc), this.builder = new bi(this.cache, new ci(KK, KK.contentDOM), pK.B.iter(iK)), this.cache.reused.set(wK, 2), this.old = new Hi(wK), this.reuseWalker = {
          skip: (KK, wK, iK) => {
            if (this.cache.add(KK), KK.isComposite()) return !1
          },
          enter: KK => this.cache.add(KK),
          leave: () => {},
          break: () => {}
        }
      }
      run(KK, wK) {
        let iK = wK && this.getCompositionContext(wK.text);
        for (let pK = 0, aK = 0, AK = 0;;) {
          let XK = AK < KK.length ? KK[AK++] : null,
            VK = XK ? XK.fromA : this.old.root.length;
          if (VK > pK) {
            let KK = VK - pK;
            this.preserve(KK, !AK, !XK), pK = VK, aK += KK
          }
          if (!XK) break;
          wK && XK.fromA <= wK.range.fromA && XK.toA >= wK.range.toA ? (this.forward(XK.fromA, wK.range.fromA, wK.range.fromA < wK.range.toA ? 1 : -1), this.emit(aK, wK.range.fromB), this.cache.clear(), this.builder.addComposition(wK, iK), this.text.skip(wK.range.toB - wK.range.fromB), this.forward(wK.range.fromA, XK.toA), this.emit(wK.range.toB, XK.toB)) : (this.forward(XK.fromA, XK.toA), this.emit(aK, XK.toB)), aK = XK.toB, pK = XK.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(KK, wK, iK) {
        let pK = function(KK) {
            let wK = [];
            for (let iK = KK.parents.length; iK > 1; iK--) {
              let pK = iK == KK.parents.length ? KK.tile : KK.parents[iK].tile;
              pK instanceof qi && wK.push(pK.mark)
            }
            return wK
          }(this.old),
          aK = this.openMarks;
        this.old.advance(KK, iK ? 1 : -1, {
          skip: (KK, wK, iK) => {
            if (KK.isWidget())
              if (this.openWidget) this.builder.continueWidget(iK - wK);
              else {
                let AK = iK > 0 || wK < KK.length ? Ii.of(KK.widget, this.view, iK - wK, 496 & KK.flags, this.cache.maybeReuse(KK)) : this.cache.reuse(KK);
                256 & AK.flags ? (AK.flags &= -2, this.builder.addBlockWidget(AK)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(AK, pK, aK), aK = pK.length)
              }
            else if (KK.isText()) this.builder.ensureLine(null), wK || iK != KK.length || this.cache.reused.has(KK) ? (this.cache.add(KK), this.builder.addText(KK.text.slice(wK, iK), pK, aK)) : this.builder.addText(KK.text, pK, aK, this.cache.reuse(KK)), aK = pK.length;
            else if (KK.isLine()) KK.flags &= -2, this.cache.reused.set(KK, 1), this.builder.addLine(KK);
            else if (KK instanceof Li) this.cache.add(KK);
            else {
              if (!(KK instanceof qi)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(KK, pK, aK), this.cache.reused.set(KK, 1), aK = pK.length
            }
            this.openWidget = !1
          },
          enter: KK => {
            KK.isLine() ? this.builder.addLineStart(KK.attrs, this.cache.maybeReuse(KK)) : (this.cache.add(KK), KK instanceof qi && pK.unshift(KK.mark)), this.openWidget = !1
          },
          leave: KK => {
            KK.isLine() ? pK.length && (pK.length = aK = 0) : KK instanceof qi && (pK.shift(), aK = Math.min(aK, pK.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(KK)
      }
      emit(KK, wK) {
        let iK = null,
          aK = this.builder,
          AK = 0,
          XK = pK.B.spans(this.Yw, KK, wK, {
            point: (KK, wK, pK, XK, VK, rK) => {
              if (pK instanceof dK) {
                if (this.disallowBlockEffectsFor[rK]) {
                  if (pK.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (wK > this.view.state.doc.lineAt(KK).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (AK = XK.length, VK > XK.length) aK.continueWidget(wK - KK);
                else {
                  let AK = pK.widget || (pK.block ? ei.block : ei.inline),
                    rK = function(KK) {
                      let wK = KK.isReplace ? (KK.startSide < 0 ? 64 : 0) | (KK.endSide > 0 ? 128 : 0) : KK.startSide > 0 ? 32 : 16;
                      KK.block && (wK |= 256);
                      return wK
                    }(pK),
                    QK = this.cache.findWidget(AK, wK - KK, rK) || Ii.of(AK, this.view, wK - KK, rK);
                  pK.block ? (pK.startSide > 0 && aK.addLineStartIfNotCovered(iK), aK.addBlockWidget(QK)) : (aK.ensureLine(iK), aK.addInlineWidget(QK, XK, VK))
                }
                iK = null
              } else iK = function(KK, wK) {
                let iK = wK.spec.attributes,
                  pK = wK.spec.class;
                if (!iK && !pK) return KK;
                KK || (KK = {
                  class: "cm-line"
                });
                iK && LK(iK, KK);
                pK && (KK.class += " " + pK);
                return KK
              }(iK, pK);
              wK > KK && this.text.skip(wK - KK)
            },
            span: (KK, wK, pK, AK) => {
              for (let XK = KK; XK < wK;) {
                let VK = this.text.next(Math.min(512, wK - XK));
                null == VK ? (aK.addLineStartIfNotCovered(iK), aK.addBreak(), XK++) : (aK.ensureLine(iK), aK.addText(VK, pK, XK == KK ? AK : pK.length), XK += VK.length), iK = null
              }
            }
          });
        aK.addLineStartIfNotCovered(iK), this.openWidget = XK > AK, this.openMarks = XK
      }
      forward(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        wK - KK <= 10 ? this.old.advance(wK - KK, iK, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(wK - KK - 10, -1), this.old.advance(5, iK, this.reuseWalker))
      }
      getCompositionContext(KK) {
        let wK = [],
          iK = null;
        for (let pK = KK.parentNode;; pK = pK.parentNode) {
          let KK = ji.get(pK);
          if (pK == this.view.contentDOM) break;
          KK instanceof qi ? wK.push(KK) : (null === KK || void 0 === KK ? void 0 : KK.isLine()) ? iK = KK : KK instanceof Pi || ("DIV" != pK.nodeName || iK || pK == this.view.contentDOM ? iK || wK.push(qi.of(new MK({
            tagName: pK.nodeName.toLowerCase(),
            attributes: bK(pK)
          }), pK)) : iK = new ui(pK, di))
        }
        return {
          line: iK,
          marks: wK
        }
      }
    }

    function Oi(KK, wK) {
      let iK = KK => {
        for (let pK of KK.children)
          if ((wK ? pK.isText() : pK.length) || iK(pK)) return !0;
        return !1
      };
      return iK(KK)
    }
    const di = {
      class: "cm-line"
    };

    function fi(KK) {
      let wK = ji.get(KK);
      return wK && wK.setDOM(KK.cloneNode()), KK
    }
    class ei extends CK {
      constructor(KK) {
        super(), this.tag = KK
      }
      eq(KK) {
        return KK.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(KK) {
        return KK.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    ei.inline = new ei("span"), ei.block = new ei("div");
    const oi = new class extends CK {
      toDOM() {
        return document.createElement("br")
      }
      get isHidden() {
        return !0
      }
      get editable() {
        return !0
      }
    };
    class Fi {
      constructor(KK) {
        this.view = KK, this.Yw = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = JK.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new ci(KK, KK.contentDOM), this.updateInner([new Ui(0, 0, 0, KK.state.doc.length)], null)
      }
      update(KK) {
        var wK;
        let iK = KK.changedRanges;
        this.minWidth > 0 && iK.length && (iK.every((KK => {
          let {
            fromA: wK,
            toA: iK
          } = KK;
          return iK < this.minWidthFrom || wK > this.minWidthTo
        })) ? (this.minWidthFrom = KK.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = KK.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(KK);
        let aK = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (wK = this.domChanged) || void 0 === wK ? void 0 : wK.newSel) ? aK = this.domChanged.newSel.head : function(KK, wK) {
          let iK = !1;
          wK && KK.iterChangedRanges(((KK, pK) => {
            KK < wK.to && pK > wK.from && (iK = !0)
          }));
          return iK
        }(KK.changes, this.hasComposition) || KK.selectionSet || (aK = KK.state.selection.main.head));
        let AK = aK > -1 ? function(KK, wK, iK) {
          let pK = xi(KK, iK);
          if (!pK) return null;
          let {
            node: aK,
            from: AK,
            to: XK
          } = pK, VK = aK.nodeValue;
          if (/[\n\r]/.test(VK)) return null;
          if (KK.state.doc.sliceString(pK.from, pK.to) != VK) return null;
          let rK = wK.invertedDesc;
          return {
            range: new Ui(rK.mapPos(AK), rK.mapPos(XK), AK, XK),
            text: aK
          }
        }(this.view, KK.changes, aK) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: wK,
            to: pK
          } = this.hasComposition;
          iK = new Ui(wK, pK, KK.changes.mapPos(wK, -1), KK.changes.mapPos(pK, 1)).addToSet(iK.slice())
        }
        this.hasComposition = AK ? {
          from: AK.range.fromB,
          to: AK.range.toB
        } : null, (IK.ie || IK.chrome) && !AK && KK && KK.state.doc.lines != KK.startState.doc.lines && (this.forceSelection = !0);
        let XK = this.Yw,
          VK = this.blockWrappers;
        this.updateDeco();
        let rK = function(KK, wK, iK) {
          let aK = new yi;
          return pK.B.compare(KK, wK, iK, aK), aK.changes
        }(XK, this.Yw, KK.changes);
        rK.length && (iK = Ui.extendWithRanges(iK, rK));
        let QK = function(KK, wK, iK) {
          let aK = new zi;
          return pK.B.compare(KK, wK, iK, aK), aK.changes
        }(VK, this.blockWrappers, KK.changes);
        return QK.length && (iK = Ui.extendWithRanges(iK, QK)), AK && !iK.some((KK => KK.fromA <= AK.range.fromA && KK.toA >= AK.range.toA)) && (iK = AK.range.addToSet(iK.slice())), !(2 & this.tile.flags && 0 == iK.length) && (this.updateInner(iK, AK), KK.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(KK, wK) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: iK
        } = this.view;
        iK.ignore((() => {
          if (wK || KK.length) {
            let iK = this.tile,
              pK = new Mi(this.view, iK, this.blockWrappers, this.Yw, this.dynamicDecorationMap);
            wK && ji.get(wK.text) && pK.cache.reused.set(ji.get(wK.text), 2), this.tile = pK.run(KK, wK), Zi(iK, pK.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let pK = IK.chrome || IK.ios ? {
            node: iK.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(pK), !pK || !pK.written && iK.selectionRange.focusNode == pK.node && this.tile.dom.contains(pK.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let pK = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let aK of this.tile.children) aK.isWidget() && aK.widget instanceof Si && pK.push(aK.dom);
        iK.updateGaps(pK)
      }
      updateEditContextFormatting(KK) {
        this.editContextFormatting = this.editContextFormatting.map(KK.changes);
        for (let wK of KK.transactions)
          for (let KK of wK.effects) KK.is(mw) && (this.editContextFormatting = KK.value)
      }
      updateSelection() {
        let KK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: wK
        } = this.tile, iK = this.view.root.activeElement, pK = iK == wK, aK = !pK && !(this.view.state.facet(Gw) || wK.tabIndex > -1) && xK(wK, this.view.observer.selectionRange) && !(iK && wK.contains(iK));
        if (!(pK || KK || aK)) return;
        let AK = this.forceSelection;
        this.forceSelection = !1;
        let XK, VK, rK = this.view.state.selection.main;
        if (rK.empty ? VK = XK = this.inlineDOMNearPos(rK.anchor, rK.assoc || 1) : (VK = this.inlineDOMNearPos(rK.head, rK.head == rK.from ? 1 : -1), XK = this.inlineDOMNearPos(rK.anchor, rK.anchor == rK.from ? 1 : -1)), IK.gecko && rK.empty && !this.hasComposition && (1 == (QK = XK).node.nodeType && QK.node.firstChild && (0 == QK.offset || "false" == QK.node.childNodes[QK.offset - 1].contentEditable) && (QK.offset == QK.node.childNodes.length || "false" == QK.node.childNodes[QK.offset].contentEditable))) {
          let KK = document.createTextNode("");
          this.view.observer.ignore((() => XK.node.insertBefore(KK, XK.node.childNodes[XK.offset] || null))), XK = VK = new rw(KK, 0), AK = !0
        }
        var QK;
        let WK = this.view.observer.selectionRange;
        !AK && WK.focusNode && (zK(XK.node, XK.offset, WK.anchorNode, WK.anchorOffset) && zK(VK.node, VK.offset, WK.focusNode, WK.focusOffset) || this.suppressWidgetCursorChange(WK, rK)) || (this.view.observer.ignore((() => {
          IK.android && IK.chrome && wK.contains(WK.focusNode) && function(KK, wK) {
            for (let iK = KK; iK && iK != wK; iK = iK.assignedSlot || iK.parentNode)
              if (1 == iK.nodeType && "false" == iK.contentEditable) return !0;
            return !1
          }(WK.focusNode, wK) && (wK.blur(), wK.focus({
            preventScroll: !0
          }));
          let KK = FK(this.view.root);
          if (KK)
            if (rK.empty) {
              if (IK.gecko) {
                let KK = (pK = XK.node, AK = XK.offset, 1 != pK.nodeType ? 0 : (AK && "false" == pK.childNodes[AK - 1].contentEditable ? 1 : 0) | (AK < pK.childNodes.length && "false" == pK.childNodes[AK].contentEditable ? 2 : 0));
                if (KK && 3 != KK) {
                  let wK = (1 == KK ? Xw : Vw)(XK.node, XK.offset);
                  wK && (XK = new rw(wK.node, wK.offset))
                }
              }
              KK.collapse(XK.node, XK.offset), null != rK.bidiLevel && void 0 !== KK.caretBidiLevel && (KK.caretBidiLevel = rK.bidiLevel)
            } else if (KK.extend) {
            KK.collapse(XK.node, XK.offset);
            try {
              KK.extend(VK.node, VK.offset)
            } catch (QK) {}
          } else {
            let wK = document.createRange();
            rK.anchor > rK.head && ([XK, VK] = [VK, XK]), wK.setEnd(VK.node, VK.offset), wK.setStart(XK.node, XK.offset), KK.removeAllRanges(), KK.addRange(wK)
          } else;
          var pK, AK;
          aK && this.view.root.activeElement == wK && (wK.blur(), iK && iK.focus())
        })), this.view.observer.setSelectionRange(XK, VK)), this.impreciseAnchor = XK.precise ? null : new rw(WK.anchorNode, WK.anchorOffset), this.impreciseHead = VK.precise ? null : new rw(WK.focusNode, WK.focusOffset)
      }
      suppressWidgetCursorChange(KK, wK) {
        return this.hasComposition && wK.empty && zK(KK.focusNode, KK.focusOffset, KK.anchorNode, KK.anchorOffset) && this.posFromDOM(KK.focusNode, KK.focusOffset) == wK.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: KK
        } = this, wK = KK.state.selection.main, iK = FK(KK.root), {
          anchorNode: pK,
          anchorOffset: aK
        } = KK.observer.selectionRange;
        if (!iK || !wK.empty || !wK.assoc || !iK.modify) return;
        let AK = this.lineAt(wK.head, wK.assoc);
        if (!AK) return;
        let XK = AK.posAtStart;
        if (wK.head == XK || wK.head == XK + AK.length) return;
        let VK = this.coordsAt(wK.head, -1),
          rK = this.coordsAt(wK.head, 1);
        if (!VK || !rK || VK.bottom > rK.top) return;
        let QK = this.domAtPos(wK.head + wK.assoc, wK.assoc);
        iK.collapse(QK.node, QK.offset), iK.modify("move", wK.assoc < 0 ? "forward" : "backward", "lineboundary"), KK.observer.readSelectionRange();
        let WK = KK.observer.selectionRange;
        KK.docView.posFromDOM(WK.anchorNode, WK.anchorOffset) != wK.from && iK.collapse(pK, aK)
      }
      posFromDOM(KK, wK) {
        let iK = this.tile.nearest(KK);
        if (!iK) return 2 & this.tile.dom.compareDocumentPosition(KK) ? 0 : this.view.state.doc.length;
        let pK = iK.posAtStart;
        if (!iK.isComposite()) return iK.isText() ? KK == iK.dom ? pK + wK : pK + (wK ? iK.length : 0) : pK;
        {
          let aK;
          if (KK == iK.dom) aK = iK.dom.childNodes[wK];
          else {
            let pK = 0 == GK(KK) ? 0 : 0 == wK ? -1 : 1;
            for (;;) {
              let wK = KK.parentNode;
              if (wK == iK.dom) break;
              0 == pK && wK.firstChild != wK.lastChild && (pK = KK == wK.firstChild ? -1 : 1), KK = wK
            }
            aK = pK < 0 ? KK : KK.nextSibling
          }
          if (aK == iK.dom.firstChild) return pK;
          for (; aK && !ji.get(aK);) aK = aK.nextSibling;
          if (!aK) return pK + iK.length;
          for (let KK = 0, wK = pK;; KK++) {
            let pK = iK.children[KK];
            if (pK.dom == aK) return wK;
            wK += pK.length + pK.breakAfter
          }
        }
      }
      domAtPos(KK, wK) {
        let {
          tile: iK,
          offset: pK
        } = this.tile.resolveBlock(KK, wK);
        return iK.isWidget() ? iK.domPosFor(KK, wK) : iK.domIn(pK, wK)
      }
      inlineDOMNearPos(KK, wK) {
        let iK, pK, aK = -1,
          AK = !1,
          XK = -1,
          VK = !1;
        return this.tile.blockTiles(((wK, rK) => {
          if (wK.isWidget()) {
            if (32 & wK.flags && rK >= KK) return !0;
            16 & wK.flags && (AK = !0)
          } else {
            let QK = rK + wK.length;
            if (rK <= KK && (iK = wK, aK = KK - rK, AK = QK < KK), QK >= KK && !pK && (pK = wK, XK = KK - rK, VK = rK > KK), rK > KK && pK) return !0
          }
        })), iK || pK ? (AK && pK ? iK = null : VK && iK && (pK = null), iK && wK < 0 || !pK ? iK.domIn(aK, wK) : pK.domIn(XK, wK)) : this.domAtPos(KK, wK)
      }
      coordsAt(KK, wK) {
        let {
          tile: iK,
          offset: pK
        } = this.tile.resolveBlock(KK, wK);
        return iK.isWidget() ? iK.widget instanceof Si ? null : iK.coordsInWidget(pK, wK, !0) : iK.coordsIn(pK, wK)
      }
      lineAt(KK, wK) {
        let {
          tile: iK
        } = this.tile.resolveBlock(KK, wK);
        return iK.isLine() ? iK : null
      }
      coordsForChar(KK) {
        let {
          tile: wK,
          offset: iK
        } = this.tile.resolveBlock(KK, 1);
        if (!wK.isLine()) return null;
        return function KK(wK, iK) {
          if (wK.isComposite())
            for (let pK of wK.children) {
              if (pK.length >= iK) {
                let wK = KK(pK, iK);
                if (wK) return wK
              }
              if ((iK -= pK.length) < 0) break
            } else if (wK.isText() && iK < wK.length) {
              let KK = (0, pK.X)(wK.text, iK);
              if (KK == iK) return null;
              let aK = pw(wK.dom, iK, KK).getClientRects();
              for (let wK = 0; wK < aK.length; wK++) {
                let KK = aK[wK];
                if (wK == aK.length - 1 || KK.top < KK.bottom && KK.left < KK.right) return KK
              }
            } return null
        }(wK, iK)
      }
      measureVisibleLineHeights(KK) {
        let wK = [],
          {
            from: iK,
            to: pK
          } = KK,
          aK = this.view.contentDOM.clientWidth,
          AK = aK > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          XK = -1,
          VK = this.view.textDirection == Qw.LTR,
          rK = 0,
          QK = (KK, WK, UK) => {
            for (let vK = 0; vK < KK.children.length && !(WK > pK); vK++) {
              let pK = KK.children[vK],
                sK = WK + pK.length,
                jK = pK.dom.getBoundingClientRect(),
                {
                  height: tK
                } = jK;
              if (UK && !vK && (rK += jK.top - UK.top), pK instanceof Pi) sK > iK && QK(pK, WK, jK);
              else if (WK >= iK && (rK > 0 && wK.push(-rK), wK.push(tK + rK), rK = 0, AK)) {
                let KK = pK.dom.lastChild,
                  wK = KK ? yK(KK) : [];
                if (wK.length) {
                  let KK = wK[wK.length - 1],
                    iK = VK ? KK.right - jK.left : jK.right - KK.left;
                  iK > XK && (XK = iK, this.minWidth = aK, this.minWidthFrom = WK, this.minWidthTo = sK)
                }
              }
              UK && vK == KK.children.length - 1 && (rK += UK.bottom - jK.bottom), WK = sK + pK.breakAfter
            }
          };
        return QK(this.tile, 0, null), wK
      }
      textDirectionAt(KK) {
        let {
          tile: wK
        } = this.tile.resolveBlock(KK, 1);
        return "rtl" == getComputedStyle(wK.dom).direction ? Qw.RTL : Qw.LTR
      }
      measureTextSize() {
        let KK = this.tile.blockTiles((KK => {
          if (KK.isLine() && KK.children.length && KK.length <= 20) {
            let wK, iK = 0;
            for (let pK of KK.children) {
              if (!pK.isText() || /[^ -~]/.test(pK.text)) return;
              let KK = yK(pK.dom);
              if (1 != KK.length) return;
              iK += KK[0].width, wK = KK[0].height
            }
            if (iK) return {
              lineHeight: KK.dom.getBoundingClientRect().height,
              charWidth: iK / KK.length,
              textHeight: wK
            }
          }
        }));
        if (KK) return KK;
        let wK, iK, pK, aK = document.createElement("div");
        return aK.className = "cm-line", aK.style.width = "99999px", aK.style.position = "absolute", aK.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(aK);
          let KK = yK(aK.firstChild)[0];
          wK = aK.getBoundingClientRect().height, iK = KK && KK.width ? KK.width / 27 : 7, pK = KK && KK.height ? KK.height : wK, aK.remove()
        })), {
          lineHeight: wK,
          charWidth: iK,
          textHeight: pK
        }
      }
      computeBlockGapDeco() {
        let KK = [],
          wK = this.view.viewState;
        for (let iK = 0, pK = 0;; pK++) {
          let aK = pK == wK.viewports.length ? null : wK.viewports[pK],
            AK = aK ? aK.from - 1 : this.view.state.doc.length;
          if (AK > iK) {
            let pK = (wK.lineBlockAt(AK).bottom - wK.lineBlockAt(iK).top) / this.view.scaleY;
            KK.push(JK.replace({
              widget: new Si(pK),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(iK, AK))
          }
          if (!aK) break;
          iK = aK.to + 1
        }
        return JK.set(KK)
      }
      updateDeco() {
        let KK = 1,
          wK = this.view.state.facet(wi).map((wK => (this.dynamicDecorationMap[KK++] = "function" == typeof wK) ? wK(this.view) : wK)),
          iK = !1,
          aK = this.view.state.facet(ai).map(((KK, wK) => {
            let pK = "function" == typeof KK;
            return pK && (iK = !0), pK ? KK(this.view) : KK
          }));
        for (aK.length && (this.dynamicDecorationMap[KK++] = iK, wK.push(pK.B.join(aK))), this.Yw = [this.editContextFormatting, ...wK, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; KK < this.Yw.length;) this.dynamicDecorationMap[KK++] = !1;
        this.blockWrappers = this.view.state.facet(ii).map((KK => "function" == typeof KK ? KK(this.view) : KK))
      }
      scrollIntoView(KK) {
        var wK;
        if (KK.isSnapshot) {
          let wK = this.view.viewState.lineBlockAt(KK.range.head);
          return this.view.scrollDOM.scrollTop = wK.top - KK.yMargin, void(this.view.scrollDOM.scrollLeft = KK.xMargin)
        }
        for (let WK of this.view.state.facet(yw)) try {
          if (WK(this.view, KK.range, KK)) return !0
        } catch (QK) {
          Tw(this.view.state, QK, "scroll handler")
        }
        let iK, {
            range: pK
          } = KK,
          aK = this.coordsAt(pK.head, null !== (wK = pK.assoc) && void 0 !== wK ? wK : pK.empty ? 0 : pK.head > pK.anchor ? -1 : 1);
        if (!aK) return;
        !pK.empty && (iK = this.coordsAt(pK.anchor, pK.anchor > pK.head ? -1 : 1)) && (aK = {
          left: Math.min(aK.left, iK.left),
          top: Math.min(aK.top, iK.top),
          right: Math.max(aK.right, iK.right),
          bottom: Math.max(aK.bottom, iK.bottom)
        });
        let AK = Qi(this.view),
          XK = {
            left: aK.left - AK.left,
            top: aK.top - AK.top,
            right: aK.right + AK.right,
            bottom: aK.bottom + AK.bottom
          },
          {
            offsetWidth: VK,
            offsetHeight: rK
          } = this.view.scrollDOM;
        if (function(KK, wK, iK, pK, aK, AK, XK, VK) {
            let rK = KK.ownerDocument,
              QK = rK.defaultView || window;
            for (let WK = KK, UK = !1; WK && !UK;)
              if (1 == WK.nodeType) {
                let KK, vK = WK == rK.body,
                  sK = 1,
                  jK = 1;
                if (vK) KK = kK(QK);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(WK).position) && (UK = !0), WK.scrollHeight <= WK.clientHeight && WK.scrollWidth <= WK.clientWidth) {
                    WK = WK.assignedSlot || WK.parentNode;
                    continue
                  }
                  let wK = WK.getBoundingClientRect();
                  ({
                    scaleX: sK,
                    scaleY: jK
                  } = lK(WK, wK)), KK = {
                    left: wK.left,
                    right: wK.left + WK.clientWidth * sK,
                    top: wK.top,
                    bottom: wK.top + WK.clientHeight * jK
                  }
                }
                let tK = 0,
                  RK = 0;
                if ("nearest" == aK) wK.top < KK.top + XK ? (RK = wK.top - (KK.top + XK), iK > 0 && wK.bottom > KK.bottom + RK && (RK = wK.bottom - KK.bottom + XK)) : wK.bottom > KK.bottom - XK && (RK = wK.bottom - KK.bottom + XK, iK < 0 && wK.top - RK < KK.top && (RK = wK.top - (KK.top + XK)));
                else {
                  let pK = wK.bottom - wK.top,
                    AK = KK.bottom - KK.top;
                  RK = ("center" == aK && pK <= AK ? wK.top + pK / 2 - AK / 2 : "start" == aK || "center" == aK && iK < 0 ? wK.top - XK : wK.bottom - AK + XK) - KK.top
                }
                if ("nearest" == pK ? wK.left < KK.left + AK ? (tK = wK.left - (KK.left + AK), iK > 0 && wK.right > KK.right + tK && (tK = wK.right - KK.right + AK)) : wK.right > KK.right - AK && (tK = wK.right - KK.right + AK, iK < 0 && wK.left < KK.left + tK && (tK = wK.left - (KK.left + AK))) : tK = ("center" == pK ? wK.left + (wK.right - wK.left) / 2 - (KK.right - KK.left) / 2 : "start" == pK == VK ? wK.left - AK : wK.right - (KK.right - KK.left) + AK) - KK.left, tK || RK)
                  if (vK) QK.scrollBy(tK, RK);
                  else {
                    let KK = 0,
                      iK = 0;
                    if (RK) {
                      let KK = WK.scrollTop;
                      WK.scrollTop += RK / jK, iK = (WK.scrollTop - KK) * jK
                    }
                    if (tK) {
                      let wK = WK.scrollLeft;
                      WK.scrollLeft += tK / sK, KK = (WK.scrollLeft - wK) * sK
                    }
                    wK = {
                      left: wK.left - KK,
                      top: wK.top - iK,
                      right: wK.right - KK,
                      bottom: wK.bottom - iK
                    }, KK && Math.abs(KK - tK) < 1 && (pK = "nearest"), iK && Math.abs(iK - RK) < 1 && (aK = "nearest")
                  } if (vK) break;
                (wK.top < KK.top || wK.bottom > KK.bottom || wK.left < KK.left || wK.right > KK.right) && (wK = {
                  left: Math.max(wK.left, KK.left),
                  right: Math.min(wK.right, KK.right),
                  top: Math.max(wK.top, KK.top),
                  bottom: Math.min(wK.bottom, KK.bottom)
                }), WK = WK.assignedSlot || WK.parentNode
              } else {
                if (11 != WK.nodeType) break;
                WK = WK.host
              }
          }(this.view.scrollDOM, XK, pK.head < pK.anchor ? -1 : 1, KK.x, KK.y, Math.max(Math.min(KK.xMargin, VK), -VK), Math.max(Math.min(KK.yMargin, rK), -rK), this.view.textDirection == Qw.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (aK.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || aK.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let KK = this.view.docView.lineAt(pK.head, 1);
          KK && KK.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(KK) {
        let wK = KK => KK.isWidget() || KK.children.some(wK);
        return wK(this.tile.resolveBlock(KK, 1).tile)
      }
      destroy() {
        Zi(this.tile)
      }
    }

    function Zi(KK, wK) {
      let iK = null === wK || void 0 === wK ? void 0 : wK.get(KK);
      if (1 != iK) {
        null == iK && KK.destroy();
        for (let iK of KK.children) Zi(iK, wK)
      }
    }

    function xi(KK, wK) {
      let iK = KK.observer.selectionRange;
      if (!iK.focusNode) return null;
      let pK = Xw(iK.focusNode, iK.focusOffset),
        aK = Vw(iK.focusNode, iK.focusOffset),
        AK = pK || aK;
      if (aK && pK && aK.node != pK.node) {
        let wK = ji.get(aK.node);
        if (!wK || wK.isText() && wK.text != aK.node.nodeValue) AK = aK;
        else if (KK.docView.lastCompositionAfterCursor) {
          let KK = ji.get(pK.node);
          !KK || KK.isText() && KK.text != pK.node.nodeValue || (AK = aK)
        }
      }
      if (KK.docView.lastCompositionAfterCursor = AK != pK, !AK) return null;
      let XK = wK - AK.offset;
      return {
        from: XK,
        to: XK + AK.node.nodeValue.length,
        node: AK.node
      }
    }
    let yi = class {
      constructor() {
        this.changes = []
      }
      compareRange(KK, wK) {
        eK(KK, wK, this.changes)
      }
      comparePoint(KK, wK) {
        eK(KK, wK, this.changes)
      }
      boundChange(KK) {
        eK(KK, KK, this.changes)
      }
    };
    class zi {
      constructor() {
        this.changes = []
      }
      compareRange(KK, wK) {
        eK(KK, wK, this.changes)
      }
      comparePoint() {}
      boundChange(KK) {
        eK(KK, KK, this.changes)
      }
    }
    class Si extends CK {
      constructor(KK) {
        super(), this.height = KK
      }
      toDOM() {
        let KK = document.createElement("div");
        return KK.className = "cm-gap", this.updateDOM(KK), KK
      }
      eq(KK) {
        return KK.height == this.height
      }
      updateDOM(KK) {
        return KK.style.height = this.height + "px", !0
      }
      get editable() {
        return !0
      }
      get estimatedHeight() {
        return this.height
      }
      ignoreEvent() {
        return !1
      }
    }

    function mi(KK, wK, iK) {
      let pK = KK.lineBlockAt(wK);
      if (Array.isArray(pK.type)) {
        let KK;
        for (let aK of pK.type) {
          if (aK.from > wK) break;
          if (!(aK.to < wK)) {
            if (aK.from < wK && aK.to > wK) return aK;
            KK && (aK.type != DK.Text || KK.type == aK.type && !(iK < 0 ? aK.from < wK : aK.to > wK)) || (KK = aK)
          }
        }
        return KK || pK
      }
      return pK
    }

    function Ti(KK, wK, iK, pK) {
      let aK = KK.state.doc.lineAt(wK.head),
        AK = KK.bidiSpans(aK),
        XK = KK.textDirectionAt(aK.from);
      for (let VK = wK, rK = null;;) {
        let wK = bw(aK, AK, XK, VK, iK),
          QK = Nw;
        if (!wK) {
          if (aK.number == (iK ? KK.state.doc.lines : 1)) return VK;
          QK = "\n", aK = KK.state.doc.line(aK.number + (iK ? 1 : -1)), AK = KK.bidiSpans(aK), wK = KK.visualLineSide(aK, !iK)
        }
        if (rK) {
          if (!rK(QK)) return VK
        } else {
          if (!pK) return wK;
          rK = pK(QK)
        }
        VK = wK
      }
    }

    function Gi(KK, wK, iK) {
      for (;;) {
        let pK = 0;
        for (let aK of KK) aK.between(wK - 1, wK + 1, ((KK, aK, AK) => {
          if (wK > KK && wK < aK) {
            let AK = pK || iK || (wK - KK < aK - wK ? -1 : 1);
            wK = AK < 0 ? KK : aK, pK = AK
          }
        }));
        if (!pK) return wK
      }
    }

    function Ei(KK, wK) {
      let iK = null;
      for (let aK = 0; aK < wK.bv.length; aK++) {
        let AK = wK.bv[aK],
          XK = null;
        if (AK.empty) {
          let wK = Gi(KK, AK.from, 0);
          wK != AK.from && (XK = pK.i.cursor(wK, -1))
        } else {
          let wK = Gi(KK, AK.from, -1),
            iK = Gi(KK, AK.to, 1);
          wK == AK.from && iK == AK.to || (XK = pK.i.range(AK.from == AK.anchor ? wK : iK, AK.from == AK.head ? wK : iK))
        }
        XK && (iK || (iK = wK.bv.slice()), iK[aK] = XK)
      }
      return iK ? pK.i.create(iK, wK.mainIndex) : wK
    }

    function ki(KK, wK, iK) {
      let aK = Gi(KK.state.facet(Ai).map((wK => wK(KK))), iK.from, wK.head > iK.from ? -1 : 1);
      return aK == iK.from ? iK : pK.i.cursor(aK, aK < iK.from ? 1 : -1)
    }
    class li {
      constructor(KK, wK) {
        this.pos = KK, this.assoc = wK
      }
    }

    function ni(KK, wK, iK, aK) {
      let AK, XK = KK.contentDOM.getBoundingClientRect(),
        VK = XK.top + KK.viewState.paddingTop,
        {
          x: rK,
          y: QK
        } = wK,
        WK = QK - VK;
      for (;;) {
        if (WK < 0) return new li(0, 1);
        if (WK > KK.viewState.docHeight) return new li(KK.state.doc.length, -1);
        if (AK = KK.elementAtHeight(WK), null == aK) break;
        if (AK.type == DK.Text) {
          if (aK < 0 ? AK.to < KK.viewport.from : AK.from > KK.viewport.to) break;
          let wK = KK.docView.coordsAt(aK < 0 ? AK.from : AK.to, aK > 0 ? -1 : 1);
          if (wK && (aK < 0 ? wK.top <= WK + VK : wK.bottom >= WK + VK)) break
        }
        let wK = KK.viewState.heightOracle.textHeight / 2;
        WK = aK > 0 ? AK.bottom + wK : AK.top - wK
      }
      if (KK.viewport.from >= AK.to || KK.viewport.to <= AK.from) {
        if (iK) return null;
        if (AK.type == DK.Text) {
          let wK = function(KK, wK, iK, aK, AK) {
            let XK = Math.round((aK - wK.left) * KK.defaultCharacterWidth);
            if (KK.lineWrapping && iK.height > 1.5 * KK.defaultLineHeight) {
              let wK = KK.viewState.heightOracle.textHeight;
              XK += Math.floor((AK - iK.top - .5 * (KK.defaultLineHeight - wK)) / wK) * KK.viewState.heightOracle.lineLength
            }
            let VK = KK.state.sliceDoc(iK.from, iK.to);
            return iK.from + (0, pK.$)(VK, XK, KK.state.tabSize)
          }(KK, XK, AK, rK, QK);
          return new li(wK, wK == AK.from ? 1 : -1)
        }
      }
      if (AK.type != DK.Text) return WK < (AK.top + AK.bottom) / 2 ? new li(AK.from, 1) : new li(AK.to, -1);
      let UK = KK.docView.lineAt(AK.from, 2);
      return UK && UK.length == AK.length || (UK = KK.docView.lineAt(AK.from, -2)), new Bi(KK, rK, QK, KK.textDirectionAt(AK.from)).scanTile(UK, AK.from)
    }
    class Bi {
      constructor(KK, wK, iK, pK) {
        this.view = KK, this.x = wK, this.y = iK, this.baseDir = pK, this.line = null, this.spans = null
      }
      bidiSpansAt(KK) {
        return (!this.line || this.line.from > KK || this.line.to < KK) && (this.line = this.view.state.doc.lineAt(KK), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(KK, wK) {
        let {
          line: iK,
          spans: pK
        } = this.bidiSpansAt(KK);
        return pK[Yw.find(pK, KK - iK.from, -1, wK)].level == this.baseDir
      }
      dirAt(KK, wK) {
        let {
          line: iK,
          spans: pK
        } = this.bidiSpansAt(KK);
        return pK[Yw.find(pK, KK - iK.from, -1, wK)].dir
      }
      bidiIn(KK, wK) {
        let {
          spans: iK,
          line: pK
        } = this.bidiSpansAt(KK);
        return iK.length > 1 || iK.length && (iK[0].level != this.baseDir || iK[0].to + pK.from < wK)
      }
      scan(KK, wK) {
        let iK, pK, aK, AK = 0,
          XK = KK.length - 1,
          VK = new Set,
          rK = this.bidiIn(KK[0], KK[XK]),
          QK = -1,
          WK = 1e9;
        KK: for (; AK < XK;) {
          let UK = XK - AK,
            vK = AK + XK >> 1;
          wK: if (VK.has(vK)) {
            let KK = AK + Math.floor(Math.random() * UK);
            for (let wK = 0; wK < UK; wK++) {
              if (!VK.has(KK)) {
                vK = KK;
                break wK
              }
              KK++, KK == XK && (KK = AK)
            }
            break KK
          } VK.add(vK);
          let sK = wK(vK);
          if (sK)
            for (let wK = 0; wK < sK.length; wK++) {
              let VK = sK[wK],
                UK = 0;
              if (!(0 == VK.width && sK.length > 1)) {
                if (VK.bottom < this.y)(!iK || iK.bottom < VK.bottom) && (iK = VK), UK = 1;
                else if (VK.top > this.y)(!pK || pK.top > VK.top) && (pK = VK), UK = -1;
                else {
                  let KK = VK.left > this.x ? this.x - VK.left : VK.right < this.x ? this.x - VK.right : 0,
                    wK = Math.abs(KK);
                  wK < WK && (QK = vK, WK = wK, aK = VK), KK && (UK = KK < 0 == (this.baseDir == Qw.LTR) ? -1 : 1)
                } - 1 != UK || rK && !this.baseDirAt(KK[vK], 1) ? 1 != UK || rK && !this.baseDirAt(KK[vK + 1], -1) || (AK = vK + 1) : XK = vK
              }
            }
        }
        if (!aK) {
          let aK = iK && (!pK || this.y - iK.bottom < pK.top - this.y) ? iK : pK;
          return this.y = (aK.top + aK.bottom) / 2, this.scan(KK, wK)
        }
        if (WK) {
          if (iK && iK.bottom > aK.top) return this.y = iK.bottom - 1, this.scan(KK, wK);
          if (pK && pK.top < aK.bottom) return this.y = pK.top + 1, this.scan(KK, wK)
        }
        let UK = (rK ? this.dirAt(KK[QK], 1) : this.baseDir) == Qw.LTR;
        return {
          i: QK,
          after: this.x > (aK.left + aK.right) / 2 == UK
        }
      }
      scanText(KK, wK) {
        let iK = [];
        for (let AK = 0; AK < KK.length; AK = (0, pK.X)(KK.text, AK)) iK.push(wK + AK);
        iK.push(wK + KK.length);
        let aK = this.scan(iK, (pK => {
          let aK = iK[pK] - wK,
            AK = iK[pK + 1] - wK;
          return pw(KK.dom, aK, AK).getClientRects()
        }));
        return aK.after ? new li(iK[aK.i + 1], -1) : new li(iK[aK.i], 1)
      }
      scanTile(KK, wK) {
        if (!KK.length) return new li(wK, 1);
        if (1 == KK.children.length) {
          let iK = KK.children[0];
          if (iK.isText()) return this.scanText(iK, wK);
          if (iK.isComposite()) return this.scanTile(iK, wK)
        }
        let iK = [wK];
        for (let XK = 0, VK = wK; XK < KK.children.length; XK++) iK.push(VK += KK.children[XK].length);
        let pK = this.scan(iK, (wK => {
            let iK = KK.children[wK];
            return 48 & iK.flags ? null : (1 == iK.dom.nodeType ? iK.dom : pw(iK.dom, 0, iK.length)).getClientRects()
          })),
          aK = KK.children[pK.i],
          AK = iK[pK.i];
        return aK.isText() ? this.scanText(aK, AK) : aK.isComposite() ? this.scanTile(aK, AK) : pK.after ? new li(iK[pK.i + 1], -1) : new li(AK, 1)
      }
    }
    const Kp = "\uffff";
    class wp {
      constructor(KK, wK) {
        this.points = KK, this.view = wK, this.text = "", this.lineSeparator = wK.state.facet(pK.m.lineSeparator)
      }
      append(KK) {
        this.text += KK
      }
      lineBreak() {
        this.text += Kp
      }
      readRange(KK, wK) {
        if (!KK) return this;
        let iK = KK.parentNode;
        for (let pK = KK;;) {
          this.findPointBefore(iK, pK);
          let KK = this.text.length;
          this.readNode(pK);
          let aK = ji.get(pK),
            AK = pK.nextSibling;
          if (AK == wK) {
            (null === aK || void 0 === aK ? void 0 : aK.breakAfter) && !AK && iK != this.view.contentDOM && this.lineBreak();
            break
          }
          let XK = ji.get(AK);
          (aK && XK ? aK.breakAfter : (aK ? aK.breakAfter : mK(pK)) || mK(AK) && ("BR" != pK.nodeName || (null === aK || void 0 === aK ? void 0 : aK.isWidget())) && this.text.length > KK) && !pp(AK, wK) && this.lineBreak(), pK = AK
        }
        return this.findPointBefore(iK, wK), this
      }
      readTextNode(KK) {
        let wK = KK.nodeValue;
        for (let iK of this.points) iK.node == KK && (iK.pos = this.text.length + Math.min(iK.offset, wK.length));
        for (let iK = 0, pK = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let aK, AK = -1,
            XK = 1;
          if (this.lineSeparator ? (AK = wK.indexOf(this.lineSeparator, iK), XK = this.lineSeparator.length) : (aK = pK.exec(wK)) && (AK = aK.index, XK = aK[0].length), this.append(wK.slice(iK, AK < 0 ? wK.length : AK)), AK < 0) break;
          if (this.lineBreak(), XK > 1)
            for (let wK of this.points) wK.node == KK && wK.pos > this.text.length && (wK.pos -= XK - 1);
          iK = AK + XK
        }
      }
      readNode(KK) {
        let wK = ji.get(KK),
          iK = wK && wK.overrideDOMText;
        if (null != iK) {
          this.findPointInside(KK, iK.length);
          for (let KK = iK.iter(); !KK.next().done;) KK.lineBreak ? this.lineBreak() : this.append(KK.value)
        } else 3 == KK.nodeType ? this.readTextNode(KK) : "BR" == KK.nodeName ? KK.nextSibling && this.lineBreak() : 1 == KK.nodeType && this.readRange(KK.firstChild, null)
      }
      findPointBefore(KK, wK) {
        for (let iK of this.points) iK.node == KK && KK.childNodes[iK.offset] == wK && (iK.pos = this.text.length)
      }
      findPointInside(KK, wK) {
        for (let iK of this.points)(3 == KK.nodeType ? iK.node == KK : KK.contains(iK.node)) && (iK.pos = this.text.length + (ip(KK, iK.node, iK.offset) ? wK : 0))
      }
    }

    function ip(KK, wK, iK) {
      for (;;) {
        if (!wK || iK < GK(wK)) return !1;
        if (wK == KK) return !0;
        iK = SK(wK) + 1, wK = wK.parentNode
      }
    }

    function pp(KK, wK) {
      let iK;
      for (; KK != wK && KK; KK = KK.nextSibling) {
        let wK = ji.get(KK);
        if (!(null === wK || void 0 === wK ? void 0 : wK.isWidget())) return !1;
        wK && (iK || (iK = [])).push(wK)
      }
      if (iK)
        for (let pK of iK) {
          let KK = pK.overrideDOMText;
          if (null === KK || void 0 === KK ? void 0 : KK.length) return !1
        }
      return !0
    }
    class ap {
      constructor(KK, wK) {
        this.node = KK, this.offset = wK, this.pos = -1
      }
    }
    class Ap {
      constructor(KK, wK, iK, aK) {
        this.typeOver = aK, this.bounds = null, this.text = "", this.domChanged = wK > -1;
        let {
          impreciseHead: AK,
          impreciseAnchor: XK
        } = KK.docView, VK = KK.state.selection;
        if (KK.state.readOnly && wK > -1) this.newSel = null;
        else if (wK > -1 && (this.bounds = Xp(KK.docView.tile, wK, iK, 0))) {
          let wK = AK || XK ? [] : function(KK) {
              let wK = [];
              if (KK.root.activeElement != KK.contentDOM) return wK;
              let {
                anchorNode: iK,
                anchorOffset: pK,
                focusNode: aK,
                focusOffset: AK
              } = KK.observer.selectionRange;
              iK && (wK.push(new ap(iK, pK)), aK == iK && AK == pK || wK.push(new ap(aK, AK)));
              return wK
            }(KK),
            iK = new wp(wK, KK);
          iK.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = iK.text, this.newSel = function(KK, wK) {
            if (0 == KK.length) return null;
            let iK = KK[0].pos,
              aK = 2 == KK.length ? KK[1].pos : iK;
            return iK > -1 && aK > -1 ? pK.i.single(iK + wK, aK + wK) : null
          }(wK, this.bounds.from)
        } else {
          let wK = KK.observer.selectionRange,
            iK = AK && AK.node == wK.focusNode && AK.offset == wK.focusOffset || !ZK(KK.contentDOM, wK.focusNode) ? VK.main.head : KK.docView.posFromDOM(wK.focusNode, wK.focusOffset),
            aK = XK && XK.node == wK.anchorNode && XK.offset == wK.anchorOffset || !ZK(KK.contentDOM, wK.anchorNode) ? VK.main.anchor : KK.docView.posFromDOM(wK.anchorNode, wK.anchorOffset),
            rK = KK.viewport;
          if ((IK.ios || IK.chrome) && VK.main.empty && iK != aK && (rK.from > 0 || rK.to < KK.state.doc.length)) {
            let wK = Math.min(iK, aK),
              pK = Math.max(iK, aK),
              AK = rK.from - wK,
              XK = rK.to - pK;
            0 != AK && 1 != AK && 0 != wK || 0 != XK && -1 != XK && pK != KK.state.doc.length || (iK = 0, aK = KK.state.doc.length)
          }
          if (KK.inputState.composing > -1 && VK.bv.length > 1) this.newSel = VK.replaceRange(pK.i.range(aK, iK));
          else if (KK.lineWrapping && aK == iK && (!VK.main.empty || VK.main.head != iK) && KK.inputState.lastTouchTime > Date.now() - 100) {
            let wK = KK.coordsAtPos(iK, -1),
              aK = 0;
            wK && (aK = KK.inputState.lastTouchY <= wK.bottom ? -1 : 1), this.newSel = pK.i.create([pK.i.cursor(iK, aK)])
          } else this.newSel = pK.i.single(aK, iK)
        }
      }
    }

    function Xp(KK, wK, iK, pK) {
      if (KK.isComposite()) {
        let aK = -1,
          AK = -1,
          XK = -1,
          VK = -1;
        for (let rK = 0, QK = pK, WK = pK; rK < KK.children.length; rK++) {
          let pK = KK.children[rK],
            UK = QK + pK.length;
          if (QK < wK && UK > iK) return Xp(pK, wK, iK, QK);
          if (UK >= wK && -1 == aK && (aK = rK, AK = QK), QK > iK && pK.dom.parentNode == KK.dom) {
            XK = rK, VK = WK;
            break
          }
          WK = UK, QK = UK + pK.breakAfter
        }
        return {
          from: AK,
          to: VK < 0 ? pK + KK.length : VK,
          startDOM: (aK ? KK.children[aK - 1].dom.nextSibling : null) || KK.dom.firstChild,
          endDOM: XK < KK.children.length && XK >= 0 ? KK.children[XK].dom : null
        }
      }
      return KK.isText() ? {
        from: pK,
        to: pK + KK.length,
        startDOM: KK.dom,
        endDOM: KK.dom.nextSibling
      } : null
    }

    function Vp(KK, wK) {
      let iK, {
          newSel: aK
        } = wK,
        {
          state: AK
        } = KK,
        XK = AK.selection.main,
        VK = KK.inputState.lastKeyTime > Date.now() - 100 ? KK.inputState.lastKeyCode : -1;
      if (wK.bounds) {
        let {
          from: KK,
          to: aK
        } = wK.bounds, rK = XK.from, QK = null;
        (8 === VK || IK.android && wK.text.length < aK - KK) && (rK = XK.to, QK = "end");
        let WK, UK, vK = AK.doc.sliceString(KK, aK, Kp);
        !XK.empty && XK.from >= KK && XK.to <= aK && (wK.typeOver || vK != wK.text) && vK.slice(0, XK.from - KK) == wK.text.slice(0, XK.from - KK) && vK.slice(XK.to - KK) == wK.text.slice(WK = wK.text.length - (vK.length - (XK.to - KK))) ? iK = {
          from: XK.from,
          to: XK.to,
          insert: pK.J.of(wK.text.slice(XK.from - KK, WK).split(Kp))
        } : (UK = Qp(vK, wK.text, rK - KK, QK)) && (IK.chrome && 13 == VK && UK.toB == UK.from + 2 && wK.text.slice(UK.from, UK.toB) == Kp + Kp && UK.toB--, iK = {
          from: KK + UK.from,
          to: KK + UK.toA,
          insert: pK.J.of(wK.text.slice(UK.from, UK.toB).split(Kp))
        })
      } else aK && (!KK.hasFocus && AK.facet(Gw) || Wp(aK, XK)) && (aK = null);
      if (!iK && !aK) return !1;
      if ((IK.mac || IK.android) && iK && iK.from == iK.to && iK.from == XK.head - 1 && /^\. ?$/.test(iK.insert.toString()) && "off" == KK.contentDOM.getAttribute("autocorrect") ? (aK && 2 == iK.insert.length && (aK = pK.i.single(aK.main.anchor - 1, aK.main.head - 1)), iK = {
          from: iK.from,
          to: iK.to,
          insert: pK.J.of([iK.insert.toString().replace(".", " ")])
        }) : AK.doc.lineAt(XK.from).to < XK.to && KK.docView.lineHasWidget(XK.to) && KK.inputState.insertingTextAt > Date.now() - 50 ? iK = {
          from: XK.from,
          to: XK.to,
          insert: AK.toText(KK.inputState.insertingText)
        } : IK.chrome && iK && iK.from == iK.to && iK.from == XK.head && "\n " == iK.insert.toString() && KK.lineWrapping && (aK && (aK = pK.i.single(aK.main.anchor - 1, aK.main.head - 1)), iK = {
          from: XK.from,
          to: XK.to,
          insert: pK.J.of([" "])
        }), iK) return rp(KK, iK, aK, VK);
      if (aK && !Wp(aK, XK)) {
        let wK = !1,
          iK = "select";
        return KK.inputState.lastSelectionTime > Date.now() - 50 && ("select" == KK.inputState.lastSelectionOrigin && (wK = !0), iK = KK.inputState.lastSelectionOrigin, "select.pointer" == iK && (aK = Ei(AK.facet(Ai).map((wK => wK(KK))), aK))), KK.dispatch({
          selection: aK,
          scrollIntoView: wK,
          userEvent: iK
        }), !0
      }
      return !1
    }

    function rp(KK, wK, iK) {
      let aK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (IK.ios && KK.inputState.flushIOSKey(wK)) return !0;
      let AK = KK.state.selection.main;
      if (IK.android && (wK.to == AK.to && (wK.from == AK.from || wK.from == AK.from - 1 && " " == KK.state.sliceDoc(wK.from, AK.from)) && 1 == wK.insert.length && 2 == wK.insert.lines && aw(KK.contentDOM, "Enter", 13) || (wK.from == AK.from - 1 && wK.to == AK.to && 0 == wK.insert.length || 8 == aK && wK.insert.length < wK.to - wK.from && wK.to > AK.head) && aw(KK.contentDOM, "Backspace", 8) || wK.from == AK.from && wK.to == AK.to + 1 && 0 == wK.insert.length && aw(KK.contentDOM, "Delete", 46))) return !0;
      let XK, VK = wK.insert.toString();
      KK.inputState.composing >= 0 && KK.inputState.composing++;
      let rK = () => XK || (XK = function(KK, wK, iK) {
        let aK, AK = KK.state,
          XK = AK.selection.main,
          VK = -1;
        if (wK.from == wK.to && wK.from < XK.from || wK.from > XK.to) {
          let iK = wK.from < XK.from ? -1 : 1,
            pK = iK < 0 ? XK.from : XK.to,
            aK = Gi(AK.facet(Ai).map((wK => wK(KK))), pK, iK);
          wK.from == aK && (VK = aK)
        }
        if (VK > -1) aK = {
          changes: wK,
          selection: pK.i.cursor(wK.from + wK.insert.length, -1)
        };
        else if (wK.from >= XK.from && wK.to <= XK.to && wK.to - wK.from >= (XK.to - XK.from) / 3 && (!iK || iK.main.empty && iK.main.from == wK.from + wK.insert.length) && KK.inputState.composing < 0) {
          let iK = XK.from < wK.from ? AK.sliceDoc(XK.from, wK.from) : "",
            pK = XK.to > wK.to ? AK.sliceDoc(wK.to, XK.to) : "";
          aK = AK.replaceSelection(KK.state.toText(iK + wK.insert.sliceString(0, void 0, KK.state.lineBreak) + pK))
        } else {
          let VK = AK.changes(wK),
            rK = iK && iK.main.to <= VK.newLength ? iK.main : void 0;
          if (AK.selection.bv.length > 1 && (KK.inputState.composing >= 0 || KK.inputState.compositionPendingChange) && wK.to <= XK.to + 10 && wK.to >= XK.to - 10) {
            let QK, WK = KK.state.sliceDoc(wK.from, wK.to),
              UK = iK && xi(KK, iK.main.head);
            if (UK) {
              let KK = wK.insert.length - (wK.to - wK.from);
              QK = {
                from: UK.from,
                to: UK.to - KK
              }
            } else QK = KK.state.doc.lineAt(XK.head);
            let vK = XK.to - wK.to;
            aK = AK.changeByRange((iK => {
              if (iK.from == XK.from && iK.to == XK.to) return {
                changes: VK,
                range: rK || iK.map(VK)
              };
              let aK = iK.to - vK,
                UK = aK - WK.length;
              if (KK.state.sliceDoc(UK, aK) != WK || aK >= QK.from && UK <= QK.to) return {
                range: iK
              };
              let sK = AK.changes({
                  from: UK,
                  to: aK,
                  insert: wK.insert
                }),
                jK = iK.to - XK.to;
              return {
                changes: sK,
                range: rK ? pK.i.range(Math.max(0, rK.anchor + jK), Math.max(0, rK.head + jK)) : iK.map(sK)
              }
            }))
          } else aK = {
            changes: VK,
            selection: rK && AK.selection.replaceRange(rK)
          }
        }
        let rK = "input.type";
        (KK.composing || KK.inputState.compositionPendingChange && KK.inputState.compositionEndedAt > Date.now() - 50) && (KK.inputState.compositionPendingChange = !1, rK += ".compose", KK.inputState.compositionFirstChange && (rK += ".start", KK.inputState.compositionFirstChange = !1));
        return AK.update(aK, {
          userEvent: rK,
          scrollIntoView: !0
        })
      }(KK, wK, iK));
      return KK.state.facet(fw).some((iK => iK(KK, wK.from, wK.to, VK, rK))) || KK.dispatch(rK()), !0
    }

    function Qp(KK, wK, iK, pK) {
      let aK = Math.min(KK.length, wK.length),
        AK = 0;
      for (; AK < aK && KK.charCodeAt(AK) == wK.charCodeAt(AK);) AK++;
      if (AK == aK && KK.length == wK.length) return null;
      let XK = KK.length,
        VK = wK.length;
      for (; XK > 0 && VK > 0 && KK.charCodeAt(XK - 1) == wK.charCodeAt(VK - 1);) XK--, VK--;
      if ("end" == pK) {
        iK -= XK + Math.max(0, AK - Math.min(XK, VK)) - AK
      }
      if (XK < AK && KK.length < wK.length) {
        AK -= iK <= AK && iK >= XK ? AK - iK : 0, VK = AK + (VK - XK), XK = AK
      } else if (VK < AK) {
        AK -= iK <= AK && iK >= VK ? AK - iK : 0, XK = AK + (XK - VK), VK = AK
      }
      return {
        from: AK,
        toA: XK,
        toB: VK
      }
    }

    function Wp(KK, wK) {
      return wK.head == KK.main.head && wK.anchor == KK.main.anchor
    }
    class Up {
      setSelectionOrigin(KK) {
        this.lastSelectionOrigin = KK, this.lastSelectionTime = Date.now()
      }
      constructor(KK) {
        this.view = KK, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = KK.hasFocus, IK.safari && KK.contentDOM.addEventListener("input", (() => null)), IK.gecko && function(KK) {
          ep.has(KK) || (ep.add(KK), KK.addEventListener("copy", (() => {})), KK.addEventListener("cut", (() => {})))
        }(KK.contentDOM.ownerDocument)
      }
      handleEvent(KK) {
        (function(KK, wK) {
          if (!wK.bubbles) return !0;
          if (wK.defaultPrevented) return !1;
          for (let iK, pK = wK.target; pK != KK.contentDOM; pK = pK.parentNode)
            if (!pK || 11 == pK.nodeType || (iK = ji.get(pK)) && iK.isWidget() && !iK.isHidden && iK.widget.ignoreEvent(wK)) return !1;
          return !0
        })(this.view, KK) && !this.ignoreDuringComposition(KK) && ("keydown" == KK.type && this.keydown(KK) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(KK.type, KK))) : this.runHandlers(KK.type, KK)))
      }
      runHandlers(KK, wK) {
        let iK = this.handlers[KK];
        if (iK) {
          for (let KK of iK.observers) KK(this.view, wK);
          for (let KK of iK.handlers) {
            if (wK.defaultPrevented) break;
            if (KK(this.view, wK)) {
              wK.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(KK) {
        let wK = sp(KK),
          iK = this.handlers,
          pK = this.view.contentDOM;
        for (let aK in wK)
          if ("scroll" != aK) {
            let KK = !wK[aK].handlers.length,
              AK = iK[aK];
            AK && KK != !AK.handlers.length && (pK.removeEventListener(aK, this.handleEvent), AK = null), AK || pK.addEventListener(aK, this.handleEvent, {
              passive: KK
            })
          } for (let aK in iK) "scroll" == aK || wK[aK] || pK.removeEventListener(aK, this.handleEvent);
        this.handlers = wK
      }
      keydown(KK) {
        if (this.lastKeyCode = KK.keyCode, this.lastKeyTime = Date.now(), 9 == KK.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != KK.keyCode && Rp.indexOf(KK.keyCode) < 0 && (this.tabFocusMode = -1), IK.android && IK.chrome && !KK.synthetic && (13 == KK.keyCode || 8 == KK.keyCode)) return this.view.observer.delayAndroidKey(KK.key, KK.keyCode), !0;
        let wK;
        return !IK.ios || KK.synthetic || KK.altKey || KK.metaKey || KK.shiftKey || !((wK = jp.find((wK => wK.keyCode == KK.keyCode))) && !KK.ctrlKey || tp.indexOf(KK.key) > -1 && KK.ctrlKey) ? (229 != KK.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = wK || KK, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(KK) {
        let wK = this.pendingIOSKey;
        return !!wK && (!("Enter" == wK.key && KK && KK.from < KK.to && /^\S+$/.test(KK.insert.toString())) && (this.pendingIOSKey = void 0, aw(this.view.contentDOM, wK.key, wK.keyCode, wK instanceof KeyboardEvent ? wK : void 0)))
      }
      ignoreDuringComposition(KK) {
        return !(!/^key/.test(KK.type) || KK.synthetic) && (this.composing > 0 || !!(IK.safari && !IK.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(KK) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = KK
      }
      update(KK) {
        this.view.observer.update(KK), this.mouseSelection && this.mouseSelection.update(KK), this.draggedContent && KK.docChanged && (this.draggedContent = this.draggedContent.map(KK.changes)), KK.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function vp(KK, wK) {
      return (iK, pK) => {
        try {
          return wK.call(KK, pK, iK)
        } catch (aK) {
          Tw(iK.state, aK)
        }
      }
    }

    function sp(KK) {
      let wK = Object.create(null);

      function iK(KK) {
        return wK[KK] || (wK[KK] = {
          observers: [],
          handlers: []
        })
      }
      for (let pK of KK) {
        let KK = pK.spec,
          wK = KK && KK.plugin.domEventHandlers,
          aK = KK && KK.plugin.domEventObservers;
        if (wK)
          for (let AK in wK) {
            let KK = wK[AK];
            KK && iK(AK).handlers.push(vp(pK.value, KK))
          }
        if (aK)
          for (let AK in aK) {
            let KK = aK[AK];
            KK && iK(AK).observers.push(vp(pK.value, KK))
          }
      }
      for (let pK in Yp) iK(pK).handlers.push(Yp[pK]);
      for (let pK in qp) iK(pK).observers.push(qp[pK]);
      return wK
    }
    const jp = [{
        key: "Backspace",
        keyCode: 8,
        inputType: "deleteContentBackward"
      }, {
        key: "Enter",
        keyCode: 13,
        inputType: "insertParagraph"
      }, {
        key: "Enter",
        keyCode: 13,
        inputType: "insertLineBreak"
      }, {
        key: "Delete",
        keyCode: 46,
        inputType: "deleteContentForward"
      }],
      tp = "dthko",
      Rp = [16, 17, 18, 20, 91, 92, 224, 225];

    function cp(KK) {
      return .7 * Math.max(0, KK) + 8
    }
    class Pp {
      constructor(KK, wK, iK, aK) {
        this.view = KK, this.startEvent = wK, this.style = iK, this.mustSelect = aK, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = wK, this.scrollParents = nK(KK.contentDOM), this.atoms = KK.state.facet(Ai).map((wK => wK(KK)));
        let AK = KK.contentDOM.ownerDocument;
        AK.addEventListener("mousemove", this.move = this.move.bind(this)), AK.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = wK.shiftKey, this.multiple = KK.state.facet(pK.m.allowMultipleSelections) && function(KK, wK) {
          let iK = KK.state.facet(Dw);
          return iK.length ? iK[0](wK) : IK.mac ? wK.metaKey : wK.ctrlKey
        }(KK, wK), this.dragging = !(! function(KK, wK) {
          let {
            main: iK
          } = KK.state.selection;
          if (iK.empty) return !1;
          let pK = FK(KK.root);
          if (!pK || 0 == pK.rangeCount) return !0;
          let aK = pK.getRangeAt(0).getClientRects();
          for (let AK = 0; AK < aK.length; AK++) {
            let KK = aK[AK];
            if (KK.left <= wK.clientX && KK.right >= wK.clientX && KK.top <= wK.clientY && KK.bottom >= wK.clientY) return !0
          }
          return !1
        }(KK, wK) || 1 != Dp(wK)) && null
      }
      start(KK) {
        !1 === this.dragging && this.select(KK)
      }
      move(KK) {
        if (0 == KK.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (wK = this.startEvent, iK = KK, Math.max(Math.abs(wK.clientX - iK.clientX), Math.abs(wK.clientY - iK.clientY)) < 10)) return;
        var wK, iK;
        this.select(this.lastEvent = KK);
        let pK = 0,
          aK = 0,
          AK = 0,
          XK = 0,
          VK = this.view.win.innerWidth,
          rK = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: AK,
          right: VK
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: XK,
          bottom: rK
        } = this.scrollParents.y.getBoundingClientRect());
        let QK = Qi(this.view);
        KK.clientX - QK.left <= AK + 6 ? pK = -cp(AK - KK.clientX) : KK.clientX + QK.right >= VK - 6 && (pK = cp(KK.clientX - VK)), KK.clientY - QK.top <= XK + 6 ? aK = -cp(XK - KK.clientY) : KK.clientY + QK.bottom >= rK - 6 && (aK = cp(KK.clientY - rK)), this.setScrollSpeed(pK, aK)
      }
      up(KK) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || KK.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let KK = this.view.contentDOM.ownerDocument;
        KK.removeEventListener("mousemove", this.move), KK.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(KK, wK) {
        this.scrollSpeed = {
          x: KK,
          y: wK
        }, KK || wK ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: KK,
          y: wK
        } = this.scrollSpeed;
        KK && this.scrollParents.x && (this.scrollParents.x.scrollLeft += KK, KK = 0), wK && this.scrollParents.y && (this.scrollParents.y.scrollTop += wK, wK = 0), (KK || wK) && this.view.win.scrollBy(KK, wK), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(KK) {
        let {
          view: wK
        } = this, iK = Ei(this.atoms, this.style.get(KK, this.extend, this.multiple));
        !this.mustSelect && iK.eq(wK.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: iK,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(KK) {
        KK.transactions.some((KK => KK.isUserEvent("input.type"))) ? this.destroy() : this.style.update(KK) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const Yp = Object.create(null),
      qp = Object.create(null),
      gp = IK.ie && IK.ie_version < 15 || IK.ios && IK.webkit_version < 604;

    function Ip(KK, wK, iK) {
      for (let pK of KK.facet(wK)) iK = pK(iK, KK);
      return iK
    }

    function Lp(KK, wK) {
      wK = Ip(KK.state, ow, wK);
      let iK, {
          state: aK
        } = KK,
        AK = 1,
        XK = aK.toText(wK),
        VK = XK.lines == aK.selection.bv.length;
      if (null != Mp && aK.selection.bv.every((KK => KK.empty)) && Mp == XK.toString()) {
        let KK = -1;
        iK = aK.changeByRange((iK => {
          let rK = aK.doc.lineAt(iK.from);
          if (rK.from == KK) return {
            range: iK
          };
          KK = rK.from;
          let QK = aK.toText((VK ? XK.line(AK++).text : wK) + aK.lineBreak);
          return {
            changes: {
              from: rK.from,
              insert: QK
            },
            range: pK.i.cursor(iK.from + QK.length)
          }
        }))
      } else iK = VK ? aK.changeByRange((KK => {
        let wK = XK.line(AK++);
        return {
          changes: {
            from: KK.from,
            to: KK.to,
            insert: wK.text
          },
          range: pK.i.cursor(KK.from + wK.length)
        }
      })) : aK.replaceSelection(XK);
      KK.dispatch(iK, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function Hp(KK, wK, iK, aK) {
      if (1 == aK) return pK.i.cursor(wK, iK);
      if (2 == aK) return function(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          aK = KK.charCategorizer(wK),
          AK = KK.doc.lineAt(wK),
          XK = wK - AK.from;
        if (0 == AK.length) return pK.i.cursor(wK);
        0 == XK ? iK = 1 : XK == AK.length && (iK = -1);
        let VK = XK,
          rK = XK;
        iK < 0 ? VK = (0, pK.X)(AK.text, XK, !1) : rK = (0, pK.X)(AK.text, XK);
        let QK = aK(AK.text.slice(VK, rK));
        for (; VK > 0;) {
          let KK = (0, pK.X)(AK.text, VK, !1);
          if (aK(AK.text.slice(KK, VK)) != QK) break;
          VK = KK
        }
        for (; rK < AK.length;) {
          let KK = (0, pK.X)(AK.text, rK);
          if (aK(AK.text.slice(rK, KK)) != QK) break;
          rK = KK
        }
        return pK.i.range(VK + AK.from, rK + AK.from)
      }(KK.state, wK, iK);
      {
        let aK = KK.docView.lineAt(wK, iK),
          AK = KK.state.doc.lineAt(aK ? aK.posAtEnd : wK),
          XK = aK ? aK.posAtStart : AK.from,
          VK = aK ? aK.posAtEnd : AK.to;
        return VK < KK.state.doc.length && VK == AK.to && VK++, pK.i.range(XK, VK)
      }
    }
    qp.scroll = KK => {
      KK.inputState.lastScrollTop = KK.scrollDOM.scrollTop, KK.inputState.lastScrollLeft = KK.scrollDOM.scrollLeft
    }, qp.wheel = qp.mousewheel = KK => {
      KK.inputState.lastWheelEvent = Date.now()
    }, Yp.keydown = (KK, wK) => (KK.inputState.setSelectionOrigin("select"), 27 == wK.keyCode && 0 != KK.inputState.tabFocusMode && (KK.inputState.tabFocusMode = Date.now() + 2e3), !1), qp.touchstart = (KK, wK) => {
      let iK = KK.inputState,
        pK = wK.targetTouches[0];
      iK.lastTouchTime = Date.now(), pK && (iK.lastTouchX = pK.clientX, iK.lastTouchY = pK.clientY), iK.setSelectionOrigin("select.pointer")
    }, qp.touchmove = KK => {
      KK.inputState.setSelectionOrigin("select.pointer")
    }, Yp.mousedown = (KK, wK) => {
      if (KK.observer.flush(), KK.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let iK = null;
      for (let pK of KK.state.facet(Mw))
        if (iK = pK(KK, wK), iK) break;
      if (iK || 0 != wK.button || (iK = function(KK, wK) {
          let iK = KK.posAndSideAtCoords({
              x: wK.clientX,
              y: wK.clientY
            }, !1),
            aK = Dp(wK),
            AK = KK.state.selection;
          return {
            update(KK) {
              KK.docChanged && (iK.pos = KK.changes.mapPos(iK.pos), AK = AK.map(KK.changes))
            },
            get(wK, XK, VK) {
              let rK, QK = KK.posAndSideAtCoords({
                  x: wK.clientX,
                  y: wK.clientY
                }, !1),
                WK = Hp(KK, QK.pos, QK.assoc, aK);
              if (iK.pos != QK.pos && !XK) {
                let wK = Hp(KK, iK.pos, iK.assoc, aK),
                  AK = Math.min(wK.from, WK.from),
                  XK = Math.max(wK.to, WK.to);
                WK = AK < WK.from ? pK.i.range(AK, XK, WK.assoc) : pK.i.range(XK, AK, WK.assoc)
              }
              return XK ? AK.replaceRange(AK.main.extend(WK.from, WK.to, WK.assoc)) : VK && 1 == aK && AK.bv.length > 1 && (rK = function(KK, wK) {
                for (let iK = 0; iK < KK.bv.length; iK++) {
                  let {
                    from: aK,
                    to: AK
                  } = KK.bv[iK];
                  if (aK <= wK && AK >= wK) return pK.i.create(KK.bv.slice(0, iK).concat(KK.bv.slice(iK + 1)), KK.mainIndex == iK ? 0 : KK.mainIndex - (KK.mainIndex > iK ? 1 : 0))
                }
                return null
              }(AK, QK.pos)) ? rK : VK ? AK.addRange(WK) : pK.i.create([WK])
            }
          }
        }(KK, wK)), iK) {
        let pK = !KK.hasFocus;
        KK.inputState.startMouseSelection(new Pp(KK, wK, iK, pK)), pK && KK.observer.ignore((() => {
          iw(KK.contentDOM);
          let wK = KK.root.activeElement;
          wK && !wK.contains(KK.contentDOM) && wK.blur()
        }));
        let aK = KK.inputState.mouseSelection;
        if (aK) return aK.start(wK), !1 === aK.dragging
      } else KK.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const hp = IK.ie && IK.ie_version <= 11;
    let Np = null,
      bp = 0,
      Cp = 0;

    function Dp(KK) {
      if (!hp) return KK.detail;
      let wK = Np,
        iK = Cp;
      return Np = KK, Cp = Date.now(), bp = !wK || iK > Date.now() - 400 && Math.abs(wK.clientX - KK.clientX) < 2 && Math.abs(wK.clientY - KK.clientY) < 2 ? (bp + 1) % 3 : 1
    }

    function Jp(KK, wK, iK, pK) {
      if (!(iK = Ip(KK.state, ow, iK))) return;
      let aK = KK.posAtCoords({
          x: wK.clientX,
          y: wK.clientY
        }, !1),
        {
          draggedContent: AK
        } = KK.inputState,
        XK = pK && AK && function(KK, wK) {
          let iK = KK.state.facet(Jw);
          return iK.length ? iK[0](wK) : IK.mac ? !wK.altKey : !wK.ctrlKey
        }(KK, wK) ? {
          from: AK.from,
          to: AK.to
        } : null,
        VK = {
          from: aK,
          insert: iK
        },
        rK = KK.state.changes(XK ? [XK, VK] : VK);
      KK.focus(), KK.dispatch({
        changes: rK,
        selection: {
          anchor: rK.mapPos(aK, -1),
          head: rK.mapPos(aK, 1)
        },
        userEvent: XK ? "move.drop" : "input.drop"
      }), KK.inputState.draggedContent = null
    }
    Yp.dragstart = (KK, wK) => {
      let {
        selection: {
          main: iK
        }
      } = KK.state;
      if (wK.target.draggable) {
        let aK = KK.docView.tile.nearest(wK.target);
        if (aK && aK.isWidget()) {
          let KK = aK.posAtStart,
            wK = KK + aK.length;
          (KK >= iK.to || wK <= iK.from) && (iK = pK.i.range(KK, wK))
        }
      }
      let {
        inputState: aK
      } = KK;
      return aK.mouseSelection && (aK.mouseSelection.dragging = !0), aK.draggedContent = iK, wK.dataTransfer && (wK.dataTransfer.setData("Text", Ip(KK.state, Fw, KK.state.sliceDoc(iK.from, iK.to))), wK.dataTransfer.effectAllowed = "copyMove"), !1
    }, Yp.dragend = KK => (KK.inputState.draggedContent = null, !1), Yp.drop = (KK, wK) => {
      if (!wK.dataTransfer) return !1;
      if (KK.state.readOnly) return !0;
      let iK = wK.dataTransfer.files;
      if (iK && iK.length) {
        let pK = Array(iK.length),
          aK = 0,
          AK = () => {
            ++aK == iK.length && Jp(KK, wK, pK.filter((KK => null != KK)).join(KK.state.lineBreak), !1)
          };
        for (let KK = 0; KK < iK.length; KK++) {
          let wK = new FileReader;
          wK.onerror = AK, wK.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(wK.result) || (pK[KK] = wK.result), AK()
          }, wK.readAsText(iK[KK])
        }
        return !0
      } {
        let iK = wK.dataTransfer.getData("Text");
        if (iK) return Jp(KK, wK, iK, !0), !0
      }
      return !1
    }, Yp.paste = (KK, wK) => {
      if (KK.state.readOnly) return !0;
      KK.observer.flush();
      let iK = gp ? null : wK.clipboardData;
      return iK ? (Lp(KK, iK.getData("text/plain") || iK.getData("text/uri-list")), !0) : (function(KK) {
        let wK = KK.dom.parentNode;
        if (!wK) return;
        let iK = wK.appendChild(document.createElement("textarea"));
        iK.style.cssText = "position: fixed; left: -10000px; top: 10px", iK.focus(), setTimeout((() => {
          KK.focus(), iK.remove(), Lp(KK, iK.value)
        }), 50)
      }(KK), !1)
    };
    let Mp = null;
    Yp.copy = Yp.cut = (KK, wK) => {
      if (!xK(KK.contentDOM, KK.observer.selectionRange)) return !1;
      let {
        text: iK,
        bv: pK,
        linewise: aK
      } = function(KK) {
        let wK = [],
          iK = [],
          pK = !1;
        for (let aK of KK.selection.bv) aK.empty || (wK.push(KK.sliceDoc(aK.from, aK.to)), iK.push(aK));
        if (!wK.length) {
          let aK = -1;
          for (let {
              from: pK
            }
            of KK.selection.bv) {
            let AK = KK.doc.lineAt(pK);
            AK.number > aK && (wK.push(AK.text), iK.push({
              from: AK.from,
              to: Math.min(KK.doc.length, AK.to + 1)
            })), aK = AK.number
          }
          pK = !0
        }
        return {
          text: Ip(KK, Fw, wK.join(KK.lineBreak)),
          bv: iK,
          linewise: pK
        }
      }(KK.state);
      if (!iK && !aK) return !1;
      Mp = aK ? iK : null, "cut" != wK.type || KK.state.readOnly || KK.dispatch({
        changes: pK,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let AK = gp ? null : wK.clipboardData;
      return AK ? (AK.clearData(), AK.setData("text/plain", iK), !0) : (function(KK, wK) {
        let iK = KK.dom.parentNode;
        if (!iK) return;
        let pK = iK.appendChild(document.createElement("textarea"));
        pK.style.cssText = "position: fixed; left: -10000px; top: 10px", pK.value = wK, pK.focus(), pK.selectionEnd = wK.length, pK.selectionStart = 0, setTimeout((() => {
          pK.remove(), KK.focus()
        }), 50)
      }(KK, iK), !1)
    };
    const Op = pK.b.define();

    function dp(KK, wK) {
      let iK = [];
      for (let pK of KK.facet(ew)) {
        let aK = pK(KK, wK);
        aK && iK.push(aK)
      }
      return iK.length ? KK.update({
        effects: iK,
        annotations: Op.of(!0)
      }) : null
    }

    function fp(KK) {
      setTimeout((() => {
        let wK = KK.hasFocus;
        if (wK != KK.inputState.notifiedFocused) {
          let iK = dp(KK.state, wK);
          iK ? KK.dispatch(iK) : KK.update([])
        }
      }), 10)
    }
    qp.focus = KK => {
      KK.inputState.lastFocusTime = Date.now(), KK.scrollDOM.scrollTop || !KK.inputState.lastScrollTop && !KK.inputState.lastScrollLeft || (KK.scrollDOM.scrollTop = KK.inputState.lastScrollTop, KK.scrollDOM.scrollLeft = KK.inputState.lastScrollLeft), fp(KK)
    }, qp.blur = KK => {
      KK.observer.clearSelectionRange(), fp(KK)
    }, qp.compositionstart = qp.compositionupdate = KK => {
      KK.observer.editContext || (null == KK.inputState.compositionFirstChange && (KK.inputState.compositionFirstChange = !0), KK.inputState.composing < 0 && (KK.inputState.composing = 0))
    }, qp.compositionend = KK => {
      KK.observer.editContext || (KK.inputState.composing = -1, KK.inputState.compositionEndedAt = Date.now(), KK.inputState.compositionPendingKey = !0, KK.inputState.compositionPendingChange = KK.observer.pendingRecords().length > 0, KK.inputState.compositionFirstChange = null, IK.chrome && IK.android ? KK.observer.flushSoon() : KK.inputState.compositionPendingChange ? Promise.resolve().then((() => KK.observer.flush())) : setTimeout((() => {
        KK.inputState.composing < 0 && KK.docView.hasComposition && KK.update([])
      }), 50))
    }, qp.contextmenu = KK => {
      KK.inputState.lastContextMenu = Date.now()
    }, Yp.beforeinput = (KK, wK) => {
      var iK, pK;
      if ("insertText" != wK.inputType && "insertCompositionText" != wK.inputType || (KK.inputState.insertingText = wK.data, KK.inputState.insertingTextAt = Date.now()), "insertReplacementText" == wK.inputType && KK.observer.editContext) {
        let pK = null === (iK = wK.dataTransfer) || void 0 === iK ? void 0 : iK.getData("text/plain"),
          aK = wK.getTargetRanges();
        if (pK && aK.length) {
          let wK = aK[0],
            iK = KK.posAtDOM(wK.startContainer, wK.startOffset),
            AK = KK.posAtDOM(wK.endContainer, wK.endOffset);
          return rp(KK, {
            from: iK,
            to: AK,
            insert: KK.state.toText(pK)
          }, null), !0
        }
      }
      let aK;
      if (IK.chrome && IK.android && (aK = jp.find((KK => KK.inputType == wK.inputType))) && (KK.observer.delayAndroidKey(aK.key, aK.keyCode), "Backspace" == aK.key || "Delete" == aK.key)) {
        let wK = (null === (pK = window.visualViewport) || void 0 === pK ? void 0 : pK.height) || 0;
        setTimeout((() => {
          var iK;
          ((null === (iK = window.visualViewport) || void 0 === iK ? void 0 : iK.height) || 0) > wK + 10 && KK.hasFocus && (KK.contentDOM.blur(), KK.focus())
        }), 100)
      }
      return IK.ios && "deleteContentForward" == wK.inputType && KK.observer.flushSoon(), IK.safari && "insertText" == wK.inputType && KK.inputState.composing >= 0 && setTimeout((() => qp.compositionend(KK, wK)), 20), !1
    };
    const ep = new Set;
    const op = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let Fp = !1;

    function Zp() {
      Fp = !1
    }
    class xp {
      constructor(KK) {
        this.lineWrapping = KK, this.doc = pK.J.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(KK, wK) {
        let iK = this.doc.lineAt(wK).number - this.doc.lineAt(KK).number + 1;
        return this.lineWrapping && (iK += Math.max(0, Math.ceil((wK - KK - iK * this.lineLength * .5) / this.lineLength))), this.lineHeight * iK
      }
      heightForLine(KK) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((KK - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(KK) {
        return this.doc = KK, this
      }
      mustRefreshForWrapping(KK) {
        return op.indexOf(KK) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(KK) {
        let wK = !1;
        for (let iK = 0; iK < KK.length; iK++) {
          let pK = KK[iK];
          pK < 0 ? iK++ : this.heightSamples[Math.floor(10 * pK)] || (wK = !0, this.heightSamples[Math.floor(10 * pK)] = !0)
        }
        return wK
      }
      refresh(KK, wK, iK, pK, aK, AK) {
        let XK = op.indexOf(KK) > -1,
          VK = Math.abs(wK - this.lineHeight) > .3 || this.lineWrapping != XK || Math.abs(iK - this.charWidth) > .1;
        if (this.lineWrapping = XK, this.lineHeight = wK, this.charWidth = iK, this.textHeight = pK, this.lineLength = aK, VK) {
          this.heightSamples = {};
          for (let KK = 0; KK < AK.length; KK++) {
            let wK = AK[KK];
            wK < 0 ? KK++ : this.heightSamples[Math.floor(10 * wK)] = !0
          }
        }
        return VK
      }
    }
    class yp {
      constructor(KK, wK) {
        this.from = KK, this.heights = wK, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class zp {
      constructor(KK, wK, iK, pK, aK) {
        this.from = KK, this.length = wK, this.top = iK, this.height = pK, this._content = aK
      }
      get type() {
        return "number" == typeof this._content ? DK.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof dK ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(KK) {
        let wK = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(KK._content) ? KK._content : [KK]);
        return new zp(this.from, this.length + KK.length, this.top, this.height + KK.height, wK)
      }
    }
    var Sp = function(KK) {
      return KK[KK.ByPos = 0] = "ByPos", KK[KK.ByHeight = 1] = "ByHeight", KK[KK.ByPosNoHeight = 2] = "ByPosNoHeight", KK
    }(Sp || (Sp = {}));
    const mp = .001;
    class Tp {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = KK, this.height = wK, this.flags = iK
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(KK) {
        this.flags = (KK ? 2 : 0) | -3 & this.flags
      }
      setHeight(KK) {
        this.height != KK && (Math.abs(this.height - KK) > mp && (Fp = !0), this.height = KK)
      }
      replace(KK, wK, iK) {
        return Tp.of(iK)
      }
      decomposeLeft(KK, wK) {
        wK.push(this)
      }
      decomposeRight(KK, wK) {
        wK.push(this)
      }
      applyChanges(KK, wK, iK, pK) {
        let aK = this,
          AK = iK.doc;
        for (let XK = pK.length - 1; XK >= 0; XK--) {
          let {
            fromA: VK,
            toA: rK,
            fromB: QK,
            toB: WK
          } = pK[XK], UK = aK.lineAt(VK, Sp.ByPosNoHeight, iK.setDoc(wK), 0, 0), vK = UK.to >= rK ? UK : aK.lineAt(rK, Sp.ByPosNoHeight, iK, 0, 0);
          for (WK += vK.to - rK, rK = vK.to; XK > 0 && UK.from <= pK[XK - 1].toA;) VK = pK[XK - 1].fromA, QK = pK[XK - 1].fromB, XK--, VK < UK.from && (UK = aK.lineAt(VK, Sp.ByPosNoHeight, iK, 0, 0));
          QK += UK.from - VK, VK = UK.from;
          let sK = wa.build(iK.setDoc(AK), KK, QK, WK);
          aK = Gp(aK, aK.replace(VK, rK, sK))
        }
        return aK.updateHeight(iK, 0)
      }
      static empty() {
        return new lp(0, 0, 0)
      }
      static of (KK) {
        if (1 == KK.length) return KK[0];
        let wK = 0,
          iK = KK.length,
          pK = 0,
          aK = 0;
        for (;;)
          if (wK == iK)
            if (pK > 2 * aK) {
              let aK = KK[wK - 1];
              aK.break ? KK.splice(--wK, 1, aK.left, null, aK.right) : KK.splice(--wK, 1, aK.left, aK.right), iK += 1 + aK.break, pK -= aK.size
            } else {
              if (!(aK > 2 * pK)) break;
              {
                let wK = KK[iK];
                wK.break ? KK.splice(iK, 1, wK.left, null, wK.right) : KK.splice(iK, 1, wK.left, wK.right), iK += 2 + wK.break, aK -= wK.size
              }
            }
        else if (pK < aK) {
          let iK = KK[wK++];
          iK && (pK += iK.size)
        } else {
          let wK = KK[--iK];
          wK && (aK += wK.size)
        }
        let AK = 0;
        return null == KK[wK - 1] ? (AK = 1, wK--) : null == KK[wK] && (AK = 1, iK++), new Bp(Tp.of(KK.slice(0, wK)), AK, Tp.of(KK.slice(iK)))
      }
    }

    function Gp(KK, wK) {
      return KK == wK ? KK : (KK.constructor != wK.constructor && (Fp = !0), wK)
    }
    Tp.prototype.size = 1;
    const Ep = JK.replace({});
    class kp extends Tp {
      constructor(KK, wK, iK) {
        super(KK, wK), this.deco = iK, this.spaceAbove = 0
      }
      mainBlock(KK, wK) {
        return new zp(wK, this.length, KK + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(KK, wK, iK, pK) {
        return this.spaceAbove && KK < iK + this.spaceAbove ? new zp(pK, 0, iK, this.spaceAbove, Ep) : this.mainBlock(iK, pK)
      }
      lineAt(KK, wK, iK, pK, aK) {
        let AK = this.mainBlock(pK, aK);
        return this.spaceAbove ? this.blockAt(0, iK, pK, aK).join(AK) : AK
      }
      forEachLine(KK, wK, iK, pK, aK, AK) {
        KK <= aK + this.length && wK >= aK && AK(this.lineAt(0, Sp.ByPos, iK, pK, aK))
      }
      setMeasuredHeight(KK) {
        let wK = KK.heights[KK.index++];
        wK < 0 ? (this.spaceAbove = -wK, wK = KK.heights[KK.index++]) : this.spaceAbove = 0, this.setHeight(wK)
      }
      updateHeight(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iK = arguments.length > 3 ? arguments[3] : void 0;
        return iK && iK.from <= wK && iK.more && this.setMeasuredHeight(iK), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class lp extends kp {
      constructor(KK, wK, iK) {
        super(KK, wK, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = iK
      }
      mainBlock(KK, wK) {
        return new zp(wK, this.length, KK + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(KK, wK, iK) {
        let pK = iK[0];
        return 1 == iK.length && (pK instanceof lp || pK instanceof np && 4 & pK.flags) && Math.abs(this.length - pK.length) < 10 ? (pK instanceof np ? pK = new lp(pK.length, this.height, this.spaceAbove) : pK.height = this.height, this.outdated || (pK.outdated = !1), pK) : Tp.of(iK)
      }
      updateHeight(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pK = arguments.length > 3 ? arguments[3] : void 0;
        return pK && pK.from <= wK && pK.more ? this.setMeasuredHeight(pK) : (iK || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, KK.heightForLine(this.length - this.collapsed)) + this.breaks * KK.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class np extends Tp {
      constructor(KK) {
        super(KK, 0)
      }
      heightMetrics(KK, wK) {
        let iK, pK = KK.doc.lineAt(wK).number,
          aK = KK.doc.lineAt(wK + this.length).number,
          AK = aK - pK + 1,
          XK = 0;
        if (KK.lineWrapping) {
          let wK = Math.min(this.height, KK.lineHeight * AK);
          iK = wK / AK, this.length > AK + 1 && (XK = (this.height - wK) / (this.length - AK - 1))
        } else iK = this.height / AK;
        return {
          firstLine: pK,
          lastLine: aK,
          perLine: iK,
          perChar: XK
        }
      }
      blockAt(KK, wK, iK, pK) {
        let {
          firstLine: aK,
          lastLine: AK,
          perLine: XK,
          perChar: VK
        } = this.heightMetrics(wK, pK);
        if (wK.lineWrapping) {
          let aK = pK + (KK < wK.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (KK - iK) / this.height)) * this.length)),
            AK = wK.doc.lineAt(aK),
            rK = XK + AK.length * VK,
            QK = Math.max(iK, KK - rK / 2);
          return new zp(AK.from, AK.length, QK, rK, 0)
        } {
          let pK = Math.max(0, Math.min(AK - aK, Math.floor((KK - iK) / XK))),
            {
              from: VK,
              length: rK
            } = wK.doc.line(aK + pK);
          return new zp(VK, rK, iK + XK * pK, XK, 0)
        }
      }
      lineAt(KK, wK, iK, pK, aK) {
        if (wK == Sp.ByHeight) return this.blockAt(KK, iK, pK, aK);
        if (wK == Sp.ByPosNoHeight) {
          let {
            from: wK,
            to: pK
          } = iK.doc.lineAt(KK);
          return new zp(wK, pK - wK, 0, 0, 0)
        }
        let {
          firstLine: AK,
          perLine: XK,
          perChar: VK
        } = this.heightMetrics(iK, aK), rK = iK.doc.lineAt(KK), QK = XK + rK.length * VK, WK = rK.number - AK, UK = pK + XK * WK + VK * (rK.from - aK - WK);
        return new zp(rK.from, rK.length, Math.max(pK, Math.min(UK, pK + this.height - QK)), QK, 0)
      }
      forEachLine(KK, wK, iK, pK, aK, AK) {
        KK = Math.max(KK, aK), wK = Math.min(wK, aK + this.length);
        let {
          firstLine: XK,
          perLine: VK,
          perChar: rK
        } = this.heightMetrics(iK, aK);
        for (let QK = KK, WK = pK; QK <= wK;) {
          let wK = iK.doc.lineAt(QK);
          if (QK == KK) {
            let iK = wK.number - XK;
            WK += VK * iK + rK * (KK - aK - iK)
          }
          let pK = VK + rK * wK.length;
          AK(new zp(wK.from, wK.length, WK, pK, 0)), WK += pK, QK = wK.to + 1
        }
      }
      replace(KK, wK, iK) {
        let pK = this.length - wK;
        if (pK > 0) {
          let KK = iK[iK.length - 1];
          KK instanceof np ? iK[iK.length - 1] = new np(KK.length + pK) : iK.push(null, new np(pK - 1))
        }
        if (KK > 0) {
          let wK = iK[0];
          wK instanceof np ? iK[0] = new np(KK + wK.length) : iK.unshift(new np(KK - 1), null)
        }
        return Tp.of(iK)
      }
      decomposeLeft(KK, wK) {
        wK.push(new np(KK - 1), null)
      }
      decomposeRight(KK, wK) {
        wK.push(null, new np(this.length - KK - 1))
      }
      updateHeight(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pK = arguments.length > 3 ? arguments[3] : void 0,
          aK = wK + this.length;
        if (pK && pK.from <= wK + this.length && pK.more) {
          let iK = [],
            AK = Math.max(wK, pK.from),
            XK = -1;
          for (pK.from > wK && iK.push(new np(pK.from - wK - 1).updateHeight(KK, wK)); AK <= aK && pK.more;) {
            let wK = KK.doc.lineAt(AK).length;
            iK.length && iK.push(null);
            let aK = pK.heights[pK.index++],
              VK = 0;
            aK < 0 && (VK = -aK, aK = pK.heights[pK.index++]), -1 == XK ? XK = aK : Math.abs(aK - XK) >= mp && (XK = -2);
            let rK = new lp(wK, aK, VK);
            rK.outdated = !1, iK.push(rK), AK += wK + 1
          }
          AK <= aK && iK.push(null, new np(aK - AK).updateHeight(KK, AK));
          let VK = Tp.of(iK);
          return (XK < 0 || Math.abs(VK.height - this.height) >= mp || Math.abs(XK - this.heightMetrics(KK, wK).perLine) >= mp) && (Fp = !0), Gp(this, VK)
        }
        return (iK || this.outdated) && (this.setHeight(KK.heightForGap(wK, wK + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class Bp extends Tp {
      constructor(KK, wK, iK) {
        super(KK.length + wK + iK.length, KK.height + iK.height, wK | (KK.outdated || iK.outdated ? 2 : 0)), this.left = KK, this.right = iK, this.size = KK.size + iK.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(KK, wK, iK, pK) {
        let aK = iK + this.left.height;
        return KK < aK ? this.left.blockAt(KK, wK, iK, pK) : this.right.blockAt(KK, wK, aK, pK + this.left.length + this.break)
      }
      lineAt(KK, wK, iK, pK, aK) {
        let AK = pK + this.left.height,
          XK = aK + this.left.length + this.break,
          VK = wK == Sp.ByHeight ? KK < AK : KK < XK,
          rK = VK ? this.left.lineAt(KK, wK, iK, pK, aK) : this.right.lineAt(KK, wK, iK, AK, XK);
        if (this.break || (VK ? rK.to < XK : rK.from > XK)) return rK;
        let QK = wK == Sp.ByPosNoHeight ? Sp.ByPosNoHeight : Sp.ByPos;
        return VK ? rK.join(this.right.lineAt(XK, QK, iK, AK, XK)) : this.left.lineAt(XK, QK, iK, pK, aK).join(rK)
      }
      forEachLine(KK, wK, iK, pK, aK, AK) {
        let XK = pK + this.left.height,
          VK = aK + this.left.length + this.break;
        if (this.break) KK < VK && this.left.forEachLine(KK, wK, iK, pK, aK, AK), wK >= VK && this.right.forEachLine(KK, wK, iK, XK, VK, AK);
        else {
          let rK = this.lineAt(VK, Sp.ByPos, iK, pK, aK);
          KK < rK.from && this.left.forEachLine(KK, rK.from - 1, iK, pK, aK, AK), rK.to >= KK && rK.from <= wK && AK(rK), wK > rK.to && this.right.forEachLine(rK.to + 1, wK, iK, XK, VK, AK)
        }
      }
      replace(KK, wK, iK) {
        let pK = this.left.length + this.break;
        if (wK < pK) return this.balanced(this.left.replace(KK, wK, iK), this.right);
        if (KK > this.left.length) return this.balanced(this.left, this.right.replace(KK - pK, wK - pK, iK));
        let aK = [];
        KK > 0 && this.decomposeLeft(KK, aK);
        let AK = aK.length;
        for (let XK of iK) aK.push(XK);
        if (KK > 0 && Ka(aK, AK - 1), wK < this.length) {
          let KK = aK.length;
          this.decomposeRight(wK, aK), Ka(aK, KK)
        }
        return Tp.of(aK)
      }
      decomposeLeft(KK, wK) {
        let iK = this.left.length;
        if (KK <= iK) return this.left.decomposeLeft(KK, wK);
        wK.push(this.left), this.break && (iK++, KK >= iK && wK.push(null)), KK > iK && this.right.decomposeLeft(KK - iK, wK)
      }
      decomposeRight(KK, wK) {
        let iK = this.left.length,
          pK = iK + this.break;
        if (KK >= pK) return this.right.decomposeRight(KK - pK, wK);
        KK < iK && this.left.decomposeRight(KK, wK), this.break && KK < pK && wK.push(null), wK.push(this.right)
      }
      balanced(KK, wK) {
        return KK.size > 2 * wK.size || wK.size > 2 * KK.size ? Tp.of(this.break ? [KK, null, wK] : [KK, wK]) : (this.left = Gp(this.left, KK), this.right = Gp(this.right, wK), this.setHeight(KK.height + wK.height), this.outdated = KK.outdated || wK.outdated, this.size = KK.size + wK.size, this.length = KK.length + this.break+wK.length, this)
      }
      updateHeight(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pK = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: aK,
            right: AK
          } = this,
          XK = wK + aK.length + this.break,
          VK = null;
        return pK && pK.from <= wK + aK.length && pK.more ? VK = aK = aK.updateHeight(KK, wK, iK, pK) : aK.updateHeight(KK, wK, iK), pK && pK.from <= XK + AK.length && pK.more ? VK = AK = AK.updateHeight(KK, XK, iK, pK) : AK.updateHeight(KK, XK, iK), VK ? this.balanced(aK, AK) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function Ka(KK, wK) {
      let iK, pK;
      null == KK[wK] && (iK = KK[wK - 1]) instanceof np && (pK = KK[wK + 1]) instanceof np && KK.splice(wK - 1, 3, new np(iK.length + 1 + pK.length))
    }
    class wa {
      constructor(KK, wK) {
        this.pos = KK, this.oracle = wK, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = KK
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(KK, wK) {
        if (this.lineStart > -1) {
          let KK = Math.min(wK, this.lineEnd),
            iK = this.nodes[this.nodes.length - 1];
          iK instanceof lp ? iK.length += KK - this.pos : (KK > this.pos || !this.isCovered) && this.nodes.push(new lp(KK - this.pos, -1, 0)), this.writtenTo = KK, wK > KK && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = wK
      }
      point(KK, wK, iK) {
        if (KK < wK || iK.heightRelevant) {
          let pK = iK.widget ? iK.widget.estimatedHeight : 0,
            aK = iK.widget ? iK.widget.lineBreaks : 0;
          pK < 0 && (pK = this.oracle.lineHeight);
          let AK = wK - KK;
          iK.block ? this.addBlock(new kp(AK, pK, iK)) : (AK || aK || pK >= 5) && this.addLineDeco(pK, aK, AK)
        } else wK > KK && this.span(KK, wK);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: KK,
          to: wK
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = KK, this.lineEnd = wK, this.writtenTo < KK && ((this.writtenTo < KK - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, KK - 1)), this.nodes.push(null)), this.pos > KK && this.nodes.push(new lp(this.pos - KK, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(KK, wK) {
        let iK = new np(wK - KK);
        return this.oracle.doc.lineAt(KK).to == wK && (iK.flags |= 4), iK
      }
      ensureLine() {
        this.enterLine();
        let KK = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (KK instanceof lp) return KK;
        let wK = new lp(0, -1, 0);
        return this.nodes.push(wK), wK
      }
      addBlock(KK) {
        this.enterLine();
        let wK = KK.deco;
        wK && wK.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(KK), this.writtenTo = this.pos = this.pos + KK.length, wK && wK.endSide > 0 && (this.covering = KK)
      }
      addLineDeco(KK, wK, iK) {
        let pK = this.ensureLine();
        pK.length += iK, pK.collapsed += iK, pK.widgetHeight = Math.max(pK.widgetHeight, KK), pK.breaks += wK, this.writtenTo = this.pos = this.pos + iK
      }
      finish(KK) {
        let wK = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || wK instanceof lp || this.isCovered ? (this.writtenTo < this.pos || null == wK) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new lp(0, -1, 0));
        let iK = KK;
        for (let pK of this.nodes) pK instanceof lp && pK.updateHeight(this.oracle, iK), iK += pK ? pK.length : 1;
        return this.nodes
      }
      static build(KK, wK, iK, aK) {
        let AK = new wa(iK, KK);
        return pK.B.spans(wK, iK, aK, AK, 0), AK.finish(iK)
      }
    }
    class ia {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(KK, wK, iK, pK) {
        (KK < wK || iK && iK.heightRelevant || pK && pK.heightRelevant) && eK(KK, wK, this.changes, 5)
      }
    }

    function pa(KK, wK) {
      let iK = KK.getBoundingClientRect(),
        pK = KK.ownerDocument,
        aK = pK.defaultView || window,
        AK = Math.max(0, iK.left),
        XK = Math.min(aK.innerWidth, iK.right),
        VK = Math.max(0, iK.top),
        rK = Math.min(aK.innerHeight, iK.bottom);
      for (let QK = KK.parentNode; QK && QK != pK.body;)
        if (1 == QK.nodeType) {
          let wK = QK,
            iK = window.getComputedStyle(wK);
          if ((wK.scrollHeight > wK.clientHeight || wK.scrollWidth > wK.clientWidth) && "visible" != iK.overflow) {
            let iK = wK.getBoundingClientRect();
            AK = Math.max(AK, iK.left), XK = Math.min(XK, iK.right), VK = Math.max(VK, iK.top), rK = Math.min(QK == KK.parentNode ? aK.innerHeight : rK, iK.bottom)
          }
          QK = "absolute" == iK.position || "fixed" == iK.position ? wK.offsetParent : wK.parentNode
        } else {
          if (11 != QK.nodeType) break;
          QK = QK.host
        } return {
        left: AK - iK.left,
        right: Math.max(AK, XK) - iK.left,
        top: VK - (iK.top + wK),
        bottom: Math.max(VK, rK) - (iK.top + wK)
      }
    }

    function aa(KK, wK) {
      let iK = KK.getBoundingClientRect();
      return {
        left: 0,
        right: iK.right - iK.left,
        top: wK,
        bottom: iK.bottom - (iK.top + wK)
      }
    }
    class Aa {
      constructor(KK, wK, iK, pK) {
        this.from = KK, this.to = wK, this.size = iK, this.displaySize = pK
      }
      static same(KK, wK) {
        if (KK.length != wK.length) return !1;
        for (let iK = 0; iK < KK.length; iK++) {
          let pK = KK[iK],
            aK = wK[iK];
          if (pK.from != aK.from || pK.to != aK.to || pK.size != aK.size) return !1
        }
        return !0
      }
      draw(KK, wK) {
        return JK.replace({
          widget: new Xa(this.displaySize * (wK ? KK.scaleY : KK.scaleX), wK)
        }).range(this.from, this.to)
      }
    }
    class Xa extends CK {
      constructor(KK, wK) {
        super(), this.size = KK, this.vertical = wK
      }
      eq(KK) {
        return KK.size == this.size && KK.vertical == this.vertical
      }
      toDOM() {
        let KK = document.createElement("div");
        return this.vertical ? KK.style.height = this.size + "px" : (KK.style.width = this.size + "px", KK.style.height = "2px", KK.style.display = "inline-block"), KK
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class Va {
      constructor(KK, wK) {
        this.view = KK, this.state = wK, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = Ua, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = Qw.LTR, this.lwK = [], this.mustEnforceCursorAssoc = !1;
        let iK = wK.facet(Ki).some((KK => "function" != typeof KK && "cm-lineWrapping" == KK.class));
        this.heightOracle = new xp(iK), this.stateDeco = va(wK), this.heightMap = Tp.empty().applyChanges(this.stateDeco, pK.J.empty, this.heightOracle.setDoc(wK.doc), [new Ui(0, 0, 0, wK.doc.length)]);
        for (let pK = 0; pK < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); pK++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = JK.set(this.lineGaps.map((KK => KK.draw(this, !1)))), this.scrollParent = KK.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let KK = [this.viewport],
          {
            main: wK
          } = this.state.selection;
        for (let iK = 0; iK <= 1; iK++) {
          let pK = iK ? wK.head : wK.anchor;
          if (!KK.some((KK => {
              let {
                from: wK,
                to: iK
              } = KK;
              return pK >= wK && pK <= iK
            }))) {
            let {
              from: wK,
              to: iK
            } = this.lineBlockAt(pK);
            KK.push(new ra(wK, iK))
          }
        }
        return this.viewports = KK.sort(((KK, wK) => KK.from - wK.from)), this.updateScaler()
      }
      updateScaler() {
        let KK = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? Ua : new sa(this.heightOracle, this.heightMap, this.viewports), KK.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (KK => {
          this.viewportLines.push(ja(KK, this.scaler))
        }))
      }
      update(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = KK.state;
        let iK = this.stateDeco;
        this.stateDeco = va(this.state);
        let aK = KK.changedRanges,
          AK = Ui.extendWithRanges(aK, function(KK, wK, iK) {
            let aK = new ia;
            return pK.B.compare(KK, wK, iK, aK, 0), aK.changes
          }(iK, this.stateDeco, KK ? KK.changes : pK.ChangeSet.empty(this.state.doc.length))),
          XK = this.heightMap.height,
          VK = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        Zp(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, KK.startState.doc, this.heightOracle.setDoc(this.state.doc), AK), (this.heightMap.height != XK || Fp) && (KK.flags |= 2), VK ? (this.scrollAnchorPos = KK.changes.mapPos(VK.from, -1), this.scrollAnchorHeight = VK.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = XK);
        let rK = AK.length ? this.mapViewport(this.viewport, KK.changes) : this.viewport;
        (wK && (wK.range.head < rK.from || wK.range.head > rK.to) || !this.viewportIsAppropriate(rK)) && (rK = this.getViewport(0, wK));
        let QK = rK.from != this.viewport.from || rK.to != this.viewport.to;
        this.viewport = rK, KK.flags |= this.updateForViewport(), (QK || !KK.changes.empty || 2 & KK.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, KK.changes))), KK.flags |= this.computeVisibleRanges(KK.changes), wK && (this.scrollTarget = wK), !this.mustEnforceCursorAssoc && (KK.selectionSet || KK.focusChanged) && KK.view.lineWrapping && KK.state.selection.main.empty && KK.state.selection.main.assoc && !KK.state.facet(xw) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: KK
        } = this, wK = KK.contentDOM, iK = window.getComputedStyle(wK), aK = this.heightOracle, AK = iK.whiteSpace;
        this.defaultTextDirection = "rtl" == iK.direction ? Qw.RTL : Qw.LTR;
        let XK = this.heightOracle.mustRefreshForWrapping(AK) || "refresh" === this.mustMeasureContent,
          VK = wK.getBoundingClientRect(),
          rK = XK || this.mustMeasureContent || this.contentDOMHeight != VK.height;
        this.contentDOMHeight = VK.height, this.mustMeasureContent = !1;
        let QK = 0,
          WK = 0;
        if (VK.width && VK.height) {
          let {
            scaleX: KK,
            scaleY: iK
          } = lK(wK, VK);
          (KK > .005 && Math.abs(this.scaleX - KK) > .005 || iK > .005 && Math.abs(this.scaleY - iK) > .005) && (this.scaleX = KK, this.scaleY = iK, QK |= 16, XK = rK = !0)
        }
        let UK = (parseInt(iK.paddingTop) || 0) * this.scaleY,
          vK = (parseInt(iK.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == UK && this.paddingBottom == vK || (this.paddingTop = UK, this.paddingBottom = vK, QK |= 18), this.editorWidth != KK.scrollDOM.clientWidth && (aK.lineWrapping && (rK = !0), this.editorWidth = KK.scrollDOM.clientWidth, QK |= 16);
        let sK = nK(this.view.contentDOM, !1).y;
        sK != this.scrollParent && (this.scrollParent = sK, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let jK = this.getScrollOffset();
        this.scrollOffset != jK && (this.scrollAnchorHeight = -1, this.scrollOffset = jK), this.scrolledToBottom = Aw(this.scrollParent || KK.win);
        let tK = (this.printing ? aa : pa)(wK, this.paddingTop),
          RK = tK.top - this.pixelViewport.top,
          cK = tK.bottom - this.pixelViewport.bottom;
        this.pixelViewport = tK;
        let PK = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (PK != this.inView && (this.inView = PK, PK && (rK = !0)), !this.inView && !this.scrollTarget && ! function(KK) {
            let wK = KK.getBoundingClientRect(),
              iK = KK.ownerDocument.defaultView || window;
            return wK.left < iK.innerWidth && wK.right > 0 && wK.top < iK.innerHeight && wK.bottom > 0
          }(KK.dom)) return 0;
        let uK = VK.width;
        if (this.contentDOMWidth == uK && this.editorHeight == KK.scrollDOM.clientHeight || (this.contentDOMWidth = VK.width, this.editorHeight = KK.scrollDOM.clientHeight, QK |= 16), rK) {
          let wK = KK.docView.measureVisibleLineHeights(this.viewport);
          if (aK.mustRefreshForHeights(wK) && (XK = !0), XK || aK.lineWrapping && Math.abs(uK - this.contentDOMWidth) > aK.charWidth) {
            let {
              lineHeight: iK,
              charWidth: pK,
              textHeight: VK
            } = KK.docView.measureTextSize();
            XK = iK > 0 && aK.refresh(AK, iK, pK, VK, Math.max(5, uK / pK), wK), XK && (KK.docView.minWidth = 0, QK |= 16)
          }
          RK > 0 && cK > 0 ? WK = Math.max(RK, cK) : RK < 0 && cK < 0 && (WK = Math.min(RK, cK)), Zp();
          for (let iK of this.viewports) {
            let AK = iK.from == this.viewport.from ? wK : KK.docView.measureVisibleLineHeights(iK);
            this.heightMap = (XK ? Tp.empty().applyChanges(this.stateDeco, pK.J.empty, this.heightOracle, [new Ui(0, 0, 0, KK.state.doc.length)]) : this.heightMap).updateHeight(aK, 0, XK, new yp(iK.from, AK))
          }
          Fp && (QK |= 2)
        }
        let YK = !this.viewportIsAppropriate(this.viewport, WK) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return YK && (2 & QK && (QK |= this.updateScaler()), this.viewport = this.getViewport(WK, this.scrollTarget), QK |= this.updateForViewport()), (2 & QK || YK) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(XK ? [] : this.lineGaps, KK)), QK |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, KK.docView.enforceCursorAssoc()), QK
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(KK, wK) {
        let iK = .5 - Math.max(-.5, Math.min(.5, KK / 1e3 / 2)),
          pK = this.heightMap,
          aK = this.heightOracle,
          {
            visibleTop: AK,
            visibleBottom: XK
          } = this,
          VK = new ra(pK.lineAt(AK - 1e3 * iK, Sp.ByHeight, aK, 0, 0).from, pK.lineAt(XK + 1e3 * (1 - iK), Sp.ByHeight, aK, 0, 0).to);
        if (wK) {
          let {
            head: KK
          } = wK.range;
          if (KK < VK.from || KK > VK.to) {
            let iK, AK = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              XK = pK.lineAt(KK, Sp.ByPos, aK, 0, 0);
            iK = "center" == wK.y ? (XK.top + XK.bottom) / 2 - AK / 2 : "start" == wK.y || "nearest" == wK.y && KK < VK.from ? XK.top : XK.bottom - AK, VK = new ra(pK.lineAt(iK - 500, Sp.ByHeight, aK, 0, 0).from, pK.lineAt(iK + AK + 500, Sp.ByHeight, aK, 0, 0).to)
          }
        }
        return VK
      }
      mapViewport(KK, wK) {
        let iK = wK.mapPos(KK.from, -1),
          pK = wK.mapPos(KK.to, 1);
        return new ra(this.heightMap.lineAt(iK, Sp.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(pK, Sp.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(KK) {
        let {
          from: wK,
          to: iK
        } = KK, pK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: aK
        } = this.heightMap.lineAt(wK, Sp.ByPos, this.heightOracle, 0, 0), {
          bottom: AK
        } = this.heightMap.lineAt(iK, Sp.ByPos, this.heightOracle, 0, 0), {
          visibleTop: XK,
          visibleBottom: VK
        } = this;
        return (0 == wK || aK <= XK - Math.max(10, Math.min(-pK, 250))) && (iK == this.state.doc.length || AK >= VK + Math.max(10, Math.min(pK, 250))) && aK > XK - 2e3 && AK < VK + 2e3
      }
      mapLineGaps(KK, wK) {
        if (!KK.length || wK.empty) return KK;
        let iK = [];
        for (let pK of KK) wK.touchesRange(pK.from, pK.to) || iK.push(new Aa(wK.mapPos(pK.from), wK.mapPos(pK.to), pK.size, pK.displaySize));
        return iK
      }
      ensureLineGaps(KK, wK) {
        let iK = this.heightOracle.lineWrapping,
          aK = iK ? 1e4 : 2e3,
          AK = aK >> 1,
          XK = aK << 1;
        if (this.defaultTextDirection != Qw.LTR && !iK) return [];
        let VK = [],
          rK = (aK, XK, QK, WK) => {
            if (XK - aK < AK) return;
            let UK = this.state.selection.main,
              vK = [UK.from];
            UK.empty || vK.push(UK.to);
            for (let KK of vK)
              if (KK > aK && KK < XK) return rK(aK, KK - 10, QK, WK), void rK(KK + 10, XK, QK, WK);
            let sK = function(KK, wK) {
              for (let iK of KK)
                if (wK(iK)) return iK;
              return
            }(KK, (KK => KK.from >= QK.from && KK.to <= QK.to && Math.abs(KK.from - aK) < AK && Math.abs(KK.to - XK) < AK && !vK.some((wK => KK.from < wK && KK.to > wK))));
            if (!sK) {
              if (XK < QK.to && wK && iK && wK.lwK.some((KK => KK.from <= XK && KK.to >= XK))) {
                let KK = wK.moveToLineBoundary(pK.i.cursor(XK), !1, !0).head;
                KK > aK && (XK = KK)
              }
              let KK = this.gapSize(QK, aK, XK, WK);
              sK = new Aa(aK, XK, KK, iK || KK < 2e6 ? KK : 2e6)
            }
            VK.push(sK)
          },
          QK = wK => {
            if (wK.length < XK || wK.type != DK.Text) return;
            let AK = function(KK, wK, iK) {
              let aK = [],
                AK = KK,
                XK = 0;
              pK.B.spans(iK, KK, wK, {
                span() {},
                point(KK, wK) {
                  KK > AK && (aK.push({
                    from: AK,
                    to: KK
                  }), XK += KK - AK), AK = wK
                }
              }, 20), AK < wK && (aK.push({
                from: AK,
                to: wK
              }), XK += wK - AK);
              return {
                total: XK,
                bv: aK
              }
            }(wK.from, wK.to, this.stateDeco);
            if (AK.total < XK) return;
            let VK, QK, WK = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (iK) {
              let KK, iK, pK = aK / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != WK) {
                let aK = Wa(AK, WK),
                  XK = ((this.visibleBottom - this.visibleTop) / 2 + pK) / wK.height;
                KK = aK - XK, iK = aK + XK
              } else KK = (this.visibleTop - wK.top - pK) / wK.height, iK = (this.visibleBottom - wK.top + pK) / wK.height;
              VK = Qa(AK, KK), QK = Qa(AK, iK)
            } else {
              let iK = AK.total * this.heightOracle.charWidth,
                pK = aK * this.heightOracle.charWidth,
                XK = 0;
              if (iK > 2e6)
                for (let aK of KK) aK.from >= wK.from && aK.from < wK.to && aK.size != aK.displaySize && aK.from * this.heightOracle.charWidth + XK < this.pixelViewport.left && (XK = aK.size - aK.displaySize);
              let rK, UK, vK = this.pixelViewport.left + XK,
                sK = this.pixelViewport.right + XK;
              if (null != WK) {
                let KK = Wa(AK, WK),
                  wK = ((sK - vK) / 2 + pK) / iK;
                rK = KK - wK, UK = KK + wK
              } else rK = (vK - pK) / iK, UK = (sK + pK) / iK;
              VK = Qa(AK, rK), QK = Qa(AK, UK)
            }
            VK > wK.from && rK(wK.from, VK, wK, AK), QK < wK.to && rK(QK, wK.to, wK, AK)
          };
        for (let pK of this.viewportLines) Array.isArray(pK.type) ? pK.type.forEach(QK) : QK(pK);
        return VK
      }
      gapSize(KK, wK, iK, pK) {
        let aK = Wa(pK, iK) - Wa(pK, wK);
        return this.heightOracle.lineWrapping ? KK.height * aK : pK.total * this.heightOracle.charWidth * aK
      }
      updateLineGaps(KK) {
        Aa.same(KK, this.lineGaps) || (this.lineGaps = KK, this.lineGapDeco = JK.set(KK.map((KK => KK.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(KK) {
        let wK = this.stateDeco;
        this.lineGaps.length && (wK = wK.concat(this.lineGapDeco));
        let iK = [];
        pK.B.spans(wK, this.viewport.from, this.viewport.to, {
          span(KK, wK) {
            iK.push({
              from: KK,
              to: wK
            })
          },
          point() {}
        }, 20);
        let aK = 0;
        if (iK.length != this.lwK.length) aK = 12;
        else
          for (let pK = 0; pK < iK.length && !(8 & aK); pK++) {
            let wK = this.lwK[pK],
              AK = iK[pK];
            wK.from == AK.from && wK.to == AK.to || (aK |= 4, KK && KK.mapPos(wK.from, -1) == AK.from && KK.mapPos(wK.to, 1) == AK.to || (aK |= 8))
          }
        return this.lwK = iK, aK
      }
      lineBlockAt(KK) {
        return KK >= this.viewport.from && KK <= this.viewport.to && this.viewportLines.find((wK => wK.from <= KK && wK.to >= KK)) || ja(this.heightMap.lineAt(KK, Sp.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(KK) {
        return KK >= this.viewportLines[0].top && KK <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((wK => wK.top <= KK && wK.bottom >= KK)) || ja(this.heightMap.lineAt(this.scaler.fromDOM(KK), Sp.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(KK) {
        let wK = this.lineBlockAtHeight(KK + 8);
        return wK.from >= this.viewport.from || this.viewportLines[0].top - KK > 200 ? wK : this.viewportLines[0]
      }
      elementAtHeight(KK) {
        return ja(this.heightMap.blockAt(this.scaler.fromDOM(KK), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class ra {
      constructor(KK, wK) {
        this.from = KK, this.to = wK
      }
    }

    function Qa(KK, wK) {
      let {
        total: iK,
        bv: pK
      } = KK;
      if (wK <= 0) return pK[0].from;
      if (wK >= 1) return pK[pK.length - 1].to;
      let aK = Math.floor(iK * wK);
      for (let AK = 0;; AK++) {
        let {
          from: KK,
          to: wK
        } = pK[AK], iK = wK - KK;
        if (aK <= iK) return KK + aK;
        aK -= iK
      }
    }

    function Wa(KK, wK) {
      let iK = 0;
      for (let {
          from: pK,
          to: aK
        }
        of KK.bv) {
        if (wK <= aK) {
          iK += wK - pK;
          break
        }
        iK += aK - pK
      }
      return iK / KK.total
    }
    const Ua = {
      toDOM: KK => KK,
      fromDOM: KK => KK,
      scale: 1,
      eq(KK) {
        return KK == this
      }
    };

    function va(KK) {
      let wK = KK.facet(wi).filter((KK => "function" != typeof KK)),
        iK = KK.facet(ai).filter((KK => "function" != typeof KK));
      return iK.length && wK.push(pK.B.join(iK)), wK
    }
    class sa {
      constructor(KK, wK, iK) {
        let pK = 0,
          aK = 0,
          AK = 0;
        this.viewports = iK.map((iK => {
          let {
            from: aK,
            to: AK
          } = iK, XK = wK.lineAt(aK, Sp.ByPos, KK, 0, 0).top, VK = wK.lineAt(AK, Sp.ByPos, KK, 0, 0).bottom;
          return pK += VK - XK, {
            from: aK,
            to: AK,
            top: XK,
            bottom: VK,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - pK) / (wK.height - pK);
        for (let XK of this.viewports) XK.domTop = AK + (XK.top - aK) * this.scale, AK = XK.domBottom = XK.domTop + (XK.bottom - XK.top), aK = XK.bottom
      }
      toDOM(KK) {
        for (let wK = 0, iK = 0, pK = 0;; wK++) {
          let aK = wK < this.viewports.length ? this.viewports[wK] : null;
          if (!aK || KK < aK.top) return pK + (KK - iK) * this.scale;
          if (KK <= aK.bottom) return aK.domTop + (KK - aK.top);
          iK = aK.bottom, pK = aK.domBottom
        }
      }
      fromDOM(KK) {
        for (let wK = 0, iK = 0, pK = 0;; wK++) {
          let aK = wK < this.viewports.length ? this.viewports[wK] : null;
          if (!aK || KK < aK.domTop) return iK + (KK - pK) / this.scale;
          if (KK <= aK.domBottom) return aK.top + (KK - aK.domTop);
          iK = aK.bottom, pK = aK.domBottom
        }
      }
      eq(KK) {
        return KK instanceof sa && (this.scale == KK.scale && this.viewports.length == KK.viewports.length && this.viewports.every(((wK, iK) => wK.from == KK.viewports[iK].from && wK.to == KK.viewports[iK].to)))
      }
    }

    function ja(KK, wK) {
      if (1 == wK.scale) return KK;
      let iK = wK.toDOM(KK.top),
        pK = wK.toDOM(KK.bottom);
      return new zp(KK.from, KK.length, iK, pK - iK, Array.isArray(KK._content) ? KK._content.map((KK => ja(KK, wK))) : KK._content)
    }
    const ta = pK.p.define({
        combine: KK => KK.join(" ")
      }),
      Ra = pK.p.define({
        combine: KK => KK.indexOf(!0) > -1
      }),
      ca = aK.e.newName(),
      Pa = aK.e.newName(),
      ua = aK.e.newName(),
      Ya = {
        "&light": "." + Pa,
        "&dark": "." + ua
      };

    function qa(KK, wK, iK) {
      return new aK.e(wK, {
        finish: wK => /&/.test(wK) ? wK.replace(/&\w*/, (wK => {
          if ("&" == wK) return KK;
          if (!iK || !iK[wK]) throw new RangeError(`Unsupported selector: ${wK}`);
          return iK[wK]
        })) : KK + " " + wK
      })
    }
    const ga = qa("." + ca, {
        "&": {
          position: "relative !important",
          boxSizing: "border-box",
          "&.cm-focused": {
            outline: "1px dotted #212121"
          },
          display: "flex !important",
          flexDirection: "column"
        },
        ".cm-scroller": {
          display: "flex !important",
          alignItems: "flex-start !important",
          fontFamily: "monospace",
          lineHeight: 1.4,
          height: "100%",
          overflowX: "auto",
          position: "relative",
          zIndex: 0,
          overflowAnchor: "none"
        },
        ".cm-content": {
          margin: 0,
          flexGrow: 2,
          flexShrink: 0,
          display: "block",
          whiteSpace: "pre",
          wordWrap: "normal",
          boxSizing: "border-box",
          minHeight: "100%",
          padding: "4px 0",
          outline: "none",
          "&[contenteditable=true]": {
            WebkitUserModify: "read-write-plaintext-only"
          }
        },
        ".cm-lineWrapping": {
          whiteSpace_fallback: "pre-wrap",
          whiteSpace: "break-spaces",
          wordBreak: "break-word",
          overflowWrap: "anywhere",
          flexShrink: 1
        },
        "&light .cm-content": {
          caretColor: "black"
        },
        "&dark .cm-content": {
          caretColor: "white"
        },
        ".cm-line": {
          display: "block",
          padding: "0 2px 0 6px"
        },
        ".cm-layer": {
          position: "absolute",
          left: 0,
          top: 0,
          contain: "size style",
          "& > *": {
            position: "absolute"
          }
        },
        "&light .cm-selectionBackground": {
          background: "#d9d9d9"
        },
        "&dark .cm-selectionBackground": {
          background: "#222"
        },
        "&light.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": {
          background: "#d7d4f0"
        },
        "&dark.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": {
          background: "#233"
        },
        ".cm-cursorLayer": {
          pointerEvents: "none"
        },
        "&.cm-focused > .cm-scroller > .cm-cursorLayer": {
          animation: "steps(1) cm-blink 1.2s infinite"
        },
        "@keyframes cm-blink": {
          "0%": {},
          "50%": {
            opacity: 0
          },
          "100%": {}
        },
        "@keyframes cm-blink2": {
          "0%": {},
          "50%": {
            opacity: 0
          },
          "100%": {}
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeft: "1.2px solid black",
          marginLeft: "-0.6px",
          pointerEvents: "none"
        },
        ".cm-cursor": {
          display: "none"
        },
        "&dark .cm-cursor": {
          borderLeftColor: "#ddd"
        },
        ".cm-selectionHandle": {
          backgroundColor: "currentColor",
          width: "1.5px"
        },
        ".cm-selectionHandle-start::before, .cm-selectionHandle-end::before": {
          content: '""',
          backgroundColor: "inherit",
          borderRadius: "50%",
          width: "8px",
          height: "8px",
          position: "absolute",
          left: "-3.25px"
        },
        ".cm-selectionHandle-start::before": {
          top: "-8px"
        },
        ".cm-selectionHandle-end::before": {
          bottom: "-8px"
        },
        ".cm-dropCursor": {
          position: "absolute"
        },
        "&.cm-focused > .cm-scroller > .cm-cursorLayer .cm-cursor": {
          display: "block"
        },
        ".cm-iso": {
          unicodeBidi: "isolate"
        },
        ".cm-announced": {
          position: "fixed",
          top: "-10000px"
        },
        "@media print": {
          ".cm-announced": {
            display: "none"
          }
        },
        "&light .cm-activeLine": {
          backgroundColor: "#cceeff44"
        },
        "&dark .cm-activeLine": {
          backgroundColor: "#99eeff33"
        },
        "&light .cm-specialChar": {
          color: "red"
        },
        "&dark .cm-specialChar": {
          color: "#f78"
        },
        ".cm-gutters": {
          flexShrink: 0,
          display: "flex",
          height: "100%",
          boxSizing: "border-box",
          zIndex: 200
        },
        ".cm-gutters-before": {
          insetInlineStart: 0
        },
        ".cm-gutters-after": {
          insetInlineEnd: 0
        },
        "&light .cm-gutters": {
          backgroundColor: "#f5f5f5",
          color: "#6c6c6c",
          border: "0px solid #ddd",
          "&.cm-gutters-before": {
            borderRightWidth: "1px"
          },
          "&.cm-gutters-after": {
            borderLeftWidth: "1px"
          }
        },
        "&dark .cm-gutters": {
          backgroundColor: "#333338",
          color: "#ccc"
        },
        ".cm-gutter": {
          display: "flex !important",
          flexDirection: "column",
          flexShrink: 0,
          boxSizing: "border-box",
          minHeight: "100%",
          overflow: "hidden"
        },
        ".cm-gutterElement": {
          boxSizing: "border-box"
        },
        ".cm-lineNumbers .cm-gutterElement": {
          padding: "0 3px 0 5px",
          minWidth: "20px",
          textAlign: "right",
          whiteSpace: "nowrap"
        },
        "&light .cm-activeLineGutter": {
          backgroundColor: "#e2f2ff"
        },
        "&dark .cm-activeLineGutter": {
          backgroundColor: "#222227"
        },
        ".cm-panels": {
          boxSizing: "border-box",
          position: "sticky",
          left: 0,
          right: 0,
          zIndex: 300
        },
        "&light .cm-panels": {
          backgroundColor: "#f5f5f5",
          color: "black"
        },
        "&light .cm-panels-top": {
          borderBottom: "1px solid #ddd"
        },
        "&light .cm-panels-bottom": {
          borderTop: "1px solid #ddd"
        },
        "&dark .cm-panels": {
          backgroundColor: "#333338",
          color: "white"
        },
        ".cm-dialog": {
          padding: "2px 19px 4px 6px",
          position: "relative",
          "& label": {
            fontSize: "80%"
          }
        },
        ".cm-dialog-close": {
          position: "absolute",
          top: "3px",
          right: "4px",
          backgroundColor: "inherit",
          border: "none",
          font: "inherit",
          fontSize: "14px",
          padding: "0"
        },
        ".cm-tab": {
          display: "inline-block",
          overflow: "hidden",
          verticalAlign: "bottom"
        },
        ".cm-widgetBuffer": {
          verticalAlign: "text-top",
          height: "1em",
          width: 0,
          display: "inline"
        },
        ".cm-placeholder": {
          color: "#888",
          display: "inline-block",
          verticalAlign: "top",
          userSelect: "none"
        },
        ".cm-highlightSpace": {
          backgroundImage: "radial-gradient(circle at 50% 55%, #aaa 20%, transparent 5%)",
          backgroundPosition: "center"
        },
        ".cm-highlightTab": {
          backgroundImage: 'url(\'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="20"><path stroke="%23888" stroke-width="1" fill="none" d="M1 10H196L190 5M190 15L196 10M197 4L197 16"/></svg>\')',
          backgroundSize: "auto 100%",
          backgroundPosition: "right 90%",
          backgroundRepeat: "no-repeat"
        },
        ".cm-trailingSpace": {
          backgroundColor: "#ff332255"
        },
        ".cm-button": {
          verticalAlign: "middle",
          color: "inherit",
          fontSize: "70%",
          padding: ".2em 1em",
          borderRadius: "1px"
        },
        "&light .cm-button": {
          backgroundImage: "linear-gradient(#eff1f5, #d9d9df)",
          border: "1px solid #888",
          "&:active": {
            backgroundImage: "linear-gradient(#b4b4b4, #d0d3d6)"
          }
        },
        "&dark .cm-button": {
          backgroundImage: "linear-gradient(#393939, #111)",
          border: "1px solid #888",
          "&:active": {
            backgroundImage: "linear-gradient(#111, #333)"
          }
        },
        ".cm-textfield": {
          verticalAlign: "middle",
          color: "inherit",
          fontSize: "70%",
          border: "1px solid silver",
          padding: ".2em .5em"
        },
        "&light .cm-textfield": {
          backgroundColor: "white"
        },
        "&dark .cm-textfield": {
          border: "1px solid #555",
          backgroundColor: "inherit"
        }
      }, Ya),
      Ia = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      La = IK.ie && IK.ie_version <= 11;
    class Ha {
      constructor(KK) {
        this.view = KK, this.active = !1, this.editContext = null, this.selectionRange = new BK, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = KK.contentDOM, this.observer = new MutationObserver((wK => {
          for (let KK of wK) this.queue.push(KK);
          (IK.ie && IK.ie_version <= 11 || IK.ios && KK.composing) && wK.some((KK => "childList" == KK.type && KK.removedNodes.length || "characterData" == KK.type && KK.oldValue.length > KK.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !IK.android || !1 === KK.constructor.EDIT_CONTEXT || IK.chrome && IK.chrome_version < 126 || (this.editContext = new ba(KK), KK.state.facet(Gw) && (KK.contentDOM.editContext = this.editContext.editContext)), La && (this.onCharData = KK => {
          this.queue.push({
            target: KK.target,
            type: "characterData",
            oldValue: KK.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.Mq = this.Mq.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var KK;
          (null === (KK = this.view.docView) || void 0 === KK ? void 0 : KK.lastUpdate) < Date.now() - 75 && this.Mq()
        })), this.resizeScroll.observe(KK.scrollDOM)), this.addWindowListeners(this.win = KK.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((KK => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), KK.length > 0 && KK[KK.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((KK => {
          KK.length > 0 && KK[KK.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(KK) {
        this.view.inputState.runHandlers("scroll", KK), this.intersecting && this.view.measure()
      }
      onScroll(KK) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(KK)
      }
      Mq() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(KK) {
        ("change" != KK.type && KK.type || KK.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(KK) {
        if (this.gapIntersection && (KK.length != this.gaps.length || this.gaps.some(((wK, iK) => wK != KK[iK])))) {
          this.gapIntersection.disconnect();
          for (let wK of KK) this.gapIntersection.observe(wK);
          this.gaps = KK
        }
      }
      onSelectionChange(KK) {
        let wK = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: iK
        } = this, pK = this.selectionRange;
        if (iK.state.facet(Gw) ? iK.root.activeElement != this.dom : !xK(this.dom, pK)) return;
        let aK = pK.anchorNode && iK.docView.tile.nearest(pK.anchorNode);
        aK && aK.isWidget() && aK.widget.ignoreEvent(KK) ? wK || (this.selectionChanged = !1) : (IK.ie && IK.ie_version <= 11 || IK.android && IK.chrome) && !iK.state.selection.main.empty && pK.focusNode && zK(pK.focusNode, pK.focusOffset, pK.anchorNode, pK.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: KK
        } = this, wK = FK(KK.root);
        if (!wK) return !1;
        let iK = IK.safari && 11 == KK.root.nodeType && KK.root.activeElement == this.dom && function(KK, wK) {
          if (wK.getComposedRanges) {
            let iK = wK.getComposedRanges(KK.root)[0];
            if (iK) return Na(KK, iK)
          }
          let iK = null;

          function pK(KK) {
            KK.preventDefault(), KK.stopImmediatePropagation(), iK = KK.getTargetRanges()[0]
          }
          return KK.contentDOM.addEventListener("beforeinput", pK, !0), KK.dom.ownerDocument.execCommand("indent"), KK.contentDOM.removeEventListener("beforeinput", pK, !0), iK ? Na(KK, iK) : null
        }(this.view, wK) || wK;
        if (!iK || this.selectionRange.eq(iK)) return !1;
        let pK = xK(this.dom, iK);
        return pK && !this.selectionChanged && KK.inputState.lastFocusTime > Date.now() - 200 && KK.inputState.lastTouchTime < Date.now() - 300 && function(KK, wK) {
          let iK = wK.focusNode,
            pK = wK.focusOffset;
          if (!iK || wK.anchorNode != iK || wK.anchorOffset != pK) return !1;
          for (pK = Math.min(pK, GK(iK));;)
            if (pK) {
              if (1 != iK.nodeType) return !1;
              let KK = iK.childNodes[pK - 1];
              "false" == KK.contentEditable ? pK-- : (iK = KK, pK = GK(iK))
            } else {
              if (iK == KK) return !0;
              pK = SK(iK), iK = iK.parentNode
            }
        }(this.dom, iK) ? (this.view.inputState.lastFocusTime = 0, KK.docView.updateSelection(), !1) : (this.selectionRange.setRange(iK), pK && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(KK, wK) {
        this.selectionRange.set(KK.node, KK.offset, wK.node, wK.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let KK = 0,
          wK = null;
        for (let iK = this.dom; iK;)
          if (1 == iK.nodeType) !wK && KK < this.scrollTargets.length && this.scrollTargets[KK] == iK ? KK++ : wK || (wK = this.scrollTargets.slice(0, KK)), wK && wK.push(iK), iK = iK.assignedSlot || iK.parentNode;
          else {
            if (11 != iK.nodeType) break;
            iK = iK.host
          } if (KK < this.scrollTargets.length && !wK && (wK = this.scrollTargets.slice(0, KK)), wK) {
          for (let KK of this.scrollTargets) KK.removeEventListener("scroll", this.onScroll);
          for (let KK of this.scrollTargets = wK) KK.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(KK) {
        if (!this.active) return KK();
        try {
          return this.stop(), KK()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, Ia), La && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), La && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(KK, wK) {
        var iK;
        if (!this.delayedAndroidKey) {
          let KK = () => {
            let KK = this.delayedAndroidKey;
            if (KK) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = KK.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && KK.force && aw(this.dom, KK.key, KK.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(KK)
        }
        this.delayedAndroidKey && "Enter" != KK || (this.delayedAndroidKey = {
          key: KK,
          keyCode: wK,
          force: this.lastChange < Date.now() - 50 || !!(null === (iK = this.delayedAndroidKey) || void 0 === iK ? void 0 : iK.force)
        })
      }
      clearDelayedAndroidKey() {
        this.win.cancelAnimationFrame(this.flushingAndroidKey), this.delayedAndroidKey = null, this.flushingAndroidKey = -1
      }
      flushSoon() {
        this.delayedFlush < 0 && (this.delayedFlush = this.view.win.requestAnimationFrame((() => {
          this.delayedFlush = -1, this.flush()
        })))
      }
      forceFlush() {
        this.delayedFlush >= 0 && (this.view.win.cancelAnimationFrame(this.delayedFlush), this.delayedFlush = -1), this.flush()
      }
      pendingRecords() {
        for (let KK of this.observer.takeRecords()) this.queue.push(KK);
        return this.queue
      }
      processRecords() {
        let KK = this.pendingRecords();
        KK.length && (this.queue = []);
        let wK = -1,
          iK = -1,
          pK = !1;
        for (let aK of KK) {
          let KK = this.readMutation(aK);
          KK && (KK.typeOver && (pK = !0), -1 == wK ? ({
            from: wK,
            to: iK
          } = KK) : (wK = Math.min(KK.from, wK), iK = Math.max(KK.to, iK)))
        }
        return {
          from: wK,
          to: iK,
          typeOver: pK
        }
      }
      readChange() {
        let {
          from: KK,
          to: wK,
          typeOver: iK
        } = this.processRecords(), pK = this.selectionChanged && xK(this.dom, this.selectionRange);
        if (KK < 0 && !pK) return null;
        KK > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let aK = new Ap(this.view, KK, wK, iK);
        return this.view.docView.domChanged = {
          newSel: aK.newSel ? aK.newSel.main : null
        }, aK
      }
      flush() {
        let KK = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        KK && this.readSelectionRange();
        let wK = this.readChange();
        if (!wK) return this.view.requestMeasure(), !1;
        let iK = this.view.state,
          pK = Vp(this.view, wK);
        return this.view.state == iK && (wK.domChanged || wK.newSel && !Wp(this.view.state.selection, wK.newSel.main)) && this.view.update([]), pK
      }
      readMutation(KK) {
        let wK = this.view.docView.tile.nearest(KK.target);
        if (!wK || wK.isWidget()) return null;
        if (wK.markDirty("attributes" == KK.type), "childList" == KK.type) {
          let iK = ha(wK, KK.previousSibling || KK.target.previousSibling, -1),
            pK = ha(wK, KK.nextSibling || KK.target.nextSibling, 1);
          return {
            from: iK ? wK.posAfter(iK) : wK.posAtStart,
            to: pK ? wK.posBefore(pK) : wK.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == KK.type ? {
          from: wK.posAtStart,
          to: wK.posAtEnd,
          typeOver: KK.target.nodeValue == KK.oldValue
        } : null
      }
      setWindow(KK) {
        KK != this.win && (this.removeWindowListeners(this.win), this.win = KK, this.addWindowListeners(this.win))
      }
      addWindowListeners(KK) {
        KK.addEventListener("resize", this.Mq), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : KK.addEventListener("beforeprint", this.onPrint), KK.addEventListener("scroll", this.onScroll), KK.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(KK) {
        KK.removeEventListener("scroll", this.onScroll), KK.removeEventListener("resize", this.Mq), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : KK.removeEventListener("beforeprint", this.onPrint), KK.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(KK) {
        this.editContext && (this.editContext.update(KK), KK.startState.facet(Gw) != KK.state.facet(Gw) && (KK.view.contentDOM.editContext = KK.state.facet(Gw) ? this.editContext.editContext : null))
      }
      destroy() {
        var KK, wK, iK;
        this.stop(), null === (KK = this.intersection) || void 0 === KK || KK.disconnect(), null === (wK = this.gapIntersection) || void 0 === wK || wK.disconnect(), null === (iK = this.resizeScroll) || void 0 === iK || iK.disconnect();
        for (let pK of this.scrollTargets) pK.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function ha(KK, wK, iK) {
      for (; wK;) {
        let pK = ji.get(wK);
        if (pK && pK.parent == KK) return pK;
        let aK = wK.parentNode;
        wK = aK != KK.dom ? aK : iK > 0 ? wK.nextSibling : wK.previousSibling
      }
      return null
    }

    function Na(KK, wK) {
      let iK = wK.startContainer,
        pK = wK.startOffset,
        aK = wK.endContainer,
        AK = wK.endOffset,
        XK = KK.docView.domAtPos(KK.state.selection.main.anchor, 1);
      return zK(XK.node, XK.offset, aK, AK) && ([iK, pK, aK, AK] = [aK, AK, iK, pK]), {
        anchorNode: iK,
        anchorOffset: pK,
        focusNode: aK,
        focusOffset: AK
      }
    }
    class ba {
      constructor(KK) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(KK.state);
        let wK = this.editContext = new window.EditContext({
          text: KK.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, KK.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(KK.state.selection.main.head)
        });
        this.handlers.textupdate = iK => {
          let aK = KK.state.selection.main,
            {
              anchor: AK,
              head: XK
            } = aK,
            VK = this.toEditorPos(iK.updateRangeStart),
            rK = this.toEditorPos(iK.updateRangeEnd);
          KK.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: iK.updateRangeStart,
            editorBase: VK,
            drifted: !1
          });
          let QK = rK - VK > iK.text.length;
          VK == this.from && AK < this.from ? VK = AK : rK == this.to && AK > this.to && (rK = AK);
          let WK = Qp(KK.state.sliceDoc(VK, rK), iK.text, (QK ? aK.from : aK.to) - VK, QK ? "end" : null);
          if (!WK) {
            let wK = pK.i.single(this.toEditorPos(iK.selectionStart), this.toEditorPos(iK.selectionEnd));
            return void(Wp(wK, aK) || KK.dispatch({
              selection: wK,
              userEvent: "select"
            }))
          }
          let UK = {
            from: WK.from + VK,
            to: WK.toA + VK,
            insert: pK.J.of(iK.text.slice(WK.from, WK.toB).split("\n"))
          };
          if ((IK.mac || IK.android) && UK.from == XK - 1 && /^\. ?$/.test(iK.text) && "off" == KK.contentDOM.getAttribute("autocorrect") && (UK = {
              from: VK,
              to: rK,
              insert: pK.J.of([iK.text.replace(".", " ")])
            }), this.pendingContextChange = UK, !KK.state.readOnly) {
            let wK = this.to - this.from + (UK.to - UK.from + UK.insert.length);
            rp(KK, UK, pK.i.single(this.toEditorPos(iK.selectionStart, wK), this.toEditorPos(iK.selectionEnd, wK)))
          }
          this.pendingContextChange && (this.revertPending(KK.state), this.setSelection(KK.state)), UK.from < UK.to && !UK.insert.length && KK.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(wK.text.slice(Math.max(0, iK.updateRangeStart - 1), Math.min(wK.text.length, iK.updateRangeStart + 1))) && this.handlers.compositionend(iK)
        }, this.handlers.characterboundsupdate = iK => {
          let pK = [],
            aK = null;
          for (let wK = this.toEditorPos(iK.rangeStart), AK = this.toEditorPos(iK.rangeEnd); wK < AK; wK++) {
            let iK = KK.coordsForChar(wK);
            aK = iK && new DOMRect(iK.left, iK.top, iK.right - iK.left, iK.bottom - iK.top) || aK || new DOMRect, pK.push(aK)
          }
          wK.updateCharacterBounds(iK.rangeStart, pK)
        }, this.handlers.textformatupdate = wK => {
          let iK = [];
          for (let KK of wK.getTextFormats()) {
            let wK = KK.underlineStyle,
              pK = KK.underlineThickness;
            if (!/none/i.test(wK) && !/none/i.test(pK)) {
              let aK = this.toEditorPos(KK.rangeStart),
                AK = this.toEditorPos(KK.rangeEnd);
              if (aK < AK) {
                let KK = `text-decoration: underline ${/^[a-z]/.test(wK)?wK+" ":"Dashed"==wK?"dashed ":"Squiggle"==wK?"wavy ":""}${/thin/i.test(pK)?1:2}px`;
                iK.push(JK.mark({
                  attributes: {
                    style: KK
                  }
                }).range(aK, AK))
              }
            }
          }
          KK.dispatch({
            effects: mw.of(JK.set(iK))
          })
        }, this.handlers.compositionstart = () => {
          KK.inputState.composing < 0 && (KK.inputState.composing = 0, KK.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (KK.inputState.composing = -1, KK.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: wK
            } = this.composing;
            this.composing = null, wK && this.reset(KK.state)
          }
        };
        for (let iK in this.handlers) wK.addEventListener(iK, this.handlers[iK]);
        this.measureReq = {
          read: KK => {
            this.editContext.updateControlBounds(KK.contentDOM.getBoundingClientRect());
            let wK = FK(KK.root);
            wK && wK.rangeCount && this.editContext.updateSelectionBounds(wK.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(KK) {
        let wK = 0,
          iK = !1,
          pK = this.pendingContextChange;
        return KK.changes.iterChanges(((aK, AK, XK, VK, rK) => {
          if (iK) return;
          let QK = rK.length - (AK - aK);
          if (pK && AK >= pK.to) {
            if (pK.from == aK && pK.to == AK && pK.insert.eq(rK)) return pK = this.pendingContextChange = null, wK += QK, void(this.to += QK);
            pK = null, this.revertPending(KK.state)
          }
          if (aK += wK, (AK += wK) <= this.from) this.from += QK, this.to += QK;
          else if (aK < this.to) {
            if (aK < this.from || AK > this.to || this.to - this.from + rK.length > 3e4) return void(iK = !0);
            this.editContext.updateText(this.toContextPos(aK), this.toContextPos(AK), rK.toString()), this.to += QK
          }
          wK += QK
        })), pK && !iK && this.revertPending(KK.state), !iK
      }
      update(KK) {
        let wK = this.pendingContextChange,
          iK = KK.startState.selection.main;
        this.composing && (this.composing.drifted || !KK.changes.touchesRange(iK.from, iK.to) && KK.transactions.some((KK => !KK.isUserEvent("input.type") && KK.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = KK.changes.mapPos(this.composing.editorBase)) : this.applyEdits(KK) && this.rangeIsValid(KK.state) ? (KK.docChanged || KK.selectionSet || wK) && this.setSelection(KK.state) : (this.pendingContextChange = null, this.reset(KK.state)), (KK.geometryChanged || KK.docChanged || KK.selectionSet) && KK.view.requestMeasure(this.measureReq)
      }
      resetRange(KK) {
        let {
          head: wK
        } = KK.selection.main;
        this.from = Math.max(0, wK - 1e4), this.to = Math.min(KK.doc.length, wK + 1e4)
      }
      reset(KK) {
        this.resetRange(KK), this.editContext.updateText(0, this.editContext.text.length, KK.doc.sliceString(this.from, this.to)), this.setSelection(KK)
      }
      revertPending(KK) {
        let wK = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(wK.from), this.toContextPos(wK.from + wK.insert.length), KK.doc.sliceString(wK.from, wK.to))
      }
      setSelection(KK) {
        let {
          main: wK
        } = KK.selection, iK = this.toContextPos(Math.max(this.from, Math.min(this.to, wK.anchor))), pK = this.toContextPos(wK.head);
        this.editContext.selectionStart == iK && this.editContext.selectionEnd == pK || this.editContext.updateSelection(iK, pK)
      }
      rangeIsValid(KK) {
        let {
          head: wK
        } = KK.selection.main;
        return !(this.from > 0 && wK - this.from < 500 || this.to < KK.doc.length && this.to - wK < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        KK = Math.min(KK, wK);
        let iK = this.composing;
        return iK && iK.drifted ? iK.editorBase + (KK - iK.contextBase) : KK + this.from
      }
      toContextPos(KK) {
        let wK = this.composing;
        return wK && wK.drifted ? wK.contextBase + (KK - wK.editorBase) : KK - this.from
      }
      destroy() {
        for (let KK in this.handlers) this.editContext.removeEventListener(KK, this.handlers[KK])
      }
    }
    class Ca {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get lwK() {
        return this.viewState.lwK
      }
      get inView() {
        return this.viewState.inView
      }
      get composing() {
        return !!this.inputState && this.inputState.composing > 0
      }
      get compositionStarted() {
        return !!this.inputState && this.inputState.composing >= 0
      }
      get root() {
        return this._root
      }
      get win() {
        return this.dom.ownerDocument.defaultView || window
      }
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var wK;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), KK.parent && KK.parent.appendChild(this.dom);
        let {
          dispatch: iK
        } = KK;
        this.dispatchTransactions = KK.dispatchTransactions || iK && (KK => KK.forEach((KK => iK(KK, this)))) || (KK => this.update(KK)), this.dispatch = this.dispatch.bind(this), this._root = KK.root || function(KK) {
          for (; KK;) {
            if (KK && (9 == KK.nodeType || 11 == KK.nodeType && KK.host)) return KK;
            KK = KK.assignedSlot || KK.parentNode
          }
          return null
        }(KK.parent) || document, this.viewState = new Va(this, KK.state || pK.m.create(KK)), KK.scrollTo && KK.scrollTo.is(Sw) && (this.viewState.scrollTarget = KK.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(kw).map((KK => new nw(KK)));
        for (let pK of this.plugins) pK.update(this);
        this.observer = new Ha(this), this.inputState = new Up(this), this.inputState.ensureHandlers(this.plugins), this.docView = new Fi(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (wK = document.fonts) || void 0 === wK ? void 0 : wK.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
        let aK = 1 == wK.length && wK[0] instanceof pK.K ? wK : 1 == wK.length && Array.isArray(wK[0]) ? wK[0] : [this.state.update(...wK)];
        this.dispatchTransactions(aK, this)
      }
      update(KK) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let wK, iK = !1,
          aK = !1,
          AK = this.state;
        for (let pK of KK) {
          if (pK.startState != AK) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          AK = pK.state
        }
        if (this.destroyed) return void(this.viewState.state = AK);
        let XK = this.hasFocus,
          VK = 0,
          rK = null;
        KK.some((KK => KK.annotation(Op))) ? (this.inputState.notifiedFocused = XK, VK = 1) : XK != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = XK, rK = dp(AK, XK), rK || (VK = 1));
        let QK = this.observer.delayedAndroidKey,
          WK = null;
        if (QK ? (this.observer.clearDelayedAndroidKey(), WK = this.observer.readChange(), (WK && !this.state.doc.eq(AK.doc) || !this.state.selection.eq(AK.selection)) && (WK = null)) : this.observer.clear(), AK.facet(pK.m.phrases) != this.state.facet(pK.m.phrases)) return this.setState(AK);
        wK = vi.create(this, AK, KK), wK.flags |= VK;
        let UK = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let wK of KK) {
            if (UK && (UK = UK.map(wK.changes)), wK.scrollIntoView) {
              let {
                main: KK
              } = wK.state.selection, {
                x: iK,
                y: aK
              } = this.state.facet(Ca.cursorScrollMargin);
              UK = new zw(KK.empty ? KK : pK.i.cursor(KK.head, KK.head > KK.anchor ? -1 : 1), "nearest", "nearest", aK, iK)
            }
            for (let KK of wK.effects) KK.is(Sw) && (UK = KK.value.clip(this.state))
          }
          this.viewState.update(wK, UK), this.bidiCache = Ma.update(this.bidiCache, wK.changes), wK.empty || (this.updatePlugins(wK), this.inputState.update(wK)), iK = this.docView.update(wK), this.state.facet(Wi) != this.styleModules && this.mountStyles(), aK = this.updateAttrs(), this.showAnnouncements(KK), this.docView.updateSelection(iK, KK.some((KK => KK.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (wK.startState.facet(ta) != wK.state.facet(ta) && (this.viewState.mustMeasureContent = !0), (iK || aK || UK || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), iK && this.docViewUpdate(), !wK.empty)
          for (let pK of this.state.facet(dw)) try {
            pK(wK)
          } catch (vK) {
            Tw(this.state, vK, "update listener")
          }(rK || WK) && Promise.resolve().then((() => {
            rK && this.state == rK.startState && this.dispatch(rK), WK && !Vp(this, WK) && QK.force && aw(this.contentDOM, QK.key, QK.keyCode)
          }))
      }
      setState(KK) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = KK);
        this.updateState = 2;
        let wK = this.hasFocus;
        try {
          for (let KK of this.plugins) KK.destroy(this);
          this.viewState = new Va(this, KK), this.plugins = KK.facet(kw).map((KK => new nw(KK))), this.pluginMap.clear();
          for (let KK of this.plugins) KK.update(this);
          this.docView.destroy(), this.docView = new Fi(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        wK && this.focus(), this.requestMeasure()
      }
      updatePlugins(KK) {
        let wK = KK.startState.facet(kw),
          iK = KK.state.facet(kw);
        if (wK != iK) {
          let pK = [];
          for (let aK of iK) {
            let iK = wK.indexOf(aK);
            if (iK < 0) pK.push(new nw(aK));
            else {
              let wK = this.plugins[iK];
              wK.mustUpdate = KK, pK.push(wK)
            }
          }
          for (let wK of this.plugins) wK.mustUpdate != KK && wK.destroy(this);
          this.plugins = pK, this.pluginMap.clear()
        } else
          for (let pK of this.plugins) pK.mustUpdate = KK;
        for (let pK = 0; pK < this.plugins.length; pK++) this.plugins[pK].update(this);
        wK != iK && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let wK of this.plugins) {
          let iK = wK.value;
          if (iK && iK.docViewUpdate) try {
            iK.docViewUpdate(this)
          } catch (KK) {
            Tw(this.state, KK, "doc view update listener")
          }
        }
      }
      measure() {
        let KK = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, KK && this.observer.forceFlush();
        let wK = null,
          iK = this.viewState.scrollParent,
          pK = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: aK,
            scrollAnchorHeight: AK
          } = this.viewState;
        Math.abs(pK - this.viewState.scrollOffset) > 1 && (AK = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let KK = 0;; KK++) {
            if (AK < 0)
              if (Aw(iK || this.win)) aK = -1, AK = this.viewState.heightMap.height;
              else {
                let KK = this.viewState.scrollAnchorAt(pK);
                aK = KK.from, AK = KK.top
              } this.updateState = 1;
            let VK = this.viewState.measure();
            if (!VK && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (KK > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let rK = [];
            4 & VK || ([this.measureRequests, rK] = [rK, this.measureRequests]);
            let QK = rK.map((KK => {
                try {
                  return KK.read(this)
                } catch (wK) {
                  return Tw(this.state, wK), Ja
                }
              })),
              WK = vi.create(this, this.state, []),
              UK = !1;
            WK.flags |= VK, wK ? wK.flags |= VK : wK = WK, this.updateState = 2, WK.empty || (this.updatePlugins(WK), this.inputState.update(WK), this.updateAttrs(), UK = this.docView.update(WK), UK && this.docViewUpdate());
            for (let KK = 0; KK < rK.length; KK++)
              if (QK[KK] != Ja) try {
                let wK = rK[KK];
                wK.write && wK.write(QK[KK], this)
              } catch (XK) {
                Tw(this.state, XK)
              }
            if (UK && this.docView.updateSelection(!0), !WK.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, AK = -1;
                  continue
                } {
                  let KK = ((aK < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(aK).top) - AK) / this.scaleY;
                  if ((KK > 1 || KK < -1) && (iK == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    pK += KK, iK ? iK.scrollTop += KK : this.win.scrollBy(0, KK), AK = -1;
                    continue
                  }
                }
              }
              break
            }
          }
        } finally {
          this.updateState = 0, this.measureScheduled = -1
        }
        if (wK && !wK.empty)
          for (let VK of this.state.facet(dw)) VK(wK)
      }
      get themeClasses() {
        return ca + " " + (this.state.facet(Ra) ? ua : Pa) + " " + this.state.facet(ta)
      }
      updateAttrs() {
        let KK = Oa(this, Bw, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          wK = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(Gw) ? "true" : "false",
            class: "cm-content",
            style: `${IK.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (wK["aria-readonly"] = "true"), Oa(this, Ki, wK);
        let iK = this.observer.ignore((() => {
          let iK = NK(this.contentDOM, this.contentAttrs, wK),
            pK = NK(this.dom, this.editorAttrs, KK);
          return iK || pK
        }));
        return this.editorAttrs = KK, this.contentAttrs = wK, iK
      }
      showAnnouncements(KK) {
        let wK = !0;
        for (let iK of KK)
          for (let KK of iK.effects)
            if (KK.is(Ca.announce)) {
              wK && (this.announceDOM.textContent = ""), wK = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = KK.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(Wi);
        let KK = this.state.facet(Ca.cspNonce);
        aK.e.mount(this.root, this.styleModules.concat(ga).reverse(), KK ? {
          nonce: KK
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(KK) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), KK) {
          if (this.measureRequests.indexOf(KK) > -1) return;
          if (null != KK.key)
            for (let wK = 0; wK < this.measureRequests.length; wK++)
              if (this.measureRequests[wK].key === KK.key) return void(this.measureRequests[wK] = KK);
          this.measureRequests.push(KK)
        }
      }
      plugin(KK) {
        let wK = this.pluginMap.get(KK);
        return (void 0 === wK || wK && wK.plugin != KK) && this.pluginMap.set(KK, wK = this.plugins.find((wK => wK.plugin == KK)) || null), wK && wK.update(this).value
      }
      get documentTop() {
        return this.contentDOM.getBoundingClientRect().top + this.viewState.paddingTop
      }
      get documentPadding() {
        return {
          top: this.viewState.paddingTop,
          bottom: this.viewState.paddingBottom
        }
      }
      get scaleX() {
        return this.viewState.scaleX
      }
      get scaleY() {
        return this.viewState.scaleY
      }
      elementAtHeight(KK) {
        return this.readMeasured(), this.viewState.elementAtHeight(KK)
      }
      lineBlockAtHeight(KK) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(KK)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(KK) {
        return this.viewState.lineBlockAt(KK)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(KK, wK, iK) {
        return ki(this, KK, Ti(this, KK, wK, iK))
      }
      moveByGroup(KK, wK) {
        return ki(this, KK, Ti(this, KK, wK, (wK => function(KK, wK, iK) {
          let aK = KK.state.charCategorizer(wK),
            AK = aK(iK);
          return KK => {
            let wK = aK(KK);
            return AK == pK.h.Space && (AK = wK), AK == wK
          }
        }(this, KK.head, wK))))
      }
      visualLineSide(KK, wK) {
        let iK = this.bidiSpans(KK),
          aK = this.textDirectionAt(KK.from),
          AK = iK[wK ? iK.length - 1 : 0];
        return pK.i.cursor(AK.side(wK, aK) + KK.from, AK.forward(!wK, aK) ? 1 : -1)
      }
      moveToLineBoundary(KK, wK) {
        return function(KK, wK, iK, aK) {
          let AK = mi(KK, wK.head, wK.assoc || -1),
            XK = aK && AK.type == DK.Text && (KK.lineWrapping || AK.widgetLineBreaks) ? KK.coordsAtPos(wK.assoc < 0 && wK.head > AK.from ? wK.head - 1 : wK.head) : null;
          if (XK) {
            let wK = KK.dom.getBoundingClientRect(),
              aK = KK.textDirectionAt(AK.from),
              VK = KK.posAtCoords({
                x: iK == (aK == Qw.LTR) ? wK.right - 1 : wK.left + 1,
                y: (XK.top + XK.bottom) / 2
              });
            if (null != VK) return pK.i.cursor(VK, iK ? -1 : 1)
          }
          return pK.i.cursor(iK ? AK.to : AK.from, iK ? -1 : 1)
        }(this, KK, wK, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(KK, wK, iK) {
        return ki(this, KK, function(KK, wK, iK, aK) {
          let AK = wK.head,
            XK = iK ? 1 : -1;
          if (AK == (iK ? KK.state.doc.length : 0)) return pK.i.cursor(AK, wK.assoc);
          let VK, rK = wK.goalColumn,
            QK = KK.contentDOM.getBoundingClientRect(),
            WK = KK.coordsAtPos(AK, wK.assoc || ((wK.empty ? iK : wK.head == wK.from) ? 1 : -1)),
            UK = KK.documentTop;
          if (WK) null == rK && (rK = WK.left - QK.left), VK = XK < 0 ? WK.top : WK.bottom;
          else {
            let wK = KK.viewState.lineBlockAt(AK);
            null == rK && (rK = Math.min(QK.right - QK.left, KK.defaultCharacterWidth * (AK - wK.from))), VK = (XK < 0 ? wK.top : wK.bottom) + UK
          }
          let vK = QK.left + rK,
            sK = KK.viewState.heightOracle.textHeight >> 1,
            jK = null !== aK && void 0 !== aK ? aK : sK;
          for (let tK = 0;; tK += sK) {
            let wK = VK + (jK + tK) * XK,
              aK = ni(KK, {
                x: vK,
                y: wK
              }, !1, XK);
            if (iK ? wK > QK.bottom : wK < QK.top) return pK.i.cursor(aK.pos, aK.assoc);
            let AK = KK.coordsAtPos(aK.pos, aK.assoc),
              WK = AK ? (AK.top + AK.bottom) / 2 : 0;
            if (!AK || (iK ? WK > VK : WK < VK)) return pK.i.cursor(aK.pos, aK.assoc, void 0, rK)
          }
        }(this, KK, wK, iK))
      }
      domAtPos(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(KK, wK)
      }
      posAtDOM(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(KK, wK)
      }
      posAtCoords(KK) {
        let wK = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let iK = ni(this, KK, wK);
        return iK && iK.pos
      }
      posAndSideAtCoords(KK) {
        let wK = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), ni(this, KK, wK)
      }
      coordsAtPos(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let iK = this.docView.coordsAt(KK, wK);
        if (!iK || iK.left == iK.right) return iK;
        let pK = this.state.doc.lineAt(KK),
          aK = this.bidiSpans(pK);
        return EK(iK, aK[Yw.find(aK, KK - pK.from, -1, wK)].dir == Qw.LTR == wK > 0)
      }
      coordsForChar(KK) {
        return this.readMeasured(), this.docView.coordsForChar(KK)
      }
      get defaultCharacterWidth() {
        return this.viewState.heightOracle.charWidth
      }
      get defaultLineHeight() {
        return this.viewState.heightOracle.lineHeight
      }
      get textDirection() {
        return this.viewState.defaultTextDirection
      }
      textDirectionAt(KK) {
        return !this.state.facet(Zw) || KK < this.viewport.from || KK > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(KK))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(KK) {
        if (KK.length > Da) return hw(KK.length);
        let wK, iK = this.textDirectionAt(KK.from);
        for (let aK of this.bidiCache)
          if (aK.from == KK.from && aK.dir == iK && (aK.fresh || qw(aK.isolates, wK = Vi(this, KK)))) return aK.order;
        wK || (wK = Vi(this, KK));
        let pK = Hw(KK.text, iK, wK);
        return this.bidiCache.push(new Ma(KK.from, KK.to, iK, wK, !0, pK)), pK
      }
      get hasFocus() {
        var KK;
        return (this.dom.ownerDocument.hasFocus() || IK.safari && (null === (KK = this.inputState) || void 0 === KK ? void 0 : KK.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          iw(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(KK) {
        this._root != KK && (this._root = KK, this.observer.setWindow((9 == KK.nodeType ? KK : KK.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let KK of this.plugins) KK.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var iK, aK, AK, XK;
        return Sw.of(new zw("number" == typeof KK ? pK.i.cursor(KK) : KK, null !== (iK = wK.y) && void 0 !== iK ? iK : "nearest", null !== (aK = wK.x) && void 0 !== aK ? aK : "nearest", null !== (AK = wK.yMargin) && void 0 !== AK ? AK : 5, null !== (XK = wK.xMargin) && void 0 !== XK ? XK : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: KK,
          scrollLeft: wK
        } = this.scrollDOM, iK = this.viewState.scrollAnchorAt(KK);
        return Sw.of(new zw(pK.i.cursor(iK.from), "start", "start", iK.top - KK, wK, !0))
      }
      setTabFocusMode(KK) {
        null == KK ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof KK ? this.inputState.tabFocusMode = KK ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + KK)
      }
      static domEventHandlers(KK) {
        return lw.define((() => ({})), {
          eventHandlers: KK
        })
      }
      static domEventObservers(KK) {
        return lw.define((() => ({})), {
          eventObservers: KK
        })
      }
      static theme(KK, wK) {
        let iK = aK.e.newName(),
          pK = [ta.of(iK), Wi.of(qa(`.${iK}`, KK))];
        return wK && wK.dark && pK.push(Ra.of(!0)), pK
      }
      static baseTheme(KK) {
        return pK.w.lowest(Wi.of(qa("." + ca, KK, Ya)))
      }
      static findFromDOM(KK) {
        var wK;
        let iK = KK.querySelector(".cm-content"),
          pK = iK && ji.get(iK) || ji.get(KK);
        return (null === (wK = null === pK || void 0 === pK ? void 0 : pK.root) || void 0 === wK ? void 0 : wK.view) || null
      }
    }
    Ca.styleModule = Wi, Ca.inputHandler = fw, Ca.clipboardInputFilter = ow, Ca.clipboardOutputFilter = Fw, Ca.scrollHandler = yw, Ca.focusChangeEffect = ew, Ca.perLineTextDirection = Zw, Ca.exceptionSink = Ow, Ca.updateListener = dw, Ca.editable = Gw, Ca.mouseSelectionStyle = Mw, Ca.dragMovesSelection = Jw, Ca.clickAddsSelectionRange = Dw, Ca.Yw = wi, Ca.blockWrappers = ii, Ca.outerDecorations = ai, Ca.atomicRanges = Ai, Ca.bidiIsolatedRanges = Xi, Ca.cursorScrollMargin = pK.p.define({
      combine: KK => {
        let wK = 5,
          iK = 5;
        for (let pK of KK) "number" == typeof pK ? wK = iK = pK : ({
          x: wK,
          y: iK
        } = pK);
        return {
          x: wK,
          y: iK
        }
      }
    }), Ca.scrollMargins = ri, Ca.darkTheme = Ra, Ca.cspNonce = pK.p.define({
      combine: KK => KK.length ? KK[0] : ""
    }), Ca.contentAttributes = Ki, Ca.editorAttributes = Bw, Ca.lineWrapping = Ca.contentAttributes.of({
      class: "cm-lineWrapping"
    }), Ca.announce = pK.E.define();
    const Da = 4096,
      Ja = {};
    class Ma {
      constructor(KK, wK, iK, pK, aK, AK) {
        this.from = KK, this.to = wK, this.dir = iK, this.isolates = pK, this.fresh = aK, this.order = AK
      }
      static update(KK, wK) {
        if (wK.empty && !KK.some((KK => KK.fresh))) return KK;
        let iK = [],
          pK = KK.length ? KK[KK.length - 1].dir : Qw.LTR;
        for (let aK = Math.max(0, KK.length - 10); aK < KK.length; aK++) {
          let AK = KK[aK];
          AK.dir != pK || wK.touchesRange(AK.from, AK.to) || iK.push(new Ma(wK.mapPos(AK.from, 1), wK.mapPos(AK.to, -1), AK.dir, AK.isolates, !1, AK.order))
        }
        return iK
      }
    }

    function Oa(KK, wK, iK) {
      for (let pK = KK.state.facet(wK), aK = pK.length - 1; aK >= 0; aK--) {
        let wK = pK[aK],
          AK = "function" == typeof wK ? wK(KK) : wK;
        AK && LK(AK, iK)
      }
      return iK
    }
    const da = IK.mac ? "mac" : IK.windows ? "win" : IK.linux ? "linux" : "key";

    function fa(KK, wK, iK) {
      return wK.altKey && (KK = "Alt-" + KK), wK.ctrlKey && (KK = "Ctrl-" + KK), wK.metaKey && (KK = "Meta-" + KK), !1 !== iK && wK.shiftKey && (KK = "Shift-" + KK), KK
    }
    const ea = pK.w.default(Ca.domEventHandlers({
        keydown: (KK, wK) => ma(Za(wK.state), KK, wK, "editor")
      })),
      oa = pK.p.define({
        enables: ea
      }),
      Fa = new WeakMap;

    function Za(KK) {
      let wK = KK.facet(oa),
        iK = Fa.get(wK);
      return iK || Fa.set(wK, iK = function(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : da,
          iK = Object.create(null),
          pK = Object.create(null),
          aK = (KK, wK) => {
            let iK = pK[KK];
            if (null == iK) pK[KK] = wK;
            else if (iK != wK) throw new Error("Key binding " + KK + " is used both as a regular binding and as a multi-stroke prefix")
          },
          AK = (KK, pK, AK, XK, VK) => {
            var rK, QK;
            let WK = iK[KK] || (iK[KK] = Object.create(null)),
              UK = pK.split(/ (?!$)/).map((KK => function(KK, wK) {
                const iK = KK.split(/-(?!$)/);
                let pK, aK, AK, XK, VK = iK[iK.length - 1];
                "Space" == VK && (VK = " ");
                for (let rK = 0; rK < iK.length - 1; ++rK) {
                  const KK = iK[rK];
                  if (/^(cmd|meta|m)$/i.test(KK)) XK = !0;
                  else if (/^a(lt)?$/i.test(KK)) pK = !0;
                  else if (/^(c|ctrl|control)$/i.test(KK)) aK = !0;
                  else if (/^s(hift)?$/i.test(KK)) AK = !0;
                  else {
                    if (!/^mod$/i.test(KK)) throw new Error("Unrecognized modifier name: " + KK);
                    "mac" == wK ? XK = !0 : aK = !0
                  }
                }
                return pK && (VK = "Alt-" + VK), aK && (VK = "Ctrl-" + VK), XK && (VK = "Meta-" + VK), AK && (VK = "Shift-" + VK), VK
              }(KK, wK)));
            for (let wK = 1; wK < UK.length; wK++) {
              let iK = UK.slice(0, wK).join(" ");
              aK(iK, !0), WK[iK] || (WK[iK] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [wK => {
                  let pK = ya = {
                    view: wK,
                    prefix: iK,
                    scope: KK
                  };
                  return setTimeout((() => {
                    ya == pK && (ya = null)
                  }), za), !0
                }]
              })
            }
            let vK = UK.join(" ");
            aK(vK, !1);
            let sK = WK[vK] || (WK[vK] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (QK = null === (rK = WK._any) || void 0 === rK ? void 0 : rK.run) || void 0 === QK ? void 0 : QK.slice()) || []
            });
            AK && sK.run.push(AK), XK && (sK.preventDefault = !0), VK && (sK.stopPropagation = !0)
          };
        for (let XK of KK) {
          let KK = XK.scope ? XK.scope.split(" ") : ["editor"];
          if (XK.any)
            for (let wK of KK) {
              let KK = iK[wK] || (iK[wK] = Object.create(null));
              KK._any || (KK._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: pK
              } = XK;
              for (let wK in KK) KK[wK].run.push((KK => pK(KK, Sa)))
            }
          let pK = XK[wK] || XK.key;
          if (pK)
            for (let wK of KK) AK(wK, pK, XK.run, XK.preventDefault, XK.stopPropagation), XK.shift && AK(wK, "Shift-" + pK, XK.shift, XK.preventDefault, XK.stopPropagation)
        }
        return iK
      }(wK.reduce(((KK, wK) => KK.concat(wK)), []))), iK
    }

    function xa(KK, wK, iK) {
      return ma(Za(KK.state), wK, KK, iK)
    }
    let ya = null;
    const za = 4e3;
    let Sa = null;

    function ma(KK, wK, iK, aK) {
      Sa = wK;
      let QK = function(KK) {
          var wK = !(VK && KK.metaKey && KK.shiftKey && !KK.ctrlKey && !KK.altKey || rK && KK.shiftKey && KK.key && 1 == KK.key.length || "Unidentified" == KK.key) && KK.key || (KK.shiftKey ? XK : AK)[KK.keyCode] || KK.key || "Unidentified";
          return "Esc" == wK && (wK = "Escape"), "Del" == wK && (wK = "Delete"), "Left" == wK && (wK = "ArrowLeft"), "Up" == wK && (wK = "ArrowUp"), "Right" == wK && (wK = "ArrowRight"), "Down" == wK && (wK = "ArrowDown"), wK
        }(wK),
        WK = (0, pK.L)(QK, 0),
        UK = (0, pK.P)(WK) == QK.length && " " != QK,
        vK = "",
        sK = !1,
        jK = !1,
        tK = !1;
      ya && ya.view == iK && ya.scope == aK && (vK = ya.prefix + " ", Rp.indexOf(wK.keyCode) < 0 && (jK = !0, ya = null));
      let RK, cK, PK = new Set,
        uK = KK => {
          if (KK) {
            for (let wK of KK.run)
              if (!PK.has(wK) && (PK.add(wK), wK(iK))) return KK.stopPropagation && (tK = !0), !0;
            KK.preventDefault && (KK.stopPropagation && (tK = !0), jK = !0)
          }
          return !1
        },
        YK = KK[aK];
      return YK && (uK(YK[vK + fa(QK, wK, !UK)]) ? sK = !0 : !UK || !(wK.altKey || wK.metaKey || wK.ctrlKey) || IK.windows && wK.ctrlKey && wK.altKey || IK.mac && wK.altKey && !wK.ctrlKey && !wK.metaKey || !(RK = AK[wK.keyCode]) || RK == QK ? UK && wK.shiftKey && uK(YK[vK + fa(QK, wK, !0)]) && (sK = !0) : (uK(YK[vK + fa(RK, wK, !0)]) || wK.shiftKey && (cK = XK[wK.keyCode]) != QK && cK != RK && uK(YK[vK + fa(cK, wK, !1)])) && (sK = !0), !sK && uK(YK._any) && (sK = !0)), jK && (sK = !0), sK && tK && wK.stopPropagation(), Sa = null, sK
    }
    class Ta {
      constructor(KK, wK, iK, pK, aK) {
        this.className = KK, this.left = wK, this.top = iK, this.width = pK, this.height = aK
      }
      draw() {
        let KK = document.createElement("div");
        return KK.className = this.className, this.adjust(KK), KK
      }
      update(KK, wK) {
        return wK.className == this.className && (this.adjust(KK), !0)
      }
      adjust(KK) {
        KK.style.left = this.left + "px", KK.style.top = this.top + "px", null != this.width && (KK.style.width = this.width + "px"), KK.style.height = this.height + "px"
      }
      eq(KK) {
        return this.left == KK.left && this.top == KK.top && this.width == KK.width && this.height == KK.height && this.className == KK.className
      }
      static forRange(KK, wK, iK) {
        if (iK.empty) {
          let pK = KK.coordsAtPos(iK.head, iK.assoc || 1);
          if (!pK) return [];
          let aK = Ga(KK);
          return [new Ta(wK, pK.left - aK.left, pK.top - aK.top, null, pK.bottom - pK.top)]
        }
        return function(KK, wK, iK) {
          if (iK.to <= KK.viewport.from || iK.from >= KK.viewport.to) return [];
          let pK = Math.max(iK.from, KK.viewport.from),
            aK = Math.min(iK.to, KK.viewport.to),
            AK = KK.textDirection == Qw.LTR,
            XK = KK.contentDOM,
            VK = XK.getBoundingClientRect(),
            rK = Ga(KK),
            QK = XK.querySelector(".cm-line"),
            WK = QK && window.getComputedStyle(QK),
            UK = VK.left + (WK ? parseInt(WK.paddingLeft) + Math.min(0, parseInt(WK.textIndent)) : 0),
            vK = VK.right - (WK ? parseInt(WK.paddingRight) : 0),
            sK = mi(KK, pK, 1),
            jK = mi(KK, aK, -1),
            tK = sK.type == DK.Text ? sK : null,
            RK = jK.type == DK.Text ? jK : null;
          tK && (KK.lineWrapping || sK.widgetLineBreaks) && (tK = Ea(KK, pK, 1, tK));
          RK && (KK.lineWrapping || jK.widgetLineBreaks) && (RK = Ea(KK, aK, -1, RK));
          if (tK && RK && tK.from == RK.from && tK.to == RK.to) return PK(uK(iK.from, iK.to, tK));
          {
            let wK = tK ? uK(iK.from, null, tK) : YK(sK, !1),
              pK = RK ? uK(null, iK.to, RK) : YK(jK, !0),
              aK = [];
            return (tK || sK).to < (RK || jK).from - (tK && RK ? 1 : 0) || sK.widgetLineBreaks > 1 && wK.bottom + KK.defaultLineHeight / 2 < pK.top ? aK.push(cK(UK, wK.bottom, vK, pK.top)) : wK.bottom < pK.top && KK.elementAtHeight((wK.bottom + pK.top) / 2).type == DK.Text && (wK.bottom = pK.top = (wK.bottom + pK.top) / 2), PK(wK).concat(aK).concat(PK(pK))
          }

          function cK(KK, iK, pK, aK) {
            return new Ta(wK, KK - rK.left, iK - rK.top, Math.max(0, pK - KK), aK - iK)
          }

          function PK(KK) {
            let {
              top: wK,
              bottom: iK,
              horizontal: pK
            } = KK, aK = [];
            for (let AK = 0; AK < pK.length; AK += 2) aK.push(cK(pK[AK], wK, pK[AK + 1], iK));
            return aK
          }

          function uK(wK, iK, pK) {
            let aK = 1e9,
              XK = -1e9,
              VK = [];

            function rK(wK, iK, rK, QK, WK) {
              let sK = KK.coordsAtPos(wK, wK == pK.to ? -2 : 2),
                jK = KK.coordsAtPos(rK, rK == pK.from ? 2 : -2);
              sK && jK && (aK = Math.min(sK.top, jK.top, aK), XK = Math.max(sK.bottom, jK.bottom, XK), WK == Qw.LTR ? VK.push(AK && iK ? UK : sK.left, AK && QK ? vK : jK.right) : VK.push(!AK && QK ? UK : jK.left, !AK && iK ? vK : sK.right))
            }
            let QK = null !== wK && void 0 !== wK ? wK : pK.from,
              WK = null !== iK && void 0 !== iK ? iK : pK.to;
            for (let AK of KK.lwK)
              if (AK.to > QK && AK.from < WK)
                for (let pK = Math.max(AK.from, QK), aK = Math.min(AK.to, WK);;) {
                  let AK = KK.state.doc.lineAt(pK);
                  for (let XK of KK.bidiSpans(AK)) {
                    let KK = XK.from + AK.from,
                      VK = XK.to + AK.from;
                    if (KK >= aK) break;
                    VK > pK && rK(Math.max(KK, pK), null == wK && KK <= QK, Math.min(VK, aK), null == iK && VK >= WK, XK.dir)
                  }
                  if (pK = AK.to + 1, pK >= aK) break
                }
            return 0 == VK.length && rK(QK, null == wK, WK, null == iK, KK.textDirection), {
              top: aK,
              bottom: XK,
              horizontal: VK
            }
          }

          function YK(KK, wK) {
            let iK = VK.top + (wK ? KK.top : KK.bottom);
            return {
              top: iK,
              bottom: iK,
              horizontal: []
            }
          }
        }(KK, wK, iK)
      }
    }

    function Ga(KK) {
      let wK = KK.scrollDOM.getBoundingClientRect();
      return {
        left: (KK.textDirection == Qw.LTR ? wK.left : wK.right - KK.scrollDOM.clientWidth * KK.scaleX) - KK.scrollDOM.scrollLeft * KK.scaleX,
        top: wK.top - KK.scrollDOM.scrollTop * KK.scaleY
      }
    }

    function Ea(KK, wK, iK, pK) {
      let aK = KK.coordsAtPos(wK, 2 * iK);
      if (!aK) return pK;
      let AK = KK.dom.getBoundingClientRect(),
        XK = (aK.top + aK.bottom) / 2,
        VK = KK.posAtCoords({
          x: AK.left + 1,
          y: XK
        }),
        rK = KK.posAtCoords({
          x: AK.right - 1,
          y: XK
        });
      return null == VK || null == rK ? pK : {
        from: Math.max(pK.from, Math.min(VK, rK)),
        to: Math.min(pK.to, Math.max(VK, rK))
      }
    }
    class ka {
      constructor(KK, wK) {
        this.view = KK, this.layer = wK, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = KK.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), wK.above && this.dom.classList.add("cm-layer-above"), wK.class && this.dom.classList.add(wK.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(KK.state), KK.requestMeasure(this.measureReq), wK.mount && wK.mount(this.dom, KK)
      }
      update(KK) {
        KK.startState.facet(la) != KK.state.facet(la) && this.setOrder(KK.state), (this.layer.update(KK, this.dom) || KK.geometryChanged) && (this.scale(), KK.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(KK) {
        !1 !== this.layer.updateOnDocViewUpdate && KK.requestMeasure(this.measureReq)
      }
      setOrder(KK) {
        let wK = 0,
          iK = KK.facet(la);
        for (; wK < iK.length && iK[wK] != this.layer;) wK++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - wK)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: KK,
          scaleY: wK
        } = this.view;
        KK == this.scaleX && wK == this.scaleY || (this.scaleX = KK, this.scaleY = wK, this.dom.style.transform = `scale(${1/KK}, ${1/wK})`)
      }
      draw(KK) {
        if (KK.length != this.drawn.length || KK.some(((KK, wK) => {
            return iK = KK, pK = this.drawn[wK], !(iK.constructor == pK.constructor && iK.eq(pK));
            var iK, pK
          }))) {
          let wK = this.dom.firstChild,
            iK = 0;
          for (let pK of KK) pK.update && wK && pK.constructor && this.drawn[iK].constructor && pK.update(wK, this.drawn[iK]) ? (wK = wK.nextSibling, iK++) : this.dom.insertBefore(pK.draw(), wK);
          for (; wK;) {
            let KK = wK.nextSibling;
            wK.remove(), wK = KK
          }
          this.drawn = KK, IK.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const la = pK.p.define();

    function na(KK) {
      return [lw.define((wK => new ka(wK, KK))), la.of(KK)]
    }
    const Ba = pK.p.define({
      combine: KK => (0, pK.R)(KK, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (KK, wK) => Math.min(KK, wK),
        drawRangeCursor: (KK, wK) => KK || wK
      })
    });

    function KA() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Ba.of(KK), iA, aA, AA, xw.of(!0)]
    }

    function wA(KK) {
      return KK.startState.facet(Ba) != KK.state.facet(Ba)
    }
    const iA = na({
      above: !0,
      markers(KK) {
        let {
          state: wK
        } = KK, iK = wK.facet(Ba), aK = [];
        for (let AK of wK.selection.bv) {
          let XK = AK == wK.selection.main;
          if (AK.empty || iK.drawRangeCursor && !(XK && IK.ios && iK.iosSelectionHandles)) {
            let wK = XK ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              iK = AK.empty ? AK : pK.i.cursor(AK.head, AK.assoc);
            for (let pK of Ta.forRange(KK, wK, iK)) aK.push(pK)
          }
        }
        return aK
      },
      update(KK, wK) {
        KK.transactions.some((KK => KK.selection)) && (wK.style.animationName = "cm-blink" == wK.style.animationName ? "cm-blink2" : "cm-blink");
        let iK = wA(KK);
        return iK && pA(KK.state, wK), KK.docChanged || KK.selectionSet || iK
      },
      mount(KK, wK) {
        pA(wK.state, KK)
      },
      class: "cm-cursorLayer"
    });

    function pA(KK, wK) {
      wK.style.animationDuration = KK.facet(Ba).cursorBlinkRate + "ms"
    }
    const aA = na({
        above: !1,
        markers(KK) {
          let wK = [],
            {
              main: iK,
              bv: aK
            } = KK.state.selection;
          for (let pK of aK)
            if (!pK.empty)
              for (let iK of Ta.forRange(KK, "cm-selectionBackground", pK)) wK.push(iK);
          if (IK.ios && !iK.empty && KK.state.facet(Ba).iosSelectionHandles) {
            for (let aK of Ta.forRange(KK, "cm-selectionHandle cm-selectionHandle-start", pK.i.cursor(iK.from, 1))) wK.push(aK);
            for (let aK of Ta.forRange(KK, "cm-selectionHandle cm-selectionHandle-end", pK.i.cursor(iK.to, 1))) wK.push(aK)
          }
          return wK
        },
        update: (KK, wK) => KK.docChanged || KK.selectionSet || KK.viewportChanged || wA(KK),
        class: "cm-selectionLayer"
      }),
      AA = pK.w.highest(Ca.theme({
        ".cm-line": {
          "& ::selection, &::selection": {
            backgroundColor: "transparent !important"
          },
          caretColor: "transparent !important"
        },
        ".cm-content": {
          caretColor: "transparent !important",
          "& :focus": {
            caretColor: "initial !important",
            "&::selection, & ::selection": {
              backgroundColor: "Highlight !important"
            }
          }
        }
      })),
      XA = pK.E.define({
        map: (KK, wK) => null == KK ? null : wK.mapPos(KK)
      }),
      VA = pK.H.define({
        create: () => null,
        update: (KK, wK) => (null != KK && (KK = wK.changes.mapPos(KK)), wK.effects.reduce(((KK, wK) => wK.is(XA) ? wK.value : KK), KK))
      }),
      rA = lw.fromClass(class {
        constructor(KK) {
          this.view = KK, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(KK) {
          var wK;
          let iK = KK.state.field(VA);
          null == iK ? null != this.cursor && (null === (wK = this.cursor) || void 0 === wK || wK.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (KK.startState.field(VA) != iK || KK.docChanged || KK.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: KK
          } = this, wK = KK.state.field(VA), iK = null != wK && KK.coordsAtPos(wK);
          if (!iK) return null;
          let pK = KK.scrollDOM.getBoundingClientRect();
          return {
            left: iK.left - pK.left + KK.scrollDOM.scrollLeft * KK.scaleX,
            top: iK.top - pK.top + KK.scrollDOM.scrollTop * KK.scaleY,
            height: iK.bottom - iK.top
          }
        }
        drawCursor(KK) {
          if (this.cursor) {
            let {
              scaleX: wK,
              scaleY: iK
            } = this.view;
            KK ? (this.cursor.style.left = KK.left / wK + "px", this.cursor.style.top = KK.top / iK + "px", this.cursor.style.height = KK.height / iK + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(KK) {
          this.view.state.field(VA) != KK && this.view.dispatch({
            effects: XA.of(KK)
          })
        }
      }, {
        eventObservers: {
          dragover(KK) {
            this.setDropPos(this.view.posAtCoords({
              x: KK.clientX,
              y: KK.clientY
            }))
          },
          dragleave(KK) {
            KK.target != this.view.contentDOM && this.view.contentDOM.contains(KK.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function QA() {
      return [VA, rA]
    }

    function WA(KK, wK, iK, pK, aK) {
      wK.lastIndex = 0;
      for (let AK, XK = KK.iterRange(iK, pK), VK = iK; !XK.next().done; VK += XK.value.length)
        if (!XK.lineBreak)
          for (; AK = wK.exec(XK.value);) aK(VK + AK.index, AK)
    }
    class UA {
      constructor(KK) {
        const {
          regexp: wK,
          decoration: iK,
          decorate: pK,
          boundary: aK,
          maxLength: AK = 1e3
        } = KK;
        if (!wK.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = wK, pK) this.addMatch = (KK, wK, iK, aK) => pK(aK, iK, iK + KK[0].length, KK, wK);
        else if ("function" == typeof iK) this.addMatch = (KK, wK, pK, aK) => {
          let AK = iK(KK, wK, pK);
          AK && aK(pK, pK + KK[0].length, AK)
        };
        else {
          if (!iK) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (KK, wK, pK, aK) => aK(pK, pK + KK[0].length, iK)
        }
        this.boundary = aK, this.maxLength = AK
      }
      createDeco(KK) {
        let wK = new pK.x,
          iK = wK.add.bind(wK);
        for (let {
            from: pK,
            to: aK
          }
          of
          function(KK, wK) {
            let iK = KK.lwK;
            if (1 == iK.length && iK[0].from == KK.viewport.from && iK[0].to == KK.viewport.to) return iK;
            let pK = [];
            for (let {
                from: aK,
                to: AK
              }
              of iK) aK = Math.max(KK.state.doc.lineAt(aK).from, aK - wK), AK = Math.min(KK.state.doc.lineAt(AK).to, AK + wK), pK.length && pK[pK.length - 1].to >= aK ? pK[pK.length - 1].to = AK : pK.push({
              from: aK,
              to: AK
            });
            return pK
          }(KK, this.maxLength)) WA(KK.state.doc, this.regexp, pK, aK, ((wK, pK) => this.addMatch(pK, KK, wK, iK)));
        return wK.finish()
      }
      updateDeco(KK, wK) {
        let iK = 1e9,
          pK = -1;
        return KK.docChanged && KK.changes.iterChanges(((wK, aK, AK, XK) => {
          XK >= KK.view.viewport.from && AK <= KK.view.viewport.to && (iK = Math.min(AK, iK), pK = Math.max(XK, pK))
        })), KK.viewportMoved || pK - iK > 1e3 ? this.createDeco(KK.view) : pK > -1 ? this.updateRange(KK.view, wK.map(KK.changes), iK, pK) : wK
      }
      updateRange(KK, wK, iK, pK) {
        for (let aK of KK.lwK) {
          let AK = Math.max(aK.from, iK),
            XK = Math.min(aK.to, pK);
          if (XK >= AK) {
            let iK = KK.state.doc.lineAt(AK),
              pK = iK.to < XK ? KK.state.doc.lineAt(XK) : iK,
              VK = Math.max(aK.from, iK.from),
              rK = Math.min(aK.to, pK.to);
            if (this.boundary) {
              for (; AK > iK.from; AK--)
                if (this.boundary.test(iK.text[AK - 1 - iK.from])) {
                  VK = AK;
                  break
                } for (; XK < pK.to; XK++)
                if (this.boundary.test(pK.text[XK - pK.from])) {
                  rK = XK;
                  break
                }
            }
            let QK, WK = [],
              UK = (KK, wK, iK) => WK.push(iK.range(KK, wK));
            if (iK == pK)
              for (this.regexp.lastIndex = VK - iK.from;
                (QK = this.regexp.exec(iK.text)) && QK.index < rK - iK.from;) this.addMatch(QK, KK, QK.index + iK.from, UK);
            else WA(KK.state.doc, this.regexp, VK, rK, ((wK, iK) => this.addMatch(iK, KK, wK, UK)));
            wK = wK.update({
              filterFrom: VK,
              filterTo: rK,
              filter: (KK, wK) => KK < VK || wK > rK,
              add: WK
            })
          }
        }
        return wK
      }
    }
    const vA = null != /x/.unicode ? "gu" : "g",
      sA = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", vA),
      jA = {
        0: "null",
        7: "bell",
        8: "backspace",
        10: "newline",
        11: "vertical tab",
        13: "carriage return",
        27: "escape",
        8203: "zero width space",
        8204: "zero width non-joiner",
        8205: "zero width joiner",
        8206: "left-to-right mark",
        8207: "right-to-left mark",
        8232: "line separator",
        8237: "left-to-right override",
        8238: "right-to-left override",
        8294: "left-to-right isolate",
        8295: "right-to-left isolate",
        8297: "pop directional isolate",
        8233: "paragraph separator",
        65279: "zero width no-break space",
        65532: "object replacement"
      };
    let tA = null;
    const RA = pK.p.define({
      combine(KK) {
        let wK = (0, pK.R)(KK, {
          render: null,
          specialChars: sA,
          addSpecialChars: null
        });
        return (wK.replaceTabs = ! function() {
          var KK;
          if (null == tA && "undefined" != typeof document && document.body) {
            let wK = document.body.style;
            tA = null != (null !== (KK = wK.tabSize) && void 0 !== KK ? KK : wK.MozTabSize)
          }
          return tA || !1
        }()) && (wK.specialChars = new RegExp("\t|" + wK.specialChars.source, vA)), wK.addSpecialChars && (wK.specialChars = new RegExp(wK.specialChars.source + "|" + wK.addSpecialChars.source, vA)), wK
      }
    });

    function cA() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [RA.of(KK), PA || (PA = lw.fromClass(class {
        constructor(KK) {
          this.view = KK, this.Yw = JK.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(KK.state.facet(RA)), this.Yw = this.decorator.createDeco(KK)
        }
        makeDecorator(KK) {
          return new UA({
            regexp: KK.specialChars,
            decoration: (wK, iK, aK) => {
              let {
                doc: AK
              } = iK.state, XK = (0, pK.L)(wK[0], 0);
              if (9 == XK) {
                let KK = AK.lineAt(aK),
                  wK = iK.state.tabSize,
                  XK = (0, pK.U)(KK.text, wK, aK - KK.from);
                return JK.replace({
                  widget: new YA((wK - XK % wK) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[XK] || (this.decorationCache[XK] = JK.replace({
                widget: new uA(KK, XK)
              }))
            },
            boundary: KK.replaceTabs ? void 0 : /[^]/
          })
        }
        update(KK) {
          let wK = KK.state.facet(RA);
          KK.startState.facet(RA) != wK ? (this.decorator = this.makeDecorator(wK), this.Yw = this.decorator.createDeco(KK.view)) : this.Yw = this.decorator.updateDeco(KK, this.Yw)
        }
      }, {
        Yw: KK => KK.Yw
      }))]
    }
    let PA = null;
    class uA extends CK {
      constructor(KK, wK) {
        super(), this.options = KK, this.code = wK
      }
      eq(KK) {
        return KK.code == this.code
      }
      toDOM(KK) {
        let wK = function(KK) {
            return KK >= 32 ? "\u2022" : 10 == KK ? "\u2424" : String.fromCharCode(9216 + KK)
          }(this.code),
          iK = KK.state.phrase("Control character") + " " + (jA[this.code] || "0x" + this.code.toString(16)),
          pK = this.options.render && this.options.render(this.code, iK, wK);
        if (pK) return pK;
        let aK = document.createElement("span");
        return aK.textContent = wK, aK.title = iK, aK.setAttribute("aria-label", iK), aK.className = "cm-specialChar", aK
      }
      ignoreEvent() {
        return !1
      }
    }
    class YA extends CK {
      constructor(KK) {
        super(), this.width = KK
      }
      eq(KK) {
        return KK.width == this.width
      }
      toDOM() {
        let KK = document.createElement("span");
        return KK.textContent = "\t", KK.className = "cm-tab", KK.style.width = this.width + "px", KK
      }
      ignoreEvent() {
        return !1
      }
    }

    function qA() {
      return IA
    }
    const gA = JK.line({
        class: "cm-activeLine"
      }),
      IA = lw.fromClass(class {
        constructor(KK) {
          this.Yw = this.getDeco(KK)
        }
        update(KK) {
          (KK.docChanged || KK.selectionSet) && (this.Yw = this.getDeco(KK.view))
        }
        getDeco(KK) {
          let wK = -1,
            iK = [];
          for (let pK of KK.state.selection.bv) {
            let aK = KK.lineBlockAt(pK.head);
            aK.from > wK && (iK.push(gA.range(aK.from)), wK = aK.from)
          }
          return JK.set(iK)
        }
      }, {
        Yw: KK => KK.Yw
      });
    class LA extends CK {
      constructor(KK) {
        super(), this.content = KK
      }
      toDOM(KK) {
        let wK = document.createElement("span");
        return wK.className = "cm-placeholder", wK.style.pointerEvents = "none", wK.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(KK) : this.content.cloneNode(!0)), wK.setAttribute("aria-hidden", "true"), wK
      }
      coordsAt(KK) {
        let wK = KK.firstChild ? yK(KK.firstChild) : [];
        if (!wK.length) return null;
        let iK = window.getComputedStyle(KK.parentNode),
          pK = EK(wK[0], "rtl" != iK.direction),
          aK = parseInt(iK.lineHeight);
        return pK.bottom - pK.top > 1.5 * aK ? {
          left: pK.left,
          right: pK.right,
          top: pK.top,
          bottom: pK.top + aK
        } : pK
      }
      ignoreEvent() {
        return !1
      }
    }

    function HA(KK) {
      let wK = lw.fromClass(class {
        constructor(wK) {
          this.view = wK, this.placeholder = KK ? JK.set([JK.widget({
            widget: new LA(KK),
            side: 1
          }).range(0)]) : JK.none
        }
        get Yw() {
          return this.view.state.doc.length ? JK.none : this.placeholder
        }
      }, {
        Yw: KK => KK.Yw
      });
      return "string" == typeof KK ? [wK, Ca.contentAttributes.of({
        "aria-placeholder": KK
      })] : wK
    }
    const hA = 2e3;

    function NA(KK, wK) {
      let iK = KK.posAtCoords({
          x: wK.clientX,
          y: wK.clientY
        }, !1),
        aK = KK.state.doc.lineAt(iK),
        AK = iK - aK.from,
        XK = AK > hA ? -1 : AK == aK.length ? function(KK, wK) {
          let iK = KK.coordsAtPos(KK.viewport.from);
          return iK ? Math.round(Math.abs((iK.left - wK) / KK.defaultCharacterWidth)) : -1
        }(KK, wK.clientX) : (0, pK.U)(aK.text, KK.state.tabSize, iK - aK.from);
      return {
        line: aK.number,
        col: XK,
        off: AK
      }
    }

    function bA(KK, wK) {
      let iK = NA(KK, wK),
        aK = KK.state.selection;
      return iK ? {
        update(KK) {
          if (KK.docChanged) {
            let wK = KK.changes.mapPos(KK.startState.doc.line(iK.line).from),
              pK = KK.state.doc.lineAt(wK);
            iK = {
              line: pK.number,
              col: iK.col,
              off: Math.min(iK.off, pK.length)
            }, aK = aK.map(KK.changes)
          }
        },
        get(wK, AK, XK) {
          let VK = NA(KK, wK);
          if (!VK) return aK;
          let rK = function(KK, wK, iK) {
            let aK = Math.min(wK.line, iK.line),
              AK = Math.max(wK.line, iK.line),
              XK = [];
            if (wK.off > hA || iK.off > hA || wK.col < 0 || iK.col < 0) {
              let VK = Math.min(wK.off, iK.off),
                rK = Math.max(wK.off, iK.off);
              for (let wK = aK; wK <= AK; wK++) {
                let iK = KK.doc.line(wK);
                iK.length <= rK && XK.push(pK.i.range(iK.from + VK, iK.to + rK))
              }
            } else {
              let VK = Math.min(wK.col, iK.col),
                rK = Math.max(wK.col, iK.col);
              for (let wK = aK; wK <= AK; wK++) {
                let iK = KK.doc.line(wK),
                  aK = (0, pK.$)(iK.text, VK, KK.tabSize, !0);
                if (aK < 0) XK.push(pK.i.cursor(iK.to));
                else {
                  let wK = (0, pK.$)(iK.text, rK, KK.tabSize);
                  XK.push(pK.i.range(iK.from + aK, iK.from + wK))
                }
              }
            }
            return XK
          }(KK.state, iK, VK);
          return rK.length ? XK ? pK.i.create(rK.concat(aK.bv)) : pK.i.create(rK) : aK
        }
      } : null
    }

    function CA(KK) {
      let wK = (null === KK || void 0 === KK ? void 0 : KK.eventFilter) || (KK => KK.altKey && 0 == KK.button);
      return Ca.mouseSelectionStyle.of(((KK, iK) => wK(iK) ? bA(KK, iK) : null))
    }
    const DA = {
        Alt: [18, KK => !!KK.altKey],
        Control: [17, KK => !!KK.ctrlKey],
        Shift: [16, KK => !!KK.shiftKey],
        Meta: [91, KK => !!KK.metaKey]
      },
      JA = {
        style: "cursor: crosshair"
      };

    function MA() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [wK, iK] = DA[KK.key || "Alt"],
        pK = lw.fromClass(class {
          constructor(KK) {
            this.view = KK, this.isDown = !1
          }
          set(KK) {
            this.isDown != KK && (this.isDown = KK, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(KK) {
              this.set(KK.keyCode == wK || iK(KK))
            },
            keyup(KK) {
              KK.keyCode != wK && iK(KK) || this.set(!1)
            },
            mousemove(KK) {
              this.set(iK(KK))
            }
          }
        });
      return [pK, Ca.contentAttributes.of((KK => {
        var wK;
        return (null === (wK = KK.plugin(pK)) || void 0 === wK ? void 0 : wK.isDown) ? JA : null
      }))]
    }
    const OA = "-10000px";
    class dA {
      constructor(KK, wK, iK, pK) {
        this.facet = wK, this.createTooltipView = iK, this.removeTooltipView = pK, this.input = KK.state.facet(wK), this.tooltips = this.input.filter((KK => KK));
        let aK = null;
        this.tooltipViews = this.tooltips.map((KK => aK = iK(KK, aK)))
      }
      update(KK, wK) {
        var iK;
        let pK = KK.state.facet(this.facet),
          aK = pK.filter((KK => KK));
        if (pK === this.input) {
          for (let wK of this.tooltipViews) wK.update && wK.update(KK);
          return !1
        }
        let AK = [],
          XK = wK ? [] : null;
        for (let VK = 0; VK < aK.length; VK++) {
          let iK = aK[VK],
            pK = -1;
          if (iK) {
            for (let KK = 0; KK < this.tooltips.length; KK++) {
              let wK = this.tooltips[KK];
              wK && wK.create == iK.create && (pK = KK)
            }
            if (pK < 0) AK[VK] = this.createTooltipView(iK, VK ? AK[VK - 1] : null), XK && (XK[VK] = !!iK.above);
            else {
              let iK = AK[VK] = this.tooltipViews[pK];
              XK && (XK[VK] = wK[pK]), iK.update && iK.update(KK)
            }
          }
        }
        for (let VK of this.tooltipViews) AK.indexOf(VK) < 0 && (this.removeTooltipView(VK), null === (iK = VK.destroy) || void 0 === iK || iK.call(VK));
        return wK && (XK.forEach(((KK, iK) => wK[iK] = KK)), wK.length = XK.length), this.input = pK, this.tooltips = aK, this.tooltipViews = AK, !0
      }
    }

    function fA(KK) {
      let wK = KK.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: wK.clientHeight,
        right: wK.clientWidth
      }
    }
    const eA = pK.p.define({
        combine: KK => {
          var wK, iK, pK;
          return {
            position: IK.ios ? "absolute" : (null === (wK = KK.find((KK => KK.position))) || void 0 === wK ? void 0 : wK.position) || "fixed",
            parent: (null === (iK = KK.find((KK => KK.parent))) || void 0 === iK ? void 0 : iK.parent) || null,
            tooltipSpace: (null === (pK = KK.find((KK => KK.tooltipSpace))) || void 0 === pK ? void 0 : pK.tooltipSpace) || fA
          }
        }
      }),
      oA = new WeakMap,
      FA = lw.fromClass(class {
        constructor(KK) {
          this.view = KK, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let wK = KK.state.facet(eA);
          this.position = wK.position, this.parent = wK.parent, this.classes = KK.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new dA(KK, zA, ((KK, wK) => this.createTooltip(KK, wK)), (KK => {
            this.resizeObserver && this.resizeObserver.unobserve(KK.dom), KK.dom.remove()
          })), this.above = this.manager.tooltips.map((KK => !!KK.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((KK => {
            Date.now() > this.lastTransaction - 50 && KK.length > 0 && KK[KK.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), KK.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let KK of this.manager.tooltipViews) this.intersectionObserver.observe(KK.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(KK) {
          KK.transactions.length && (this.lastTransaction = Date.now());
          let wK = this.manager.update(KK, this.above);
          wK && this.observeIntersection();
          let iK = wK || KK.geometryChanged,
            pK = KK.state.facet(eA);
          if (pK.position != this.position && !this.madeAbsolute) {
            this.position = pK.position;
            for (let KK of this.manager.tooltipViews) KK.dom.style.position = this.position;
            iK = !0
          }
          if (pK.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = pK.parent, this.createContainer();
            for (let KK of this.manager.tooltipViews) this.container.appendChild(KK.dom);
            iK = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          iK && this.maybeMeasure()
        }
        createTooltip(KK, wK) {
          let iK = KK.create(this.view),
            pK = wK ? wK.dom : null;
          if (iK.dom.classList.add("cm-tooltip"), KK.arrow && !iK.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let KK = document.createElement("div");
            KK.className = "cm-tooltip-arrow", iK.dom.appendChild(KK)
          }
          return iK.dom.style.position = this.position, iK.dom.style.top = OA, iK.dom.style.left = "0px", this.container.insertBefore(iK.dom, pK), iK.mount && iK.mount(this.view), this.resizeObserver && this.resizeObserver.observe(iK.dom), iK
        }
        destroy() {
          var KK, wK, iK;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let pK of this.manager.tooltipViews) pK.dom.remove(), null === (KK = pK.destroy) || void 0 === KK || KK.call(pK);
          this.parent && this.container.remove(), null === (wK = this.resizeObserver) || void 0 === wK || wK.disconnect(), null === (iK = this.intersectionObserver) || void 0 === iK || iK.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let KK = 1,
            wK = 1,
            iK = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: KK
            } = this.manager.tooltipViews[0];
            if (IK.safari) {
              let wK = KK.getBoundingClientRect();
              iK = Math.abs(wK.top + 1e4) > 1 || Math.abs(wK.left) > 1
            } else iK = !!KK.offsetParent && KK.offsetParent != this.container.ownerDocument.body
          }
          if (iK || "absolute" == this.position)
            if (this.parent) {
              let iK = this.parent.getBoundingClientRect();
              iK.width && iK.height && (KK = iK.width / this.parent.offsetWidth, wK = iK.height / this.parent.offsetHeight)
            } else({
              scaleX: KK,
              scaleY: wK
            } = this.view.viewState);
          let pK = this.view.scrollDOM.getBoundingClientRect(),
            aK = Qi(this.view);
          return {
            visible: {
              left: pK.left + aK.left,
              top: pK.top + aK.top,
              right: pK.right - aK.right,
              bottom: pK.bottom - aK.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((KK, wK) => {
              let iK = this.manager.tooltipViews[wK];
              return iK.getCoords ? iK.getCoords(KK.pos) : this.view.coordsAtPos(KK.pos)
            })),
            size: this.manager.tooltipViews.map((KK => {
              let {
                dom: wK
              } = KK;
              return wK.getBoundingClientRect()
            })),
            space: this.view.state.facet(eA).tooltipSpace(this.view),
            scaleX: KK,
            scaleY: wK,
            makeAbsolute: iK
          }
        }
        writeMeasure(KK) {
          var wK;
          if (KK.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let KK of this.manager.tooltipViews) KK.dom.style.position = "absolute"
          }
          let {
            visible: iK,
            space: pK,
            scaleX: aK,
            scaleY: AK
          } = KK, XK = [];
          for (let VK = 0; VK < this.manager.tooltips.length; VK++) {
            let rK = this.manager.tooltips[VK],
              QK = this.manager.tooltipViews[VK],
              {
                dom: WK
              } = QK,
              UK = KK.pos[VK],
              vK = KK.size[VK];
            if (!UK || !1 !== rK.clip && (UK.bottom <= Math.max(iK.top, pK.top) || UK.top >= Math.min(iK.bottom, pK.bottom) || UK.right < Math.max(iK.left, pK.left) - .1 || UK.left > Math.min(iK.right, pK.right) + .1)) {
              WK.style.top = OA;
              continue
            }
            let sK = rK.arrow ? QK.dom.querySelector(".cm-tooltip-arrow") : null,
              jK = sK ? 7 : 0,
              tK = vK.right - vK.left,
              RK = null !== (wK = oA.get(QK)) && void 0 !== wK ? wK : vK.bottom - vK.top,
              cK = QK.offset || yA,
              PK = this.view.textDirection == Qw.LTR,
              uK = vK.width > pK.right - pK.left ? PK ? pK.left : pK.right - vK.width : PK ? Math.max(pK.left, Math.min(UK.left - (sK ? 14 : 0) + cK.x, pK.right - tK)) : Math.min(Math.max(pK.left, UK.left - tK + (sK ? 14 : 0) - cK.x), pK.right - tK),
              YK = this.above[VK];
            !rK.strictSide && (YK ? UK.top - RK - jK - cK.y < pK.top : UK.bottom + RK + jK + cK.y > pK.bottom) && YK == pK.bottom - UK.bottom > UK.top - pK.top && (YK = this.above[VK] = !YK);
            let qK = (YK ? UK.top - pK.top : pK.bottom - UK.bottom) - jK;
            if (qK < RK && !1 !== QK.resize) {
              if (qK < this.view.defaultLineHeight) {
                WK.style.top = OA;
                continue
              }
              oA.set(QK, RK), WK.style.height = (RK = qK) / AK + "px"
            } else WK.style.height && (WK.style.height = "");
            let gK = YK ? UK.top - RK - jK - cK.y : UK.bottom + jK + cK.y,
              IK = uK + tK;
            if (!0 !== QK.overlap)
              for (let KK of XK) KK.left < IK && KK.right > uK && KK.top < gK + RK && KK.bottom > gK && (gK = YK ? KK.top - RK - 2 - jK : KK.bottom + jK + 2);
            if ("absolute" == this.position ? (WK.style.top = (gK - KK.parent.top) / AK + "px", ZA(WK, (uK - KK.parent.left) / aK)) : (WK.style.top = gK / AK + "px", ZA(WK, uK / aK)), sK) {
              let KK = UK.left + (PK ? cK.x : -cK.x) - (uK + 14 - 7);
              sK.style.left = KK / aK + "px"
            }!0 !== QK.overlap && XK.push({
              left: uK,
              top: gK,
              right: IK,
              bottom: gK + RK
            }), WK.classList.toggle("cm-tooltip-above", YK), WK.classList.toggle("cm-tooltip-below", !YK), QK.positioned && QK.positioned(KK.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let KK of this.manager.tooltipViews) KK.dom.style.top = OA
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function ZA(KK, wK) {
      let iK = parseInt(KK.style.left, 10);
      (isNaN(iK) || Math.abs(wK - iK) > 1) && (KK.style.left = wK + "px")
    }
    const xA = Ca.baseTheme({
        ".cm-tooltip": {
          zIndex: 500,
          boxSizing: "border-box"
        },
        "&light .cm-tooltip": {
          border: "1px solid #bbb",
          backgroundColor: "#f5f5f5"
        },
        "&light .cm-tooltip-section:not(:first-child)": {
          borderTop: "1px solid #bbb"
        },
        "&dark .cm-tooltip": {
          backgroundColor: "#333338",
          color: "white"
        },
        ".cm-tooltip-arrow": {
          height: "7px",
          width: "14px",
          position: "absolute",
          zIndex: -1,
          overflow: "hidden",
          "&:before, &:after": {
            content: "''",
            position: "absolute",
            width: 0,
            height: 0,
            borderLeft: "7px solid transparent",
            borderRight: "7px solid transparent"
          },
          ".cm-tooltip-above &": {
            bottom: "-7px",
            "&:before": {
              borderTop: "7px solid #bbb"
            },
            "&:after": {
              borderTop: "7px solid #f5f5f5",
              bottom: "1px"
            }
          },
          ".cm-tooltip-below &": {
            top: "-7px",
            "&:before": {
              borderBottom: "7px solid #bbb"
            },
            "&:after": {
              borderBottom: "7px solid #f5f5f5",
              top: "1px"
            }
          }
        },
        "&dark .cm-tooltip .cm-tooltip-arrow": {
          "&:before": {
            borderTopColor: "#333338",
            borderBottomColor: "#333338"
          },
          "&:after": {
            borderTopColor: "transparent",
            borderBottomColor: "transparent"
          }
        }
      }),
      yA = {
        x: 0,
        y: 0
      },
      zA = pK.p.define({
        enables: [FA, xA]
      }),
      SA = pK.p.define({
        combine: KK => KK.reduce(((KK, wK) => KK.concat(wK)), [])
      });
    class mA {
      static create(KK) {
        return new mA(KK)
      }
      constructor(KK) {
        this.view = KK, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new dA(KK, SA, ((KK, wK) => this.createHostedView(KK, wK)), (KK => KK.dom.remove()))
      }
      createHostedView(KK, wK) {
        let iK = KK.create(this.view);
        return iK.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(iK.dom, wK ? wK.dom.nextSibling : this.dom.firstChild), this.mounted && iK.mount && iK.mount(this.view), iK
      }
      mount(KK) {
        for (let wK of this.manager.tooltipViews) wK.mount && wK.mount(KK);
        this.mounted = !0
      }
      positioned(KK) {
        for (let wK of this.manager.tooltipViews) wK.positioned && wK.positioned(KK)
      }
      update(KK) {
        this.manager.update(KK)
      }
      destroy() {
        var KK;
        for (let wK of this.manager.tooltipViews) null === (KK = wK.destroy) || void 0 === KK || KK.call(wK)
      }
      passProp(KK) {
        let wK;
        for (let iK of this.manager.tooltipViews) {
          let pK = iK[KK];
          if (void 0 !== pK)
            if (void 0 === wK) wK = pK;
            else if (wK !== pK) return
        }
        return wK
      }
      get offset() {
        return this.passProp("offset")
      }
      get getCoords() {
        return this.passProp("getCoords")
      }
      get overlap() {
        return this.passProp("overlap")
      }
      get resize() {
        return this.passProp("resize")
      }
    }
    const TA = zA.compute([SA], (KK => {
      let wK = KK.facet(SA);
      return 0 === wK.length ? null : {
        pos: Math.min(...wK.map((KK => KK.pos))),
        end: Math.max(...wK.map((KK => {
          var wK;
          return null !== (wK = KK.end) && void 0 !== wK ? wK : KK.pos
        }))),
        create: mA.create,
        above: wK[0].above,
        arrow: wK.some((KK => KK.arrow))
      }
    }));
    class GA {
      constructor(KK, wK, iK, pK, aK) {
        this.view = KK, this.source = wK, this.field = iK, this.setHover = pK, this.hoverTime = aK, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: KK.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), KK.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), KK.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let KK = Date.now() - this.lastMove.time;
        KK < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - KK) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: KK,
          lastMove: wK
        } = this, iK = KK.docView.tile.nearest(wK.target);
        if (!iK) return;
        let pK, aK = 1;
        if (iK.isWidget()) pK = iK.posAtStart;
        else {
          if (pK = KK.posAtCoords(wK), null == pK) return;
          let iK = KK.coordsAtPos(pK);
          if (!iK || wK.y < iK.top || wK.y > iK.bottom || wK.x < iK.left - KK.defaultCharacterWidth || wK.x > iK.right + KK.defaultCharacterWidth) return;
          let AK = KK.bidiSpans(KK.state.doc.lineAt(pK)).find((KK => KK.from <= pK && KK.to >= pK)),
            XK = AK && AK.dir == Qw.RTL ? -1 : 1;
          aK = wK.x < iK.left ? -XK : XK
        }
        let AK = this.source(KK, pK, aK);
        if (null === AK || void 0 === AK ? void 0 : AK.then) {
          let wK = this.pending = {
            pos: pK
          };
          AK.then((iK => {
            this.pending == wK && (this.pending = null, !iK || Array.isArray(iK) && !iK.length || KK.dispatch({
              effects: this.setHover.of(Array.isArray(iK) ? iK : [iK])
            }))
          }), (wK => Tw(KK.state, wK, "hover tooltip")))
        } else !AK || Array.isArray(AK) && !AK.length || KK.dispatch({
          effects: this.setHover.of(Array.isArray(AK) ? AK : [AK])
        })
      }
      get tooltip() {
        let KK = this.view.plugin(FA),
          wK = KK ? KK.manager.tooltips.findIndex((KK => KK.create == mA.create)) : -1;
        return wK > -1 ? KK.manager.tooltipViews[wK] : null
      }
      mousemove(KK) {
        var wK, iK;
        this.lastMove = {
          x: KK.clientX,
          y: KK.clientY,
          target: KK.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: pK,
          tooltip: aK
        } = this;
        if (pK.length && aK && ! function(KK, wK) {
            let iK, {
              left: pK,
              right: aK,
              top: AK,
              bottom: XK
            } = KK.getBoundingClientRect();
            if (iK = KK.querySelector(".cm-tooltip-arrow")) {
              let KK = iK.getBoundingClientRect();
              AK = Math.min(KK.top, AK), XK = Math.max(KK.bottom, XK)
            }
            return wK.clientX >= pK - EA && wK.clientX <= aK + EA && wK.clientY >= AK - EA && wK.clientY <= XK + EA
          }(aK.dom, KK) || this.pending) {
          let {
            pos: aK
          } = pK[0] || this.pending, AK = null !== (iK = null === (wK = pK[0]) || void 0 === wK ? void 0 : wK.end) && void 0 !== iK ? iK : aK;
          (aK == AK ? this.view.posAtCoords(this.lastMove) == aK : function(KK, wK, iK, pK, aK) {
            let AK = KK.scrollDOM.getBoundingClientRect(),
              XK = KK.documentTop + KK.documentPadding.top + KK.contentHeight;
            if (AK.left > pK || AK.right < pK || AK.top > aK || Math.min(AK.bottom, XK) < aK) return !1;
            let VK = KK.posAtCoords({
              x: pK,
              y: aK
            }, !1);
            return VK >= wK && VK <= iK
          }(this.view, aK, AK, KK.clientX, KK.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(KK) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: wK
        } = this;
        if (wK.length) {
          let {
            tooltip: wK
          } = this;
          wK && wK.dom.contains(KK.relatedTarget) ? this.watchTooltipLeave(wK.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(KK) {
        let wK = iK => {
          KK.removeEventListener("mouseleave", wK), this.active.length && !this.view.dom.contains(iK.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        KK.addEventListener("mouseleave", wK)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const EA = 4;

    function kA(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        iK = pK.E.define(),
        aK = pK.H.define({
          create: () => [],
          update(KK, aK) {
            if (KK.length && (wK.hideOnChange && (aK.docChanged || aK.selection) ? KK = [] : wK.hideOn && (KK = KK.filter((KK => !wK.hideOn(aK, KK)))), aK.docChanged)) {
              let wK = [];
              for (let iK of KK) {
                let KK = aK.changes.mapPos(iK.pos, -1, pK.t.TrackDel);
                if (null != KK) {
                  let pK = Object.assign(Object.create(null), iK);
                  pK.pos = KK, null != pK.end && (pK.end = aK.changes.mapPos(pK.end)), wK.push(pK)
                }
              }
              KK = wK
            }
            for (let wK of aK.effects) wK.is(iK) && (KK = wK.value), wK.is(nA) && (KK = []);
            return KK
          },
          provide: KK => SA.from(KK)
        });
      return {
        active: aK,
        extension: [aK, lw.define((pK => new GA(pK, KK, aK, iK, wK.hoverTime || 300))), TA]
      }
    }

    function lA(KK, wK) {
      let iK = KK.plugin(FA);
      if (!iK) return null;
      let pK = iK.manager.tooltips.indexOf(wK);
      return pK < 0 ? null : iK.manager.tooltipViews[pK]
    }
    const nA = pK.E.define();
    const BA = pK.p.define({
      combine(KK) {
        let wK, iK;
        for (let pK of KK) wK = wK || pK.topContainer, iK = iK || pK.bottomContainer;
        return {
          topContainer: wK,
          bottomContainer: iK
        }
      }
    });

    function KX(KK, wK) {
      let iK = KK.plugin(wX),
        pK = iK ? iK.specs.indexOf(wK) : -1;
      return pK > -1 ? iK.panels[pK] : null
    }
    const wX = lw.fromClass(class {
      constructor(KK) {
        this.input = KK.state.facet(aX), this.specs = this.input.filter((KK => KK)), this.panels = this.specs.map((wK => wK(KK)));
        let wK = KK.state.facet(BA);
        this.top = new iX(KK, !0, wK.topContainer), this.bottom = new iX(KK, !1, wK.bottomContainer), this.top.sync(this.panels.filter((KK => KK.top))), this.bottom.sync(this.panels.filter((KK => !KK.top)));
        for (let iK of this.panels) iK.dom.classList.add("cm-panel"), iK.mount && iK.mount()
      }
      update(KK) {
        let wK = KK.state.facet(BA);
        this.top.container != wK.topContainer && (this.top.sync([]), this.top = new iX(KK.view, !0, wK.topContainer)), this.bottom.container != wK.bottomContainer && (this.bottom.sync([]), this.bottom = new iX(KK.view, !1, wK.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let iK = KK.state.facet(aX);
        if (iK != this.input) {
          let wK = iK.filter((KK => KK)),
            pK = [],
            aK = [],
            AK = [],
            XK = [];
          for (let iK of wK) {
            let wK, VK = this.specs.indexOf(iK);
            VK < 0 ? (wK = iK(KK.view), XK.push(wK)) : (wK = this.panels[VK], wK.update && wK.update(KK)), pK.push(wK), (wK.top ? aK : AK).push(wK)
          }
          this.specs = wK, this.panels = pK, this.top.sync(aK), this.bottom.sync(AK);
          for (let KK of XK) KK.dom.classList.add("cm-panel"), KK.mount && KK.mount()
        } else
          for (let pK of this.panels) pK.update && pK.update(KK)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: KK => Ca.scrollMargins.of((wK => {
        let iK = wK.plugin(KK);
        return iK && {
          top: iK.top.scrollMargin(),
          bottom: iK.bottom.scrollMargin()
        }
      }))
    });
    class iX {
      constructor(KK, wK, iK) {
        this.view = KK, this.top = wK, this.container = iK, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(KK) {
        for (let wK of this.panels) wK.destroy && KK.indexOf(wK) < 0 && wK.destroy();
        this.panels = KK, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let KK = this.container || this.view.dom;
          KK.insertBefore(this.dom, this.top ? KK.firstChild : null)
        }
        let KK = this.dom.firstChild;
        for (let wK of this.panels)
          if (wK.dom.parentNode == this.dom) {
            for (; KK != wK.dom;) KK = pX(KK);
            KK = KK.nextSibling
          } else this.dom.insertBefore(wK.dom, KK);
        for (; KK;) KK = pX(KK)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let KK of this.classes.split(" ")) KK && this.container.classList.remove(KK);
          for (let KK of (this.classes = this.view.themeClasses).split(" ")) KK && this.container.classList.add(KK)
        }
      }
    }

    function pX(KK) {
      let wK = KK.nextSibling;
      return KK.remove(), wK
    }
    const aX = pK.p.define({
      enables: wX
    });

    function AX(KK, wK) {
      let iK, aK = new Promise((KK => iK = KK)),
        AK = KK => function(KK, wK, iK) {
          let pK = wK.content ? wK.content(KK, (() => XK(null))) : null;
          if (!pK) {
            if (pK = (0, UK.e)("form"), wK.input) {
              let KK = (0, UK.e)("input", wK.input);
              /^(text|password|number|email|tel|url)$/.test(KK.type) && KK.classList.add("cm-textfield"), KK.name || (KK.name = "input"), pK.appendChild((0, UK.e)("label", (wK.label || "") + ": ", KK))
            } else pK.appendChild(document.createTextNode(wK.label || ""));
            pK.appendChild(document.createTextNode(" ")), pK.appendChild((0, UK.e)("button", {
              class: "cm-button",
              type: "submit"
            }, wK.submitLabel || "OK"))
          }
          let aK = "FORM" == pK.nodeName ? [pK] : pK.querySelectorAll("form");
          for (let VK = 0; VK < aK.length; VK++) {
            let KK = aK[VK];
            KK.addEventListener("keydown", (wK => {
              27 == wK.keyCode ? (wK.preventDefault(), XK(null)) : 13 == wK.keyCode && (wK.preventDefault(), XK(KK))
            })), KK.addEventListener("submit", (wK => {
              wK.preventDefault(), XK(KK)
            }))
          }
          let AK = (0, UK.e)("div", pK, (0, UK.e)("button", {
            onclick: () => XK(null),
            "aria-label": KK.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          wK.class && (AK.className = wK.class);

          function XK(wK) {
            AK.contains(AK.ownerDocument.activeElement) && KK.focus(), iK(wK)
          }
          return AK.classList.add("cm-dialog"), {
            dom: AK,
            top: wK.top,
            mount: () => {
              if (wK.focus) {
                let KK;
                KK = "string" == typeof wK.focus ? pK.querySelector(wK.focus) : pK.querySelector("input") || pK.querySelector("button"), KK && "select" in KK ? KK.select() : KK && "focus" in KK && KK.focus()
              }
            }
          }
        }(KK, wK, iK);
      KK.state.field(XX, !1) ? KK.dispatch({
        effects: VX.of(AK)
      }) : KK.dispatch({
        effects: pK.E.appendConfig.of(XX.init((() => [AK])))
      });
      let XK = rX.of(AK);
      return {
        close: XK,
        result: aK.then((wK => ((KK.win.queueMicrotask || (wK => KK.win.setTimeout(wK, 10)))((() => {
          KK.state.field(XX).indexOf(AK) > -1 && KK.dispatch({
            effects: XK
          })
        })), wK)))
      }
    }
    const XX = pK.H.define({
        create: () => [],
        update(KK, wK) {
          for (let iK of wK.effects) iK.is(VX) ? KK = [iK.value].concat(KK) : iK.is(rX) && (KK = KK.filter((KK => KK != iK.value)));
          return KK
        },
        provide: KK => aX.computeN([KK], (wK => wK.field(KK)))
      }),
      VX = pK.E.define(),
      rX = pK.E.define();
    class QX extends pK.C {
      compare(KK) {
        return this == KK || this.constructor == KK.constructor && this.eq(KK)
      }
      eq(KK) {
        return !1
      }
      destroy(KK) {}
    }
    QX.prototype.elementClass = "", QX.prototype.toDOM = void 0, QX.prototype.mapMode = pK.t.TrackBefore, QX.prototype.startSide = QX.prototype.endSide = -1, QX.prototype.point = !0;
    const WX = pK.p.define(),
      UX = pK.p.define(),
      vX = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => pK.B.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      sX = pK.p.define();

    function jX(KK) {
      return [RX(), sX.of({
        ...vX,
        ...KK
      })]
    }
    const tX = pK.p.define({
      combine: KK => KK.some((KK => KK))
    });

    function RX(KK) {
      let wK = [cX];
      return KK && !1 === KK.fixed && wK.push(tX.of(!0)), wK
    }
    const cX = lw.fromClass(class {
      constructor(KK) {
        this.view = KK, this.domAfter = null, this.prevViewport = KK.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = KK.state.facet(sX).map((wK => new qX(KK, wK))), this.fixed = !KK.state.facet(tX);
        for (let wK of this.gutters) "after" == wK.config.side ? this.getDOMAfter().appendChild(wK.dom) : this.dom.appendChild(wK.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), KK.scrollDOM.insertBefore(this.dom, KK.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(KK) {
        if (this.updateGutters(KK)) {
          let wK = this.prevViewport,
            iK = KK.view.viewport,
            pK = Math.min(wK.to, iK.to) - Math.max(wK.from, iK.from);
          this.syncGutters(pK < .8 * (iK.to - iK.from))
        }
        if (KK.geometryChanged) {
          let KK = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = KK, this.domAfter && (this.domAfter.style.minHeight = KK)
        }
        this.view.state.facet(tX) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = KK.view.viewport
      }
      syncGutters(KK) {
        let wK = this.dom.nextSibling;
        KK && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let iK = pK.B.iter(this.view.state.facet(WX), this.view.viewport.from),
          aK = [],
          AK = this.gutters.map((KK => new YX(KK, this.view.viewport, -this.view.documentPadding.top)));
        for (let pK of this.view.viewportLineBlocks)
          if (aK.length && (aK = []), Array.isArray(pK.type)) {
            let KK = !0;
            for (let wK of pK.type)
              if (wK.type == DK.Text && KK) {
                uX(iK, aK, wK.from);
                for (let KK of AK) KK.line(this.view, wK, aK);
                KK = !1
              } else if (wK.widget)
              for (let KK of AK) KK.widget(this.view, wK)
          } else if (pK.type == DK.Text) {
          uX(iK, aK, pK.from);
          for (let KK of AK) KK.line(this.view, pK, aK)
        } else if (pK.widget)
          for (let KK of AK) KK.widget(this.view, pK);
        for (let pK of AK) pK.finish();
        KK && (this.view.scrollDOM.insertBefore(this.dom, wK), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(KK) {
        let wK = KK.startState.facet(sX),
          iK = KK.state.facet(sX),
          aK = KK.docChanged || KK.heightChanged || KK.viewportChanged || !pK.B.eq(KK.startState.facet(WX), KK.state.facet(WX), KK.view.viewport.from, KK.view.viewport.to);
        if (wK == iK)
          for (let pK of this.gutters) pK.update(KK) && (aK = !0);
        else {
          aK = !0;
          let pK = [];
          for (let aK of iK) {
            let iK = wK.indexOf(aK);
            iK < 0 ? pK.push(new qX(this.view, aK)) : (this.gutters[iK].update(KK), pK.push(this.gutters[iK]))
          }
          for (let KK of this.gutters) KK.dom.remove(), pK.indexOf(KK) < 0 && KK.destroy();
          for (let KK of pK) "after" == KK.config.side ? this.getDOMAfter().appendChild(KK.dom) : this.dom.appendChild(KK.dom);
          this.gutters = pK
        }
        return aK
      }
      destroy() {
        for (let KK of this.gutters) KK.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: KK => Ca.scrollMargins.of((wK => {
        let iK = wK.plugin(KK);
        if (!iK || 0 == iK.gutters.length || !iK.fixed) return null;
        let pK = iK.dom.offsetWidth * wK.scaleX,
          aK = iK.domAfter ? iK.domAfter.offsetWidth * wK.scaleX : 0;
        return wK.textDirection == Qw.LTR ? {
          left: pK,
          right: aK
        } : {
          right: pK,
          left: aK
        }
      }))
    });

    function PX(KK) {
      return Array.isArray(KK) ? KK : [KK]
    }

    function uX(KK, wK, iK) {
      for (; KK.value && KK.from <= iK;) KK.from == iK && wK.push(KK.value), KK.next()
    }
    class YX {
      constructor(KK, wK, iK) {
        this.gutter = KK, this.height = iK, this.i = 0, this.cursor = pK.B.iter(KK.markers, wK.from)
      }
      addElement(KK, wK, iK) {
        let {
          gutter: pK
        } = this, aK = (wK.top - this.height) / KK.scaleY, AK = wK.height / KK.scaleY;
        if (this.i == pK.elements.length) {
          let wK = new gX(KK, AK, aK, iK);
          pK.elements.push(wK), pK.dom.appendChild(wK.dom)
        } else pK.elements[this.i].update(KK, AK, aK, iK);
        this.height = wK.bottom, this.i++
      }
      line(KK, wK, iK) {
        let pK = [];
        uX(this.cursor, pK, wK.from), iK.length && (pK = pK.concat(iK));
        let aK = this.gutter.config.lineMarker(KK, wK, pK);
        aK && pK.unshift(aK);
        let AK = this.gutter;
        (0 != pK.length || AK.config.renderEmptyElements) && this.addElement(KK, wK, pK)
      }
      widget(KK, wK) {
        let iK = this.gutter.config.widgetMarker(KK, wK.widget, wK),
          pK = iK ? [iK] : null;
        for (let aK of KK.state.facet(UX)) {
          let iK = aK(KK, wK.widget, wK);
          iK && (pK || (pK = [])).push(iK)
        }
        pK && this.addElement(KK, wK, pK)
      }
      finish() {
        let KK = this.gutter;
        for (; KK.elements.length > this.i;) {
          let wK = KK.elements.pop();
          KK.dom.removeChild(wK.dom), wK.destroy()
        }
      }
    }
    class qX {
      constructor(KK, wK) {
        this.view = KK, this.config = wK, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let iK in wK.domEventHandlers) this.dom.addEventListener(iK, (pK => {
          let aK, AK = pK.target;
          if (AK != this.dom && this.dom.contains(AK)) {
            for (; AK.parentNode != this.dom;) AK = AK.parentNode;
            let KK = AK.getBoundingClientRect();
            aK = (KK.top + KK.bottom) / 2
          } else aK = pK.clientY;
          let XK = KK.lineBlockAtHeight(aK - KK.documentTop);
          wK.domEventHandlers[iK](KK, XK, pK) && pK.preventDefault()
        }));
        this.markers = PX(wK.markers(KK)), wK.initialSpacer && (this.spacer = new gX(KK, 0, 0, [wK.initialSpacer(KK)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(KK) {
        let wK = this.markers;
        if (this.markers = PX(this.config.markers(KK.view)), this.spacer && this.config.updateSpacer) {
          let wK = this.config.updateSpacer(this.spacer.markers[0], KK);
          wK != this.spacer.markers[0] && this.spacer.update(KK.view, 0, 0, [wK])
        }
        let iK = KK.view.viewport;
        return !pK.B.eq(this.markers, wK, iK.from, iK.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(KK)
      }
      destroy() {
        for (let KK of this.elements) KK.destroy()
      }
    }
    class gX {
      constructor(KK, wK, iK, pK) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(KK, wK, iK, pK)
      }
      update(KK, wK, iK, pK) {
        this.height != wK && (this.height = wK, this.dom.style.height = wK + "px"), this.above != iK && (this.dom.style.marginTop = (this.above = iK) ? iK + "px" : ""),
          function(KK, wK) {
            if (KK.length != wK.length) return !1;
            for (let iK = 0; iK < KK.length; iK++)
              if (!KK[iK].compare(wK[iK])) return !1;
            return !0
          }(this.markers, pK) || this.setMarkers(KK, pK)
      }
      setMarkers(KK, wK) {
        let iK = "cm-gutterElement",
          pK = this.dom.firstChild;
        for (let aK = 0, AK = 0;;) {
          let XK = AK,
            VK = aK < wK.length ? wK[aK++] : null,
            rK = !1;
          if (VK) {
            let KK = VK.elementClass;
            KK && (iK += " " + KK);
            for (let wK = AK; wK < this.markers.length; wK++)
              if (this.markers[wK].compare(VK)) {
                XK = wK, rK = !0;
                break
              }
          } else XK = this.markers.length;
          for (; AK < XK;) {
            let KK = this.markers[AK++];
            if (KK.toDOM) {
              KK.destroy(pK);
              let wK = pK.nextSibling;
              pK.remove(), pK = wK
            }
          }
          if (!VK) break;
          VK.toDOM && (rK ? pK = pK.nextSibling : this.dom.insertBefore(VK.toDOM(KK), pK)), rK && AK++
        }
        this.dom.className = iK, this.markers = wK
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const IX = pK.p.define(),
      LX = pK.p.define(),
      HX = pK.p.define({
        combine: KK => (0, pK.R)(KK, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(KK, wK) {
            let iK = Object.assign({}, KK);
            for (let pK in wK) {
              let KK = iK[pK],
                aK = wK[pK];
              iK[pK] = KK ? (wK, iK, pK) => KK(wK, iK, pK) || aK(wK, iK, pK) : aK
            }
            return iK
          }
        })
      });
    class hX extends QX {
      constructor(KK) {
        super(), this.number = KK
      }
      eq(KK) {
        return this.number == KK.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function NX(KK, wK) {
      return KK.state.facet(HX).formatNumber(wK, KK.state)
    }
    const bX = sX.compute([HX], (KK => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: KK => KK.state.facet(IX),
      lineMarker: (KK, wK, iK) => iK.some((KK => KK.toDOM)) ? null : new hX(NX(KK, KK.state.doc.lineAt(wK.from).number)),
      widgetMarker: (KK, wK, iK) => {
        for (let pK of KK.state.facet(LX)) {
          let aK = pK(KK, wK, iK);
          if (aK) return aK
        }
        return null
      },
      lineMarkerChange: KK => KK.startState.facet(HX) != KK.state.facet(HX),
      initialSpacer: KK => new hX(NX(KK, DX(KK.state.doc.lines))),
      updateSpacer(KK, wK) {
        let iK = NX(wK.view, DX(wK.view.state.doc.lines));
        return iK == KK.number ? KK : new hX(iK)
      },
      domEventHandlers: KK.facet(HX).domEventHandlers,
      side: "before"
    })));

    function CX() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [HX.of(KK), RX(), bX]
    }

    function DX(KK) {
      let wK = 9;
      for (; wK < KK;) wK = 10 * wK + 9;
      return wK
    }
    const JX = new class extends QX {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      MX = WX.compute(["selection"], (KK => {
        let wK = [],
          iK = -1;
        for (let pK of KK.selection.bv) {
          let aK = KK.doc.lineAt(pK.head).from;
          aK > iK && (iK = aK, wK.push(JX.range(aK)))
        }
        return pK.B.of(wK)
      }));

    function OX() {
      return MX
    }
  },
  55310: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => pK,
      e: () => sK,
      i: () => XK,
      m: () => WK,
      o: () => QK,
      s: () => MK,
      u: () => dK,
      v: () => OK,
      w: () => jK
    });
    const pK = 1024;
    let aK = 0;
    class AK {
      constructor(KK, wK) {
        this.from = KK, this.to = wK
      }
    }
    class XK {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = aK++, this.perNode = !!KK.perNode, this.deserialize = KK.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = KK.combine || null
      }
      add(KK) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof KK && (KK = QK.match(KK)), wK => {
          let iK = KK(wK);
          return void 0 === iK ? null : [this, iK]
        }
      }
    }
    XK.closedBy = new XK({
      deserialize: KK => KK.split(" ")
    }), XK.openedBy = new XK({
      deserialize: KK => KK.split(" ")
    }), XK.group = new XK({
      deserialize: KK => KK.split(" ")
    }), XK.isolate = new XK({
      deserialize: KK => {
        if (KK && "rtl" != KK && "ltr" != KK && "auto" != KK) throw new RangeError("Invalid value for isolate: " + KK);
        return KK || "auto"
      }
    }), XK.contextHash = new XK({
      perNode: !0
    }), XK.lookAhead = new XK({
      perNode: !0
    }), XK.mounted = new XK({
      perNode: !0
    });
    class VK {
      constructor(KK, wK, iK) {
        let pK = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = KK, this.overlay = wK, this.parser = iK, this.bracketed = pK
      }
      static get(KK) {
        return KK && KK.props && KK.props[XK.mounted.id]
      }
    }
    const rK = Object.create(null);
    class QK {
      constructor(KK, wK, iK) {
        let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = KK, this.props = wK, this.id = iK, this.flags = pK
      }
      static define(KK) {
        let wK = KK.props && KK.props.length ? Object.create(null) : rK,
          iK = (KK.top ? 1 : 0) | (KK.skipped ? 2 : 0) | (KK.error ? 4 : 0) | (null == KK.name ? 8 : 0),
          pK = new QK(KK.name || "", wK, KK.id, iK);
        if (KK.props)
          for (let aK of KK.props)
            if (Array.isArray(aK) || (aK = aK(pK)), aK) {
              if (aK[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              wK[aK[0].id] = aK[1]
            } return pK
      }
      prop(KK) {
        return this.props[KK.id]
      }
      get isTop() {
        return (1 & this.flags) > 0
      }
      get isSkipped() {
        return (2 & this.flags) > 0
      }
      get isError() {
        return (4 & this.flags) > 0
      }
      get isAnonymous() {
        return (8 & this.flags) > 0
      }
      is(KK) {
        if ("string" == typeof KK) {
          if (this.name == KK) return !0;
          let wK = this.prop(XK.group);
          return !!wK && wK.indexOf(KK) > -1
        }
        return this.id == KK
      }
      static match(KK) {
        let wK = Object.create(null);
        for (let iK in KK)
          for (let pK of iK.split(" ")) wK[pK] = KK[iK];
        return KK => {
          for (let iK = KK.prop(XK.group), pK = -1; pK < (iK ? iK.length : 0); pK++) {
            let aK = wK[pK < 0 ? KK.name : iK[pK]];
            if (aK) return aK
          }
        }
      }
    }
    QK.none = new QK("", Object.create(null), 0, 8);
    class WK {
      constructor(KK) {
        this.types = KK;
        for (let wK = 0; wK < KK.length; wK++)
          if (KK[wK].id != wK) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let KK = [];
        for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
        for (let aK of this.types) {
          let wK = null;
          for (let KK of iK) {
            let iK = KK(aK);
            if (iK) {
              wK || (wK = Object.assign({}, aK.props));
              let KK = iK[1],
                pK = iK[0];
              pK.combine && pK.id in wK && (KK = pK.combine(wK[pK.id], KK)), wK[pK.id] = KK
            }
          }
          KK.push(wK ? new QK(aK.name, wK, aK.id, aK.flags) : aK)
        }
        return new WK(KK)
      }
    }
    const UK = new WeakMap,
      vK = new WeakMap;
    var sK;
    ! function(KK) {
      KK[KK.ExcludeBuffers = 1] = "ExcludeBuffers", KK[KK.IncludeAnonymous = 2] = "IncludeAnonymous", KK[KK.IgnoreMounts = 4] = "IgnoreMounts", KK[KK.IgnoreOverlays = 8] = "IgnoreOverlays", KK[KK.EnterBracketed = 16] = "EnterBracketed"
    }(sK || (sK = {}));
    class jK {
      constructor(KK, wK, iK, pK, aK) {
        if (this.type = KK, this.children = wK, this.positions = iK, this.length = pK, this.props = null, aK && aK.length) {
          this.props = Object.create(null);
          for (let [KK, wK] of aK) this.props["number" == typeof KK ? KK : KK.id] = wK
        }
      }
      toString() {
        let KK = VK.get(this);
        if (KK && !KK.overlay) return KK.tree.toString();
        let wK = "";
        for (let iK of this.children) {
          let KK = iK.toString();
          KK && (wK && (wK += ","), wK += KK)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (wK.length ? "(" + wK + ")" : "") : wK
      }
      cursor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new NK(this.topNode, KK)
      }
      cursorAt(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iK = UK.get(this) || this.topNode,
          pK = new NK(iK);
        return pK.moveTo(KK, wK), UK.set(this, pK._tree), pK
      }
      get topNode() {
        return new YK(this, 0, 0, null)
      }
      resolve(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iK = PK(UK.get(this) || this.topNode, KK, wK, !1);
        return UK.set(this, iK), iK
      }
      resolveInner(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iK = PK(vK.get(this) || this.topNode, KK, wK, !0);
        return vK.set(this, iK), iK
      }
      resolveStack(KK) {
        return function(KK, wK, iK) {
          let pK = KK.resolveInner(wK, iK),
            aK = null;
          for (let AK = pK instanceof YK ? pK : pK.context.parent; AK; AK = AK.parent)
            if (AK.index < 0) {
              let KK = AK.parent;
              (aK || (aK = [pK])).push(KK.resolve(wK, iK)), AK = KK
            } else {
              let KK = VK.get(AK.tree);
              if (KK && KK.overlay && KK.overlay[0].from <= wK && KK.overlay[KK.overlay.length - 1].to >= wK) {
                let XK = new YK(KK.tree, KK.overlay[0].from + AK.from, -1, AK);
                (aK || (aK = [pK])).push(PK(XK, wK, iK, !1))
              }
            } return aK ? HK(aK) : pK
        }(this, KK, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(KK) {
        let {
          enter: wK,
          leave: iK,
          from: pK = 0,
          to: aK = this.length
        } = KK, AK = KK.mode || 0, XK = (AK & sK.IncludeAnonymous) > 0;
        for (let VK = this.cursor(AK | sK.IncludeAnonymous);;) {
          let KK = !1;
          if (VK.from <= aK && VK.to >= pK && (!XK && VK.type.isAnonymous || !1 !== wK(VK))) {
            if (VK.firstChild()) continue;
            KK = !0
          }
          for (; KK && iK && (XK || !VK.type.isAnonymous) && iK(VK), !VK.nextSibling();) {
            if (!VK.parent()) return;
            KK = !0
          }
        }
      }
      prop(KK) {
        return KK.perNode ? this.props ? this.props[KK.id] : void 0 : this.type.prop(KK)
      }
      get propValues() {
        let KK = [];
        if (this.props)
          for (let wK in this.props) KK.push([+wK, this.props[wK]]);
        return KK
      }
      balance() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : JK(QK.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((KK, wK, iK) => new jK(this.type, KK, wK, iK, this.propValues)), KK.makeTree || ((KK, wK, iK) => new jK(QK.none, KK, wK, iK)))
      }
      static build(KK) {
        return function(KK) {
          var wK;
          let {
            buffer: iK,
            nodeSet: aK,
            maxBufferLength: AK = pK,
            reused: VK = [],
            minRepeatType: rK = aK.types.length
          } = KK, QK = Array.isArray(iK) ? new tK(iK, iK.length) : iK, WK = aK.types, UK = 0, vK = 0;

          function sK(KK, wK, iK, pK, XK, jK) {
            let {
              id: tK,
              start: IK,
              end: LK,
              size: HK
            } = QK, hK = vK, NK = UK;
            if (HK < 0) {
              if (QK.next(), -1 == HK) {
                let wK = VK[tK];
                return iK.push(wK), void pK.push(IK - KK)
              }
              if (-3 == HK) return void(UK = tK);
              if (-4 == HK) return void(vK = tK);
              throw new RangeError(`Unrecognized record size: ${HK}`)
            }
            let bK, CK, DK = WK[tK],
              MK = IK - KK;
            if (LK - IK <= AK && (CK = qK(QK.pos - wK, XK))) {
              let wK = new Uint16Array(CK.size - CK.skip),
                iK = QK.pos - CK.size,
                pK = wK.length;
              for (; QK.pos > iK;) pK = gK(CK.start, wK, pK);
              bK = new RK(wK, LK - CK.start, aK), MK = CK.start - KK
            } else {
              let KK = QK.pos - HK;
              QK.next();
              let wK = [],
                iK = [],
                pK = tK >= rK ? tK : -1,
                aK = 0,
                XK = LK;
              for (; QK.pos > KK;) pK >= 0 && QK.id == pK && QK.size >= 0 ? (QK.end <= XK - AK && (uK(wK, iK, IK, aK, QK.end, XK, pK, hK, NK), aK = wK.length, XK = QK.end), QK.next()) : jK > 2500 ? cK(IK, KK, wK, iK) : sK(IK, KK, wK, iK, pK, jK + 1);
              if (pK >= 0 && aK > 0 && aK < wK.length && uK(wK, iK, IK, aK, IK, XK, pK, hK, NK), wK.reverse(), iK.reverse(), pK > -1 && aK > 0) {
                let KK = PK(DK, NK);
                bK = JK(DK, wK, iK, 0, wK.length, 0, LK - IK, KK, KK)
              } else bK = YK(DK, wK, iK, LK - IK, hK - LK, NK)
            }
            iK.push(bK), pK.push(MK)
          }

          function cK(KK, wK, iK, pK) {
            let XK = [],
              VK = 0,
              rK = -1;
            for (; QK.pos > wK;) {
              let {
                id: KK,
                start: wK,
                end: iK,
                size: pK
              } = QK;
              if (pK > 4) QK.next();
              else {
                if (rK > -1 && wK < rK) break;
                rK < 0 && (rK = iK - AK), XK.push(KK, wK, iK), VK++, QK.next()
              }
            }
            if (VK) {
              let wK = new Uint16Array(4 * VK),
                AK = XK[XK.length - 2];
              for (let KK = XK.length - 3, iK = 0; KK >= 0; KK -= 3) wK[iK++] = XK[KK], wK[iK++] = XK[KK + 1] - AK, wK[iK++] = XK[KK + 2] - AK, wK[iK++] = iK;
              iK.push(new RK(wK, XK[2] - AK, aK)), pK.push(AK - KK)
            }
          }

          function PK(KK, wK) {
            return (iK, pK, aK) => {
              let AK, VK, rK = 0,
                QK = iK.length - 1;
              if (QK >= 0 && (AK = iK[QK]) instanceof jK) {
                if (!QK && AK.type == KK && AK.length == aK) return AK;
                (VK = AK.prop(XK.lookAhead)) && (rK = pK[QK] + AK.length + VK)
              }
              return YK(KK, iK, pK, aK, rK, wK)
            }
          }

          function uK(KK, wK, iK, pK, AK, XK, VK, rK, QK) {
            let WK = [],
              UK = [];
            for (; KK.length > pK;) WK.push(KK.pop()), UK.push(wK.pop() + iK - AK);
            KK.push(YK(aK.types[VK], WK, UK, XK - AK, rK - XK, QK)), wK.push(AK - iK)
          }

          function YK(KK, wK, iK, pK, aK, AK, VK) {
            if (AK) {
              let KK = [XK.contextHash, AK];
              VK = VK ? [KK].concat(VK) : [KK]
            }
            if (aK > 25) {
              let KK = [XK.lookAhead, aK];
              VK = VK ? [KK].concat(VK) : [KK]
            }
            return new jK(KK, wK, iK, pK, VK)
          }

          function qK(KK, wK) {
            let iK = QK.fork(),
              pK = 0,
              aK = 0,
              XK = 0,
              VK = iK.end - AK,
              WK = {
                size: 0,
                start: 0,
                skip: 0
              };
            KK: for (let AK = iK.pos - KK; iK.pos > AK;) {
              let KK = iK.size;
              if (iK.id == wK && KK >= 0) {
                WK.size = pK, WK.start = aK, WK.skip = XK, XK += 4, pK += 4, iK.next();
                continue
              }
              let QK = iK.pos - KK;
              if (KK < 0 || QK < AK || iK.start < VK) break;
              let UK = iK.id >= rK ? 4 : 0,
                vK = iK.start;
              for (iK.next(); iK.pos > QK;) {
                if (iK.size < 0) {
                  if (-3 != iK.size && -4 != iK.size) break KK;
                  UK += 4
                } else iK.id >= rK && (UK += 4);
                iK.next()
              }
              aK = vK, pK += KK, XK += UK
            }
            return (wK < 0 || pK == KK) && (WK.size = pK, WK.start = aK, WK.skip = XK), WK.size > 4 ? WK : void 0
          }

          function gK(KK, wK, iK) {
            let {
              id: pK,
              start: aK,
              end: AK,
              size: XK
            } = QK;
            if (QK.next(), XK >= 0 && pK < rK) {
              let VK = iK;
              if (XK > 4) {
                let pK = QK.pos - (XK - 4);
                for (; QK.pos > pK;) iK = gK(KK, wK, iK)
              }
              wK[--iK] = VK, wK[--iK] = AK - KK, wK[--iK] = aK - KK, wK[--iK] = pK
            } else - 3 == XK ? UK = pK : -4 == XK && (vK = pK);
            return iK
          }
          let IK = [],
            LK = [];
          for (; QK.pos > 0;) sK(KK.start || 0, KK.bufferStart || 0, IK, LK, -1, 0);
          let HK = null !== (wK = KK.length) && void 0 !== wK ? wK : IK.length ? LK[0] + IK[0].length : 0;
          return new jK(WK[KK.topID], IK.reverse(), LK.reverse(), HK)
        }(KK)
      }
    }
    jK.empty = new jK(QK.none, [], [], 0);
    class tK {
      constructor(KK, wK) {
        this.buffer = KK, this.index = wK
      }
      get id() {
        return this.buffer[this.index - 4]
      }
      get start() {
        return this.buffer[this.index - 3]
      }
      get end() {
        return this.buffer[this.index - 2]
      }
      get size() {
        return this.buffer[this.index - 1]
      }
      get pos() {
        return this.index
      }
      next() {
        this.index -= 4
      }
      fork() {
        return new tK(this.buffer, this.index)
      }
    }
    class RK {
      constructor(KK, wK, iK) {
        this.buffer = KK, this.length = wK, this.set = iK
      }
      get type() {
        return QK.none
      }
      toString() {
        let KK = [];
        for (let wK = 0; wK < this.buffer.length;) KK.push(this.childString(wK)), wK = this.buffer[wK + 3];
        return KK.join(",")
      }
      childString(KK) {
        let wK = this.buffer[KK],
          iK = this.buffer[KK + 3],
          pK = this.set.types[wK],
          aK = pK.name;
        if (/\W/.test(aK) && !pK.isError && (aK = JSON.stringify(aK)), iK == (KK += 4)) return aK;
        let AK = [];
        for (; KK < iK;) AK.push(this.childString(KK)), KK = this.buffer[KK + 3];
        return aK + "(" + AK.join(",") + ")"
      }
      findChild(KK, wK, iK, pK, aK) {
        let {
          buffer: AK
        } = this, XK = -1;
        for (let VK = KK; VK != wK && !(cK(aK, pK, AK[VK + 1], AK[VK + 2]) && (XK = VK, iK > 0)); VK = AK[VK + 3]);
        return XK
      }
      slice(KK, wK, iK) {
        let pK = this.buffer,
          aK = new Uint16Array(wK - KK),
          AK = 0;
        for (let XK = KK, VK = 0; XK < wK;) {
          aK[VK++] = pK[XK++], aK[VK++] = pK[XK++] - iK;
          let wK = aK[VK++] = pK[XK++] - iK;
          aK[VK++] = pK[XK++] - KK, AK = Math.max(AK, wK)
        }
        return new RK(aK, AK, this.set)
      }
    }

    function cK(KK, wK, iK, pK) {
      switch (KK) {
        case -2:
          return iK < wK;
        case -1:
          return pK >= wK && iK < wK;
        case 0:
          return iK < wK && pK > wK;
        case 1:
          return iK <= wK && pK > wK;
        case 2:
          return pK > wK;
        case 4:
          return !0
      }
    }

    function PK(KK, wK, iK, pK) {
      for (var aK; KK.from == KK.to || (iK < 1 ? KK.from >= wK : KK.from > wK) || (iK > -1 ? KK.to <= wK : KK.to < wK);) {
        let wK = !pK && KK instanceof YK && KK.index < 0 ? null : KK.parent;
        if (!wK) return KK;
        KK = wK
      }
      let AK = pK ? 0 : sK.IgnoreOverlays;
      if (pK)
        for (let XK = KK, VK = XK.parent; VK; XK = VK, VK = XK.parent) XK instanceof YK && XK.index < 0 && (null === (aK = VK.enter(wK, iK, AK)) || void 0 === aK ? void 0 : aK.from) != XK.from && (KK = VK);
      for (;;) {
        let pK = KK.enter(wK, iK, AK);
        if (!pK) return KK;
        KK = pK
      }
    }
    class uK {
      cursor() {
        return new NK(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(KK) {
        let wK = qK(this, KK, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return wK.length ? wK[0] : null
      }
      getChildren(KK) {
        return qK(this, KK, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(KK) {
        return PK(this, KK, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(KK) {
        return PK(this, KK, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(KK) {
        return gK(this.parent, KK)
      }
      enterUnfinishedNodesBefore(KK) {
        let wK = this.childBefore(KK),
          iK = this;
        for (; wK;) {
          let KK = wK.lastChild;
          if (!KK || KK.to != wK.to) break;
          KK.type.isError && KK.from == KK.to ? (iK = wK, wK = KK.prevSibling) : wK = KK
        }
        return iK
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class YK extends uK {
      constructor(KK, wK, iK, pK) {
        super(), this._tree = KK, this.from = wK, this.index = iK, this._parent = pK
      }
      get type() {
        return this._tree.type
      }
      get name() {
        return this._tree.type.name
      }
      get to() {
        return this.from + this._tree.length
      }
      nextChild(KK, wK, iK, pK) {
        let aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let AK = this;;) {
          for (let {
              children: XK,
              positions: rK
            } = AK._tree, QK = wK > 0 ? XK.length : -1; KK != QK; KK += wK) {
            let QK, WK = XK[KK],
              UK = rK[KK] + AK.from;
            if (aK & sK.EnterBracketed && WK instanceof jK && (QK = VK.get(WK)) && !QK.overlay && QK.bracketed && iK >= UK && iK <= UK + WK.length || cK(pK, iK, UK, UK + WK.length))
              if (WK instanceof RK) {
                if (aK & sK.ExcludeBuffers) continue;
                let XK = WK.findChild(0, WK.buffer.length, wK, iK - UK, pK);
                if (XK > -1) return new LK(new IK(AK, WK, KK, UK), null, XK)
              } else if (aK & sK.IncludeAnonymous || !WK.type.isAnonymous || bK(WK)) {
              let XK;
              if (!(aK & sK.IgnoreMounts) && (XK = VK.get(WK)) && !XK.overlay) return new YK(XK.tree, UK, KK, AK);
              let rK = new YK(WK, UK, KK, AK);
              return aK & sK.IncludeAnonymous || !rK.type.isAnonymous ? rK : rK.nextChild(wK < 0 ? WK.children.length - 1 : 0, wK, iK, pK, aK)
            }
          }
          if (aK & sK.IncludeAnonymous || !AK.type.isAnonymous) return null;
          if (KK = AK.index >= 0 ? AK.index + wK : wK < 0 ? -1 : AK._parent._tree.children.length, AK = AK._parent, !AK) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(KK) {
        return this.nextChild(0, 1, KK, 2)
      }
      childBefore(KK) {
        return this.nextChild(this._tree.children.length - 1, -1, KK, -2)
      }
      prop(KK) {
        return this._tree.prop(KK)
      }
      enter(KK, wK) {
        let iK, pK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(pK & sK.IgnoreOverlays) && (iK = VK.get(this._tree)) && iK.overlay) {
          let aK = KK - this.from,
            AK = pK & sK.EnterBracketed && iK.bracketed;
          for (let {
              from: KK,
              to: pK
            }
            of iK.overlay)
            if ((wK > 0 || AK ? KK <= aK : KK < aK) && (wK < 0 || AK ? pK >= aK : pK > aK)) return new YK(iK.tree, iK.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, KK, wK, pK)
      }
      nextSignificantParent() {
        let KK = this;
        for (; KK.type.isAnonymous && KK._parent;) KK = KK._parent;
        return KK
      }
      get parent() {
        return this._parent ? this._parent.nextSignificantParent() : null
      }
      get nextSibling() {
        return this._parent && this.index >= 0 ? this._parent.nextChild(this.index + 1, 1, 0, 4) : null
      }
      get prevSibling() {
        return this._parent && this.index >= 0 ? this._parent.nextChild(this.index - 1, -1, 0, 4) : null
      }
      get tree() {
        return this._tree
      }
      toTree() {
        return this._tree
      }
      toString() {
        return this._tree.toString()
      }
    }

    function qK(KK, wK, iK, pK) {
      let aK = KK.cursor(),
        AK = [];
      if (!aK.firstChild()) return AK;
      if (null != iK)
        for (let XK = !1; !XK;)
          if (XK = aK.type.is(iK), !aK.nextSibling()) return AK;
      for (;;) {
        if (null != pK && aK.type.is(pK)) return AK;
        if (aK.type.is(wK) && AK.push(aK.node), !aK.nextSibling()) return null == pK ? AK : []
      }
    }

    function gK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wK.length - 1;
      for (let pK = KK; iK >= 0; pK = pK.parent) {
        if (!pK) return !1;
        if (!pK.type.isAnonymous) {
          if (wK[iK] && wK[iK] != pK.name) return !1;
          iK--
        }
      }
      return !0
    }
    class IK {
      constructor(KK, wK, iK, pK) {
        this.parent = KK, this.buffer = wK, this.index = iK, this.start = pK
      }
    }
    class LK extends uK {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(KK, wK, iK) {
        super(), this.context = KK, this._parent = wK, this.index = iK, this.type = KK.buffer.set.types[KK.buffer.buffer[iK]]
      }
      child(KK, wK, iK) {
        let {
          buffer: pK
        } = this.context, aK = pK.findChild(this.index + 4, pK.buffer[this.index + 3], KK, wK - this.context.start, iK);
        return aK < 0 ? null : new LK(this.context, this, aK)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(KK) {
        return this.child(1, KK, 2)
      }
      childBefore(KK) {
        return this.child(-1, KK, -2)
      }
      prop(KK) {
        return this.type.prop(KK)
      }
      enter(KK, wK) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & sK.ExcludeBuffers) return null;
        let {
          buffer: iK
        } = this.context, pK = iK.findChild(this.index + 4, iK.buffer[this.index + 3], wK > 0 ? 1 : -1, KK - this.context.start, wK);
        return pK < 0 ? null : new LK(this.context, this, pK)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(KK) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + KK, KK, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: KK
        } = this.context, wK = KK.buffer[this.index + 3];
        return wK < (this._parent ? KK.buffer[this._parent.index + 3] : KK.buffer.length) ? new LK(this.context, this._parent, wK) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: KK
        } = this.context, wK = this._parent ? this._parent.index + 4 : 0;
        return this.index == wK ? this.externalSibling(-1) : new LK(this.context, this._parent, KK.findChild(wK, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let KK = [],
          wK = [],
          {
            buffer: iK
          } = this.context,
          pK = this.index + 4,
          aK = iK.buffer[this.index + 3];
        if (aK > pK) {
          let AK = iK.buffer[this.index + 1];
          KK.push(iK.slice(pK, aK, AK)), wK.push(0)
        }
        return new jK(this.type, KK, wK, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function HK(KK) {
      if (!KK.length) return null;
      let wK = 0,
        iK = KK[0];
      for (let AK = 1; AK < KK.length; AK++) {
        let pK = KK[AK];
        (pK.from > iK.from || pK.to < iK.to) && (iK = pK, wK = AK)
      }
      let pK = iK instanceof YK && iK.index < 0 ? null : iK.parent,
        aK = KK.slice();
      return pK ? aK[wK] = pK : aK.splice(wK, 1), new hK(aK, iK)
    }
    class hK {
      constructor(KK, wK) {
        this.heads = KK, this.node = wK
      }
      get next() {
        return HK(this.heads)
      }
    }
    class NK {
      get name() {
        return this.type.name
      }
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = wK & ~sK.EnterBracketed, KK instanceof YK) this.yieldNode(KK);
        else {
          this._tree = KK.context.parent, this.buffer = KK.context;
          for (let wK = KK._parent; wK; wK = wK._parent) this.stack.unshift(wK.index);
          this.bufferNode = KK, this.yieldBuf(KK.index)
        }
      }
      yieldNode(KK) {
        return !!KK && (this._tree = KK, this.type = KK.type, this.from = KK.from, this.to = KK.to, !0)
      }
      yieldBuf(KK, wK) {
        this.index = KK;
        let {
          start: iK,
          buffer: pK
        } = this.buffer;
        return this.type = wK || pK.set.types[pK.buffer[KK]], this.from = iK + pK.buffer[KK + 1], this.to = iK + pK.buffer[KK + 2], !0
      }
      yield(KK) {
        return !!KK && (KK instanceof YK ? (this.buffer = null, this.yieldNode(KK)) : (this.buffer = KK.context, this.yieldBuf(KK.index, KK.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(KK, wK, iK) {
        if (!this.buffer) return this.yield(this._tree.nextChild(KK < 0 ? this._tree._tree.children.length - 1 : 0, KK, wK, iK, this.mode));
        let {
          buffer: pK
        } = this.buffer, aK = pK.findChild(this.index + 4, pK.buffer[this.index + 3], KK, wK - this.buffer.start, iK);
        return !(aK < 0) && (this.stack.push(this.index), this.yieldBuf(aK))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(KK) {
        return this.enterChild(1, KK, 2)
      }
      childBefore(KK) {
        return this.enterChild(-1, KK, -2)
      }
      enter(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(iK & sK.ExcludeBuffers) && this.enterChild(1, KK, wK) : this.yield(this._tree.enter(KK, wK, iK))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & sK.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let KK = this.mode & sK.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(KK)
      }
      sibling(KK) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + KK, KK, 0, 4, this.mode));
        let {
          buffer: wK
        } = this.buffer, iK = this.stack.length - 1;
        if (KK < 0) {
          let KK = iK < 0 ? 0 : this.stack[iK] + 4;
          if (this.index != KK) return this.yieldBuf(wK.findChild(KK, this.index, -1, 0, 4))
        } else {
          let KK = wK.buffer[this.index + 3];
          if (KK < (iK < 0 ? wK.buffer.length : wK.buffer[this.stack[iK] + 3])) return this.yieldBuf(KK)
        }
        return iK < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + KK, KK, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(KK) {
        let wK, iK, {
          buffer: pK
        } = this;
        if (pK) {
          if (KK > 0) {
            if (this.index < pK.buffer.buffer.length) return !1
          } else
            for (let KK = 0; KK < this.index; KK++)
              if (pK.buffer.buffer[KK + 3] < this.index) return !1;
          ({
            index: wK,
            parent: iK
          } = pK)
        } else({
          index: wK,
          _parent: iK
        } = this._tree);
        for (; iK;
          ({
            index: wK,
            _parent: iK
          } = iK))
          if (wK > -1)
            for (let pK = wK + KK, aK = KK < 0 ? -1 : iK._tree.children.length; pK != aK; pK += KK) {
              let KK = iK._tree.children[pK];
              if (this.mode & sK.IncludeAnonymous || KK instanceof RK || !KK.type.isAnonymous || bK(KK)) return !1
            }
        return !0
      }
      move(KK, wK) {
        if (wK && this.enterChild(KK, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(KK)) return !0;
          if (this.atLastNode(KK) || !this.parent()) return !1
        }
      }
      next() {
        let KK = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, KK)
      }
      prev() {
        let KK = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, KK)
      }
      moveTo(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (wK < 1 ? this.from >= KK : this.from > KK) || (wK > -1 ? this.to <= KK : this.to < KK)) && this.parent(););
        for (; this.enterChild(1, KK, wK););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let KK = this.bufferNode,
          wK = null,
          iK = 0;
        if (KK && KK.context == this.buffer) KK: for (let pK = this.index, aK = this.stack.length; aK >= 0;) {
          for (let AK = KK; AK; AK = AK._parent)
            if (AK.index == pK) {
              if (pK == this.index) return AK;
              wK = AK, iK = aK + 1;
              break KK
            } pK = this.stack[--aK]
        }
        for (let pK = iK; pK < this.stack.length; pK++) wK = new LK(this.buffer, wK, this.stack[pK]);
        return this.bufferNode = new LK(this.buffer, wK, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(KK, wK) {
        for (let iK = 0;;) {
          let pK = !1;
          if (this.type.isAnonymous || !1 !== KK(this)) {
            if (this.firstChild()) {
              iK++;
              continue
            }
            this.type.isAnonymous || (pK = !0)
          }
          for (;;) {
            if (pK && wK && wK(this), pK = this.type.isAnonymous, !iK) return;
            if (this.nextSibling()) break;
            this.parent(), iK--, pK = !0
          }
        }
      }
      matchContext(KK) {
        if (!this.buffer) return gK(this.node.parent, KK);
        let {
          buffer: wK
        } = this.buffer, {
          types: iK
        } = wK.set;
        for (let pK = KK.length - 1, aK = this.stack.length - 1; pK >= 0; aK--) {
          if (aK < 0) return gK(this._tree, KK, pK);
          let AK = iK[wK.buffer[this.stack[aK]]];
          if (!AK.isAnonymous) {
            if (KK[pK] && KK[pK] != AK.name) return !1;
            pK--
          }
        }
        return !0
      }
    }

    function bK(KK) {
      return KK.children.some((KK => KK instanceof RK || !KK.type.isAnonymous || bK(KK)))
    }
    const CK = new WeakMap;

    function DK(KK, wK) {
      if (!KK.isAnonymous || wK instanceof RK || wK.type != KK) return 1;
      let iK = CK.get(wK);
      if (null == iK) {
        iK = 1;
        for (let pK of wK.children) {
          if (pK.type != KK || !(pK instanceof jK)) {
            iK = 1;
            break
          }
          iK += DK(KK, pK)
        }
        CK.set(wK, iK)
      }
      return iK
    }

    function JK(KK, wK, iK, pK, aK, AK, XK, VK, rK) {
      let QK = 0;
      for (let sK = pK; sK < aK; sK++) QK += DK(KK, wK[sK]);
      let WK = Math.ceil(1.5 * QK / 8),
        UK = [],
        vK = [];
      return function wK(iK, pK, aK, XK, VK) {
        for (let QK = aK; QK < XK;) {
          let aK = QK,
            sK = pK[QK],
            jK = DK(KK, iK[QK]);
          for (QK++; QK < XK; QK++) {
            let wK = DK(KK, iK[QK]);
            if (jK + wK >= WK) break;
            jK += wK
          }
          if (QK == aK + 1) {
            if (jK > WK) {
              let KK = iK[aK];
              wK(KK.children, KK.positions, 0, KK.children.length, pK[aK] + VK);
              continue
            }
            UK.push(iK[aK])
          } else {
            let wK = pK[QK - 1] + iK[QK - 1].length - sK;
            UK.push(JK(KK, iK, pK, aK, QK, sK, wK, null, rK))
          }
          vK.push(sK + VK - AK)
        }
      }(wK, iK, pK, aK, 0), (VK || rK)(UK, vK, XK)
    }
    class MK {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(KK, wK, iK) {
        let pK = this.map.get(KK);
        pK || this.map.set(KK, pK = new Map), pK.set(wK, iK)
      }
      getBuffer(KK, wK) {
        let iK = this.map.get(KK);
        return iK && iK.get(wK)
      }
      set(KK, wK) {
        KK instanceof LK ? this.setBuffer(KK.context.buffer, KK.index, wK) : KK instanceof YK && this.map.set(KK.tree, wK)
      }
      get(KK) {
        return KK instanceof LK ? this.getBuffer(KK.context.buffer, KK.index) : KK instanceof YK ? this.map.get(KK.tree) : void 0
      }
      cursorSet(KK, wK) {
        KK.buffer ? this.setBuffer(KK.buffer.buffer, KK.index, wK) : this.map.set(KK.tree, wK)
      }
      cursorGet(KK) {
        return KK.buffer ? this.getBuffer(KK.buffer.buffer, KK.index) : this.map.get(KK.tree)
      }
    }
    class OK {
      constructor(KK, wK, iK, pK) {
        let aK = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          AK = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = KK, this.to = wK, this.tree = iK, this.offset = pK, this.open = (aK ? 1 : 0) | (AK ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pK = [new OK(0, KK.length, KK, 0, !1, iK)];
        for (let aK of wK) aK.to > KK.length && pK.push(aK);
        return pK
      }
      static applyChanges(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!wK.length) return KK;
        let pK = [],
          aK = 1,
          AK = KK.length ? KK[0] : null;
        for (let XK = 0, VK = 0, rK = 0;; XK++) {
          let QK = XK < wK.length ? wK[XK] : null,
            WK = QK ? QK.fromA : 1e9;
          if (WK - VK >= iK)
            for (; AK && AK.from < WK;) {
              let wK = AK;
              if (VK >= wK.from || WK <= wK.to || rK) {
                let KK = Math.max(wK.from, VK) - rK,
                  iK = Math.min(wK.to, WK) - rK;
                wK = KK >= iK ? null : new OK(KK, iK, wK.tree, wK.offset + rK, XK > 0, !!QK)
              }
              if (wK && pK.push(wK), AK.to > WK) break;
              AK = aK < KK.length ? KK[aK++] : null
            }
          if (!QK) break;
          VK = QK.toA, rK = QK.toA - QK.toB
        }
        return pK
      }
    }
    class dK {
      startParse(KK, wK, iK) {
        return "string" == typeof KK && (KK = new fK(KK)), iK = iK ? iK.length ? iK.map((KK => new AK(KK.from, KK.to))) : [new AK(0, 0)] : [new AK(0, KK.length)], this.createParse(KK, wK || [], iK)
      }
      parse(KK, wK, iK) {
        let pK = this.startParse(KK, wK, iK);
        for (;;) {
          let KK = pK.advance();
          if (KK) return KK
        }
      }
    }
    class fK {
      constructor(KK) {
        this.string = KK
      }
      get length() {
        return this.string.length
      }
      chunk(KK) {
        return this.string.slice(KK)
      }
      get lineChunks() {
        return !1
      }
      read(KK, wK) {
        return this.string.slice(KK, wK)
      }
    }
    new XK({
      perNode: !0
    })
  },
  55319: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => vK,
      g: () => rK,
      i: () => UK,
      l: () => CK
    });
    var pK = iK(55310);
    let aK = 0;
    class AK {
      constructor(KK, wK, iK, pK) {
        this.name = KK, this.set = wK, this.base = iK, this.modified = pK, this.id = aK++
      }
      toString() {
        let {
          name: KK
        } = this;
        for (let wK of this.modified) wK.name && (KK = `${wK.name}(${KK})`);
        return KK
      }
      static define(KK, wK) {
        let iK = "string" == typeof KK ? KK : "?";
        if (KK instanceof AK && (wK = KK), null === wK || void 0 === wK ? void 0 : wK.base) throw new Error("Can not derive from a modified tag");
        let pK = new AK(iK, [], null, []);
        if (pK.set.push(pK), wK)
          for (let aK of wK.set) pK.set.push(aK);
        return pK
      }
      static defineModifier(KK) {
        let wK = new VK(KK);
        return KK => KK.modified.indexOf(wK) > -1 ? KK : VK.get(KK.base || KK, KK.modified.concat(wK).sort(((KK, wK) => KK.id - wK.id)))
      }
    }
    let XK = 0;
    class VK {
      constructor(KK) {
        this.name = KK, this.instances = [], this.id = XK++
      }
      static get(KK, wK) {
        if (!wK.length) return KK;
        let iK = wK[0].instances.find((iK => {
          return iK.base == KK && (pK = wK, aK = iK.modified, pK.length == aK.length && pK.every(((KK, wK) => KK == aK[wK])));
          var pK, aK
        }));
        if (iK) return iK;
        let pK = [],
          aK = new AK(KK.name, pK, KK, wK);
        for (let AK of wK) AK.instances.push(aK);
        let XK = function(KK) {
          let wK = [
            []
          ];
          for (let iK = 0; iK < KK.length; iK++)
            for (let pK = 0, aK = wK.length; pK < aK; pK++) wK.push(wK[pK].concat(KK[iK]));
          return wK.sort(((KK, wK) => wK.length - KK.length))
        }(wK);
        for (let AK of KK.set)
          if (!AK.modified.length)
            for (let KK of XK) pK.push(VK.get(AK, KK));
        return aK
      }
    }

    function rK(KK) {
      let wK = Object.create(null);
      for (let iK in KK) {
        let pK = KK[iK];
        Array.isArray(pK) || (pK = [pK]);
        for (let KK of iK.split(" "))
          if (KK) {
            let iK = [],
              aK = 2,
              AK = KK;
            for (let wK = 0;;) {
              if ("..." == AK && wK > 0 && wK + 3 == KK.length) {
                aK = 1;
                break
              }
              let pK = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(AK);
              if (!pK) throw new RangeError("Invalid path: " + KK);
              if (iK.push("*" == pK[0] ? "" : '"' == pK[0][0] ? JSON.parse(pK[0]) : pK[0]), wK += pK[0].length, wK == KK.length) break;
              let XK = KK[wK++];
              if (wK == KK.length && "!" == XK) {
                aK = 0;
                break
              }
              if ("/" != XK) throw new RangeError("Invalid path: " + KK);
              AK = KK.slice(wK)
            }
            let XK = iK.length - 1,
              VK = iK[XK];
            if (!VK) throw new RangeError("Invalid path: " + KK);
            let rK = new WK(pK, aK, XK > 0 ? iK.slice(0, XK) : null);
            wK[VK] = rK.sort(wK[VK])
          }
      }
      return QK.add(wK)
    }
    const QK = new pK.i({
      combine(KK, wK) {
        let iK, pK, aK;
        for (; KK || wK;) {
          if (!KK || wK && KK.depth >= wK.depth ? (aK = wK, wK = wK.next) : (aK = KK, KK = KK.next), iK && iK.mode == aK.mode && !aK.context && !iK.context) continue;
          let AK = new WK(aK.tags, aK.mode, aK.context);
          iK ? iK.next = AK : pK = AK, iK = AK
        }
        return pK
      }
    });
    class WK {
      constructor(KK, wK, iK, pK) {
        this.tags = KK, this.mode = wK, this.context = iK, this.next = pK
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(KK) {
        return !KK || KK.depth < this.depth ? (this.next = KK, this) : (KK.next = this.sort(KK.next), KK)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function UK(KK, wK) {
      let iK = Object.create(null);
      for (let AK of KK)
        if (Array.isArray(AK.tag))
          for (let KK of AK.tag) iK[KK.id] = AK.class;
        else iK[AK.tag.id] = AK.class;
      let {
        scope: pK,
        all: aK = null
      } = wK || {};
      return {
        style: KK => {
          let wK = aK;
          for (let pK of KK)
            for (let KK of pK.set) {
              let pK = iK[KK.id];
              if (pK) {
                wK = wK ? wK + " " + pK : pK;
                break
              }
            }
          return wK
        },
        scope: pK
      }
    }

    function vK(KK, wK, iK) {
      let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : KK.length,
        AK = new sK(pK, Array.isArray(wK) ? wK : [wK], iK);
      AK.highlightRange(KK.cursor(), pK, aK, "", AK.highlighters), AK.flush(aK)
    }
    WK.empty = new WK([], 2, null);
    class sK {
      constructor(KK, wK, iK) {
        this.at = KK, this.highlighters = wK, this.span = iK, this.class = ""
      }
      startSpan(KK, wK) {
        wK != this.class && (this.flush(KK), KK > this.at && (this.at = KK), this.class = wK)
      }
      flush(KK) {
        KK > this.at && this.class && this.span(this.at, KK, this.class)
      }
      highlightRange(KK, wK, iK, aK, AK) {
        let {
          type: XK,
          from: VK,
          to: rK
        } = KK;
        if (VK >= iK || rK <= wK) return;
        XK.isTop && (AK = this.highlighters.filter((KK => !KK.scope || KK.scope(XK))));
        let UK = aK,
          vK = function(KK) {
            let wK = KK.type.prop(QK);
            for (; wK && wK.context && !KK.matchContext(wK.context);) wK = wK.next;
            return wK || null
          }(KK) || WK.empty,
          sK = function(KK, wK) {
            let iK = null;
            for (let pK of KK) {
              let KK = pK.style(wK);
              KK && (iK = iK ? iK + " " + KK : KK)
            }
            return iK
          }(AK, vK.tags);
        if (sK && (UK && (UK += " "), UK += sK, 1 == vK.mode && (aK += (aK ? " " : "") + sK)), this.startSpan(Math.max(wK, VK), UK), vK.opaque) return;
        let jK = KK.tree && KK.tree.prop(pK.i.mounted);
        if (jK && jK.overlay) {
          let pK = KK.node.enter(jK.overlay[0].from + VK, 1),
            XK = this.highlighters.filter((KK => !KK.scope || KK.scope(jK.tree.type))),
            QK = KK.firstChild();
          for (let WK = 0, vK = VK;; WK++) {
            let sK = WK < jK.overlay.length ? jK.overlay[WK] : null,
              tK = sK ? sK.from + VK : rK,
              RK = Math.max(wK, vK),
              cK = Math.min(iK, tK);
            if (RK < cK && QK)
              for (; KK.from < cK && (this.highlightRange(KK, RK, cK, aK, AK), this.startSpan(Math.min(cK, KK.to), UK), !(KK.to >= tK) && KK.nextSibling()););
            if (!sK || tK > iK) break;
            vK = sK.to + VK, vK > wK && (this.highlightRange(pK.cursor(), Math.max(wK, sK.from + VK), Math.min(iK, vK), "", XK), this.startSpan(Math.min(iK, vK), UK))
          }
          QK && KK.parent()
        } else if (KK.firstChild()) {
          jK && (aK = "");
          do {
            if (!(KK.to <= wK)) {
              if (KK.from >= iK) break;
              this.highlightRange(KK, wK, iK, aK, AK), this.startSpan(Math.min(iK, KK.to), UK)
            }
          } while (KK.nextSibling());
          KK.parent()
        }
      }
    }
    const jK = AK.define,
      tK = jK(),
      RK = jK(),
      cK = jK(RK),
      PK = jK(RK),
      uK = jK(),
      YK = jK(uK),
      qK = jK(uK),
      gK = jK(),
      IK = jK(gK),
      LK = jK(),
      HK = jK(),
      hK = jK(),
      NK = jK(hK),
      bK = jK(),
      CK = {
        comment: tK,
        lineComment: jK(tK),
        blockComment: jK(tK),
        docComment: jK(tK),
        name: RK,
        variableName: jK(RK),
        typeName: cK,
        tagName: jK(cK),
        propertyName: PK,
        attributeName: jK(PK),
        className: jK(RK),
        labelName: jK(RK),
        namespace: jK(RK),
        macroName: jK(RK),
        literal: uK,
        string: YK,
        docString: jK(YK),
        character: jK(YK),
        attributeValue: jK(YK),
        number: qK,
        integer: jK(qK),
        float: jK(qK),
        bool: jK(uK),
        regexp: jK(uK),
        escape: jK(uK),
        color: jK(uK),
        url: jK(uK),
        keyword: LK,
        self: jK(LK),
        null: jK(LK),
        atom: jK(LK),
        unit: jK(LK),
        modifier: jK(LK),
        operatorKeyword: jK(LK),
        controlKeyword: jK(LK),
        definitionKeyword: jK(LK),
        moduleKeyword: jK(LK),
        operator: HK,
        derefOperator: jK(HK),
        arithmeticOperator: jK(HK),
        logicOperator: jK(HK),
        bitwiseOperator: jK(HK),
        compareOperator: jK(HK),
        updateOperator: jK(HK),
        definitionOperator: jK(HK),
        typeOperator: jK(HK),
        controlOperator: jK(HK),
        punctuation: hK,
        separator: jK(hK),
        bracket: NK,
        angleBracket: jK(NK),
        squareBracket: jK(NK),
        paren: jK(NK),
        brace: jK(NK),
        content: gK,
        heading: IK,
        heading1: jK(IK),
        heading2: jK(IK),
        heading3: jK(IK),
        heading4: jK(IK),
        heading5: jK(IK),
        heading6: jK(IK),
        contentSeparator: jK(gK),
        list: jK(gK),
        quote: jK(gK),
        emphasis: jK(gK),
        strong: jK(gK),
        link: jK(gK),
        monospace: jK(gK),
        strikethrough: jK(gK),
        inserted: jK(),
        deleted: jK(),
        changed: jK(),
        invalid: jK(),
        meta: bK,
        documentMeta: jK(bK),
        annotation: jK(bK),
        processingInstruction: jK(bK),
        definition: AK.defineModifier("definition"),
        constant: AK.defineModifier("constant"),
        function: AK.defineModifier("function"),
        standard: AK.defineModifier("standard"),
        local: AK.defineModifier("local"),
        special: AK.defineModifier("special")
      };
    for (let DK in CK) {
      let KK = CK[DK];
      KK instanceof AK && (KK.name = DK)
    }
    UK([{
      tag: CK.link,
      class: "tok-link"
    }, {
      tag: CK.heading,
      class: "tok-heading"
    }, {
      tag: CK.emphasis,
      class: "tok-emphasis"
    }, {
      tag: CK.strong,
      class: "tok-strong"
    }, {
      tag: CK.keyword,
      class: "tok-keyword"
    }, {
      tag: CK.atom,
      class: "tok-atom"
    }, {
      tag: CK.bool,
      class: "tok-bool"
    }, {
      tag: CK.url,
      class: "tok-url"
    }, {
      tag: CK.labelName,
      class: "tok-labelName"
    }, {
      tag: CK.inserted,
      class: "tok-inserted"
    }, {
      tag: CK.deleted,
      class: "tok-deleted"
    }, {
      tag: CK.literal,
      class: "tok-literal"
    }, {
      tag: CK.string,
      class: "tok-string"
    }, {
      tag: CK.number,
      class: "tok-number"
    }, {
      tag: [CK.regexp, CK.escape, CK.special(CK.string)],
      class: "tok-string2"
    }, {
      tag: CK.variableName,
      class: "tok-variableName"
    }, {
      tag: CK.local(CK.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: CK.definition(CK.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: CK.special(CK.variableName),
      class: "tok-variableName2"
    }, {
      tag: CK.definition(CK.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: CK.typeName,
      class: "tok-typeName"
    }, {
      tag: CK.namespace,
      class: "tok-namespace"
    }, {
      tag: CK.className,
      class: "tok-className"
    }, {
      tag: CK.macroName,
      class: "tok-macroName"
    }, {
      tag: CK.propertyName,
      class: "tok-propertyName"
    }, {
      tag: CK.operator,
      class: "tok-operator"
    }, {
      tag: CK.comment,
      class: "tok-comment"
    }, {
      tag: CK.meta,
      class: "tok-meta"
    }, {
      tag: CK.invalid,
      class: "tok-invalid"
    }, {
      tag: CK.punctuation,
      class: "tok-punctuation"
    }])
  },
  55334: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK.h,
      c: () => XK.w,
      d: () => XK.E,
      e: () => XK.H,
      f: () => VK.k,
      j: () => Hi,
      m: () => VK.G,
      o: () => VK.bb
    });
    var pK = iK(1873),
      aK = iK(1868),
      AK = iK(59),
      XK = iK(55280),
      VK = iK(55282),
      rK = iK(55303),
      QK = iK(55310);

    function WK(KK, wK) {
      return iK => {
        let {
          state: pK,
          dispatch: aK
        } = iK;
        if (pK.readOnly) return !1;
        let AK = KK(wK, pK);
        return !!AK && (aK(pK.update(AK)), !0)
      }
    }
    const UK = WK(cK, 0),
      vK = WK(RK, 0),
      sK = WK(((KK, wK) => RK(KK, wK, function(KK) {
        let wK = [];
        for (let iK of KK.selection.bv) {
          let pK = KK.doc.lineAt(iK.from),
            aK = iK.to <= pK.to ? pK : KK.doc.lineAt(iK.to);
          aK.from > pK.from && aK.from == iK.to && (aK = iK.to == pK.to + 1 ? pK : KK.doc.lineAt(iK.to - 1));
          let AK = wK.length - 1;
          AK >= 0 && wK[AK].to > pK.from ? wK[AK].to = aK.to : wK.push({
            from: pK.from + /^\s*/.exec(pK.text)[0].length,
            to: aK.to
          })
        }
        return wK
      }(wK))), 0);

    function jK(KK, wK) {
      let iK = KK.languageDataAt("commentTokens", wK, 1);
      return iK.length ? iK[0] : {}
    }
    const tK = 50;

    function RK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wK.selection.bv,
        pK = iK.map((KK => jK(wK, KK.from).block));
      if (!pK.every((KK => KK))) return null;
      let aK = iK.map(((KK, iK) => function(KK, wK, iK, pK) {
        let aK, AK, {
            open: XK,
            close: VK
          } = wK,
          rK = KK.sliceDoc(iK - tK, iK),
          QK = KK.sliceDoc(pK, pK + tK),
          WK = /\s*$/.exec(rK)[0].length,
          UK = /^\s*/.exec(QK)[0].length,
          vK = rK.length - WK;
        if (rK.slice(vK - XK.length, vK) == XK && QK.slice(UK, UK + VK.length) == VK) return {
          open: {
            pos: iK - WK,
            margin: WK && 1
          },
          close: {
            pos: pK + UK,
            margin: UK && 1
          }
        };
        pK - iK <= 2 * tK ? aK = AK = KK.sliceDoc(iK, pK) : (aK = KK.sliceDoc(iK, iK + tK), AK = KK.sliceDoc(pK - tK, pK));
        let sK = /^\s*/.exec(aK)[0].length,
          jK = /\s*$/.exec(AK)[0].length,
          RK = AK.length - jK - VK.length;
        return aK.slice(sK, sK + XK.length) == XK && AK.slice(RK, RK + VK.length) == VK ? {
          open: {
            pos: iK + sK + XK.length,
            margin: /\s/.test(aK.charAt(sK + XK.length)) ? 1 : 0
          },
          close: {
            pos: pK - jK - VK.length,
            margin: /\s/.test(AK.charAt(RK - 1)) ? 1 : 0
          }
        } : null
      }(wK, pK[iK], KK.from, KK.to)));
      if (2 != KK && !aK.every((KK => KK))) return {
        changes: wK.changes(iK.map(((KK, wK) => aK[wK] ? [] : [{
          from: KK.from,
          insert: pK[wK].open + " "
        }, {
          from: KK.to,
          insert: " " + pK[wK].close
        }])))
      };
      if (1 != KK && aK.some((KK => KK))) {
        let KK = [];
        for (let wK, iK = 0; iK < aK.length; iK++)
          if (wK = aK[iK]) {
            let aK = pK[iK],
              {
                open: AK,
                close: XK
              } = wK;
            KK.push({
              from: AK.pos - aK.open.length,
              to: AK.pos + AK.margin
            }, {
              from: XK.pos - XK.margin,
              to: XK.pos + aK.close.length
            })
          } return {
          changes: KK
        }
      }
      return null
    }

    function cK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wK.selection.bv,
        pK = [],
        aK = -1;
      KK: for (let {
          from: AK,
          to: XK
        }
        of iK) {
        let KK, iK = pK.length,
          VK = 1e9;
        for (let rK = AK; rK <= XK;) {
          let iK = wK.doc.lineAt(rK);
          if (void 0 == KK && (KK = jK(wK, iK.from).line, !KK)) continue KK;
          if (iK.from > aK && (AK == XK || XK > iK.from)) {
            aK = iK.from;
            let wK = /^\s*/.exec(iK.text)[0].length,
              AK = wK == iK.length,
              XK = iK.text.slice(wK, wK + KK.length) == KK ? wK : -1;
            wK < iK.text.length && wK < VK && (VK = wK), pK.push({
              line: iK,
              comment: XK,
              token: KK,
              indent: wK,
              empty: AK,
              single: !1
            })
          }
          rK = iK.to + 1
        }
        if (VK < 1e9)
          for (let wK = iK; wK < pK.length; wK++) pK[wK].indent < pK[wK].line.text.length && (pK[wK].indent = VK);
        pK.length == iK + 1 && (pK[iK].single = !0)
      }
      if (2 != KK && pK.some((KK => KK.comment < 0 && (!KK.empty || KK.single)))) {
        let KK = [];
        for (let {
            line: wK,
            token: aK,
            indent: AK,
            empty: XK,
            single: VK
          }
          of pK) !VK && XK || KK.push({
          from: wK.from + AK,
          insert: aK + " "
        });
        let iK = wK.changes(KK);
        return {
          changes: iK,
          selection: wK.selection.map(iK, 1)
        }
      }
      if (1 != KK && pK.some((KK => KK.comment >= 0))) {
        let KK = [];
        for (let {
            line: wK,
            comment: iK,
            token: aK
          }
          of pK)
          if (iK >= 0) {
            let pK = wK.from + iK,
              AK = pK + aK.length;
            " " == wK.text[AK - wK.from] && AK++, KK.push({
              from: pK,
              to: AK
            })
          } return {
          changes: KK
        }
      }
      return null
    }
    const PK = XK.b.define(),
      uK = XK.b.define(),
      YK = XK.p.define(),
      qK = XK.p.define({
        combine: KK => (0, XK.R)(KK, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (KK, wK) => wK
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (KK, wK) => (iK, pK) => KK(iK, pK) || wK(iK, pK)
        })
      }),
      gK = XK.H.define({
        create: () => FK.empty,
        update(KK, wK) {
          let iK = wK.state.facet(qK),
            pK = wK.annotation(PK);
          if (pK) {
            let aK = bK.fromTransaction(wK, pK.selection),
              AK = pK.side,
              XK = 0 == AK ? KK.undone : KK.done;
            return XK = aK ? CK(XK, XK.length, iK.minDepth, aK) : OK(XK, wK.startState.selection), new FK(0 == AK ? pK.rest : XK, 0 == AK ? XK : pK.rest)
          }
          let aK = wK.annotation(uK);
          if ("full" != aK && "before" != aK || (KK = KK.isolate()), !1 === wK.annotation(XK.K.addToHistory)) return wK.changes.empty ? KK : KK.addMapping(wK.changes.desc);
          let AK = bK.fromTransaction(wK),
            VK = wK.annotation(XK.K.time),
            rK = wK.annotation(XK.K.userEvent);
          return AK ? KK = KK.addChanges(AK, VK, rK, iK, wK) : wK.selection && (KK = KK.addSelection(wK.startState.selection, VK, rK, iK.newGroupDelay)), "full" != aK && "after" != aK || (KK = KK.isolate()), KK
        },
        toJSON: KK => ({
          done: KK.done.map((KK => KK.toJSON())),
          undone: KK.undone.map((KK => KK.toJSON()))
        }),
        fromJSON: KK => new FK(KK.done.map(bK.fromJSON), KK.undone.map(bK.fromJSON))
      });

    function IK(KK, wK) {
      return function(iK) {
        let {
          state: pK,
          dispatch: aK
        } = iK;
        if (!wK && pK.readOnly) return !1;
        let AK = pK.field(gK, !1);
        if (!AK) return !1;
        let XK = AK.pop(KK, pK, wK);
        return !!XK && (aK(XK), !0)
      }
    }
    const LK = IK(0, !1),
      HK = IK(1, !1),
      hK = IK(0, !0),
      NK = IK(1, !0);
    class bK {
      constructor(KK, wK, iK, pK, aK) {
        this.changes = KK, this.effects = wK, this.mapped = iK, this.startSelection = pK, this.selectionsAfter = aK
      }
      setSelAfter(KK) {
        return new bK(this.changes, this.effects, this.mapped, this.startSelection, KK)
      }
      toJSON() {
        var KK, wK, iK;
        return {
          changes: null === (KK = this.changes) || void 0 === KK ? void 0 : KK.toJSON(),
          mapped: null === (wK = this.mapped) || void 0 === wK ? void 0 : wK.toJSON(),
          startSelection: null === (iK = this.startSelection) || void 0 === iK ? void 0 : iK.toJSON(),
          selectionsAfter: this.selectionsAfter.map((KK => KK.toJSON()))
        }
      }
      static fromJSON(KK) {
        return new bK(KK.changes && XK.ChangeSet.fromJSON(KK.changes), [], KK.mapped && XK.e.fromJSON(KK.mapped), KK.startSelection && XK.i.fromJSON(KK.startSelection), KK.selectionsAfter.map(XK.i.fromJSON))
      }
      static fromTransaction(KK, wK) {
        let iK = JK;
        for (let pK of KK.startState.facet(YK)) {
          let wK = pK(KK);
          wK.length && (iK = iK.concat(wK))
        }
        return !iK.length && KK.changes.empty ? null : new bK(KK.changes.invert(KK.startState.doc), iK, void 0, wK || KK.startState.selection, JK)
      }
      static selection(KK) {
        return new bK(void 0, JK, void 0, void 0, KK)
      }
    }

    function CK(KK, wK, iK, pK) {
      let aK = wK + 1 > iK + 20 ? wK - iK - 1 : 0,
        AK = KK.slice(aK, wK);
      return AK.push(pK), AK
    }

    function DK(KK, wK) {
      return KK.length ? wK.length ? KK.concat(wK) : KK : wK
    }
    const JK = [],
      MK = 200;

    function OK(KK, wK) {
      if (KK.length) {
        let iK = KK[KK.length - 1],
          pK = iK.selectionsAfter.slice(Math.max(0, iK.selectionsAfter.length - MK));
        return pK.length && pK[pK.length - 1].eq(wK) ? KK : (pK.push(wK), CK(KK, KK.length - 1, 1e9, iK.setSelAfter(pK)))
      }
      return [bK.selection([wK])]
    }

    function dK(KK) {
      let wK = KK[KK.length - 1],
        iK = KK.slice();
      return iK[KK.length - 1] = wK.setSelAfter(wK.selectionsAfter.slice(0, wK.selectionsAfter.length - 1)), iK
    }

    function fK(KK, wK) {
      if (!KK.length) return KK;
      let iK = KK.length,
        pK = JK;
      for (; iK;) {
        let aK = eK(KK[iK - 1], wK, pK);
        if (aK.changes && !aK.changes.empty || aK.effects.length) {
          let wK = KK.slice(0, iK);
          return wK[iK - 1] = aK, wK
        }
        wK = aK.mapped, iK--, pK = aK.selectionsAfter
      }
      return pK.length ? [bK.selection(pK)] : JK
    }

    function eK(KK, wK, iK) {
      let pK = DK(KK.selectionsAfter.length ? KK.selectionsAfter.map((KK => KK.map(wK))) : JK, iK);
      if (!KK.changes) return bK.selection(pK);
      let aK = KK.changes.map(wK),
        AK = wK.mapDesc(KK.changes, !0),
        VK = KK.mapped ? KK.mapped.composeDesc(AK) : AK;
      return new bK(aK, XK.E.mapEffects(KK.effects, wK), VK, KK.startSelection.map(AK), pK)
    }
    const oK = /^(input\.type|delete)($|\.)/;
    class FK {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = KK, this.undone = wK, this.prevTime = iK, this.prevUserEvent = pK
      }
      isolate() {
        return this.prevTime ? new FK(this.done, this.undone) : this
      }
      addChanges(KK, wK, iK, pK, aK) {
        let AK = this.done,
          VK = AK[AK.length - 1];
        return AK = VK && VK.changes && !VK.changes.empty && KK.changes && (!iK || oK.test(iK)) && (!VK.selectionsAfter.length && wK - this.prevTime < pK.newGroupDelay && pK.joinToEvent(aK, function(KK, wK) {
          let iK = [],
            pK = !1;
          return KK.iterChangedRanges(((KK, wK) => iK.push(KK, wK))), wK.iterChangedRanges(((KK, wK, aK, AK) => {
            for (let XK = 0; XK < iK.length;) {
              let KK = iK[XK++],
                wK = iK[XK++];
              AK >= KK && aK <= wK && (pK = !0)
            }
          })), pK
        }(VK.changes, KK.changes)) || "input.type.compose" == iK) ? CK(AK, AK.length - 1, pK.minDepth, new bK(KK.changes.compose(VK.changes), DK(XK.E.mapEffects(KK.effects, VK.changes), VK.effects), VK.mapped, VK.startSelection, JK)) : CK(AK, AK.length, pK.minDepth, KK), new FK(AK, JK, wK, iK)
      }
      addSelection(KK, wK, iK, pK) {
        let aK = this.done.length ? this.done[this.done.length - 1].selectionsAfter : JK;
        return aK.length > 0 && wK - this.prevTime < pK && iK == this.prevUserEvent && iK && /^select($|\.)/.test(iK) && (AK = aK[aK.length - 1], XK = KK, AK.bv.length == XK.bv.length && 0 === AK.bv.filter(((KK, wK) => KK.empty != XK.bv[wK].empty)).length) ? this : new FK(OK(this.done, KK), this.undone, wK, iK);
        var AK, XK
      }
      addMapping(KK) {
        return new FK(fK(this.done, KK), fK(this.undone, KK), this.prevTime, this.prevUserEvent)
      }
      pop(KK, wK, iK) {
        let pK = 0 == KK ? this.done : this.undone;
        if (0 == pK.length) return null;
        let aK = pK[pK.length - 1],
          AK = aK.selectionsAfter[0] || (aK.startSelection ? aK.startSelection.map(aK.changes.invertedDesc, 1) : wK.selection);
        if (iK && aK.selectionsAfter.length) return wK.update({
          selection: aK.selectionsAfter[aK.selectionsAfter.length - 1],
          annotations: PK.of({
            side: KK,
            rest: dK(pK),
            selection: AK
          }),
          userEvent: 0 == KK ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (aK.changes) {
          let iK = 1 == pK.length ? JK : pK.slice(0, pK.length - 1);
          return aK.mapped && (iK = fK(iK, aK.mapped)), wK.update({
            changes: aK.changes,
            selection: aK.startSelection,
            effects: aK.effects,
            annotations: PK.of({
              side: KK,
              rest: iK,
              selection: AK
            }),
            filter: !1,
            userEvent: 0 == KK ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    FK.empty = new FK(JK, JK);
    const ZK = [{
      key: "Mod-z",
      run: LK,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: HK,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: HK,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: hK,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: NK,
      preventDefault: !0
    }];

    function xK(KK, wK) {
      return XK.i.create(KK.bv.map(wK), KK.mainIndex)
    }

    function yK(KK, wK) {
      return KK.update({
        selection: wK,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function zK(KK, wK) {
      let {
        state: iK,
        dispatch: pK
      } = KK, aK = xK(iK.selection, wK);
      return !aK.eq(iK.selection, !0) && (pK(yK(iK, aK)), !0)
    }

    function SK(KK, wK) {
      return XK.i.cursor(wK ? KK.to : KK.from)
    }

    function mK(KK, wK) {
      return zK(KK, (iK => iK.empty ? KK.moveByChar(iK, wK) : SK(iK, wK)))
    }

    function TK(KK) {
      return KK.textDirectionAt(KK.state.selection.main.head) == VK.e.LTR
    }
    const GK = KK => mK(KK, !TK(KK)),
      EK = KK => mK(KK, TK(KK));

    function kK(KK, wK) {
      return zK(KK, (iK => iK.empty ? KK.moveByGroup(iK, wK) : SK(iK, wK)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function lK(KK, wK, iK) {
      if (wK.type.prop(iK)) return !0;
      let pK = wK.to - wK.from;
      return pK && (pK > 2 || /[^\s,.;:]/.test(KK.sliceDoc(wK.from, wK.to))) || wK.firstChild
    }

    function nK(KK, wK, iK) {
      let pK, aK, AK = (0, rK.db)(KK).resolveInner(wK.head),
        VK = iK ? QK.i.closedBy : QK.i.openedBy;
      for (let XK = wK.head;;) {
        let wK = iK ? AK.childAfter(XK) : AK.childBefore(XK);
        if (!wK) break;
        lK(KK, wK, VK) ? AK = wK : XK = iK ? wK.to : wK.from
      }
      return aK = AK.type.prop(VK) && (pK = iK ? (0, rK.W)(KK, AK.from, 1) : (0, rK.W)(KK, AK.to, -1)) && pK.matched ? iK ? pK.end.to : pK.end.from : iK ? AK.to : AK.from, XK.i.cursor(aK, iK ? -1 : 1)
    }

    function BK(KK, wK) {
      return zK(KK, (iK => {
        if (!iK.empty) return SK(iK, wK);
        let pK = KK.moveVertically(iK, wK);
        return pK.head != iK.head ? pK : KK.moveToLineBoundary(iK, wK)
      }))
    }
    const Kw = KK => BK(KK, !1),
      ww = KK => BK(KK, !0);

    function iw(KK) {
      let wK, iK = KK.scrollDOM.clientHeight < KK.scrollDOM.scrollHeight - 2,
        pK = 0,
        aK = 0;
      if (iK) {
        for (let wK of KK.state.facet(VK.h.scrollMargins)) {
          let iK = wK(KK);
          (null === iK || void 0 === iK ? void 0 : iK.top) && (pK = Math.max(null === iK || void 0 === iK ? void 0 : iK.top, pK)), (null === iK || void 0 === iK ? void 0 : iK.bottom) && (aK = Math.max(null === iK || void 0 === iK ? void 0 : iK.bottom, aK))
        }
        wK = KK.scrollDOM.clientHeight - pK - aK
      } else wK = (KK.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: pK,
        marginBottom: aK,
        selfScroll: iK,
        height: Math.max(KK.defaultLineHeight, wK - 5)
      }
    }

    function pw(KK, wK) {
      let iK, pK = iw(KK),
        {
          state: aK
        } = KK,
        AK = xK(aK.selection, (iK => iK.empty ? KK.moveVertically(iK, wK, pK.height) : SK(iK, wK)));
      if (AK.eq(aK.selection)) return !1;
      if (pK.selfScroll) {
        let wK = KK.coordsAtPos(aK.selection.main.head),
          XK = KK.scrollDOM.getBoundingClientRect(),
          rK = XK.top + pK.marginTop,
          QK = XK.bottom - pK.marginBottom;
        wK && wK.top > rK && wK.bottom < QK && (iK = VK.h.scrollIntoView(AK.main.head, {
          y: "start",
          yMargin: wK.top - rK
        }))
      }
      return KK.dispatch(yK(aK, AK), {
        effects: iK
      }), !0
    }
    const aw = KK => pw(KK, !1),
      Aw = KK => pw(KK, !0);

    function Xw(KK, wK, iK) {
      let pK = KK.lineBlockAt(wK.head),
        aK = KK.moveToLineBoundary(wK, iK);
      if (aK.head == wK.head && aK.head != (iK ? pK.to : pK.from) && (aK = KK.moveToLineBoundary(wK, iK, !1)), !iK && aK.head == pK.from && pK.length) {
        let iK = /^\s*/.exec(KK.state.sliceDoc(pK.from, Math.min(pK.from + 100, pK.to)))[0].length;
        iK && wK.head != pK.from + iK && (aK = XK.i.cursor(pK.from + iK))
      }
      return aK
    }

    function Vw(KK, wK, iK) {
      let pK = !1,
        aK = xK(KK.selection, (wK => {
          let aK = (0, rK.W)(KK, wK.head, -1) || (0, rK.W)(KK, wK.head, 1) || wK.head > 0 && (0, rK.W)(KK, wK.head - 1, 1) || wK.head < KK.doc.length && (0, rK.W)(KK, wK.head + 1, -1);
          if (!aK || !aK.end) return wK;
          pK = !0;
          let AK = aK.start.from == wK.head ? aK.end.to : aK.end.from;
          return iK ? XK.i.range(wK.anchor, AK) : XK.i.cursor(AK)
        }));
      return !!pK && (wK(yK(KK, aK)), !0)
    }

    function rw(KK, wK) {
      let iK = xK(KK.state.selection, (KK => {
        let iK = wK(KK);
        return XK.i.range(KK.anchor, iK.head, iK.goalColumn, iK.bidiLevel || void 0, iK.assoc)
      }));
      return !iK.eq(KK.state.selection) && (KK.dispatch(yK(KK.state, iK)), !0)
    }

    function Qw(KK, wK) {
      return rw(KK, (iK => KK.moveByChar(iK, wK)))
    }
    const Ww = KK => Qw(KK, !TK(KK)),
      Uw = KK => Qw(KK, TK(KK));

    function vw(KK, wK) {
      return rw(KK, (iK => KK.moveByGroup(iK, wK)))
    }

    function sw(KK, wK) {
      return rw(KK, (iK => KK.moveVertically(iK, wK)))
    }
    const jw = KK => sw(KK, !1),
      tw = KK => sw(KK, !0);

    function Rw(KK, wK) {
      return rw(KK, (iK => KK.moveVertically(iK, wK, iw(KK).height)))
    }
    const Pw = KK => Rw(KK, !1),
      uw = KK => Rw(KK, !0),
      Yw = KK => {
        let {
          state: wK,
          dispatch: iK
        } = KK;
        return iK(yK(wK, {
          anchor: 0
        })), !0
      },
      qw = KK => {
        let {
          state: wK,
          dispatch: iK
        } = KK;
        return iK(yK(wK, {
          anchor: wK.doc.length
        })), !0
      },
      gw = KK => {
        let {
          state: wK,
          dispatch: iK
        } = KK;
        return iK(yK(wK, {
          anchor: wK.selection.main.anchor,
          head: 0
        })), !0
      },
      Iw = KK => {
        let {
          state: wK,
          dispatch: iK
        } = KK;
        return iK(yK(wK, {
          anchor: wK.selection.main.anchor,
          head: wK.doc.length
        })), !0
      };

    function Lw(KK, wK) {
      let {
        state: iK
      } = KK, pK = iK.selection, aK = iK.selection.bv.slice();
      for (let AK of iK.selection.bv) {
        let pK = iK.doc.lineAt(AK.head);
        if (wK ? pK.to < KK.state.doc.length : pK.from > 0)
          for (let iK = AK;;) {
            let AK = KK.moveVertically(iK, wK);
            if (AK.head < pK.from || AK.head > pK.to) {
              aK.some((KK => KK.head == AK.head)) || aK.push(AK);
              break
            }
            if (AK.head == iK.head) break;
            iK = AK
          }
      }
      return aK.length != pK.bv.length && (KK.dispatch(yK(iK, XK.i.create(aK, aK.length - 1))), !0)
    }

    function Hw(KK, wK) {
      if (KK.state.readOnly) return !1;
      let iK = "delete.selection",
        {
          state: pK
        } = KK,
        aK = pK.changeByRange((pK => {
          let {
            from: aK,
            to: AK
          } = pK;
          if (aK == AK) {
            let XK = wK(pK);
            XK < aK ? (iK = "delete.backward", XK = hw(KK, XK, !1)) : XK > aK && (iK = "delete.forward", XK = hw(KK, XK, !0)), aK = Math.min(aK, XK), AK = Math.max(AK, XK)
          } else aK = hw(KK, aK, !1), AK = hw(KK, AK, !0);
          return aK == AK ? {
            range: pK
          } : {
            changes: {
              from: aK,
              to: AK
            },
            range: XK.i.cursor(aK, aK < pK.head ? -1 : 1)
          }
        }));
      return !aK.changes.empty && (KK.dispatch(pK.update(aK, {
        scrollIntoView: !0,
        userEvent: iK,
        effects: "delete.selection" == iK ? VK.h.announce.of(pK.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function hw(KK, wK, iK) {
      if (KK instanceof VK.h)
        for (let pK of KK.state.facet(VK.h.atomicRanges).map((wK => wK(KK)))) pK.between(wK, wK, ((KK, pK) => {
          KK < wK && pK > wK && (wK = iK ? pK : KK)
        }));
      return wK
    }
    const Nw = (KK, wK, iK) => Hw(KK, (pK => {
        let aK, AK, VK = pK.from,
          {
            state: QK
          } = KK,
          WK = QK.doc.lineAt(VK);
        if (iK && !wK && VK > WK.from && VK < WK.from + 200 && !/[^ \t]/.test(aK = WK.text.slice(0, VK - WK.from))) {
          if ("\t" == aK[aK.length - 1]) return VK - 1;
          let KK = (0, XK.U)(aK, QK.tabSize) % (0, rK.K)(QK) || (0, rK.K)(QK);
          for (let wK = 0; wK < KK && " " == aK[aK.length - 1 - wK]; wK++) VK--;
          AK = VK
        } else AK = (0, XK.X)(WK.text, VK - WK.from, wK, wK) + WK.from, AK == VK && WK.number != (wK ? QK.doc.lines : 1) ? AK += wK ? 1 : -1 : !wK && /[\ufe00-\ufe0f]/.test(WK.text.slice(AK - WK.from, VK - WK.from)) && (AK = (0, XK.X)(WK.text, AK - WK.from, !1, !1) + WK.from);
        return AK
      })),
      bw = KK => Nw(KK, !1, !0),
      Cw = KK => Nw(KK, !0, !1),
      Dw = (KK, wK) => Hw(KK, (iK => {
        let pK = iK.head,
          {
            state: aK
          } = KK,
          AK = aK.doc.lineAt(pK),
          VK = aK.charCategorizer(pK);
        for (let KK = null;;) {
          if (pK == (wK ? AK.to : AK.from)) {
            pK == iK.head && AK.number != (wK ? aK.doc.lines : 1) && (pK += wK ? 1 : -1);
            break
          }
          let rK = (0, XK.X)(AK.text, pK - AK.from, wK) + AK.from,
            QK = AK.text.slice(Math.min(pK, rK) - AK.from, Math.max(pK, rK) - AK.from),
            WK = VK(QK);
          if (null != KK && WK != KK) break;
          " " == QK && pK == iK.head || (KK = WK), pK = rK
        }
        return pK
      })),
      Jw = KK => Dw(KK, !1);

    function Mw(KK) {
      let wK = [],
        iK = -1;
      for (let pK of KK.selection.bv) {
        let aK = KK.doc.lineAt(pK.from),
          AK = KK.doc.lineAt(pK.to);
        if (pK.empty || pK.to != AK.from || (AK = KK.doc.lineAt(pK.to - 1)), iK >= aK.number) {
          let KK = wK[wK.length - 1];
          KK.to = AK.to, KK.bv.push(pK)
        } else wK.push({
          from: aK.from,
          to: AK.to,
          bv: [pK]
        });
        iK = AK.number + 1
      }
      return wK
    }

    function Ow(KK, wK, iK) {
      if (KK.readOnly) return !1;
      let pK = [],
        aK = [];
      for (let AK of Mw(KK)) {
        if (iK ? AK.to == KK.doc.length : 0 == AK.from) continue;
        let wK = KK.doc.lineAt(iK ? AK.to + 1 : AK.from - 1),
          VK = wK.length + 1;
        if (iK) {
          pK.push({
            from: AK.to,
            to: wK.to
          }, {
            from: AK.from,
            insert: wK.text + KK.lineBreak
          });
          for (let wK of AK.bv) aK.push(XK.i.range(Math.min(KK.doc.length, wK.anchor + VK), Math.min(KK.doc.length, wK.head + VK)))
        } else {
          pK.push({
            from: wK.from,
            to: AK.from
          }, {
            from: AK.to,
            insert: KK.lineBreak + wK.text
          });
          for (let KK of AK.bv) aK.push(XK.i.range(KK.anchor - VK, KK.head - VK))
        }
      }
      return !!pK.length && (wK(KK.update({
        changes: pK,
        scrollIntoView: !0,
        selection: XK.i.create(aK, KK.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function dw(KK, wK, iK) {
      if (KK.readOnly) return !1;
      let pK = [];
      for (let AK of Mw(KK)) iK ? pK.push({
        from: AK.from,
        insert: KK.doc.slice(AK.from, AK.to) + KK.lineBreak
      }) : pK.push({
        from: AK.to,
        insert: KK.lineBreak + KK.doc.slice(AK.from, AK.to)
      });
      let aK = KK.changes(pK);
      return wK(KK.update({
        changes: aK,
        selection: KK.selection.map(aK, iK ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const fw = ew(!1);

    function ew(KK) {
      return wK => {
        let {
          state: iK,
          dispatch: pK
        } = wK;
        if (iK.readOnly) return !1;
        let aK = iK.changeByRange((wK => {
          let {
            from: pK,
            to: aK
          } = wK, AK = iK.doc.lineAt(pK), VK = !KK && pK == aK && function(KK, wK) {
            if (/\(\)|\[\]|\{\}/.test(KK.sliceDoc(wK - 1, wK + 1))) return {
              from: wK,
              to: wK
            };
            let iK, pK = (0, rK.db)(KK).resolveInner(wK),
              aK = pK.childBefore(wK),
              AK = pK.childAfter(wK);
            return aK && AK && aK.to <= wK && AK.from >= wK && (iK = aK.type.prop(QK.i.closedBy)) && iK.indexOf(AK.name) > -1 && KK.doc.lineAt(aK.to).from == KK.doc.lineAt(AK.from).from && !/\S/.test(KK.sliceDoc(aK.to, AK.from)) ? {
              from: aK.to,
              to: AK.from
            } : null
          }(iK, pK);
          KK && (pK = aK = (aK <= AK.to ? AK : iK.doc.lineAt(aK)).to);
          let WK = new rK.h(iK, {
              simulateBreak: pK,
              simulateDoubleBreak: !!VK
            }),
            UK = (0, rK.O)(WK, pK);
          for (null == UK && (UK = (0, XK.U)(/^\s*/.exec(iK.doc.lineAt(pK).text)[0], iK.tabSize)); aK < AK.to && /\s/.test(AK.text[aK - AK.from]);) aK++;
          VK ? ({
            from: pK,
            to: aK
          } = VK) : pK > AK.from && pK < AK.from + 100 && !/\S/.test(AK.text.slice(0, pK)) && (pK = AK.from);
          let vK = ["", (0, rK.S)(iK, UK)];
          return VK && vK.push((0, rK.S)(iK, WK.lineIndent(AK.from, -1))), {
            changes: {
              from: pK,
              to: aK,
              insert: XK.J.of(vK)
            },
            range: XK.i.cursor(pK + 1 + vK[1].length)
          }
        }));
        return pK(iK.update(aK, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function ow(KK, wK) {
      let iK = -1;
      return KK.changeByRange((pK => {
        let aK = [];
        for (let XK = pK.from; XK <= pK.to;) {
          let AK = KK.doc.lineAt(XK);
          AK.number > iK && (pK.empty || pK.to > AK.from) && (wK(AK, aK, pK), iK = AK.number), XK = AK.to + 1
        }
        let AK = KK.changes(aK);
        return {
          changes: aK,
          range: XK.i.range(AK.mapPos(pK.anchor, 1), AK.mapPos(pK.head, 1))
        }
      }))
    }
    const Fw = KK => {
        let {
          state: wK,
          dispatch: iK
        } = KK;
        return !wK.readOnly && (iK(wK.update(ow(wK, ((KK, iK) => {
          iK.push({
            from: KK.from,
            insert: wK.facet(rK.T)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      Zw = KK => {
        let {
          state: wK,
          dispatch: iK
        } = KK;
        return !wK.readOnly && (iK(wK.update(ow(wK, ((KK, iK) => {
          let pK = /^\s*/.exec(KK.text)[0];
          if (!pK) return;
          let aK = (0, XK.U)(pK, wK.tabSize),
            AK = 0,
            VK = (0, rK.S)(wK, Math.max(0, aK - (0, rK.K)(wK)));
          for (; AK < pK.length && AK < VK.length && pK.charCodeAt(AK) == VK.charCodeAt(AK);) AK++;
          iK.push({
            from: KK.from + AK,
            to: KK.from + pK.length,
            insert: VK.slice(AK)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      xw = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: KK => zK(KK, (wK => nK(KK.state, wK, !TK(KK)))),
        shift: KK => rw(KK, (wK => nK(KK.state, wK, !TK(KK))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: KK => zK(KK, (wK => nK(KK.state, wK, TK(KK)))),
        shift: KK => rw(KK, (wK => nK(KK.state, wK, TK(KK))))
      }, {
        key: "Alt-ArrowUp",
        run: KK => {
          let {
            state: wK,
            dispatch: iK
          } = KK;
          return Ow(wK, iK, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: KK => {
          let {
            state: wK,
            dispatch: iK
          } = KK;
          return dw(wK, iK, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: KK => {
          let {
            state: wK,
            dispatch: iK
          } = KK;
          return Ow(wK, iK, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: KK => {
          let {
            state: wK,
            dispatch: iK
          } = KK;
          return dw(wK, iK, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: KK => Lw(KK, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: KK => Lw(KK, !0)
      }, {
        key: "Escape",
        run: KK => {
          let {
            state: wK,
            dispatch: iK
          } = KK, pK = wK.selection, aK = null;
          return pK.bv.length > 1 ? aK = XK.i.create([pK.main]) : pK.main.empty || (aK = XK.i.create([XK.i.cursor(pK.main.head)])), !!aK && (iK(yK(wK, aK)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: ew(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: KK => {
          let {
            state: wK,
            dispatch: iK
          } = KK, pK = Mw(wK).map((KK => {
            let {
              from: iK,
              to: pK
            } = KK;
            return XK.i.range(iK, Math.min(pK + 1, wK.doc.length))
          }));
          return iK(wK.update({
            selection: XK.i.create(pK),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: KK => {
          let {
            state: wK,
            dispatch: iK
          } = KK, pK = xK(wK.selection, (KK => {
            let iK = (0, rK.db)(wK),
              pK = iK.resolveStack(KK.from, 1);
            if (KK.empty) {
              let wK = iK.resolveStack(KK.from, -1);
              wK.node.from >= pK.node.from && wK.node.to <= pK.node.to && (pK = wK)
            }
            for (let wK = pK; wK; wK = wK.next) {
              let {
                node: iK
              } = wK;
              if ((iK.from < KK.from && iK.to >= KK.to || iK.to > KK.to && iK.from <= KK.from) && wK.next) return XK.i.range(iK.to, iK.from)
            }
            return KK
          }));
          return !pK.eq(wK.selection) && (iK(yK(wK, pK)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: Zw
      }, {
        key: "Mod-]",
        run: Fw
      }, {
        key: "Mod-Alt-\\",
        run: KK => {
          let {
            state: wK,
            dispatch: iK
          } = KK;
          if (wK.readOnly) return !1;
          let pK = Object.create(null),
            aK = new rK.h(wK, {
              overrideIndentation: KK => {
                let wK = pK[KK];
                return null == wK ? -1 : wK
              }
            }),
            AK = ow(wK, ((KK, iK, AK) => {
              let XK = (0, rK.O)(aK, KK.from);
              if (null == XK) return;
              /\S/.test(KK.text) || (XK = 0);
              let VK = /^\s*/.exec(KK.text)[0],
                QK = (0, rK.S)(wK, XK);
              (VK != QK || AK.from < KK.from + VK.length) && (pK[KK.from] = XK, iK.push({
                from: KK.from,
                to: KK.from + VK.length,
                insert: QK
              }))
            }));
          return AK.changes.empty || iK(wK.update(AK, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: KK => {
          if (KK.state.readOnly) return !1;
          let {
            state: wK
          } = KK, iK = wK.changes(Mw(wK).map((KK => {
            let {
              from: iK,
              to: pK
            } = KK;
            return iK > 0 ? iK-- : pK < wK.doc.length && pK++, {
              from: iK,
              to: pK
            }
          }))), pK = xK(wK.selection, (wK => {
            let iK;
            if (KK.lineWrapping) {
              let pK = KK.lineBlockAt(wK.head),
                aK = KK.coordsAtPos(wK.head, wK.assoc || 1);
              aK && (iK = pK.bottom + KK.documentTop - aK.bottom + KK.defaultLineHeight / 2)
            }
            return KK.moveVertically(wK, !0, iK)
          })).map(iK);
          return KK.dispatch({
            changes: iK,
            selection: pK,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: KK => {
          let {
            state: wK,
            dispatch: iK
          } = KK;
          return Vw(wK, iK, !1)
        }
      }, {
        key: "Mod-/",
        run: KK => {
          let {
            state: wK
          } = KK, iK = wK.doc.lineAt(wK.selection.main.from), pK = jK(KK.state, iK.from);
          return pK.line ? UK(KK) : !!pK.block && sK(KK)
        }
      }, {
        key: "Alt-A",
        run: vK
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: KK => (KK.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: GK,
        shift: Ww,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: KK => kK(KK, !TK(KK)),
        shift: KK => vw(KK, !TK(KK)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: KK => zK(KK, (wK => Xw(KK, wK, !TK(KK)))),
        shift: KK => rw(KK, (wK => Xw(KK, wK, !TK(KK)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: EK,
        shift: Uw,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: KK => kK(KK, TK(KK)),
        shift: KK => vw(KK, TK(KK)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: KK => zK(KK, (wK => Xw(KK, wK, TK(KK)))),
        shift: KK => rw(KK, (wK => Xw(KK, wK, TK(KK)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: Kw,
        shift: jw,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: Yw,
        shift: gw
      }, {
        mac: "Ctrl-ArrowUp",
        run: aw,
        shift: Pw
      }, {
        key: "ArrowDown",
        run: ww,
        shift: tw,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: qw,
        shift: Iw
      }, {
        mac: "Ctrl-ArrowDown",
        run: Aw,
        shift: uw
      }, {
        key: "PageUp",
        run: aw,
        shift: Pw
      }, {
        key: "PageDown",
        run: Aw,
        shift: uw
      }, {
        key: "Home",
        run: KK => zK(KK, (wK => Xw(KK, wK, !1))),
        shift: KK => rw(KK, (wK => Xw(KK, wK, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: Yw,
        shift: gw
      }, {
        key: "End",
        run: KK => zK(KK, (wK => Xw(KK, wK, !0))),
        shift: KK => rw(KK, (wK => Xw(KK, wK, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: qw,
        shift: Iw
      }, {
        key: "Enter",
        run: fw,
        shift: fw
      }, {
        key: "Mod-a",
        run: KK => {
          let {
            state: wK,
            dispatch: iK
          } = KK;
          return iK(wK.update({
            selection: {
              anchor: 0,
              head: wK.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: bw,
        shift: bw,
        preventDefault: !0
      }, {
        key: "Delete",
        run: Cw,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: Jw,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: KK => Dw(KK, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: KK => Hw(KK, (wK => {
          let iK = KK.moveToLineBoundary(wK, !1).head;
          return wK.head > iK ? iK : Math.max(0, wK.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: KK => Hw(KK, (wK => {
          let iK = KK.moveToLineBoundary(wK, !0).head;
          return wK.head < iK ? iK : Math.min(KK.state.doc.length, wK.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: GK,
        shift: Ww,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: EK,
        shift: Uw
      }, {
        key: "Ctrl-p",
        run: Kw,
        shift: jw
      }, {
        key: "Ctrl-n",
        run: ww,
        shift: tw
      }, {
        key: "Ctrl-a",
        run: KK => zK(KK, (wK => XK.i.cursor(KK.lineBlockAt(wK.head).from, 1))),
        shift: KK => rw(KK, (wK => XK.i.cursor(KK.lineBlockAt(wK.head).from)))
      }, {
        key: "Ctrl-e",
        run: KK => zK(KK, (wK => XK.i.cursor(KK.lineBlockAt(wK.head).to, -1))),
        shift: KK => rw(KK, (wK => XK.i.cursor(KK.lineBlockAt(wK.head).to)))
      }, {
        key: "Ctrl-d",
        run: Cw
      }, {
        key: "Ctrl-h",
        run: bw
      }, {
        key: "Ctrl-k",
        run: KK => Hw(KK, (wK => {
          let iK = KK.lineBlockAt(wK.head).to;
          return wK.head < iK ? iK : Math.min(KK.state.doc.length, wK.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: Jw
      }, {
        key: "Ctrl-o",
        run: KK => {
          let {
            state: wK,
            dispatch: iK
          } = KK;
          if (wK.readOnly) return !1;
          let pK = wK.changeByRange((KK => ({
            changes: {
              from: KK.from,
              to: KK.to,
              insert: XK.J.of(["", ""])
            },
            range: XK.i.cursor(KK.from)
          })));
          return iK(wK.update(pK, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: KK => {
          let {
            state: wK,
            dispatch: iK
          } = KK;
          if (wK.readOnly) return !1;
          let pK = wK.changeByRange((KK => {
            if (!KK.empty || 0 == KK.from || KK.from == wK.doc.length) return {
              range: KK
            };
            let iK = KK.from,
              pK = wK.doc.lineAt(iK),
              aK = iK == pK.from ? iK - 1 : (0, XK.X)(pK.text, iK - pK.from, !1) + pK.from,
              AK = iK == pK.to ? iK + 1 : (0, XK.X)(pK.text, iK - pK.from, !0) + pK.from;
            return {
              changes: {
                from: aK,
                to: AK,
                insert: wK.doc.slice(iK, AK).append(wK.doc.slice(aK, iK))
              },
              range: XK.i.cursor(AK)
            }
          }));
          return !pK.changes.empty && (iK(wK.update(pK, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: Aw
      }].map((KK => ({
        mac: KK.key,
        run: KK.run,
        shift: KK.shift
      }))))),
      yw = {
        key: "Tab",
        run: Fw,
        shift: Zw
      };
    var zw = iK(55338),
      Sw = iK(55273),
      mw = iK(55347),
      Tw = function(KK) {
        void 0 === KK && (KK = {});
        var {
          crosshairCursor: wK = !1
        } = KK, iK = [];
        !1 !== KK.closeBracketsKeymap && (iK = iK.concat(Sw.e)), !1 !== KK.defaultKeymap && (iK = iK.concat(xw)), !1 !== KK.searchKeymap && (iK = iK.concat(zw.g)), !1 !== KK.historyKeymap && (iK = iK.concat(ZK)), !1 !== KK.foldKeymap && (iK = iK.concat(rK.B)), !1 !== KK.completionKeymap && (iK = iK.concat(Sw.p)), !1 !== KK.lintKeymap && (iK = iK.concat(mw.d));
        var pK = [];
        return !1 !== KK.lineNumbers && pK.push((0, VK.K)()), !1 !== KK.highlightActiveLineGutter && pK.push((0, VK.A)()), !1 !== KK.highlightSpecialChars && pK.push((0, VK.D)()), !1 !== KK.history && pK.push(function() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [gK, qK.of(KK), VK.h.domEventHandlers({
            beforeinput(KK, wK) {
              let iK = "historyUndo" == KK.inputType ? LK : "historyRedo" == KK.inputType ? HK : null;
              return !!iK && (KK.preventDefault(), iK(wK))
            }
          })]
        }()), !1 !== KK.foldGutter && pK.push((0, rK.z)()), !1 !== KK.drawSelection && pK.push((0, VK.p)()), !1 !== KK.dropCursor && pK.push((0, VK.t)()), !1 !== KK.allowMultipleSelections && pK.push(XK.m.allowMultipleSelections.of(!0)), !1 !== KK.indentOnInput && pK.push((0, rK.R)()), !1 !== KK.syntaxHighlighting && pK.push((0, rK.$)(rK.p, {
          fallback: !0
        })), !1 !== KK.bracketMatching && pK.push((0, rK.l)()), !1 !== KK.closeBrackets && pK.push((0, Sw.h)()), !1 !== KK.autocompletion && pK.push((0, Sw.d)()), !1 !== KK.rectangularSelection && pK.push((0, VK.S)()), !1 !== wK && pK.push((0, VK.o)()), !1 !== KK.highlightActiveLine && pK.push((0, VK.B)()), !1 !== KK.highlightSelectionMatches && pK.push((0, zw.e)()), KK.tabSize && "number" === typeof KK.tabSize && pK.push(rK.T.of(" ".repeat(KK.tabSize))), pK.concat([VK.H.of(iK.flat())]).filter(Boolean)
      },
      Gw = iK(55319);
    const Ew = "#e5c07b",
      kw = "#e06c75",
      lw = "#56b6c2",
      nw = "#ffffff",
      Bw = "#abb2bf",
      Ki = "#7d8799",
      wi = "#61afef",
      ii = "#98c379",
      ai = "#d19a66",
      Ai = "#c678dd",
      Xi = "#21252b",
      Vi = "#2c313a",
      ri = "#282c34",
      Qi = "#353a42",
      Wi = "#3E4451",
      Ui = "#528bff",
      vi = VK.h.theme({
        "&": {
          color: Bw,
          backgroundColor: ri
        },
        ".cm-content": {
          caretColor: Ui
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: Ui
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: Wi
        },
        ".cm-panels": {
          backgroundColor: Xi,
          color: Bw
        },
        ".cm-panels.cm-panels-top": {
          borderBottom: "2px solid black"
        },
        ".cm-panels.cm-panels-bottom": {
          borderTop: "2px solid black"
        },
        ".cm-searchMatch": {
          backgroundColor: "#72a1ff59",
          outline: "1px solid #457dff"
        },
        ".cm-searchMatch.cm-searchMatch-selected": {
          backgroundColor: "#6199ff2f"
        },
        ".cm-activeLine": {
          backgroundColor: "#6699ff0b"
        },
        ".cm-selectionMatch": {
          backgroundColor: "#aafe661a"
        },
        "&.cm-focused .cm-matchingBracket, &.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bad0f847"
        },
        ".cm-gutters": {
          backgroundColor: ri,
          color: Ki,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: Vi
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: Qi
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: Qi,
          borderBottomColor: Qi
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: Vi,
            color: Bw
          }
        }
      }, {
        dark: !0
      }),
      si = rK.d.define([{
        tag: Gw.l.keyword,
        color: Ai
      }, {
        tag: [Gw.l.name, Gw.l.deleted, Gw.l.character, Gw.l.propertyName, Gw.l.macroName],
        color: kw
      }, {
        tag: [Gw.l.function(Gw.l.variableName), Gw.l.labelName],
        color: wi
      }, {
        tag: [Gw.l.color, Gw.l.constant(Gw.l.name), Gw.l.standard(Gw.l.name)],
        color: ai
      }, {
        tag: [Gw.l.definition(Gw.l.name), Gw.l.separator],
        color: Bw
      }, {
        tag: [Gw.l.typeName, Gw.l.className, Gw.l.number, Gw.l.changed, Gw.l.annotation, Gw.l.modifier, Gw.l.self, Gw.l.namespace],
        color: Ew
      }, {
        tag: [Gw.l.operator, Gw.l.operatorKeyword, Gw.l.url, Gw.l.escape, Gw.l.regexp, Gw.l.link, Gw.l.special(Gw.l.string)],
        color: lw
      }, {
        tag: [Gw.l.meta, Gw.l.comment],
        color: Ki
      }, {
        tag: Gw.l.strong,
        fontWeight: "bold"
      }, {
        tag: Gw.l.emphasis,
        fontStyle: "italic"
      }, {
        tag: Gw.l.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Gw.l.link,
        color: Ki,
        textDecoration: "underline"
      }, {
        tag: Gw.l.heading,
        fontWeight: "bold",
        color: kw
      }, {
        tag: [Gw.l.atom, Gw.l.bool, Gw.l.special(Gw.l.variableName)],
        color: ai
      }, {
        tag: [Gw.l.processingInstruction, Gw.l.string, Gw.l.inserted],
        color: ii
      }, {
        tag: Gw.l.invalid,
        color: nw
      }]),
      ji = [vi, (0, rK.$)(si)];
    var ti = VK.h.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class Ri {
      constructor(KK, wK) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = wK, this.timeoutMS = wK, this.callbacks.push(KK)
      }
      wv() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var KK = this.callbacks.slice();
          this.callbacks.length = 0, KK.forEach((KK => {
            try {
              KK()
            } catch (wK) {
              console.error("TimeoutLatch callback error:", wK)
            }
          }))
        }
      }
      cancel() {
        this.isCancelled = !0, this.callbacks.length = 0
      }
      reset() {
        this.timeLeftMS = this.timeoutMS, this.isCancelled = !1, this.isTimeExhausted = !1
      }
      get isDone() {
        return this.isCancelled || this.isTimeExhausted
      }
    }
    class ci {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(KK) {
        this.latches.add(KK), this.start()
      }
      remove(KK) {
        this.latches.delete(KK), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((KK => {
            KK.wv(), KK.isDone && this.remove(KK)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var Pi = null,
      ui = XK.b.define(),
      Yi = [];

    function qi(KK) {
      var {
        value: wK,
        selection: iK,
        onChange: pK,
        onStatistics: aK,
        onCreateEditor: rK,
        onUpdate: QK,
        extensions: WK = Yi,
        autoFocus: UK,
        theme: vK = "light",
        height: sK = null,
        minHeight: jK = null,
        maxHeight: tK = null,
        width: RK = null,
        minWidth: cK = null,
        maxWidth: PK = null,
        placeholder: uK = "",
        editable: YK = !0,
        readOnly: qK = !1,
        indentWithTab: gK = !0,
        basicSetup: IK = !0,
        root: LK,
        initialState: HK
      } = KK, [hK, NK] = (0, AK.useState)(), [bK, CK] = (0, AK.useState)(), [DK, JK] = (0, AK.useState)(), MK = (0, AK.useState)((() => ({
        current: null
      })))[0], OK = (0, AK.useState)((() => ({
        current: null
      })))[0], dK = VK.h.theme({
        "&": {
          height: sK,
          minHeight: jK,
          maxHeight: tK,
          width: RK,
          minWidth: cK,
          maxWidth: PK
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), fK = VK.h.updateListener.of((KK => {
        if (KK.docChanged && "function" === typeof pK && !KK.transactions.some((KK => KK.annotation(ui)))) {
          MK.current ? MK.current.reset() : (MK.current = new Ri((() => {
            if (OK.current) {
              var KK = OK.current;
              OK.current = null, KK()
            }
            MK.current = null
          }), 200), ("undefined" === typeof window ? new ci : (Pi || (Pi = new ci), Pi)).add(MK.current));
          var wK = KK.state.doc.toString();
          pK(wK, KK)
        }
        aK && aK((KK => ({
          line: KK.state.doc.lineAt(KK.state.selection.main.from),
          lineCount: KK.state.doc.lines,
          lineBreak: KK.state.lineBreak,
          length: KK.state.doc.length,
          readOnly: KK.state.readOnly,
          tabSize: KK.state.tabSize,
          selection: KK.state.selection,
          selectionAsSingle: KK.state.selection.asSingle().main,
          bv: KK.state.selection.bv,
          selectionCode: KK.state.sliceDoc(KK.state.selection.main.from, KK.state.selection.main.to),
          selections: KK.state.selection.bv.map((wK => KK.state.sliceDoc(wK.from, wK.to))),
          selectedText: KK.state.selection.bv.some((KK => !KK.empty))
        }))(KK))
      })), eK = function(KK) {
        void 0 === KK && (KK = {});
        var {
          indentWithTab: wK = !0,
          editable: iK = !0,
          readOnly: pK = !1,
          theme: aK = "light",
          placeholder: AK = "",
          basicSetup: rK = !0
        } = KK, QK = [];
        switch (wK && QK.unshift(VK.H.of([yw])), rK && ("boolean" === typeof rK ? QK.unshift(Tw()) : QK.unshift(Tw(rK))), AK && QK.unshift((0, VK.P)(AK)), aK) {
          case "light":
            QK.push(ti);
            break;
          case "dark":
            QK.push(ji);
            break;
          case "none":
            break;
          default:
            QK.push(aK)
        }
        return !1 === iK && QK.push(VK.h.editable.of(!1)), pK && QK.push(XK.m.readOnly.of(!0)), [...QK]
      }({
        theme: vK,
        editable: YK,
        readOnly: qK,
        placeholder: uK,
        indentWithTab: gK,
        basicSetup: IK
      }), oK = [fK, dK, ...eK];
      return QK && "function" === typeof QK && oK.push(VK.h.updateListener.of(QK)), oK = oK.concat(WK), (0, AK.useLayoutEffect)((() => {
        if (hK && !DK) {
          var KK = {
              doc: wK,
              selection: iK,
              extensions: oK
            },
            pK = HK ? XK.m.fromJSON(HK.json, KK, HK.fields) : XK.m.create(KK);
          if (JK(pK), !bK) {
            var aK = new VK.h({
              state: pK,
              parent: hK,
              root: LK
            });
            CK(aK), rK && rK(aK, pK)
          }
        }
        return () => {
          bK && (JK(void 0), CK(void 0))
        }
      }), [hK, DK]), (0, AK.useEffect)((() => {
        KK.container && NK(KK.container)
      }), [KK.container]), (0, AK.useEffect)((() => () => {
        bK && (bK.destroy(), CK(void 0)), MK.current && (MK.current.cancel(), MK.current = null)
      }), [bK]), (0, AK.useEffect)((() => {
        UK && bK && bK.focus()
      }), [UK, bK]), (0, AK.useEffect)((() => {
        bK && bK.dispatch({
          effects: XK.E.reconfigure.of(oK)
        })
      }), [vK, WK, sK, jK, tK, RK, cK, PK, uK, YK, qK, gK, IK, pK, QK]), (0, AK.useEffect)((() => {
        if (void 0 !== wK) {
          var KK = bK ? bK.state.doc.toString() : "";
          if (bK && wK !== KK) {
            var iK = () => {
              bK && wK !== bK.state.doc.toString() && bK.dispatch({
                changes: {
                  from: 0,
                  to: bK.state.doc.toString().length,
                  insert: wK || ""
                },
                annotations: [ui.of(!0)]
              })
            };
            MK.current && !MK.current.isDone ? OK.current = iK : iK()
          }
        }
      }), [wK, bK]), {
        state: DK,
        setState: JK,
        view: bK,
        setView: CK,
        container: hK,
        setContainer: NK
      }
    }
    var gi = iK(1368),
      Ii = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      Li = (0, AK.forwardRef)(((KK, wK) => {
        var {
          className: iK,
          value: XK = "",
          selection: VK,
          extensions: rK = [],
          onChange: QK,
          onStatistics: WK,
          onCreateEditor: UK,
          onUpdate: vK,
          autoFocus: sK,
          theme: jK = "light",
          height: tK,
          minHeight: RK,
          maxHeight: cK,
          width: PK,
          minWidth: uK,
          maxWidth: YK,
          basicSetup: qK,
          placeholder: gK,
          indentWithTab: IK,
          editable: LK,
          readOnly: HK,
          root: hK,
          initialState: NK
        } = KK, bK = (0, aK.b)(KK, Ii), CK = (0, AK.useRef)(null), {
          state: DK,
          view: JK,
          container: MK,
          setContainer: OK
        } = qi({
          root: hK,
          value: XK,
          autoFocus: sK,
          theme: jK,
          height: tK,
          minHeight: RK,
          maxHeight: cK,
          width: PK,
          minWidth: uK,
          maxWidth: YK,
          basicSetup: qK,
          placeholder: gK,
          indentWithTab: IK,
          editable: LK,
          readOnly: HK,
          selection: VK,
          onChange: QK,
          onStatistics: WK,
          onCreateEditor: UK,
          onUpdate: vK,
          extensions: rK,
          initialState: NK
        });
        (0, AK.useImperativeHandle)(wK, (() => ({
          editor: CK.current,
          state: DK,
          view: JK
        })), [CK, MK, DK, JK]);
        var dK = (0, AK.useCallback)((KK => {
          CK.current = KK, OK(KK)
        }), [OK]);
        if ("string" !== typeof XK) throw new Error("value must be typeof string but got " + typeof XK);
        var fK = "string" === typeof jK ? "cm-theme-" + jK : "cm-theme";
        return (0, gi.jsx)("div", (0, pK.c)({
          ref: dK,
          className: fK + (iK ? " " + iK : "")
        }, bK))
      }));
    Li.displayName = "CodeMirror";
    const Hi = Li
  },
  55294: (KK, wK, iK) => {
    function pK() {
      var KK = arguments[0];
      "string" == typeof KK && (KK = document.createElement(KK));
      var wK = 1,
        iK = arguments[1];
      if (iK && "object" == typeof iK && null == iK.nodeType && !Array.isArray(iK)) {
        for (var pK in iK)
          if (Object.prototype.hasOwnProperty.call(iK, pK)) {
            var AK = iK[pK];
            "string" == typeof AK ? KK.setAttribute(pK, AK) : null != AK && (KK[pK] = AK)
          } wK++
      }
      for (; wK < arguments.length; wK++) aK(KK, arguments[wK]);
      return KK
    }

    function aK(KK, wK) {
      if ("string" == typeof wK) KK.appendChild(document.createTextNode(wK));
      else if (null == wK);
      else if (null != wK.nodeType) KK.appendChild(wK);
      else {
        if (!Array.isArray(wK)) throw new RangeError("Unsupported child node: " + wK);
        for (var iK = 0; iK < wK.length; iK++) aK(KK, wK[iK])
      }
    }
    iK.d(wK, {
      e: () => pK
    })
  },
  55285: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK
    });
    const pK = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      aK = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      AK = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class XK {
      constructor(KK, wK) {
        this.rules = [];
        let {
          finish: iK
        } = wK || {};

        function pK(KK) {
          return /^@/.test(KK) ? [KK] : KK.split(/,\s*/)
        }

        function aK(KK, wK, AK, XK) {
          let VK = [],
            rK = /^@(\w+)\b/.exec(KK[0]),
            QK = rK && "keyframes" == rK[1];
          if (rK && null == wK) return AK.push(KK[0] + ";");
          for (let iK in wK) {
            let XK = wK[iK];
            if (/&/.test(iK)) aK(iK.split(/,\s*/).map((wK => KK.map((KK => wK.replace(/&/, KK))))).reduce(((KK, wK) => KK.concat(wK))), XK, AK);
            else if (XK && "object" == typeof XK) {
              if (!rK) throw new RangeError("The value of a property (" + iK + ") should be a primitive value.");
              aK(pK(iK), XK, VK, QK)
            } else null != XK && VK.push(iK.replace(/_.*/, "").replace(/[A-Z]/g, (KK => "-" + KK.toLowerCase())) + ": " + XK + ";")
          }(VK.length || QK) && AK.push((!iK || rK || XK ? KK : KK.map(iK)).join(", ") + " {" + VK.join(" ") + "}")
        }
        for (let AK in KK) aK(pK(AK), KK[AK], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let KK = AK[pK] || 1;
        return AK[pK] = KK + 1, "\u037c" + KK.toString(36)
      }
      static mount(KK, wK, iK) {
        let pK = KK[aK],
          AK = iK && iK.nonce;
        pK ? AK && pK.setNonce(AK) : pK = new rK(KK, AK), pK.mount(Array.isArray(wK) ? wK : [wK], KK)
      }
    }
    let VK = new Map;
    class rK {
      constructor(KK, wK) {
        let iK = KK.ownerDocument || KK,
          pK = iK.defaultView;
        if (!KK.head && KK.adoptedStyleSheets && pK.CSSStyleSheet) {
          let wK = VK.get(iK);
          if (wK) return KK[aK] = wK;
          this.sheet = new pK.CSSStyleSheet, VK.set(iK, this)
        } else this.styleTag = iK.createElement("style"), wK && this.styleTag.setAttribute("nonce", wK);
        this.modules = [], KK[aK] = this
      }
      mount(KK, wK) {
        let iK = this.sheet,
          pK = 0,
          aK = 0;
        for (let AK = 0; AK < KK.length; AK++) {
          let wK = KK[AK],
            XK = this.modules.indexOf(wK);
          if (XK < aK && XK > -1 && (this.modules.splice(XK, 1), aK--, XK = -1), -1 == XK) {
            if (this.modules.splice(aK++, 0, wK), iK)
              for (let KK = 0; KK < wK.rules.length; KK++) iK.insertRule(wK.rules[KK], pK++)
          } else {
            for (; aK < XK;) pK += this.modules[aK++].rules.length;
            pK += wK.rules.length, aK++
          }
        }
        if (iK) wK.adoptedStyleSheets.indexOf(this.sheet) < 0 && (wK.adoptedStyleSheets = [this.sheet, ...wK.adoptedStyleSheets]);
        else {
          let KK = "";
          for (let wK = 0; wK < this.modules.length; wK++) KK += this.modules[wK].getRules() + "\n";
          this.styleTag.textContent = KK;
          let iK = wK.head || wK;
          this.styleTag.parentNode != iK && iK.insertBefore(this.styleTag, iK.firstChild)
        }
      }
      setNonce(KK) {
        this.styleTag && this.styleTag.getAttribute("nonce") != KK && this.styleTag.setAttribute("nonce", KK)
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);