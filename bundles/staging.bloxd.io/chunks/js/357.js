export const id = 357;
export const ids = [357];
export const modules = {
  54454: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => CG,
      f: () => AG,
      i: () => YG,
      k: () => yV,
      n: () => UG,
      p: () => IV,
      t: () => MG
    });
    var kV = FV(54460),
      iV = FV(54467),
      lV = FV(54480);
    class fV {
      constructor(VV, GV, FV, kV) {
        this.state = VV, this.pos = GV, this.explicit = FV, this.view = kV, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(VV) {
        let GV = (0, lV.ib)(this.state).resolveInner(this.pos, -1);
        for (; GV && VV.indexOf(GV.name) < 0;) GV = GV.parent;
        return GV ? {
          from: GV.from,
          to: this.pos,
          text: this.state.sliceDoc(GV.from, this.pos),
          type: GV.type
        } : null
      }
      matchBefore(VV) {
        let GV = this.state.doc.lineAt(this.pos),
          FV = Math.max(GV.from, this.pos - 250),
          kV = GV.text.slice(FV - GV.from, this.pos - GV.from),
          iV = kV.search(MV(VV, !1));
        return iV < 0 ? null : {
          from: FV + iV,
          to: this.pos,
          text: kV.slice(iV)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(VV, GV, FV) {
        "abort" == VV && this.abortListeners && (this.abortListeners.push(GV), FV && FV.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function KV(VV) {
      let GV = Object.keys(VV).join(""),
        FV = /\w/.test(GV);
      return FV && (GV = GV.replace(/\w/g, "")), `[${FV?"\\w":""}${GV.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function yV(VV) {
      let GV = VV.map((VV => "string" == typeof VV ? {
          label: VV
        } : VV)),
        [FV, kV] = GV.every((VV => /^\w+$/.test(VV.label))) ? [/\w*$/, /\w+$/] : function(VV) {
          let GV = Object.create(null),
            FV = Object.create(null);
          for (let {
              label: iV
            }
            of VV) {
            GV[iV[0]] = !0;
            for (let VV = 1; VV < iV.length; VV++) FV[iV[VV]] = !0
          }
          let kV = KV(GV) + KV(FV) + "*$";
          return [new RegExp("^" + kV), new RegExp(kV)]
        }(GV);
      return VV => {
        let iV = VV.matchBefore(kV);
        return iV || VV.explicit ? {
          from: iV ? iV.from : VV.pos,
          options: GV,
          validFor: FV
        } : null
      }
    }

    function IV(VV, GV) {
      return FV => {
        for (let GV = (0, lV.ib)(FV.state).resolveInner(FV.pos, -1); GV; GV = GV.parent) {
          if (VV.indexOf(GV.name) > -1) return null;
          if (GV.type.isTop) break
        }
        return GV(FV)
      }
    }
    class dV {
      constructor(VV, GV, FV, kV) {
        this.completion = VV, this.source = GV, this.match = FV, this.score = kV
      }
    }

    function XV(VV) {
      return VV.selection.main.from
    }

    function MV(VV, GV) {
      var FV;
      let {
        source: kV
      } = VV, iV = GV && "^" != kV[0], lV = "$" != kV[kV.length - 1];
      return iV || lV ? new RegExp(`${iV?"^":""}(?:${kV})${lV?"$":""}`, null !== (FV = VV.flags) && void 0 !== FV ? FV : VV.ignoreCase ? "i" : "") : VV
    }
    const LV = kV.b.define();

    function jV(VV, GV, FV, iV) {
      let {
        main: lV
      } = VV.selection, fV = FV - lV.from, KV = iV - lV.from;
      return {
        ...VV.changeByRange((yV => {
          if (yV != lV && FV != iV && VV.sliceDoc(yV.from + fV, yV.from + KV) != VV.sliceDoc(FV, iV)) return {
            range: yV
          };
          let IV = VV.toText(GV);
          return {
            changes: {
              from: yV.from + fV,
              to: iV == lV.from ? yV.to : yV.from + KV,
              insert: IV
            },
            range: kV.k.cursor(yV.from + fV + IV.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const RV = new WeakMap;

    function eV(VV) {
      if (!Array.isArray(VV)) return VV;
      let GV = RV.get(VV);
      return GV || RV.set(VV, GV = yV(VV)), GV
    }
    const gV = kV.C.define(),
      YV = kV.C.define();
    class wV {
      constructor(VV) {
        this.pattern = VV, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let GV = 0; GV < VV.length;) {
          let FV = (0, kV.R)(VV, GV),
            iV = (0, kV.T)(FV);
          this.chars.push(FV);
          let lV = VV.slice(GV, GV + iV),
            fV = lV.toUpperCase();
          this.folded.push((0, kV.R)(fV == lV ? lV.toLowerCase() : fV, 0)), GV += iV
        }
        this.astral = VV.length != this.chars.length
      }
      ret(VV, GV) {
        return this.score = VV, this.matched = GV, this
      }
      match(VV) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (VV.length < this.pattern.length) return null;
        let {
          chars: GV,
          folded: FV,
          any: iV,
          precise: lV,
          byWord: fV
        } = this;
        if (1 == GV.length) {
          let iV = (0, kV.R)(VV, 0),
            lV = (0, kV.T)(iV),
            fV = lV == VV.length ? 0 : -100;
          if (iV == GV[0]);
          else {
            if (iV != FV[0]) return null;
            fV += -200
          }
          return this.ret(fV, [0, lV])
        }
        let KV = VV.indexOf(this.pattern);
        if (0 == KV) return this.ret(VV.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let yV = GV.length,
          IV = 0;
        if (KV < 0) {
          for (let lV = 0, fV = Math.min(VV.length, 200); lV < fV && IV < yV;) {
            let fV = (0, kV.R)(VV, lV);
            fV != GV[IV] && fV != FV[IV] || (iV[IV++] = lV), lV += (0, kV.T)(fV)
          }
          if (IV < yV) return null
        }
        let dV = 0,
          XV = 0,
          MV = !1,
          LV = 0,
          jV = -1,
          RV = -1,
          eV = /[a-z]/.test(VV),
          gV = !0;
        for (let YV = 0, wV = Math.min(VV.length, 200), oV = 0; YV < wV && XV < yV;) {
          let iV = (0, kV.R)(VV, YV);
          KV < 0 && (dV < yV && iV == GV[dV] && (lV[dV++] = YV), LV < yV && (iV == GV[LV] || iV == FV[LV] ? (0 == LV && (jV = YV), RV = YV + 1, LV++) : LV = 0));
          let IV, wV = iV < 255 ? iV >= 48 && iV <= 57 || iV >= 97 && iV <= 122 ? 2 : iV >= 65 && iV <= 90 ? 1 : 0 : (IV = (0, kV.gb)(iV)) != IV.toLowerCase() ? 1 : IV != IV.toUpperCase() ? 2 : 0;
          (!YV || 1 == wV && eV || 0 == oV && 0 != wV) && (GV[XV] == iV || FV[XV] == iV && (MV = !0) ? fV[XV++] = YV : fV.length && (gV = !1)), oV = wV, YV += (0, kV.T)(iV)
        }
        return XV == yV && 0 == fV[0] && gV ? this.result((MV ? -200 : 0) - 100, fV, VV) : LV == yV && 0 == jV ? this.ret(-200 - VV.length + (RV == VV.length ? 0 : -100), [0, RV]) : KV > -1 ? this.ret(-700 - VV.length, [KV, KV + this.pattern.length]) : LV == yV ? this.ret(-900 - VV.length, [jV, RV]) : XV == yV ? this.result((MV ? -200 : 0) - 100 - 700 + (gV ? 0 : -1100), fV, VV) : 2 == GV.length ? null : this.result((iV[0] ? -700 : 0) - 200 - 1100, iV, VV)
      }
      result(VV, GV, FV) {
        let iV = [],
          lV = 0;
        for (let fV of GV) {
          let VV = fV + (this.astral ? (0, kV.T)((0, kV.R)(FV, fV)) : 1);
          lV && iV[lV - 1] == fV ? iV[lV - 1] = VV : (iV[lV++] = fV, iV[lV++] = VV)
        }
        return this.ret(VV - FV.length, iV)
      }
    }
    class oV {
      constructor(VV) {
        this.pattern = VV, this.matched = [], this.score = 0, this.folded = VV.toLowerCase()
      }
      match(VV) {
        if (VV.length < this.pattern.length) return null;
        let GV = VV.slice(0, this.pattern.length),
          FV = GV == this.pattern ? 0 : GV.toLowerCase() == this.folded ? -200 : null;
        return null == FV ? null : (this.matched = [0, GV.length], this.score = FV + (VV.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const OV = kV.p.define({
      combine: VV => (0, kV.U)(VV, {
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
        positionInfo: qV,
        filterStrict: !1,
        compareCompletions: (VV, GV) => (VV.sortText || VV.label).localeCompare(GV.sortText || GV.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (VV, GV) => VV && GV,
        closeOnBlur: (VV, GV) => VV && GV,
        icons: (VV, GV) => VV && GV,
        tooltipClass: (VV, GV) => FV => tV(VV(FV), GV(FV)),
        optionClass: (VV, GV) => FV => tV(VV(FV), GV(FV)),
        addToOptions: (VV, GV) => VV.concat(GV),
        filterStrict: (VV, GV) => VV || GV
      })
    });

    function tV(VV, GV) {
      return VV ? GV ? VV + " " + GV : VV : GV
    }

    function qV(VV, GV, FV, kV, lV, fV) {
      let KV, yV, IV = VV.textDirection == iV.h.RTL,
        dV = IV,
        XV = !1,
        MV = "top",
        LV = GV.left - lV.left,
        jV = lV.right - GV.right,
        RV = kV.right - kV.left,
        eV = kV.bottom - kV.top;
      if (dV && LV < Math.min(RV, jV) ? dV = !1 : !dV && jV < Math.min(RV, LV) && (dV = !0), RV <= (dV ? LV : jV)) KV = Math.max(lV.top, Math.min(FV.top, lV.bottom - eV)) - GV.top, yV = Math.min(400, dV ? LV : jV);
      else {
        XV = !0, yV = Math.min(400, (IV ? GV.right : lV.right - GV.left) - 30);
        let VV = lV.bottom - GV.bottom;
        VV >= eV || VV > GV.top ? KV = FV.bottom - GV.top : (MV = "bottom", KV = GV.bottom - FV.top)
      }
      return {
        style: `${MV}: ${KV/((GV.bottom-GV.top)/fV.offsetHeight)}px; max-width: ${yV/((GV.right-GV.left)/fV.offsetWidth)}px`,
        class: "cm-completionInfo-" + (XV ? IV ? "left-narrow" : "right-narrow" : dV ? "left" : "right")
      }
    }
    const AV = kV.C.define();

    function TV(VV, GV, FV) {
      if (VV <= FV) return {
        from: 0,
        to: VV
      };
      if (GV < 0 && (GV = 0), GV <= VV >> 1) {
        let VV = Math.floor(GV / FV);
        return {
          from: VV * FV,
          to: (VV + 1) * FV
        }
      }
      let kV = Math.floor((VV - GV) / FV);
      return {
        from: VV - (kV + 1) * FV,
        to: VV - kV * FV
      }
    }
    class cV {
      constructor(VV, GV, FV) {
        this.view = VV, this.stateField = GV, this.applyCompletion = FV, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: VV => this.placeInfo(VV),
          key: this
        }, this.space = null, this.currentClass = "";
        let kV = VV.state.field(GV),
          {
            options: iV,
            selected: lV
          } = kV.open,
          fV = VV.state.facet(OV);
        this.optionContent = function(VV) {
          let GV = VV.addToOptions.slice();
          return VV.icons && GV.push({
            render(VV) {
              let GV = document.createElement("div");
              return GV.classList.add("cm-completionIcon"), VV.type && GV.classList.add(...VV.type.split(/\s+/g).map((VV => "cm-completionIcon-" + VV))), GV.setAttribute("aria-hidden", "true"), GV
            },
            position: 20
          }), GV.push({
            render(VV, GV, FV, kV) {
              let iV = document.createElement("span");
              iV.className = "cm-completionLabel";
              let lV = VV.displayLabel || VV.label,
                fV = 0;
              for (let KV = 0; KV < kV.length;) {
                let VV = kV[KV++],
                  GV = kV[KV++];
                VV > fV && iV.appendChild(document.createTextNode(lV.slice(fV, VV)));
                let FV = iV.appendChild(document.createElement("span"));
                FV.appendChild(document.createTextNode(lV.slice(VV, GV))), FV.className = "cm-completionMatchedText", fV = GV
              }
              return fV < lV.length && iV.appendChild(document.createTextNode(lV.slice(fV))), iV
            },
            position: 50
          }, {
            render(VV) {
              if (!VV.detail) return null;
              let GV = document.createElement("span");
              return GV.className = "cm-completionDetail", GV.textContent = VV.detail, GV
            },
            position: 80
          }), GV.sort(((VV, GV) => VV.position - GV.position)).map((VV => VV.render))
        }(fV), this.optionClass = fV.optionClass, this.tooltipClass = fV.tooltipClass, this.range = TV(iV.length, lV, fV.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(VV.state), this.dom.addEventListener("mousedown", (FV => {
          let {
            options: kV
          } = VV.state.field(GV).open;
          for (let GV, iV = FV.target; iV && iV != this.dom; iV = iV.parentNode)
            if ("LI" == iV.nodeName && (GV = /-(\d+)$/.exec(iV.id)) && +GV[1] < kV.length) return this.applyCompletion(VV, kV[+GV[1]]), void FV.preventDefault();
          if (FV.target == this.list) {
            let GV = this.list.classList.contains("cm-completionListIncompleteTop") && FV.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && FV.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != GV && (VV.dispatch({
              effects: AV.of(GV)
            }), FV.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (GV => {
          let FV = VV.state.field(this.stateField, !1);
          FV && FV.tooltip && VV.state.facet(OV).closeOnBlur && GV.relatedTarget != VV.contentDOM && VV.dispatch({
            effects: YV.of(null)
          })
        })), this.showOptions(iV, kV.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(VV, GV) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(VV, GV, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(VV) {
        var GV;
        let FV = VV.state.field(this.stateField),
          kV = VV.startState.field(this.stateField);
        if (this.updateTooltipClass(VV.state), FV != kV) {
          let {
            options: iV,
            selected: lV,
            disabled: fV
          } = FV.open;
          kV.open && kV.open.options == iV || (this.range = TV(iV.length, lV, VV.state.facet(OV).maxRenderedOptions), this.showOptions(iV, FV.id)), this.updateSel(), fV != (null === (GV = kV.open) || void 0 === GV ? void 0 : GV.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!fV)
        }
      }
      updateTooltipClass(VV) {
        let GV = this.tooltipClass(VV);
        if (GV != this.currentClass) {
          for (let VV of this.currentClass.split(" ")) VV && this.dom.classList.remove(VV);
          for (let VV of GV.split(" ")) VV && this.dom.classList.add(VV);
          this.currentClass = GV
        }
      }
      positioned(VV) {
        this.space = VV, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let VV = this.view.state.field(this.stateField),
          GV = VV.open;
        (GV.selected > -1 && GV.selected < this.range.from || GV.selected >= this.range.to) && (this.range = TV(GV.options.length, GV.selected, this.view.state.facet(OV).maxRenderedOptions), this.showOptions(GV.options, VV.id));
        let FV = this.updateSelectedOption(GV.selected);
        if (FV) {
          this.destroyInfo();
          let {
            completion: kV
          } = GV.options[GV.selected], {
            info: lV
          } = kV;
          if (!lV) return;
          let fV = "string" === typeof lV ? document.createTextNode(lV) : lV(kV);
          if (!fV) return;
          "then" in fV ? fV.then((GV => {
            GV && this.view.state.field(this.stateField, !1) == VV && this.addInfoPane(GV, kV)
          })).catch((VV => (0, iV.eb)(this.view.state, VV, "completion info"))) : (this.addInfoPane(fV, kV), FV.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(VV, GV) {
        this.destroyInfo();
        let FV = this.info = document.createElement("div");
        if (FV.className = "cm-tooltip cm-completionInfo", FV.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != VV.nodeType) FV.appendChild(VV), this.infoDestroy = null;
        else {
          let {
            dom: GV,
            destroy: kV
          } = VV;
          FV.appendChild(GV), this.infoDestroy = kV || null
        }
        this.dom.appendChild(FV), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(VV) {
        let GV = null;
        for (let FV = this.list.firstChild, kV = this.range.from; FV; FV = FV.nextSibling, kV++) "LI" == FV.nodeName && FV.id ? kV == VV ? FV.hasAttribute("aria-selected") || (FV.setAttribute("aria-selected", "true"), GV = FV) : FV.hasAttribute("aria-selected") && (FV.removeAttribute("aria-selected"), FV.removeAttribute("aria-describedby")) : kV--;
        return GV && function(VV, GV) {
          let FV = VV.getBoundingClientRect(),
            kV = GV.getBoundingClientRect(),
            iV = FV.height / VV.offsetHeight;
          kV.top < FV.top ? VV.scrollTop -= (FV.top - kV.top) / iV : kV.bottom > FV.bottom && (VV.scrollTop += (kV.bottom - FV.bottom) / iV)
        }(this.list, GV), GV
      }
      measureInfo() {
        let VV = this.dom.querySelector("[aria-selected]");
        if (!VV || !this.info) return null;
        let GV = this.dom.getBoundingClientRect(),
          FV = this.info.getBoundingClientRect(),
          kV = VV.getBoundingClientRect(),
          iV = this.space;
        if (!iV) {
          let VV = this.dom.ownerDocument.documentElement;
          iV = {
            left: 0,
            top: 0,
            right: VV.clientWidth,
            bottom: VV.clientHeight
          }
        }
        return kV.top > Math.min(iV.bottom, GV.bottom) - 10 || kV.bottom < Math.max(iV.top, GV.top) + 10 ? null : this.view.state.facet(OV).positionInfo(this.view, GV, kV, FV, iV, this.dom)
      }
      placeInfo(VV) {
        this.info && (VV ? (VV.style && (this.info.style.cssText = VV.style), this.info.className = "cm-tooltip cm-completionInfo " + (VV.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(VV, GV, FV) {
        const kV = document.createElement("ul");
        kV.id = GV, kV.setAttribute("role", "listbox"), kV.setAttribute("aria-expanded", "true"), kV.setAttribute("aria-label", this.view.state.phrase("Completions")), kV.addEventListener("mousedown", (VV => {
          VV.target == kV && VV.preventDefault()
        }));
        let iV = null;
        for (let lV = FV.from; lV < FV.to; lV++) {
          let {
            completion: fV,
            match: KV
          } = VV[lV], {
            section: yV
          } = fV;
          if (yV) {
            let VV = "string" == typeof yV ? yV : yV.name;
            if (VV != iV && (lV > FV.from || 0 == FV.from))
              if (iV = VV, "string" != typeof yV && yV.header) kV.appendChild(yV.header(yV));
              else {
                kV.appendChild(document.createElement("completion-section")).textContent = VV
              }
          }
          const IV = kV.appendChild(document.createElement("li"));
          IV.id = GV + "-" + lV, IV.setAttribute("role", "option");
          let dV = this.optionClass(fV);
          dV && (IV.className = dV);
          for (let VV of this.optionContent) {
            let GV = VV(fV, this.view.state, this.view, KV);
            GV && IV.appendChild(GV)
          }
        }
        return FV.from && kV.classList.add("cm-completionListIncompleteTop"), FV.to < VV.length && kV.classList.add("cm-completionListIncompleteBottom"), kV
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function pV(VV, GV) {
      return FV => new cV(FV, VV, GV)
    }

    function aV(VV) {
      return 100 * (VV.boost || 0) + (VV.apply ? 10 : 0) + (VV.info ? 5 : 0) + (VV.type ? 1 : 0)
    }
    class BV {
      constructor(VV, GV, FV, kV, iV, lV) {
        this.options = VV, this.attrs = GV, this.tooltip = FV, this.timestamp = kV, this.selected = iV, this.disabled = lV
      }
      setSelected(VV, GV) {
        return VV == this.selected || VV >= this.options.length ? this : new BV(this.options, UV(GV, VV), this.tooltip, this.timestamp, VV, this.disabled)
      }
      static build(VV, GV, FV, kV, iV, lV) {
        if (kV && !lV && VV.some((VV => VV.isPending))) return kV.setDisabled();
        let fV = function(VV, GV) {
          let FV = [],
            kV = null,
            iV = null,
            lV = VV => {
              FV.push(VV);
              let {
                section: GV
              } = VV.completion;
              if (GV) {
                kV || (kV = []);
                let VV = "string" == typeof GV ? GV : GV.name;
                kV.some((GV => GV.name == VV)) || kV.push("string" == typeof GV ? {
                  name: VV
                } : GV)
              }
            },
            fV = GV.facet(OV);
          for (let XV of VV)
            if (XV.hasResult()) {
              let VV = XV.result.getMatch;
              if (!1 === XV.result.filter)
                for (let GV of XV.result.options) lV(new dV(GV, XV.source, VV ? VV(GV) : [], 1e9 - FV.length));
              else {
                let FV, kV = GV.sliceDoc(XV.from, XV.to),
                  KV = fV.filterStrict ? new oV(kV) : new wV(kV);
                for (let GV of XV.result.options)
                  if (FV = KV.match(GV.label)) {
                    let kV = GV.displayLabel ? VV ? VV(GV, FV.matched) : [] : FV.matched,
                      fV = FV.score + (GV.boost || 0);
                    if (lV(new dV(GV, XV.source, kV, fV)), "object" == typeof GV.section && "dynamic" === GV.section.rank) {
                      let {
                        name: VV
                      } = GV.section;
                      iV || (iV = Object.create(null)), iV[VV] = Math.max(fV, iV[VV] || -1e9)
                    }
                  }
              }
            } if (kV) {
            let VV = Object.create(null),
              GV = 0,
              lV = (VV, GV) => ("dynamic" === VV.rank && "dynamic" === GV.rank ? iV[GV.name] - iV[VV.name] : 0) || ("number" == typeof VV.rank ? VV.rank : 1e9) - ("number" == typeof GV.rank ? GV.rank : 1e9) || (VV.name < GV.name ? -1 : 1);
            for (let FV of kV.sort(lV)) GV -= 1e5, VV[FV.name] = GV;
            for (let kV of FV) {
              let {
                section: GV
              } = kV.completion;
              GV && (kV.score += VV["string" == typeof GV ? GV : GV.name])
            }
          }
          let KV = [],
            yV = null,
            IV = fV.compareCompletions;
          for (let dV of FV.sort(((VV, GV) => GV.score - VV.score || IV(VV.completion, GV.completion)))) {
            let VV = dV.completion;
            !yV || yV.label != VV.label || yV.detail != VV.detail || null != yV.type && null != VV.type && yV.type != VV.type || yV.apply != VV.apply || yV.boost != VV.boost ? KV.push(dV) : aV(dV.completion) > aV(yV) && (KV[KV.length - 1] = dV), yV = dV.completion
          }
          return KV
        }(VV, GV);
        if (!fV.length) return kV && VV.some((VV => VV.isPending)) ? kV.setDisabled() : null;
        let KV = GV.facet(OV).selectOnOpen ? 0 : -1;
        if (kV && kV.selected != KV && -1 != kV.selected) {
          let VV = kV.options[kV.selected].completion;
          for (let GV = 0; GV < fV.length; GV++)
            if (fV[GV].completion == VV) {
              KV = GV;
              break
            }
        }
        return new BV(fV, UV(FV, KV), {
          pos: VV.reduce(((VV, GV) => GV.hasResult() ? Math.min(VV, GV.from) : VV), 1e8),
          create: SV,
          above: iV.aboveCursor
        }, kV ? kV.timestamp : Date.now(), KV, !1)
      }
      map(VV) {
        return new BV(this.options, this.attrs, {
          ...this.tooltip,
          pos: VV.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new BV(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class mV {
      constructor(VV, GV, FV) {
        this.active = VV, this.id = GV, this.open = FV
      }
      static start() {
        return new mV(JV, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(VV) {
        let {
          state: GV
        } = VV, FV = GV.facet(OV), kV = (FV.override || GV.languageDataAt("autocomplete", XV(GV)).map(eV)).map((GV => (this.active.find((VV => VV.source == GV)) || new uV(GV, this.active.some((VV => 0 != VV.state)) ? 1 : 0)).update(VV, FV)));
        kV.length == this.active.length && kV.every(((VV, GV) => VV == this.active[GV])) && (kV = this.active);
        let iV = this.open,
          lV = VV.effects.some((VV => VV.is(ZV)));
        iV && VV.docChanged && (iV = iV.map(VV.changes)), VV.selection || kV.some((GV => GV.hasResult() && VV.changes.touchesRange(GV.from, GV.to))) || ! function(VV, GV) {
          if (VV == GV) return !0;
          for (let FV = 0, kV = 0;;) {
            for (; FV < VV.length && !VV[FV].hasResult();) FV++;
            for (; kV < GV.length && !GV[kV].hasResult();) kV++;
            let iV = FV == VV.length,
              lV = kV == GV.length;
            if (iV || lV) return iV == lV;
            if (VV[FV++].result != GV[kV++].result) return !1
          }
        }(kV, this.active) || lV ? iV = BV.build(kV, GV, this.id, iV, FV, lV) : iV && iV.disabled && !kV.some((VV => VV.isPending)) && (iV = null), !iV && kV.every((VV => !VV.isPending)) && kV.some((VV => VV.hasResult())) && (kV = kV.map((VV => VV.hasResult() ? new uV(VV.source, 0) : VV)));
        for (let fV of VV.effects) fV.is(AV) && (iV = iV && iV.setSelected(fV.value, this.id));
        return kV == this.active && iV == this.open ? this : new mV(kV, this.id, iV)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? DV : CV
      }
    }
    const DV = {
        "aria-autocomplete": "list"
      },
      CV = {};

    function UV(VV, GV) {
      let FV = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": VV
      };
      return GV > -1 && (FV["aria-activedescendant"] = VV + "-" + GV), FV
    }
    const JV = [];

    function EV(VV, GV) {
      if (VV.isUserEvent("input.complete")) {
        let FV = VV.annotation(LV);
        if (FV && GV.activateOnCompletion(FV)) return 12
      }
      let FV = VV.isUserEvent("input.type");
      return FV && GV.activateOnTyping ? 5 : FV ? 1 : VV.isUserEvent("delete.backward") ? 2 : VV.selection ? 8 : VV.docChanged ? 16 : 0
    }
    class uV {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = VV, this.state = GV, this.explicit = FV
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(VV, GV) {
        let FV = EV(VV, GV),
          kV = this;
        (8 & FV || 16 & FV && this.touches(VV)) && (kV = new uV(kV.source, 0)), 4 & FV && 0 == kV.state && (kV = new uV(this.source, 1)), kV = kV.updateFor(VV, FV);
        for (let iV of VV.effects)
          if (iV.is(gV)) kV = new uV(kV.source, 1, iV.value);
          else if (iV.is(YV)) kV = new uV(kV.source, 0);
        else if (iV.is(ZV))
          for (let VV of iV.value) VV.source == kV.source && (kV = VV);
        return kV
      }
      updateFor(VV, GV) {
        return this.map(VV.changes)
      }
      map(VV) {
        return this
      }
      touches(VV) {
        return VV.changes.touchesRange(XV(VV.state))
      }
    }
    class rV extends uV {
      constructor(VV, GV, FV, kV, iV, lV) {
        super(VV, 3, GV), this.limit = FV, this.result = kV, this.from = iV, this.to = lV
      }
      hasResult() {
        return !0
      }
      updateFor(VV, GV) {
        var FV;
        if (!(3 & GV)) return this.map(VV.changes);
        let kV = this.result;
        kV.map && !VV.changes.empty && (kV = kV.map(kV, VV.changes));
        let iV = VV.changes.mapPos(this.from),
          lV = VV.changes.mapPos(this.to, 1),
          KV = XV(VV.state);
        if (KV > lV || !kV || 2 & GV && (XV(VV.startState) == this.from || KV < this.limit)) return new uV(this.source, 4 & GV ? 1 : 0);
        let yV = VV.changes.mapPos(this.limit);
        return function(VV, GV, FV, kV) {
          if (!VV) return !1;
          let iV = GV.sliceDoc(FV, kV);
          return "function" == typeof VV ? VV(iV, FV, kV, GV) : MV(VV, !0).test(iV)
        }(kV.validFor, VV.state, iV, lV) ? new rV(this.source, this.explicit, yV, kV, iV, lV) : kV.update && (kV = kV.update(kV, iV, lV, new fV(VV.state, KV, !1))) ? new rV(this.source, this.explicit, yV, kV, kV.from, null !== (FV = kV.to) && void 0 !== FV ? FV : XV(VV.state)) : new uV(this.source, 1, this.explicit)
      }
      map(VV) {
        if (VV.empty) return this;
        return (this.result.map ? this.result.map(this.result, VV) : this.result) ? new rV(this.source, this.explicit, VV.mapPos(this.limit), this.result, VV.mapPos(this.from), VV.mapPos(this.to, 1)) : new uV(this.source, 0)
      }
      touches(VV) {
        return VV.changes.touchesRange(this.from, this.to)
      }
    }
    const ZV = kV.C.define({
        map: (VV, GV) => VV.map((VV => VV.map(GV)))
      }),
      WV = kV.F.define({
        create: () => mV.start(),
        update: (VV, GV) => VV.update(GV),
        provide: VV => [iV.ub.from(VV, (VV => VV.tooltip)), iV.l.contentAttributes.from(VV, (VV => VV.attrs))]
      });

    function vV(VV, GV) {
      const FV = GV.completion.apply || GV.completion.label;
      let kV = VV.state.field(WV).active.find((VV => VV.source == GV.source));
      return kV instanceof rV && ("string" == typeof FV ? VV.dispatch({
        ...jV(VV.state, FV, kV.from, kV.to),
        annotations: LV.of(GV.completion)
      }) : FV(VV, GV.completion, kV.from, kV.to), !0)
    }
    const SV = pV(WV, vV);

    function PV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return FV => {
        let kV = FV.state.field(WV, !1);
        if (!kV || !kV.open || kV.open.disabled || Date.now() - kV.open.timestamp < FV.state.facet(OV).interactionDelay) return !1;
        let lV, fV = 1;
        "page" == GV && (lV = (0, iV.L)(FV, kV.open.tooltip)) && (fV = Math.max(2, Math.floor(lV.dom.offsetHeight / lV.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: KV
        } = kV.open.options, yV = kV.open.selected > -1 ? kV.open.selected + fV * (VV ? 1 : -1) : VV ? 0 : KV - 1;
        return yV < 0 ? yV = "page" == GV ? 0 : KV - 1 : yV >= KV && (yV = "page" == GV ? KV - 1 : 0), FV.dispatch({
          effects: AV.of(yV)
        }), !0
      }
    }
    const HV = VV => !!VV.state.field(WV, !1) && (VV.dispatch({
      effects: gV.of(!0)
    }), !0);
    class nV {
      constructor(VV, GV) {
        this.active = VV, this.context = GV, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const xV = iV.s.fromClass(class {
        constructor(VV) {
          this.view = VV, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let GV of VV.state.field(WV).active) GV.isPending && this.startQuery(GV)
        }
        update(VV) {
          let GV = VV.state.field(WV),
            FV = VV.state.facet(OV);
          if (!VV.selectionSet && !VV.docChanged && VV.startState.field(WV) == GV) return;
          let kV = VV.transactions.some((VV => {
            let GV = EV(VV, FV);
            return 8 & GV || (VV.selection || VV.docChanged) && !(3 & GV)
          }));
          for (let KV = 0; KV < this.running.length; KV++) {
            let GV = this.running[KV];
            if (kV || GV.context.abortOnDocChange && VV.docChanged || GV.updates.length + VV.transactions.length > 50 && Date.now() - GV.time > 1e3) {
              for (let VV of GV.context.abortListeners) try {
                VV()
              } catch (fV) {
                (0, iV.eb)(this.view.state, fV)
              }
              GV.context.abortListeners = null, this.running.splice(KV--, 1)
            } else GV.updates.push(...VV.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), VV.transactions.some((VV => VV.effects.some((VV => VV.is(gV))))) && (this.pendingStart = !0);
          let lV = this.pendingStart ? 50 : FV.activateOnTypingDelay;
          if (this.debounceUpdate = GV.active.some((VV => VV.isPending && !this.running.some((GV => GV.active.source == VV.source)))) ? setTimeout((() => this.startUpdate()), lV) : -1, 0 != this.composing)
            for (let iV of VV.transactions) iV.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && iV.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: VV
          } = this.view, GV = VV.field(WV);
          for (let FV of GV.active) FV.isPending && !this.running.some((VV => VV.active.source == FV.source)) && this.startQuery(FV);
          this.running.length && GV.open && GV.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(OV).updateSyncTime))
        }
        startQuery(VV) {
          let {
            state: GV
          } = this.view, FV = XV(GV), kV = new fV(GV, FV, VV.explicit, this.view), lV = new nV(VV, kV);
          this.running.push(lV), Promise.resolve(VV.source(kV)).then((VV => {
            lV.context.aborted || (lV.done = VV || null, this.scheduleAccept())
          }), (VV => {
            this.view.dispatch({
              effects: YV.of(null)
            }), (0, iV.eb)(this.view.state, VV)
          }))
        }
        scheduleAccept() {
          this.running.every((VV => void 0 !== VV.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(OV).updateSyncTime))
        }
        accept() {
          var VV;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let GV = [],
            FV = this.view.state.facet(OV),
            kV = this.view.state.field(WV);
          for (let iV = 0; iV < this.running.length; iV++) {
            let lV = this.running[iV];
            if (void 0 === lV.done) continue;
            if (this.running.splice(iV--, 1), lV.done) {
              let kV = XV(lV.updates.length ? lV.updates[0].startState : this.view.state),
                iV = Math.min(kV, lV.done.from + (lV.active.explicit ? 0 : 1)),
                fV = new rV(lV.active.source, lV.active.explicit, iV, lV.done, lV.done.from, null !== (VV = lV.done.to) && void 0 !== VV ? VV : kV);
              for (let VV of lV.updates) fV = fV.update(VV, FV);
              if (fV.hasResult()) {
                GV.push(fV);
                continue
              }
            }
            let fV = kV.active.find((VV => VV.source == lV.active.source));
            if (fV && fV.isPending)
              if (null == lV.done) {
                let VV = new uV(lV.active.source, 0);
                for (let GV of lV.updates) VV = VV.update(GV, FV);
                VV.isPending || GV.push(VV)
              } else this.startQuery(fV)
          }(GV.length || kV.open && kV.open.disabled) && this.view.dispatch({
            effects: ZV.of(GV)
          })
        }
      }, {
        eventHandlers: {
          blur(VV) {
            let GV = this.view.state.field(WV, !1);
            if (GV && GV.tooltip && this.view.state.facet(OV).closeOnBlur) {
              let FV = GV.open && (0, iV.L)(this.view, GV.open.tooltip);
              FV && FV.dom.contains(VV.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: YV.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: gV.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      sV = "object" == typeof navigator && /Win/.test(navigator.platform),
      NV = kV.u.highest(iV.l.domEventHandlers({
        keydown(VV, GV) {
          let FV = GV.state.field(WV, !1);
          if (!FV || !FV.open || FV.open.disabled || FV.open.selected < 0 || VV.key.length > 1 || VV.ctrlKey && (!sV || !VV.altKey) || VV.metaKey) return !1;
          let kV = FV.open.options[FV.open.selected],
            iV = FV.active.find((VV => VV.source == kV.source)),
            lV = kV.completion.commitCharacters || iV.result.commitCharacters;
          return lV && lV.indexOf(VV.key) > -1 && vV(GV, kV), !1
        }
      })),
      zV = iV.l.baseTheme({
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
    class bV {
      constructor(VV, GV, FV, kV) {
        this.field = VV, this.line = GV, this.from = FV, this.to = kV
      }
    }
    class hV {
      constructor(VV, GV, FV) {
        this.field = VV, this.from = GV, this.to = FV
      }
      map(VV) {
        let GV = VV.mapPos(this.from, -1, kV.q.TrackDel),
          FV = VV.mapPos(this.to, 1, kV.q.TrackDel);
        return null == GV || null == FV ? null : new hV(this.field, GV, FV)
      }
    }
    class QV {
      constructor(VV, GV) {
        this.lines = VV, this.fieldPositions = GV
      }
      instantiate(VV, GV) {
        let FV = [],
          kV = [GV],
          iV = VV.doc.lineAt(GV),
          fV = /^\s*/.exec(iV.text)[0];
        for (let yV of this.lines) {
          if (FV.length) {
            let FV = fV,
              iV = /^\t*/.exec(yV)[0].length;
            for (let GV = 0; GV < iV; GV++) FV += VV.facet(lV.W);
            kV.push(GV + FV.length - iV), yV = FV + yV.slice(iV)
          }
          FV.push(yV), GV += yV.length + 1
        }
        let KV = this.fieldPositions.map((VV => new hV(VV.field, kV[VV.line] + VV.from, kV[VV.line] + VV.to)));
        return {
          text: FV,
          ranges: KV
        }
      }
      static parse(VV) {
        let GV, FV = [],
          kV = [],
          iV = [];
        for (let lV of VV.split(/\r\n?|\n/)) {
          for (; GV = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(lV);) {
            let VV = GV[1] ? +GV[1] : null,
              fV = GV[2] || GV[3] || "",
              KV = -1,
              yV = fV.replace(/\\[{}]/g, (VV => VV[1]));
            for (let GV = 0; GV < FV.length; GV++)(null != VV ? FV[GV].seq == VV : yV && FV[GV].name == yV) && (KV = GV);
            if (KV < 0) {
              let GV = 0;
              for (; GV < FV.length && (null == VV || null != FV[GV].seq && FV[GV].seq < VV);) GV++;
              FV.splice(GV, 0, {
                seq: VV,
                name: yV
              }), KV = GV;
              for (let VV of iV) VV.field >= KV && VV.field++
            }
            for (let FV of iV)
              if (FV.line == kV.length && FV.from > GV.index) {
                let VV = GV[2] ? 3 + (GV[1] || "").length : 2;
                FV.from -= VV, FV.to -= VV
              } iV.push(new bV(KV, kV.length, GV.index, GV.index + yV.length)), lV = lV.slice(0, GV.index) + fV + lV.slice(GV.index + GV[0].length)
          }
          lV = lV.replace(/\\([{}])/g, ((VV, GV, FV) => {
            for (let lV of iV) lV.line == kV.length && lV.from > FV && (lV.from--, lV.to--);
            return GV
          })), kV.push(lV)
        }
        return new QV(kV, iV)
      }
    }
    let VG = iV.d.widget({
        widget: new class extends iV.w {
          toDOM() {
            let VV = document.createElement("span");
            return VV.className = "cm-snippetFieldPosition", VV
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      GG = iV.d.mark({
        class: "cm-snippetField"
      });
    class FG {
      constructor(VV, GV) {
        this.ranges = VV, this.active = GV, this.deco = iV.d.set(VV.map((VV => (VV.from == VV.to ? VG : GG).range(VV.from, VV.to))), !0)
      }
      map(VV) {
        let GV = [];
        for (let FV of this.ranges) {
          let kV = FV.map(VV);
          if (!kV) return null;
          GV.push(kV)
        }
        return new FG(GV, this.active)
      }
      selectionInsideField(VV) {
        return VV.ranges.every((VV => this.ranges.some((GV => GV.field == this.active && GV.from <= VV.from && GV.to >= VV.to))))
      }
    }
    const kG = kV.C.define({
        map: (VV, GV) => VV && VV.map(GV)
      }),
      iG = kV.C.define(),
      lG = kV.F.define({
        create: () => null,
        update(VV, GV) {
          for (let FV of GV.effects) {
            if (FV.is(kG)) return FV.value;
            if (FV.is(iG) && VV) return new FG(VV.ranges, FV.value)
          }
          return VV && GV.docChanged && (VV = VV.map(GV.changes)), VV && GV.selection && !VV.selectionInsideField(GV.selection) && (VV = null), VV
        },
        provide: VV => iV.l.ZF.from(VV, (VV => VV ? VV.deco : iV.d.none))
      });

    function fG(VV, GV) {
      return kV.k.create(VV.filter((VV => VV.field == GV)).map((VV => kV.k.range(VV.from, VV.to))))
    }

    function KG(VV) {
      let GV = QV.parse(VV);
      return (VV, FV, iV, lV) => {
        let {
          text: fV,
          ranges: KV
        } = GV.instantiate(VV.state, iV), {
          main: yV
        } = VV.state.selection, IV = {
          changes: {
            from: iV,
            to: lV == yV.from ? yV.to : lV,
            insert: kV.J.of(fV)
          },
          scrollIntoView: !0,
          annotations: FV ? [LV.of(FV), kV.N.userEvent.of("input.complete")] : void 0
        };
        if (KV.length && (IV.selection = fG(KV, 0)), KV.some((VV => VV.field > 0))) {
          let GV = new FG(KV, 0),
            FV = IV.effects = [kG.of(GV)];
          void 0 === VV.state.field(lG, !1) && FV.push(kV.C.appendConfig.of([lG, XG, LG, zV]))
        }
        VV.dispatch(VV.state.update(IV))
      }
    }

    function yG(VV) {
      return GV => {
        let {
          state: FV,
          dispatch: kV
        } = GV, iV = FV.field(lG, !1);
        if (!iV || VV < 0 && 0 == iV.active) return !1;
        let lV = iV.active + VV,
          fV = VV > 0 && !iV.ranges.some((GV => GV.field == lV + VV));
        return kV(FV.update({
          selection: fG(iV.ranges, lV),
          effects: kG.of(fV ? null : new FG(iV.ranges, lV)),
          scrollIntoView: !0
        })), !0
      }
    }
    const IG = [{
        key: "Tab",
        run: yG(1),
        shift: yG(-1)
      }, {
        key: "Escape",
        run: VV => {
          let {
            state: GV,
            dispatch: FV
          } = VV;
          return !!GV.field(lG, !1) && (FV(GV.update({
            effects: kG.of(null)
          })), !0)
        }
      }],
      dG = kV.p.define({
        combine: VV => VV.length ? VV[0] : IG
      }),
      XG = kV.u.highest(iV.bb.compute([dG], (VV => VV.facet(dG))));

    function MG(VV, GV) {
      return {
        ...GV,
        apply: KG(VV)
      }
    }
    const LG = iV.l.domEventHandlers({
      mousedown(VV, GV) {
        let FV, kV = GV.state.field(lG, !1);
        if (!kV || null == (FV = GV.posAtCoords({
            x: VV.clientX,
            y: VV.clientY
          }))) return !1;
        let iV = kV.ranges.find((VV => VV.from <= FV && VV.to >= FV));
        return !(!iV || iV.field == kV.active) && (GV.dispatch({
          selection: fG(kV.ranges, iV.field),
          effects: kG.of(kV.ranges.some((VV => VV.field > iV.field)) ? new FG(kV.ranges, iV.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const jG = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      RG = kV.C.define({
        map(VV, GV) {
          let FV = GV.mapPos(VV, -1, kV.q.TrackAfter);
          return null == FV ? void 0 : FV
        }
      }),
      eG = new class extends kV.B {};
    eG.startSide = 1, eG.endSide = -1;
    const gG = kV.F.define({
      create: () => kV.z.empty,
      update(VV, GV) {
        if (VV = VV.map(GV.changes), GV.selection) {
          let FV = GV.state.doc.lineAt(GV.selection.main.head);
          VV = VV.update({
            filter: VV => VV >= FV.from && VV <= FV.to
          })
        }
        for (let FV of GV.effects) FV.is(RG) && (VV = VV.update({
          add: [eG.range(FV.value, FV.value + 1)]
        }));
        return VV
      }
    });

    function YG() {
      return [qG, gG]
    }
    const wG = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function oG(VV) {
      for (let GV = 0; GV < 16; GV += 2)
        if (wG.charCodeAt(GV) == VV) return wG.charAt(GV + 1);
      return (0, kV.gb)(VV < 128 ? VV : VV + 1)
    }

    function OG(VV, GV) {
      return VV.languageDataAt("closeBrackets", GV)[0] || jG
    }
    const tG = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      qG = iV.l.inputHandler.of(((VV, GV, FV, iV) => {
        if ((tG ? VV.composing : VV.compositionStarted) || VV.state.readOnly) return !1;
        let lV = VV.state.selection.main;
        if (iV.length > 2 || 2 == iV.length && 1 == (0, kV.T)((0, kV.R)(iV, 0)) || GV != lV.from || FV != lV.to) return !1;
        let fV = function(VV, GV) {
          let FV = OG(VV, VV.selection.main.head),
            iV = FV.brackets || jG.brackets;
          for (let lV of iV) {
            let fV = oG((0, kV.R)(lV, 0));
            if (GV == lV) return fV == lV ? BG(VV, lV, iV.indexOf(lV + lV + lV) > -1, FV) : pG(VV, lV, fV, FV.before || jG.before);
            if (GV == fV && TG(VV, VV.selection.main.from)) return aG(VV, lV, fV)
          }
          return null
        }(VV.state, iV);
        return !!fV && (VV.dispatch(fV), !0)
      })),
      AG = [{
        key: "Backspace",
        run: VV => {
          let {
            state: GV,
            dispatch: FV
          } = VV;
          if (GV.readOnly) return !1;
          let iV = OG(GV, GV.selection.main.head).brackets || jG.brackets,
            lV = null,
            fV = GV.changeByRange((VV => {
              if (VV.empty) {
                let FV = function(VV, GV) {
                  let FV = VV.sliceString(GV - 2, GV);
                  return (0, kV.T)((0, kV.R)(FV, 0)) == FV.length ? FV : FV.slice(1)
                }(GV.doc, VV.head);
                for (let lV of iV)
                  if (lV == FV && cG(GV.doc, VV.head) == oG((0, kV.R)(lV, 0))) return {
                    changes: {
                      from: VV.head - lV.length,
                      to: VV.head + lV.length
                    },
                    range: kV.k.cursor(VV.head - lV.length)
                  }
              }
              return {
                range: lV = VV
              }
            }));
          return lV || FV(GV.update(fV, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !lV
        }
      }];

    function TG(VV, GV) {
      let FV = !1;
      return VV.field(gG).between(0, VV.doc.length, (VV => {
        VV == GV && (FV = !0)
      })), FV
    }

    function cG(VV, GV) {
      let FV = VV.sliceString(GV, GV + 2);
      return FV.slice(0, (0, kV.T)((0, kV.R)(FV, 0)))
    }

    function pG(VV, GV, FV, iV) {
      let lV = null,
        fV = VV.changeByRange((fV => {
          if (!fV.empty) return {
            changes: [{
              insert: GV,
              from: fV.from
            }, {
              insert: FV,
              from: fV.to
            }],
            effects: RG.of(fV.to + GV.length),
            range: kV.k.range(fV.anchor + GV.length, fV.head + GV.length)
          };
          let KV = cG(VV.doc, fV.head);
          return !KV || /\s/.test(KV) || iV.indexOf(KV) > -1 ? {
            changes: {
              insert: GV + FV,
              from: fV.head
            },
            effects: RG.of(fV.head + GV.length),
            range: kV.k.cursor(fV.head + GV.length)
          } : {
            range: lV = fV
          }
        }));
      return lV ? null : VV.update(fV, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function aG(VV, GV, FV) {
      let iV = null,
        lV = VV.changeByRange((GV => GV.empty && cG(VV.doc, GV.head) == FV ? {
          changes: {
            from: GV.head,
            to: GV.head + FV.length,
            insert: FV
          },
          range: kV.k.cursor(GV.head + FV.length)
        } : iV = {
          range: GV
        }));
      return iV ? null : VV.update(lV, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function BG(VV, GV, FV, iV) {
      let fV = iV.stringPrefixes || jG.stringPrefixes,
        KV = null,
        yV = VV.changeByRange((iV => {
          if (!iV.empty) return {
            changes: [{
              insert: GV,
              from: iV.from
            }, {
              insert: GV,
              from: iV.to
            }],
            effects: RG.of(iV.to + GV.length),
            range: kV.k.range(iV.anchor + GV.length, iV.head + GV.length)
          };
          let yV, IV = iV.head,
            dV = cG(VV.doc, IV);
          if (dV == GV) {
            if (mG(VV, IV)) return {
              changes: {
                insert: GV + GV,
                from: IV
              },
              effects: RG.of(IV + GV.length),
              range: kV.k.cursor(IV + GV.length)
            };
            if (TG(VV, IV)) {
              let iV = FV && VV.sliceDoc(IV, IV + 3 * GV.length) == GV + GV + GV ? GV + GV + GV : GV;
              return {
                changes: {
                  from: IV,
                  to: IV + iV.length,
                  insert: iV
                },
                range: kV.k.cursor(IV + iV.length)
              }
            }
          } else {
            if (FV && VV.sliceDoc(IV - 2 * GV.length, IV) == GV + GV && (yV = DG(VV, IV - 2 * GV.length, fV)) > -1 && mG(VV, yV)) return {
              changes: {
                insert: GV + GV + GV + GV,
                from: IV
              },
              effects: RG.of(IV + GV.length),
              range: kV.k.cursor(IV + GV.length)
            };
            if (VV.charCategorizer(IV)(dV) != kV.h.Word && DG(VV, IV, fV) > -1 && ! function(VV, GV, FV, kV) {
                let iV = (0, lV.ib)(VV).resolveInner(GV, -1),
                  fV = kV.reduce(((VV, GV) => Math.max(VV, GV.length)), 0);
                for (let lV = 0; lV < 5; lV++) {
                  let lV = VV.sliceDoc(iV.from, Math.min(iV.to, iV.from + FV.length + fV)),
                    KV = lV.indexOf(FV);
                  if (!KV || KV > -1 && kV.indexOf(lV.slice(0, KV)) > -1) {
                    let GV = iV.firstChild;
                    for (; GV && GV.from == iV.from && GV.to - GV.from > FV.length + KV;) {
                      if (VV.sliceDoc(GV.to - FV.length, GV.to) == FV) return !1;
                      GV = GV.firstChild
                    }
                    return !0
                  }
                  let yV = iV.to == GV && iV.parent;
                  if (!yV) break;
                  iV = yV
                }
                return !1
              }(VV, IV, GV, fV)) return {
              changes: {
                insert: GV + GV,
                from: IV
              },
              effects: RG.of(IV + GV.length),
              range: kV.k.cursor(IV + GV.length)
            }
          }
          return {
            range: KV = iV
          }
        }));
      return KV ? null : VV.update(yV, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function mG(VV, GV) {
      let FV = (0, lV.ib)(VV).resolveInner(GV + 1);
      return FV.parent && FV.from == GV
    }

    function DG(VV, GV, FV) {
      let iV = VV.charCategorizer(GV);
      if (iV(VV.sliceDoc(GV - 1, GV)) != kV.h.Word) return GV;
      for (let lV of FV) {
        let FV = GV - lV.length;
        if (VV.sliceDoc(FV, GV) == lV && iV(VV.sliceDoc(FV - 1, FV)) != kV.h.Word) return FV
      }
      return -1
    }

    function CG() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [NV, WV, OV.of(VV), xV, JG, zV]
    }
    const UG = [{
        key: "Ctrl-Space",
        run: HV
      }, {
        mac: "Alt-`",
        run: HV
      }, {
        mac: "Alt-i",
        run: HV
      }, {
        key: "Escape",
        run: VV => {
          let GV = VV.state.field(WV, !1);
          return !(!GV || !GV.active.some((VV => 0 != VV.state))) && (VV.dispatch({
            effects: YV.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: PV(!0)
      }, {
        key: "ArrowUp",
        run: PV(!1)
      }, {
        key: "PageDown",
        run: PV(!0, "page")
      }, {
        key: "PageUp",
        run: PV(!1, "page")
      }, {
        key: "Enter",
        run: VV => {
          let GV = VV.state.field(WV, !1);
          return !(VV.state.readOnly || !GV || !GV.open || GV.open.selected < 0 || GV.open.disabled || Date.now() - GV.open.timestamp < VV.state.facet(OV).interactionDelay) && vV(VV, GV.open.options[GV.open.selected])
        }
      }],
      JG = kV.u.highest(iV.bb.computeN([OV], (VV => VV.facet(OV).defaultKeymap ? [UG] : [])))
  },
  54599: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => IV,
      f: () => MV,
      j: () => dV,
      k: () => XV
    });
    var kV = FV(54460);
    class iV {
      constructor(VV, GV, FV, kV) {
        this.origin = VV, this.changes = GV, this.effects = FV, this.clientID = kV
      }
    }
    class lV {
      constructor(VV, GV) {
        this.version = VV, this.unconfirmed = GV
      }
    }
    const fV = kV.p.define({
        combine(VV) {
          let GV = (0, kV.U)(VV, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: VV => VV
          });
          return null == GV.clientID && (GV.clientID = VV.length && VV[0].generatedID || ""), GV
        }
      }),
      KV = kV.b.define(),
      yV = kV.F.define({
        create: VV => new lV(VV.facet(fV).startVersion, []),
        update(VV, GV) {
          let FV = GV.annotation(KV);
          if (FV) return FV;
          let {
            sharedEffects: kV,
            clientID: yV
          } = GV.startState.facet(fV), IV = kV(GV);
          return IV.length || !GV.changes.empty ? new lV(VV.version, VV.unconfirmed.concat(new iV(GV, GV.changes, IV, yV))) : VV
        }
      });

    function IV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [yV, fV.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, VV))]
    }

    function dV(VV, GV) {
      let {
        version: FV,
        unconfirmed: IV
      } = VV.field(yV), {
        clientID: dV
      } = VV.facet(fV);
      FV += GV.length;
      let XV = [],
        MV = null,
        LV = 0;
      for (let iV of GV) {
        let VV = LV < IV.length ? IV[LV] : null;
        VV && VV.clientID == iV.clientID ? (MV && (MV = MV.map(VV.changes, !0)), XV = kV.C.mapEffects(XV, iV.changes), LV++) : (XV = kV.C.mapEffects(XV, iV.changes), iV.effects && (XV = XV.concat(iV.effects)), MV = MV ? MV.compose(iV.changes) : iV.changes)
      }
      if (LV && (IV = IV.slice(LV)), IV.length && (MV && (IV = IV.map((VV => {
          let GV = VV.changes.map(MV);
          return MV = MV.map(VV.changes, !0), new iV(VV.origin, GV, kV.C.mapEffects(VV.effects, MV), dV)
        }))), XV.length)) {
        let VV = IV.reduce(((VV, GV) => VV.compose(GV.changes)), kV.ChangeSet.empty(IV[0].changes.length));
        XV = kV.C.mapEffects(XV, VV)
      }
      return MV ? VV.update({
        changes: MV,
        effects: XV,
        annotations: [kV.N.addToHistory.of(!1), kV.N.remote.of(!0), KV.of(new lV(FV, IV))],
        filter: !1
      }) : VV.update({
        annotations: [KV.of(new lV(FV, IV))]
      })
    }

    function XV(VV) {
      return VV.field(yV).unconfirmed
    }

    function MV(VV) {
      return VV.field(yV).version
    }
  },
  54494: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => RG
    });
    var kV = FV(54484);
    class iV {
      constructor(VV, GV, FV, kV, iV, lV, fV, KV, yV) {
        let IV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          dV = arguments.length > 10 ? arguments[10] : void 0;
        this.p = VV, this.stack = GV, this.state = FV, this.reducePos = kV, this.pos = iV, this.score = lV, this.buffer = fV, this.bufferBase = KV, this.curContext = yV, this.lookAhead = IV, this.parent = dV
      }
      toString() {
        return `[${this.stack.filter(((VV,GV)=>GV%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kV = VV.parser.context;
        return new iV(VV, [], GV, FV, FV, 0, [], 0, kV ? new lV(kV, kV.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(VV, GV) {
        this.stack.push(this.state, GV, this.bufferBase + this.buffer.length), this.state = VV
      }
      reduce(VV) {
        var GV;
        let FV = VV >> 19,
          kV = 65535 & VV,
          {
            parser: iV
          } = this.p,
          lV = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          fV = iV.dynamicPrecedence(kV);
        if (fV && (this.score += fV), 0 == FV) return this.pushState(iV.getGoto(this.state, kV, !0), this.reducePos), kV < iV.minRepeatTerm && this.storeNode(kV, this.reducePos, this.reducePos, lV ? 8 : 4, !0), void this.reduceContext(kV, this.reducePos);
        let KV = this.stack.length - 3 * (FV - 1) - (262144 & VV ? 6 : 0),
          yV = KV ? this.stack[KV - 2] : this.p.ranges[0].from,
          IV = this.reducePos - yV;
        IV >= 2e3 && !(null === (GV = this.p.parser.nodeSet.types[kV]) || void 0 === GV ? void 0 : GV.isAnonymous) && (yV == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = IV) : this.p.lastBigReductionSize < IV && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = yV, this.p.lastBigReductionSize = IV));
        let dV = KV ? this.stack[KV - 1] : 0,
          XV = this.bufferBase + this.buffer.length - dV;
        if (kV < iV.minRepeatTerm || 131072 & VV) {
          let VV = iV.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(kV, yV, VV, XV + 4, !0)
        }
        if (262144 & VV) this.state = this.stack[KV];
        else {
          let VV = this.stack[KV - 3];
          this.state = iV.getGoto(VV, kV, !0)
        }
        for (; this.stack.length > KV;) this.stack.pop();
        this.reduceContext(kV, yV)
      }
      storeNode(VV, GV, FV) {
        let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          iV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == VV && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let VV = this,
            kV = this.buffer.length;
          if (0 == kV && VV.parent && (kV = VV.bufferBase - VV.parent.bufferBase, VV = VV.parent), kV > 0 && 0 == VV.buffer[kV - 4] && VV.buffer[kV - 1] > -1) {
            if (GV == FV) return;
            if (VV.buffer[kV - 2] >= GV) return void(VV.buffer[kV - 2] = FV)
          }
        }
        if (iV && this.pos != FV) {
          let iV = this.buffer.length;
          if (iV > 0 && (0 != this.buffer[iV - 4] || this.buffer[iV - 1] < 0)) {
            let VV = !1;
            for (let GV = iV; GV > 0 && this.buffer[GV - 2] > FV; GV -= 4)
              if (this.buffer[GV - 1] >= 0) {
                VV = !0;
                break
              } if (VV)
              for (; iV > 0 && this.buffer[iV - 2] > FV;) this.buffer[iV] = this.buffer[iV - 4], this.buffer[iV + 1] = this.buffer[iV - 3], this.buffer[iV + 2] = this.buffer[iV - 2], this.buffer[iV + 3] = this.buffer[iV - 1], iV -= 4, kV > 4 && (kV -= 4)
          }
          this.buffer[iV] = VV, this.buffer[iV + 1] = GV, this.buffer[iV + 2] = FV, this.buffer[iV + 3] = kV
        } else this.buffer.push(VV, GV, FV, kV)
      }
      shift(VV, GV, FV, kV) {
        if (131072 & VV) this.pushState(65535 & VV, this.pos);
        else if (0 == (262144 & VV)) {
          let iV = VV,
            {
              parser: lV
            } = this.p;
          this.pos = kV;
          let fV = lV.stateFlag(iV, 1);
          !fV && (kV > FV || GV <= lV.maxNode) && (this.reducePos = kV), this.pushState(iV, fV ? FV : Math.min(FV, this.reducePos)), this.shiftContext(GV, FV), GV <= lV.maxNode && this.buffer.push(GV, FV, kV, 4)
        } else this.pos = kV, this.shiftContext(GV, FV), GV <= this.p.parser.maxNode && this.buffer.push(GV, FV, kV, 4)
      }
      apply(VV, GV, FV, kV) {
        65536 & VV ? this.reduce(VV) : this.shift(VV, GV, FV, kV)
      }
      useNode(VV, GV) {
        let FV = this.p.reused.length - 1;
        (FV < 0 || this.p.reused[FV] != VV) && (this.p.reused.push(VV), FV++);
        let kV = this.pos;
        this.reducePos = this.pos = kV + VV.length, this.pushState(GV, kV), this.buffer.push(FV, kV, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, VV, this, this.p.stream.reset(this.pos - VV.length)))
      }
      split() {
        let VV = this,
          GV = VV.buffer.length;
        for (; GV > 0 && VV.buffer[GV - 2] > VV.reducePos;) GV -= 4;
        let FV = VV.buffer.slice(GV),
          kV = VV.bufferBase + GV;
        for (; VV && kV == VV.bufferBase;) VV = VV.parent;
        return new iV(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, FV, kV, this.curContext, this.lookAhead, VV)
      }
      recoverByDelete(VV, GV) {
        let FV = VV <= this.p.parser.maxNode;
        FV && this.storeNode(VV, this.pos, GV, 4), this.storeNode(0, this.pos, GV, FV ? 8 : 4), this.pos = this.reducePos = GV, this.score -= 190
      }
      canShift(VV) {
        for (let GV = new fV(this);;) {
          let FV = this.p.parser.stateSlot(GV.state, 4) || this.p.parser.hasAction(GV.state, VV);
          if (0 == FV) return !1;
          if (0 == (65536 & FV)) return !0;
          GV.reduce(FV)
        }
      }
      recoverByInsert(VV) {
        if (this.stack.length >= 300) return [];
        let GV = this.p.parser.nextStates(this.state);
        if (GV.length > 8 || this.stack.length >= 120) {
          let FV = [];
          for (let kV, iV = 0; iV < GV.length; iV += 2)(kV = GV[iV + 1]) != this.state && this.p.parser.hasAction(kV, VV) && FV.push(GV[iV], kV);
          if (this.stack.length < 120)
            for (let VV = 0; FV.length < 8 && VV < GV.length; VV += 2) {
              let kV = GV[VV + 1];
              FV.some(((VV, GV) => 1 & GV && VV == kV)) || FV.push(GV[VV], kV)
            }
          GV = FV
        }
        let FV = [];
        for (let kV = 0; kV < GV.length && FV.length < 4; kV += 2) {
          let VV = GV[kV + 1];
          if (VV == this.state) continue;
          let iV = this.split();
          iV.pushState(VV, this.pos), iV.storeNode(0, iV.pos, iV.pos, 4, !0), iV.shiftContext(GV[kV], this.pos), iV.reducePos = this.pos, iV.score -= 200, FV.push(iV)
        }
        return FV
      }
      forceReduce() {
        let {
          parser: VV
        } = this.p, GV = VV.stateSlot(this.state, 5);
        if (0 == (65536 & GV)) return !1;
        if (!VV.validAction(this.state, GV)) {
          let FV = GV >> 19,
            kV = 65535 & GV,
            iV = this.stack.length - 3 * FV;
          if (iV < 0 || VV.getGoto(this.stack[iV], kV, !1) < 0) {
            let VV = this.findForcedReduction();
            if (null == VV) return !1;
            GV = VV
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(GV), !0
      }
      findForcedReduction() {
        let {
          parser: VV
        } = this.p, GV = [], FV = (kV, iV) => {
          if (!GV.includes(kV)) return GV.push(kV), VV.allActions(kV, (GV => {
            if (393216 & GV);
            else if (65536 & GV) {
              let FV = (GV >> 19) - iV;
              if (FV > 1) {
                let kV = 65535 & GV,
                  iV = this.stack.length - 3 * FV;
                if (iV >= 0 && VV.getGoto(this.stack[iV], kV, !1) >= 0) return FV << 19 | 65536 | kV
              }
            } else {
              let VV = FV(GV, iV + 1);
              if (null != VV) return VV
            }
          }))
        };
        return FV(this.state, 0)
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
          parser: VV
        } = this.p;
        return 65535 == VV.data[VV.stateSlot(this.state, 1)] && !VV.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(VV) {
        if (this.state != VV.state || this.stack.length != VV.stack.length) return !1;
        for (let GV = 0; GV < this.stack.length; GV += 3)
          if (this.stack[GV] != VV.stack[GV]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(VV) {
        return this.p.parser.dialect.flags[VV]
      }
      shiftContext(VV, GV) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, VV, this, this.p.stream.reset(GV)))
      }
      reduceContext(VV, GV) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, VV, this, this.p.stream.reset(GV)))
      }
      emitContext() {
        let VV = this.buffer.length - 1;
        (VV < 0 || -3 != this.buffer[VV]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let VV = this.buffer.length - 1;
        (VV < 0 || -4 != this.buffer[VV]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(VV) {
        if (VV != this.curContext.context) {
          let GV = new lV(this.curContext.tracker, VV);
          GV.hash != this.curContext.hash && this.emitContext(), this.curContext = GV
        }
      }
      setLookAhead(VV) {
        return !(VV <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = VV, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class lV {
      constructor(VV, GV) {
        this.tracker = VV, this.context = GV, this.hash = VV.strict ? VV.hash(GV) : 0
      }
    }
    class fV {
      constructor(VV) {
        this.start = VV, this.state = VV.state, this.stack = VV.stack, this.base = this.stack.length
      }
      reduce(VV) {
        let GV = 65535 & VV,
          FV = VV >> 19;
        0 == FV ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (FV - 1);
        let kV = this.start.p.parser.getGoto(this.stack[this.base - 3], GV, !0);
        this.state = kV
      }
    }
    class KV {
      constructor(VV, GV, FV) {
        this.stack = VV, this.pos = GV, this.index = FV, this.buffer = VV.buffer, 0 == this.index && this.maybeNext()
      }
      static create(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV.bufferBase + VV.buffer.length;
        return new KV(VV, GV, GV - VV.bufferBase)
      }
      maybeNext() {
        let VV = this.stack.parent;
        null != VV && (this.index = this.stack.bufferBase - VV.bufferBase, this.stack = VV, this.buffer = VV.buffer)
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
        return new KV(this.stack, this.pos, this.index)
      }
    }

    function yV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof VV) return VV;
      let FV = null;
      for (let kV = 0, iV = 0; kV < VV.length;) {
        let lV = 0;
        for (;;) {
          let GV = VV.charCodeAt(kV++),
            FV = !1;
          if (126 == GV) {
            lV = 65535;
            break
          }
          GV >= 92 && GV--, GV >= 34 && GV--;
          let iV = GV - 32;
          if (iV >= 46 && (iV -= 46, FV = !0), lV += iV, FV) break;
          lV *= 46
        }
        FV ? FV[iV++] = lV : FV = new GV(lV)
      }
      return FV
    }
    class IV {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const dV = new IV;
    class XV {
      constructor(VV, GV) {
        this.input = VV, this.ranges = GV, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = dV, this.rangeIndex = 0, this.pos = this.chunkPos = GV[0].from, this.range = GV[0], this.end = GV[GV.length - 1].to, this.readNext()
      }
      resolveOffset(VV, GV) {
        let FV = this.range,
          kV = this.rangeIndex,
          iV = this.pos + VV;
        for (; iV < FV.from;) {
          if (!kV) return null;
          let VV = this.ranges[--kV];
          iV -= FV.from - VV.to, FV = VV
        }
        for (; GV < 0 ? iV > FV.to : iV >= FV.to;) {
          if (kV == this.ranges.length - 1) return null;
          let VV = this.ranges[++kV];
          iV += VV.from - FV.to, FV = VV
        }
        return iV
      }
      clipPos(VV) {
        if (VV >= this.range.from && VV < this.range.to) return VV;
        for (let GV of this.ranges)
          if (GV.to > VV) return Math.max(VV, GV.from);
        return this.end
      }
      peek(VV) {
        let GV, FV, kV = this.chunkOff + VV;
        if (kV >= 0 && kV < this.chunk.length) GV = this.pos + VV, FV = this.chunk.charCodeAt(kV);
        else {
          let kV = this.resolveOffset(VV, 1);
          if (null == kV) return -1;
          if (GV = kV, GV >= this.chunk2Pos && GV < this.chunk2Pos + this.chunk2.length) FV = this.chunk2.charCodeAt(GV - this.chunk2Pos);
          else {
            let VV = this.rangeIndex,
              kV = this.range;
            for (; kV.to <= GV;) kV = this.ranges[++VV];
            this.chunk2 = this.input.chunk(this.chunk2Pos = GV), GV + this.chunk2.length > kV.to && (this.chunk2 = this.chunk2.slice(0, kV.to - GV)), FV = this.chunk2.charCodeAt(0)
          }
        }
        return GV >= this.token.lookAhead && (this.token.lookAhead = GV + 1), FV
      }
      acceptToken(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FV = GV ? this.resolveOffset(GV, -1) : this.pos;
        if (null == FV || FV < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = VV, this.token.end = FV
      }
      acceptTokenTo(VV, GV) {
        this.token.value = VV, this.token.end = GV
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: VV,
            chunkPos: GV
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = VV, this.chunk2Pos = GV, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let VV = this.input.chunk(this.pos),
            GV = this.pos + VV.length;
          this.chunk = GV > this.range.to ? VV.slice(0, this.range.to - this.pos) : VV, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += VV; this.pos + VV >= this.range.to;) {
          if (this.rangeIndex == this.ranges.length - 1) return this.setDone();
          VV -= this.range.to - this.pos, this.range = this.ranges[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += VV, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.ranges[this.rangeIndex = this.ranges.length - 1], this.chunk = "", this.next = -1
      }
      reset(VV, GV) {
        if (GV ? (this.token = GV, GV.start = VV, GV.lookAhead = VV + 1, GV.value = GV.extended = -1) : this.token = dV, this.pos != VV) {
          if (this.pos = VV, VV == this.end) return this.setDone(), this;
          for (; VV < this.range.from;) this.range = this.ranges[--this.rangeIndex];
          for (; VV >= this.range.to;) this.range = this.ranges[++this.rangeIndex];
          VV >= this.chunkPos && VV < this.chunkPos + this.chunk.length ? this.chunkOff = VV - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(VV, GV) {
        if (VV >= this.chunkPos && GV <= this.chunkPos + this.chunk.length) return this.chunk.slice(VV - this.chunkPos, GV - this.chunkPos);
        if (VV >= this.chunk2Pos && GV <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(VV - this.chunk2Pos, GV - this.chunk2Pos);
        if (VV >= this.range.from && GV <= this.range.to) return this.input.read(VV, GV);
        let FV = "";
        for (let kV of this.ranges) {
          if (kV.from >= GV) break;
          kV.to > VV && (FV += this.input.read(Math.max(kV.from, VV), Math.min(kV.to, GV)))
        }
        return FV
      }
    }
    class MV {
      constructor(VV, GV) {
        this.data = VV, this.id = GV
      }
      token(VV, GV) {
        let {
          parser: FV
        } = GV.p;
        RV(this.data, VV, GV, this.id, FV.data, FV.tokenPrecTable)
      }
    }
    MV.prototype.contextual = MV.prototype.fallback = MV.prototype.extend = !1;
    class LV {
      constructor(VV, GV, FV) {
        this.precTable = GV, this.elseToken = FV, this.data = "string" == typeof VV ? yV(VV) : VV
      }
      token(VV, GV) {
        let FV = VV.pos,
          kV = 0;
        for (;;) {
          let FV = VV.next < 0,
            iV = VV.resolveOffset(1, 1);
          if (RV(this.data, VV, GV, 0, this.data, this.precTable), VV.token.value > -1) break;
          if (null == this.elseToken) return;
          if (FV || kV++, null == iV) break;
          VV.reset(iV, VV.token)
        }
        kV && (VV.reset(FV, VV.token), VV.acceptToken(this.elseToken, kV))
      }
    }
    LV.prototype.contextual = MV.prototype.fallback = MV.prototype.extend = !1;
    class jV {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = VV, this.contextual = !!GV.contextual, this.fallback = !!GV.fallback, this.extend = !!GV.extend
      }
    }

    function RV(VV, GV, FV, kV, iV, lV) {
      let fV = 0,
        KV = 1 << kV,
        {
          dialect: yV
        } = FV.p.parser;
      VV: for (; 0 != (KV & VV[fV]);) {
        let FV = VV[fV + 1];
        for (let XV = fV + 3; XV < FV; XV += 2)
          if ((VV[XV + 1] & KV) > 0) {
            let FV = VV[XV];
            if (yV.allows(FV) && (-1 == GV.token.value || GV.token.value == FV || gV(FV, GV.token.value, iV, lV))) {
              GV.acceptToken(FV);
              break
            }
          } let kV = GV.next,
          IV = 0,
          dV = VV[fV + 2];
        if (!(GV.next < 0 && dV > IV && 65535 == VV[FV + 3 * dV - 3])) {
          for (; IV < dV;) {
            let iV = IV + dV >> 1,
              lV = FV + iV + (iV << 1),
              KV = VV[lV],
              yV = VV[lV + 1] || 65536;
            if (kV < KV) dV = iV;
            else {
              if (!(kV >= yV)) {
                fV = VV[lV + 2], GV.advance();
                continue VV
              }
              IV = iV + 1
            }
          }
          break
        }
        fV = VV[FV + 3 * dV - 1]
      }
    }

    function eV(VV, GV, FV) {
      for (let kV, iV = GV; 65535 != (kV = VV[iV]); iV++)
        if (kV == FV) return iV - GV;
      return -1
    }

    function gV(VV, GV, FV, kV) {
      let iV = eV(FV, kV, GV);
      return iV < 0 || eV(FV, kV, VV) < iV
    }
    const YV = "undefined" != typeof process && {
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
    let wV = null;

    function oV(VV, GV, FV) {
      let iV = VV.cursor(kV.g.IncludeAnonymous);
      for (iV.moveTo(GV);;)
        if (!(FV < 0 ? iV.childBefore(GV) : iV.childAfter(GV)))
          for (;;) {
            if ((FV < 0 ? iV.to < GV : iV.from > GV) && !iV.type.isError) return FV < 0 ? Math.max(0, Math.min(iV.to - 1, GV - 25)) : Math.min(VV.length, Math.max(iV.from + 1, GV + 25));
            if (FV < 0 ? iV.prevSibling() : iV.nextSibling()) break;
            if (!iV.parent()) return FV < 0 ? 0 : VV.length
          }
    }
    class OV {
      constructor(VV, GV) {
        this.fragments = VV, this.nodeSet = GV, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let VV = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (VV) {
          for (this.safeFrom = VV.openStart ? oV(VV.tree, VV.from + VV.offset, 1) - VV.offset : VV.from, this.safeTo = VV.openEnd ? oV(VV.tree, VV.to + VV.offset, -1) - VV.offset : VV.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(VV.tree), this.start.push(-VV.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(VV) {
        if (VV < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= VV;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let GV = this.trees.length - 1;
          if (GV < 0) return this.nextFragment(), null;
          let FV = this.trees[GV],
            iV = this.index[GV];
          if (iV == FV.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let lV = FV.children[iV],
            fV = this.start[GV] + FV.positions[iV];
          if (fV > VV) return this.nextStart = fV, null;
          if (lV instanceof kV.x) {
            if (fV == VV) {
              if (fV < this.safeFrom) return null;
              let VV = fV + lV.length;
              if (VV <= this.safeTo) {
                let GV = lV.prop(kV.k.lookAhead);
                if (!GV || VV + GV < this.fragment.to) return lV
              }
            }
            this.index[GV]++, fV + lV.length >= Math.max(this.safeFrom, VV) && (this.trees.push(lV), this.start.push(fV), this.index.push(0))
          } else this.index[GV]++, this.nextStart = fV + lV.length
        }
      }
    }
    class tV {
      constructor(VV, GV) {
        this.stream = GV, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = VV.tokenizers.map((VV => new IV))
      }
      getActions(VV) {
        let GV = 0,
          FV = null,
          {
            parser: kV
          } = VV.p,
          {
            tokenizers: iV
          } = kV,
          lV = kV.stateSlot(VV.state, 3),
          fV = VV.curContext ? VV.curContext.hash : 0,
          KV = 0;
        for (let yV = 0; yV < iV.length; yV++) {
          if (0 == (1 << yV & lV)) continue;
          let kV = iV[yV],
            IV = this.tokens[yV];
          if ((!FV || kV.fallback) && ((kV.contextual || IV.start != VV.pos || IV.mask != lV || IV.context != fV) && (this.updateCachedToken(IV, kV, VV), IV.mask = lV, IV.context = fV), IV.lookAhead > IV.end + 25 && (KV = Math.max(IV.lookAhead, KV)), 0 != IV.value)) {
            let iV = GV;
            if (IV.extended > -1 && (GV = this.addActions(VV, IV.extended, IV.end, GV)), GV = this.addActions(VV, IV.value, IV.end, GV), !kV.extend && (FV = IV, GV > iV)) break
          }
        }
        for (; this.actions.length > GV;) this.actions.pop();
        return KV && VV.setLookAhead(KV), FV || VV.pos != this.stream.end || (FV = new IV, FV.value = VV.p.parser.eofTerm, FV.start = FV.end = VV.pos, GV = this.addActions(VV, FV.value, FV.end, GV)), this.mainToken = FV, this.actions
      }
      getMainToken(VV) {
        if (this.mainToken) return this.mainToken;
        let GV = new IV,
          {
            pos: FV,
            p: kV
          } = VV;
        return GV.start = FV, GV.end = Math.min(FV + 1, kV.stream.end), GV.value = FV == kV.stream.end ? kV.parser.eofTerm : 0, GV
      }
      updateCachedToken(VV, GV, FV) {
        let kV = this.stream.clipPos(FV.pos);
        if (GV.token(this.stream.reset(kV, VV), FV), VV.value > -1) {
          let {
            parser: GV
          } = FV.p;
          for (let kV = 0; kV < GV.specialized.length; kV++)
            if (GV.specialized[kV] == VV.value) {
              let iV = GV.specializers[kV](this.stream.read(VV.start, VV.end), FV);
              if (iV >= 0 && FV.p.parser.dialect.allows(iV >> 1)) {
                0 == (1 & iV) ? VV.value = iV >> 1 : VV.extended = iV >> 1;
                break
              }
            }
        } else VV.value = 0, VV.end = this.stream.clipPos(kV + 1)
      }
      putAction(VV, GV, FV, kV) {
        for (let iV = 0; iV < kV; iV += 3)
          if (this.actions[iV] == VV) return kV;
        return this.actions[kV++] = VV, this.actions[kV++] = GV, this.actions[kV++] = FV, kV
      }
      addActions(VV, GV, FV, kV) {
        let {
          state: iV
        } = VV, {
          parser: lV
        } = VV.p, {
          data: fV
        } = lV;
        for (let KV = 0; KV < 2; KV++)
          for (let VV = lV.stateSlot(iV, KV ? 2 : 1);; VV += 3) {
            if (65535 == fV[VV]) {
              if (1 != fV[VV + 1]) {
                0 == kV && 2 == fV[VV + 1] && (kV = this.putAction(aV(fV, VV + 2), GV, FV, kV));
                break
              }
              VV = aV(fV, VV + 2)
            }
            fV[VV] == GV && (kV = this.putAction(aV(fV, VV + 1), GV, FV, kV))
          }
        return kV
      }
    }
    class qV {
      constructor(VV, GV, FV, kV) {
        this.parser = VV, this.input = GV, this.ranges = kV, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new XV(GV, kV), this.tokens = new tV(VV, this.stream), this.topTerm = VV.top[1];
        let {
          from: lV
        } = kV[0];
        this.stacks = [iV.start(this, VV.top[0], lV)], this.fragments = FV.length && this.stream.end - lV > 4 * VV.bufferLength ? new OV(FV, VV.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let VV, GV, FV = this.stacks,
          kV = this.minStackPos,
          iV = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == FV.length) {
          let [VV] = FV;
          for (; VV.forceReduce() && VV.stack.length && VV.stack[VV.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let lV = 0; lV < FV.length; lV++) {
          let fV = FV[lV];
          for (;;) {
            if (this.tokens.mainToken = null, fV.pos > kV) iV.push(fV);
            else {
              if (this.advanceStack(fV, iV, FV)) continue;
              {
                VV || (VV = [], GV = []), VV.push(fV);
                let FV = this.tokens.getMainToken(fV);
                GV.push(FV.value, FV.end)
              }
            }
            break
          }
        }
        if (!iV.length) {
          let GV = VV && function(VV) {
            let GV = null;
            for (let FV of VV) {
              let VV = FV.p.stoppedAt;
              (FV.pos == FV.p.stream.end || null != VV && FV.pos > VV) && FV.p.parser.stateFlag(FV.state, 2) && (!GV || GV.score < FV.score) && (GV = FV)
            }
            return GV
          }(VV);
          if (GV) return YV && console.log("Finish with " + this.stackID(GV)), this.stackToTree(GV);
          if (this.parser.strict) throw YV && VV && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + kV);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && VV) {
          let FV = null != this.stoppedAt && VV[0].pos > this.stoppedAt ? VV[0] : this.runRecovery(VV, GV, iV);
          if (FV) return YV && console.log("Force-finish " + this.stackID(FV)), this.stackToTree(FV.forceAll())
        }
        if (this.recovering) {
          let VV = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (iV.length > VV)
            for (iV.sort(((VV, GV) => GV.score - VV.score)); iV.length > VV;) iV.pop();
          iV.some((VV => VV.reducePos > kV)) && this.recovering--
        } else if (iV.length > 1) {
          VV: for (let VV = 0; VV < iV.length - 1; VV++) {
            let GV = iV[VV];
            for (let FV = VV + 1; FV < iV.length; FV++) {
              let kV = iV[FV];
              if (GV.sameState(kV) || GV.buffer.length > 500 && kV.buffer.length > 500) {
                if (!((GV.score - kV.score || GV.buffer.length - kV.buffer.length) > 0)) {
                  iV.splice(VV--, 1);
                  continue VV
                }
                iV.splice(FV--, 1)
              }
            }
          }
          iV.length > 12 && (iV.sort(((VV, GV) => GV.score - VV.score)), iV.splice(12, iV.length - 12))
        }
        this.minStackPos = iV[0].pos;
        for (let lV = 1; lV < iV.length; lV++) iV[lV].pos < this.minStackPos && (this.minStackPos = iV[lV].pos);
        return null
      }
      stopAt(VV) {
        if (null != this.stoppedAt && this.stoppedAt < VV) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = VV
      }
      advanceStack(VV, GV, FV) {
        let iV = VV.pos,
          {
            parser: lV
          } = this,
          fV = YV ? this.stackID(VV) + " -> " : "";
        if (null != this.stoppedAt && iV > this.stoppedAt) return VV.forceReduce() ? VV : null;
        if (this.fragments) {
          let GV = VV.curContext && VV.curContext.tracker.strict,
            FV = GV ? VV.curContext.hash : 0;
          for (let KV = this.fragments.nodeAt(iV); KV;) {
            let iV = this.parser.nodeSet.types[KV.type.id] == KV.type ? lV.getGoto(VV.state, KV.type.id) : -1;
            if (iV > -1 && KV.length && (!GV || (KV.prop(kV.k.contextHash) || 0) == FV)) return VV.useNode(KV, iV), YV && console.log(fV + this.stackID(VV) + ` (via reuse of ${lV.getName(KV.type.id)})`), !0;
            if (!(KV instanceof kV.x) || 0 == KV.children.length || KV.positions[0] > 0) break;
            let yV = KV.children[0];
            if (!(yV instanceof kV.x && 0 == KV.positions[0])) break;
            KV = yV
          }
        }
        let KV = lV.stateSlot(VV.state, 4);
        if (KV > 0) return VV.reduce(KV), YV && console.log(fV + this.stackID(VV) + ` (via always-reduce ${lV.getName(65535&KV)})`), !0;
        if (VV.stack.length >= 8400)
          for (; VV.stack.length > 6e3 && VV.forceReduce(););
        let yV = this.tokens.getActions(VV);
        for (let kV = 0; kV < yV.length;) {
          let KV = yV[kV++],
            IV = yV[kV++],
            dV = yV[kV++],
            XV = kV == yV.length || !FV,
            MV = XV ? VV : VV.split(),
            LV = this.tokens.mainToken;
          if (MV.apply(KV, IV, LV ? LV.start : MV.pos, dV), YV && console.log(fV + this.stackID(MV) + ` (via ${0==(65536&KV)?"shift":`reduce of ${lV.getName(65535&KV)}`} for ${lV.getName(IV)} @ ${iV}${MV==VV?"":", split"})`), XV) return !0;
          MV.pos > iV ? GV.push(MV) : FV.push(MV)
        }
        return !1
      }
      advanceFully(VV, GV) {
        let FV = VV.pos;
        for (;;) {
          if (!this.advanceStack(VV, null, null)) return !1;
          if (VV.pos > FV) return AV(VV, GV), !0
        }
      }
      runRecovery(VV, GV, FV) {
        let kV = null,
          iV = !1;
        for (let lV = 0; lV < VV.length; lV++) {
          let fV = VV[lV],
            KV = GV[lV << 1],
            yV = GV[1 + (lV << 1)],
            IV = YV ? this.stackID(fV) + " -> " : "";
          if (fV.deadEnd) {
            if (iV) continue;
            if (iV = !0, fV.restart(), YV && console.log(IV + this.stackID(fV) + " (restarted)"), this.advanceFully(fV, FV)) continue
          }
          let dV = fV.split(),
            XV = IV;
          for (let VV = 0; VV < 10 && dV.forceReduce(); VV++) {
            if (YV && console.log(XV + this.stackID(dV) + " (via force-reduce)"), this.advanceFully(dV, FV)) break;
            YV && (XV = this.stackID(dV) + " -> ")
          }
          for (let VV of fV.recoverByInsert(KV)) YV && console.log(IV + this.stackID(VV) + " (via recover-insert)"), this.advanceFully(VV, FV);
          this.stream.end > fV.pos ? (yV == fV.pos && (yV++, KV = 0), fV.recoverByDelete(KV, yV), YV && console.log(IV + this.stackID(fV) + ` (via recover-delete ${this.parser.getName(KV)})`), AV(fV, FV)) : (!kV || kV.score < dV.score) && (kV = dV)
        }
        return kV
      }
      stackToTree(VV) {
        return VV.close(), kV.x.build({
          buffer: KV.create(VV),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.ranges[0].from,
          length: VV.pos - this.ranges[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(VV) {
        let GV = (wV || (wV = new WeakMap)).get(VV);
        return GV || wV.set(VV, GV = String.fromCodePoint(this.nextStackID++)), GV + VV
      }
    }

    function AV(VV, GV) {
      for (let FV = 0; FV < GV.length; FV++) {
        let kV = GV[FV];
        if (kV.pos == VV.pos && kV.sameState(VV)) return void(GV[FV].score < VV.score && (GV[FV] = VV))
      }
      GV.push(VV)
    }
    class TV {
      constructor(VV, GV, FV) {
        this.source = VV, this.flags = GV, this.disabled = FV
      }
      allows(VV) {
        return !this.disabled || 0 == this.disabled[VV]
      }
    }
    const cV = VV => VV;
    class pV extends kV.r {
      constructor(VV) {
        if (super(), this.wrappers = [], 14 != VV.version) throw new RangeError(`Parser version (${VV.version}) doesn't match runtime version (14)`);
        let GV = VV.nodeNames.split(" ");
        this.minRepeatTerm = GV.length;
        for (let kV = 0; kV < VV.repeatNodeCount; kV++) GV.push("");
        let FV = Object.keys(VV.topRules).map((GV => VV.topRules[GV][1])),
          iV = [];
        for (let kV = 0; kV < GV.length; kV++) iV.push([]);

        function lV(VV, GV, FV) {
          iV[VV].push([GV, GV.deserialize(String(FV))])
        }
        if (VV.nodeProps)
          for (let KV of VV.nodeProps) {
            let VV = KV[0];
            "string" == typeof VV && (VV = kV.k[VV]);
            for (let GV = 1; GV < KV.length;) {
              let FV = KV[GV++];
              if (FV >= 0) lV(FV, VV, KV[GV++]);
              else {
                let kV = KV[GV + -FV];
                for (let iV = -FV; iV > 0; iV--) lV(KV[GV++], VV, kV);
                GV++
              }
            }
          }
        this.nodeSet = new kV.n(GV.map(((GV, lV) => kV.p.define({
          name: lV >= this.minRepeatTerm ? void 0 : GV,
          id: lV,
          props: iV[lV],
          top: FV.indexOf(lV) > -1,
          error: 0 == lV,
          skipped: VV.skippedNodes && VV.skippedNodes.indexOf(lV) > -1
        })))), VV.propSources && (this.nodeSet = this.nodeSet.extend(...VV.propSources)), this.strict = !1, this.bufferLength = kV.e;
        let fV = yV(VV.tokenData);
        this.context = VV.context, this.specializerSpecs = VV.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let kV = 0; kV < this.specializerSpecs.length; kV++) this.specialized[kV] = this.specializerSpecs[kV].term;
        this.specializers = this.specializerSpecs.map(BV), this.states = yV(VV.states, Uint32Array), this.data = yV(VV.stateData), this.goto = yV(VV.goto), this.maxTerm = VV.maxTerm, this.tokenizers = VV.tokenizers.map((VV => "number" == typeof VV ? new MV(fV, VV) : VV)), this.topRules = VV.topRules, this.dialects = VV.dialects || {}, this.dynamicPrecedences = VV.dynamicPrecedences || null, this.tokenPrecTable = VV.tokenPrec, this.termNames = VV.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(VV, GV, FV) {
        let kV = new qV(this, VV, GV, FV);
        for (let iV of this.wrappers) kV = iV(kV, VV, GV, FV);
        return kV
      }
      getGoto(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          kV = this.goto;
        if (GV >= kV[0]) return -1;
        for (let iV = kV[GV + 1];;) {
          let GV = kV[iV++],
            lV = 1 & GV,
            fV = kV[iV++];
          if (lV && FV) return fV;
          for (let FV = iV + (GV >> 1); iV < FV; iV++)
            if (kV[iV] == VV) return fV;
          if (lV) return -1
        }
      }
      hasAction(VV, GV) {
        let FV = this.data;
        for (let kV = 0; kV < 2; kV++)
          for (let iV, lV = this.stateSlot(VV, kV ? 2 : 1);; lV += 3) {
            if (65535 == (iV = FV[lV])) {
              if (1 != FV[lV + 1]) {
                if (2 == FV[lV + 1]) return aV(FV, lV + 2);
                break
              }
              iV = FV[lV = aV(FV, lV + 2)]
            }
            if (iV == GV || 0 == iV) return aV(FV, lV + 1)
          }
        return 0
      }
      stateSlot(VV, GV) {
        return this.states[6 * VV + GV]
      }
      stateFlag(VV, GV) {
        return (this.stateSlot(VV, 0) & GV) > 0
      }
      validAction(VV, GV) {
        return !!this.allActions(VV, (VV => VV == GV || null))
      }
      allActions(VV, GV) {
        let FV = this.stateSlot(VV, 4),
          kV = FV ? GV(FV) : void 0;
        for (let iV = this.stateSlot(VV, 1); null == kV; iV += 3) {
          if (65535 == this.data[iV]) {
            if (1 != this.data[iV + 1]) break;
            iV = aV(this.data, iV + 2)
          }
          kV = GV(aV(this.data, iV + 1))
        }
        return kV
      }
      nextStates(VV) {
        let GV = [];
        for (let FV = this.stateSlot(VV, 1);; FV += 3) {
          if (65535 == this.data[FV]) {
            if (1 != this.data[FV + 1]) break;
            FV = aV(this.data, FV + 2)
          }
          if (0 == (1 & this.data[FV + 2])) {
            let VV = this.data[FV + 1];
            GV.some(((GV, FV) => 1 & FV && GV == VV)) || GV.push(this.data[FV], VV)
          }
        }
        return GV
      }
      configure(VV) {
        let GV = Object.assign(Object.create(pV.prototype), this);
        if (VV.props && (GV.nodeSet = this.nodeSet.extend(...VV.props)), VV.top) {
          let FV = this.topRules[VV.top];
          if (!FV) throw new RangeError(`Invalid top rule name ${VV.top}`);
          GV.top = FV
        }
        return VV.tokenizers && (GV.tokenizers = this.tokenizers.map((GV => {
          let FV = VV.tokenizers.find((VV => VV.from == GV));
          return FV ? FV.to : GV
        }))), VV.specializers && (GV.specializers = this.specializers.slice(), GV.specializerSpecs = this.specializerSpecs.map(((FV, kV) => {
          let iV = VV.specializers.find((VV => VV.from == FV.external));
          if (!iV) return FV;
          let lV = Object.assign(Object.assign({}, FV), {
            external: iV.to
          });
          return GV.specializers[kV] = BV(lV), lV
        }))), VV.contextTracker && (GV.context = VV.contextTracker), VV.dialect && (GV.dialect = this.parseDialect(VV.dialect)), null != VV.strict && (GV.strict = VV.strict), VV.wrap && (GV.wrappers = GV.wrappers.concat(VV.wrap)), null != VV.bufferLength && (GV.bufferLength = VV.bufferLength), GV
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(VV) {
        return this.termNames ? this.termNames[VV] : String(VV <= this.maxNode && this.nodeSet.types[VV].name || VV)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(VV) {
        let GV = this.dynamicPrecedences;
        return null == GV ? 0 : GV[VV] || 0
      }
      parseDialect(VV) {
        let GV = Object.keys(this.dialects),
          FV = GV.map((() => !1));
        if (VV)
          for (let iV of VV.split(" ")) {
            let VV = GV.indexOf(iV);
            VV >= 0 && (FV[VV] = !0)
          }
        let kV = null;
        for (let iV = 0; iV < GV.length; iV++)
          if (!FV[iV])
            for (let VV, FV = this.dialects[GV[iV]]; 65535 != (VV = this.data[FV++]);)(kV || (kV = new Uint8Array(this.maxTerm + 1)))[VV] = 1;
        return new TV(VV, FV, kV)
      }
      static deserialize(VV) {
        return new pV(VV)
      }
    }

    function aV(VV, GV) {
      return VV[GV] | VV[GV + 1] << 16
    }

    function BV(VV) {
      if (VV.external) {
        let GV = VV.extend ? 1 : 0;
        return (FV, kV) => VV.external(FV, kV) << 1 | GV
      }
      return VV.get
    }
    var mV = FV(54490);
    const DV = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      CV = new class {
        constructor(VV) {
          this.start = VV.start, this.shift = VV.shift || cV, this.reduce = VV.reduce || cV, this.reuse = VV.reuse || cV, this.hash = VV.hash || (() => 0), this.strict = !1 !== VV.strict
        }
      }({
        start: !1,
        shift: (VV, GV) => 5 == GV || 6 == GV || 320 == GV ? VV : 321 == GV,
        strict: !1
      }),
      UV = new jV(((VV, GV) => {
        let {
          next: FV
        } = VV;
        (125 == FV || -1 == FV || GV.context) && VV.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      JV = new jV(((VV, GV) => {
        let FV, {
          next: kV
        } = VV;
        DV.indexOf(kV) > -1 || (47 != kV || 47 != (FV = VV.peek(1)) && 42 != FV) && (125 == kV || 59 == kV || -1 == kV || GV.context || VV.acceptToken(316))
      }), {
        contextual: !0
      }),
      EV = new jV(((VV, GV) => {
        91 != VV.next || GV.context || VV.acceptToken(317)
      }), {
        contextual: !0
      }),
      uV = new jV(((VV, GV) => {
        let {
          next: FV
        } = VV;
        if (43 == FV || 45 == FV) {
          if (VV.advance(), FV == VV.next) {
            VV.advance();
            let FV = !GV.context && GV.canShift(1);
            VV.acceptToken(FV ? 1 : 2)
          }
        } else 63 == FV && 46 == VV.peek(1) && (VV.advance(), VV.advance(), (VV.next < 48 || VV.next > 57) && VV.acceptToken(3))
      }), {
        contextual: !0
      });

    function rV(VV, GV) {
      return VV >= 65 && VV <= 90 || VV >= 97 && VV <= 122 || 95 == VV || VV >= 192 || !GV && VV >= 48 && VV <= 57
    }
    const ZV = new jV(((VV, GV) => {
        if (60 != VV.next || !GV.dialectEnabled(0)) return;
        if (VV.advance(), 47 == VV.next) return;
        let FV = 0;
        for (; DV.indexOf(VV.next) > -1;) VV.advance(), FV++;
        if (rV(VV.next, !0)) {
          for (VV.advance(), FV++; rV(VV.next, !1);) VV.advance(), FV++;
          for (; DV.indexOf(VV.next) > -1;) VV.advance(), FV++;
          if (44 == VV.next) return;
          for (let GV = 0;; GV++) {
            if (7 == GV) {
              if (!rV(VV.next, !0)) return;
              break
            }
            if (VV.next != "extends".charCodeAt(GV)) break;
            VV.advance(), FV++
          }
        }
        VV.acceptToken(4, -FV)
      })),
      WV = (0, mV.g)({
        "get set async static": mV.m.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": mV.m.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": mV.m.operatorKeyword,
        "let var const using function class extends": mV.m.definitionKeyword,
        "import export from": mV.m.moduleKeyword,
        "with debugger new": mV.m.keyword,
        TemplateString: mV.m.special(mV.m.string),
        super: mV.m.atom,
        BooleanLiteral: mV.m.bool,
        this: mV.m.self,
        null: mV.m.null,
        Star: mV.m.modifier,
        VariableName: mV.m.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": mV.m.function(mV.m.variableName),
        VariableDefinition: mV.m.definition(mV.m.variableName),
        Label: mV.m.labelName,
        PropertyName: mV.m.propertyName,
        PrivatePropertyName: mV.m.special(mV.m.propertyName),
        "CallExpression/MemberExpression/PropertyName": mV.m.function(mV.m.propertyName),
        "FunctionDeclaration/VariableDefinition": mV.m.function(mV.m.definition(mV.m.variableName)),
        "ClassDeclaration/VariableDefinition": mV.m.definition(mV.m.className),
        "NewExpression/VariableName": mV.m.className,
        PropertyDefinition: mV.m.definition(mV.m.propertyName),
        PrivatePropertyDefinition: mV.m.definition(mV.m.special(mV.m.propertyName)),
        UpdateOp: mV.m.updateOperator,
        "LineComment Hashbang": mV.m.lineComment,
        BlockComment: mV.m.blockComment,
        Number: mV.m.number,
        String: mV.m.string,
        Escape: mV.m.escape,
        ArithOp: mV.m.arithmeticOperator,
        LogicOp: mV.m.logicOperator,
        BitOp: mV.m.bitwiseOperator,
        CompareOp: mV.m.compareOperator,
        RegExp: mV.m.regexp,
        Equals: mV.m.definitionOperator,
        Arrow: mV.m.function(mV.m.punctuation),
        ": Spread": mV.m.punctuation,
        "( )": mV.m.paren,
        "[ ]": mV.m.squareBracket,
        "{ }": mV.m.brace,
        "InterpolationStart InterpolationEnd": mV.m.special(mV.m.brace),
        ".": mV.m.derefOperator,
        ", ;": mV.m.separator,
        "@": mV.m.meta,
        TypeName: mV.m.typeName,
        TypeDefinition: mV.m.definition(mV.m.typeName),
        "type enum interface implements namespace module declare": mV.m.definitionKeyword,
        "abstract global Privacy readonly override": mV.m.modifier,
        "is keyof unique infer asserts": mV.m.operatorKeyword,
        JSXAttributeValue: mV.m.attributeValue,
        JSXText: mV.m.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": mV.m.angleBracket,
        "JSXIdentifier JSXNameSpacedName": mV.m.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": mV.m.attributeName,
        "JSXBuiltin/JSXIdentifier": mV.m.standard(mV.m.tagName)
      }),
      vV = {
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
      SV = {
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
      PV = {
        __proto__: null,
        "<": 193
      },
      HV = pV.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: CV,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [WV],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [JV, EV, uV, ZV, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, UV, new LV("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new LV("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: VV => vV[VV] || -1
        }, {
          term: 343,
          get: VV => SV[VV] || -1
        }, {
          term: 95,
          get: VV => PV[VV] || -1
        }],
        tokenPrec: 15201
      });
    var nV = FV(54480),
      xV = FV(54460),
      sV = FV(54467),
      NV = FV(54454);
    const zV = [(0, NV.t)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, NV.t)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, NV.t)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, NV.t)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, NV.t)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, NV.t)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, NV.t)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, NV.t)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, NV.t)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, NV.t)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, NV.t)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      bV = zV.concat([(0, NV.t)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, NV.t)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, NV.t)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      hV = new kV.q,
      QV = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function VG(VV) {
      return (GV, FV) => {
        let kV = GV.node.getChild("VariableDefinition");
        return kV && FV(kV, VV), !0
      }
    }
    const GG = ["FunctionDeclaration"],
      FG = {
        FunctionDeclaration: VG("function"),
        ClassDeclaration: VG("class"),
        ClassExpression: () => !0,
        EnumDeclaration: VG("constant"),
        TypeAliasDeclaration: VG("type"),
        NamespaceDeclaration: VG("namespace"),
        VariableDefinition(VV, GV) {
          VV.matchContext(GG) || GV(VV, "variable")
        },
        TypeDefinition(VV, GV) {
          GV(VV, "type")
        },
        __proto__: null
      };

    function kG(VV, GV) {
      let FV = hV.get(GV);
      if (FV) return FV;
      let iV = [],
        lV = !0;

      function fV(GV, FV) {
        let kV = VV.sliceString(GV.from, GV.to);
        iV.push({
          label: kV,
          type: FV
        })
      }
      return GV.cursor(kV.g.IncludeAnonymous).iterate((GV => {
        if (lV) lV = !1;
        else if (GV.name) {
          let VV = FG[GV.name];
          if (VV && VV(GV, fV) || QV.has(GV.name)) return !1
        } else if (GV.to - GV.from > 8192) {
          for (let FV of kG(VV, GV.node)) iV.push(FV);
          return !1
        }
      })), hV.set(GV, iV), iV
    }
    const iG = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      lG = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function fG(VV) {
      let GV = (0, nV.ib)(VV.state).resolveInner(VV.pos, -1);
      if (lG.indexOf(GV.name) > -1) return null;
      let FV = "VariableName" == GV.name || GV.to - GV.from < 20 && iG.test(VV.state.sliceDoc(GV.from, GV.to));
      if (!FV && !VV.explicit) return null;
      let kV = [];
      for (let iV = GV; iV; iV = iV.parent) QV.has(iV.name) && (kV = kV.concat(kG(VV.state.doc, iV)));
      return {
        options: kV,
        from: FV ? GV.from : VV.pos,
        validFor: iG
      }
    }
    const KG = nV.k.define({
        name: "javascript",
        parser: HV.configure({
          props: [nV.Q.add({
            IfStatement: (0, nV.p)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, nV.p)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: nV.x,
            SwitchBody: VV => {
              let GV = VV.textAfter,
                FV = /^\s*\}/.test(GV),
                kV = /^\s*(case|default)\b/.test(GV);
              return VV.baseIndent + (FV ? 0 : kV ? 1 : 2) * VV.unit
            },
            Block: (0, nV.w)({
              closing: "}"
            }),
            ArrowFunction: VV => VV.baseIndent + VV.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, nV.p)({
              except: /^\s*{/
            }),
            JSXElement(VV) {
              let GV = /^\s*<\//.test(VV.textAfter);
              return VV.lineIndent(VV.node.from) + (GV ? 0 : VV.unit)
            },
            JSXEscape(VV) {
              let GV = /\s*\}/.test(VV.textAfter);
              return VV.lineIndent(VV.node.from) + (GV ? 0 : VV.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": VV => VV.column(VV.node.from) + VV.unit
          }), nV.I.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": nV.E,
            BlockComment: VV => ({
              from: VV.from + 2,
              to: VV.to - 2
            }),
            JSXElement(VV) {
              let GV = VV.firstChild;
              if (!GV || "JSXSelfClosingTag" == GV.name) return null;
              let FV = VV.lastChild;
              return {
                from: GV.to,
                to: FV.type.isError ? VV.to : FV.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(VV) {
              var GV;
              let FV = null === (GV = VV.firstChild) || void 0 === GV ? void 0 : GV.nextSibling,
                kV = VV.lastChild;
              return !FV || FV.type.isError ? null : {
                from: FV.to,
                to: kV.type.isError ? VV.to : kV.from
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
      yG = {
        test: VV => /^JSX/.test(VV.name),
        facet: (0, nV.u)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      IG = KG.configure({
        dialect: "ts"
      }, "typescript"),
      dG = KG.configure({
        dialect: "jsx",
        props: [nV.$.add((VV => VV.isTop ? [yG] : void 0))]
      }),
      XG = KG.configure({
        dialect: "jsx ts",
        props: [nV.$.add((VV => VV.isTop ? [yG] : void 0))]
      }, "typescript");
    let MG = VV => ({
      label: VV,
      type: "keyword"
    });
    const LG = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(MG),
      jG = LG.concat(["declare", "implements", "private", "protected", "public"].map(MG));

    function RG() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        GV = VV.jsx ? VV.typescript ? XG : dG : VV.typescript ? IG : KG,
        FV = VV.typescript ? bV.concat(jG) : zV.concat(LG);
      return new nV.m(GV, [KG.data.of({
        autocomplete: (0, NV.p)(lG, (0, NV.k)(FV))
      }), KG.data.of({
        autocomplete: fG
      }), VV.jsx ? YG : []])
    }

    function eG(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VV.length;
      for (let kV = null === GV || void 0 === GV ? void 0 : GV.firstChild; kV; kV = kV.nextSibling)
        if ("JSXIdentifier" == kV.name || "JSXBuiltin" == kV.name || "JSXNamespacedName" == kV.name || "JSXMemberExpression" == kV.name) return VV.sliceString(kV.from, Math.min(kV.to, FV));
      return ""
    }
    const gG = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      YG = sV.l.inputHandler.of(((VV, GV, FV, kV, iV) => {
        if ((gG ? VV.composing : VV.compositionStarted) || VV.state.readOnly || GV != FV || ">" != kV && "/" != kV || !KG.isActiveAt(VV.state, GV, -1)) return !1;
        let lV = iV(),
          {
            state: fV
          } = lV,
          KV = fV.changeByRange((VV => {
            var GV;
            let FV, {
                head: iV
              } = VV,
              lV = (0, nV.ib)(fV).resolveInner(iV - 1, -1);
            if ("JSXStartTag" == lV.name && (lV = lV.parent), fV.doc.sliceString(iV - 1, iV) != kV || "JSXAttributeValue" == lV.name && lV.to > iV);
            else {
              if (">" == kV && "JSXFragmentTag" == lV.name) return {
                range: VV,
                changes: {
                  from: iV,
                  insert: "</>"
                }
              };
              if ("/" == kV && "JSXStartCloseTag" == lV.name) {
                let VV = lV.parent,
                  kV = VV.parent;
                if (kV && VV.from == iV - 2 && ((FV = eG(fV.doc, kV.firstChild, iV)) || "JSXFragmentTag" == (null === (GV = kV.firstChild) || void 0 === GV ? void 0 : GV.name))) {
                  let VV = `${FV}>`;
                  return {
                    range: xV.k.cursor(iV + VV.length, -1),
                    changes: {
                      from: iV,
                      insert: VV
                    }
                  }
                }
              } else if (">" == kV) {
                let GV = function(VV) {
                  for (;;) {
                    if ("JSXOpenTag" == VV.name || "JSXSelfClosingTag" == VV.name || "JSXFragmentTag" == VV.name) return VV;
                    if ("JSXEscape" == VV.name || !VV.parent) return null;
                    VV = VV.parent
                  }
                }(lV);
                if (GV && "JSXOpenTag" == GV.name && !/^\/?>|^<\//.test(fV.doc.sliceString(iV, iV + 2)) && (FV = eG(fV.doc, GV, iV))) return {
                  range: VV,
                  changes: {
                    from: iV,
                    insert: `</${FV}>`
                  }
                }
              }
            }
            return {
              range: VV
            }
          }));
        return !KV.changes.empty && (VV.dispatch([lV, fV.update(KV, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  54480: (VV, GV, FV) => {
    FV.d(GV, {
      $: () => XV,
      B: () => YG,
      E: () => zV,
      H: () => IG,
      I: () => NV,
      M: () => gV,
      N: () => mV,
      O: () => CV,
      Q: () => JV,
      R: () => xV,
      V: () => DV,
      W: () => BV,
      Y: () => SG,
      bb: () => AG,
      d: () => oG,
      fb: () => eV,
      g: () => UV,
      ib: () => RV,
      k: () => jV,
      m: () => pV,
      n: () => rG,
      p: () => HV,
      s: () => pG,
      u: () => dV,
      w: () => vV,
      x: () => PV
    });
    var kV, iV = FV(54484),
      lV = FV(54460),
      fV = FV(54467),
      KV = FV(54490),
      yV = FV(54469);
    const IV = new iV.k;

    function dV(VV) {
      return lV.p.define({
        combine: VV ? GV => GV.concat(VV) : void 0
      })
    }
    const XV = new iV.k;
    class MV {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = VV, this.name = kV, lV.n.prototype.hasOwnProperty("tree") || Object.defineProperty(lV.n.prototype, "tree", {
          get() {
            return RV(this)
          }
        }), this.parser = GV, this.extension = [cV.of(this), lV.n.languageData.of(((VV, GV, FV) => {
          let kV = LV(VV, GV, FV),
            iV = kV.type.prop(IV);
          if (!iV) return [];
          let lV = VV.facet(iV),
            fV = kV.type.prop(XV);
          if (fV) {
            let iV = kV.resolve(GV - kV.from, FV);
            for (let GV of fV)
              if (GV.test(iV, VV)) {
                let FV = VV.facet(GV.facet);
                return "replace" == GV.type ? FV : FV.concat(lV)
              }
          }
          return lV
        }))].concat(FV)
      }
      isActiveAt(VV, GV) {
        return LV(VV, GV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(IV) == this.data
      }
      findRegions(VV) {
        let GV = VV.facet(cV);
        if ((null === GV || void 0 === GV ? void 0 : GV.data) == this.data) return [{
          from: 0,
          to: VV.doc.length
        }];
        if (!GV || !GV.allowsNesting) return [];
        let FV = [],
          kV = (VV, GV) => {
            if (VV.prop(IV) == this.data) return void FV.push({
              from: GV,
              to: GV + VV.length
            });
            let lV = VV.prop(iV.k.mounted);
            if (lV) {
              if (lV.tree.prop(IV) == this.data) {
                if (lV.overlay)
                  for (let VV of lV.overlay) FV.push({
                    from: VV.from + GV,
                    to: VV.to + GV
                  });
                else FV.push({
                  from: GV,
                  to: GV + VV.length
                });
                return
              }
              if (lV.overlay) {
                let VV = FV.length;
                if (kV(lV.tree, lV.overlay[0].from + GV), FV.length > VV) return
              }
            }
            for (let FV = 0; FV < VV.children.length; FV++) {
              let lV = VV.children[FV];
              lV instanceof iV.x && kV(lV, VV.positions[FV] + GV)
            }
          };
        return kV(RV(VV), 0), FV
      }
      get allowsNesting() {
        return !0
      }
    }

    function LV(VV, GV, FV) {
      let kV = VV.facet(cV),
        lV = RV(VV).topNode;
      if (!kV || kV.allowsNesting)
        for (let fV = lV; fV; fV = fV.enter(GV, FV, iV.g.ExcludeBuffers | iV.g.EnterBracketed)) fV.type.isTop && (lV = fV);
      return lV
    }
    MV.setState = lV.C.define();
    class jV extends MV {
      constructor(VV, GV, FV) {
        super(VV, GV, [], FV), this.parser = GV
      }
      static define(VV) {
        let GV = dV(VV.languageData);
        return new jV(GV, VV.parser.configure({
          props: [IV.add((VV => VV.isTop ? GV : void 0))]
        }), VV.name)
      }
      configure(VV, GV) {
        return new jV(this.data, this.parser.configure(VV), GV || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function RV(VV) {
      let GV = VV.field(MV.state, !1);
      return GV ? GV.tree : iV.x.empty
    }

    function eV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV.doc.length;
      var FV;
      return (null === (FV = VV.field(MV.state, !1)) || void 0 === FV ? void 0 : FV.context.isDone(GV)) || !1
    }

    function gV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV.viewport.to,
        FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        kV = function(VV, GV) {
          let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var kV;
          let iV = null === (kV = VV.field(MV.state, !1)) || void 0 === kV ? void 0 : kV.context;
          if (!iV) return null;
          let lV = iV.viewport;
          iV.updateViewport({
            from: 0,
            to: GV
          });
          let fV = iV.isDone(GV) || iV.work(FV, GV) ? iV.tree : null;
          return iV.updateViewport(lV), fV
        }(VV.state, GV, FV);
      return kV != RV(VV.state) && VV.dispatch({}), !!kV
    }
    class YV {
      constructor(VV) {
        this.doc = VV, this.cursorPos = 0, this.string = "", this.cursor = VV.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(VV) {
        return this.string = this.cursor.next(VV - this.cursorPos).value, this.cursorPos = VV + this.string.length, this.cursorPos - this.string.length
      }
      chunk(VV) {
        return this.syncTo(VV), this.string
      }
      get lineChunks() {
        return !0
      }
      read(VV, GV) {
        let FV = this.cursorPos - this.string.length;
        return VV < FV || GV >= this.cursorPos ? this.doc.sliceString(VV, GV) : this.string.slice(VV - FV, GV - FV)
      }
    }
    let wV = null;
    class oV {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          kV = arguments.length > 3 ? arguments[3] : void 0,
          iV = arguments.length > 4 ? arguments[4] : void 0,
          lV = arguments.length > 5 ? arguments[5] : void 0,
          fV = arguments.length > 6 ? arguments[6] : void 0,
          KV = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = VV, this.state = GV, this.fragments = FV, this.tree = kV, this.treeLen = iV, this.viewport = lV, this.skipped = fV, this.scheduleOn = KV, this.parse = null, this.tempSkipped = []
      }
      static create(VV, GV, FV) {
        return new oV(VV, GV, [], iV.x.empty, 0, FV, [], null)
      }
      startParse() {
        return this.parser.startParse(new YV(this.state.doc), this.fragments)
      }
      work(VV, GV) {
        return null != GV && GV >= this.state.doc.length && (GV = void 0), this.tree != iV.x.empty && this.isDone(null !== GV && void 0 !== GV ? GV : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var FV;
          if ("number" == typeof VV) {
            let GV = Date.now() + VV;
            VV = () => Date.now() > GV
          }
          for (this.parse || (this.parse = this.startParse()), null != GV && (null == this.parse.stoppedAt || this.parse.stoppedAt > GV) && GV < this.state.doc.length && this.parse.stopAt(GV);;) {
            let kV = this.parse.advance();
            if (kV) {
              if (this.fragments = this.withoutTempSkipped(iV.t.addTree(kV, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (FV = this.parse.stoppedAt) && void 0 !== FV ? FV : this.state.doc.length, this.tree = kV, this.parse = null, !(this.treeLen < (null !== GV && void 0 !== GV ? GV : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (VV()) return !1
          }
        }))
      }
      takeTree() {
        let VV, GV;
        this.parse && (VV = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > VV) && this.parse.stopAt(VV), this.withContext((() => {
          for (; !(GV = this.parse.advance()););
        })), this.treeLen = VV, this.tree = GV, this.fragments = this.withoutTempSkipped(iV.t.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(VV) {
        let GV = wV;
        wV = this;
        try {
          return VV()
        } finally {
          wV = GV
        }
      }
      withoutTempSkipped(VV) {
        for (let GV; GV = this.tempSkipped.pop();) VV = OV(VV, GV.from, GV.to);
        return VV
      }
      changes(VV, GV) {
        let {
          fragments: FV,
          tree: kV,
          treeLen: lV,
          viewport: fV,
          skipped: KV
        } = this;
        if (this.takeTree(), !VV.empty) {
          let GV = [];
          if (VV.iterChangedRanges(((VV, FV, kV, iV) => GV.push({
              fromA: VV,
              toA: FV,
              fromB: kV,
              toB: iV
            }))), FV = iV.t.applyChanges(FV, GV), kV = iV.x.empty, lV = 0, fV = {
              from: VV.mapPos(fV.from, -1),
              to: VV.mapPos(fV.to, 1)
            }, this.skipped.length) {
            KV = [];
            for (let GV of this.skipped) {
              let FV = VV.mapPos(GV.from, 1),
                kV = VV.mapPos(GV.to, -1);
              FV < kV && KV.push({
                from: FV,
                to: kV
              })
            }
          }
        }
        return new oV(this.parser, GV, FV, kV, lV, fV, KV, this.scheduleOn)
      }
      updateViewport(VV) {
        if (this.viewport.from == VV.from && this.viewport.to == VV.to) return !1;
        this.viewport = VV;
        let GV = this.skipped.length;
        for (let FV = 0; FV < this.skipped.length; FV++) {
          let {
            from: GV,
            to: kV
          } = this.skipped[FV];
          GV < VV.to && kV > VV.from && (this.fragments = OV(this.fragments, GV, kV), this.skipped.splice(FV--, 1))
        }
        return !(this.skipped.length >= GV) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(VV, GV) {
        this.skipped.push({
          from: VV,
          to: GV
        })
      }
      static getSkippingParser(VV) {
        return new class extends iV.r {
          createParse(GV, FV, kV) {
            let lV = kV[0].from,
              fV = kV[kV.length - 1].to;
            return {
              parsedPos: lV,
              advance() {
                let GV = wV;
                if (GV) {
                  for (let VV of kV) GV.tempSkipped.push(VV);
                  VV && (GV.scheduleOn = GV.scheduleOn ? Promise.all([GV.scheduleOn, VV]) : VV)
                }
                return this.parsedPos = fV, new iV.x(iV.p.none, [], [], fV - lV)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(VV) {
        VV = Math.min(VV, this.state.doc.length);
        let GV = this.fragments;
        return this.treeLen >= VV && GV.length && 0 == GV[0].from && GV[0].to >= VV
      }
      static get() {
        return wV
      }
    }

    function OV(VV, GV, FV) {
      return iV.t.applyChanges(VV, [{
        fromA: GV,
        toA: FV,
        fromB: GV,
        toB: FV
      }])
    }
    class tV {
      constructor(VV) {
        this.context = VV, this.tree = VV.tree
      }
      apply(VV) {
        if (!VV.docChanged && this.tree == this.context.tree) return this;
        let GV = this.context.changes(VV.changes, VV.state),
          FV = this.context.treeLen == VV.startState.doc.length ? void 0 : Math.max(VV.changes.mapPos(this.context.treeLen), GV.viewport.to);
        return GV.work(20, FV) || GV.takeTree(), new tV(GV)
      }
      static init(VV) {
        let GV = Math.min(3e3, VV.doc.length),
          FV = oV.create(VV.facet(cV).parser, VV, {
            from: 0,
            to: GV
          });
        return FV.work(20, GV) || FV.takeTree(), new tV(FV)
      }
    }
    MV.state = lV.F.define({
      create: tV.init,
      update(VV, GV) {
        for (let FV of GV.effects)
          if (FV.is(MV.setState)) return FV.value;
        return GV.startState.facet(cV) != GV.state.facet(cV) ? tV.init(GV.state) : VV.apply(GV)
      }
    });
    let qV = VV => {
      let GV = setTimeout((() => VV()), 500);
      return () => clearTimeout(GV)
    };
    "undefined" != typeof requestIdleCallback && (qV = VV => {
      let GV = -1,
        FV = setTimeout((() => {
          GV = requestIdleCallback(VV, {
            timeout: 400
          })
        }), 100);
      return () => GV < 0 ? clearTimeout(FV) : cancelIdleCallback(GV)
    });
    const AV = "undefined" != typeof navigator && (null === (kV = navigator.scheduling) || void 0 === kV ? void 0 : kV.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      TV = fV.s.fromClass(class {
        constructor(VV) {
          this.view = VV, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(VV) {
          let GV = this.view.state.field(MV.state).context;
          (GV.updateViewport(VV.view.viewport) || this.view.viewport.to > GV.treeLen) && this.scheduleWork(), (VV.docChanged || VV.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(GV)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: VV
          } = this.view, GV = VV.field(MV.state);
          GV.tree == GV.context.tree && GV.context.isDone(VV.doc.length) || (this.working = qV(this.work))
        }
        work(VV) {
          this.working = null;
          let GV = Date.now();
          if (this.chunkEnd < GV && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = GV + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: FV,
            viewport: {
              to: kV
            }
          } = this.view, iV = FV.field(MV.state);
          if (iV.tree == iV.context.tree && iV.context.isDone(kV + 1e5)) return;
          let lV = Date.now() + Math.min(this.chunkBudget, 100, VV && !AV ? Math.max(25, VV.timeRemaining() - 5) : 1e9),
            fV = iV.context.treeLen < kV && FV.doc.length > kV + 1e3,
            KV = iV.context.work((() => AV && AV() || Date.now() > lV), kV + (fV ? 0 : 1e5));
          this.chunkBudget -= Date.now() - GV, (KV || this.chunkBudget <= 0) && (iV.context.takeTree(), this.view.dispatch({
            effects: MV.setState.of(new tV(iV.context))
          })), this.chunkBudget > 0 && (!KV || fV) && this.scheduleWork(), this.checkAsyncSchedule(iV.context)
        }
        checkAsyncSchedule(VV) {
          VV.scheduleOn && (this.workScheduled++, VV.scheduleOn.then((() => this.scheduleWork())).catch((VV => (0, fV.eb)(this.view.state, VV))).then((() => this.workScheduled--)), VV.scheduleOn = null)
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
      cV = lV.p.define({
        combine: VV => VV.length ? VV[0] : null,
        enables: VV => [MV.state, TV, fV.l.contentAttributes.compute([VV], (GV => {
          let FV = GV.facet(VV);
          return FV && FV.name ? {
            "data-language": FV.name
          } : {}
        }))]
      });
    class pV {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = VV, this.support = GV, this.extension = [VV, GV]
      }
    }
    const aV = lV.p.define(),
      BV = lV.p.define({
        combine: VV => {
          if (!VV.length) return "  ";
          let GV = VV[0];
          if (!GV || /\S/.test(GV) || Array.from(GV).some((VV => VV != GV[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(VV[0]));
          return GV
        }
      });

    function mV(VV) {
      let GV = VV.facet(BV);
      return 9 == GV.charCodeAt(0) ? VV.tabSize * GV.length : GV.length
    }

    function DV(VV, GV) {
      let FV = "",
        kV = VV.tabSize,
        iV = VV.facet(BV)[0];
      if ("\t" == iV) {
        for (; GV >= kV;) FV += "\t", GV -= kV;
        iV = " "
      }
      for (let lV = 0; lV < GV; lV++) FV += iV;
      return FV
    }

    function CV(VV, GV) {
      VV instanceof lV.n && (VV = new UV(VV));
      for (let kV of VV.state.facet(aV)) {
        let FV = kV(VV, GV);
        if (void 0 !== FV) return FV
      }
      let FV = RV(VV.state);
      return FV.length >= GV ? function(VV, GV, FV) {
        let kV = GV.resolveStack(FV),
          iV = GV.resolveInner(FV, -1).resolve(FV, 0).enterUnfinishedNodesBefore(FV);
        if (iV != kV.node) {
          let VV = [];
          for (let GV = iV; GV && !(GV.from < kV.node.from || GV.to > kV.node.to || GV.from == kV.node.from && GV.type == kV.node.type); GV = GV.parent) VV.push(GV);
          for (let GV = VV.length - 1; GV >= 0; GV--) kV = {
            node: VV[GV],
            next: kV
          }
        }
        return EV(kV, VV, FV)
      }(VV, FV, GV) : null
    }
    class UV {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = VV, this.options = GV, this.unit = mV(VV)
      }
      lineAt(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          FV = this.state.doc.lineAt(VV),
          {
            simulateBreak: kV,
            simulateDoubleBreak: iV
          } = this.options;
        return null != kV && kV >= FV.from && kV <= FV.to ? iV && kV == VV ? {
          text: "",
          from: VV
        } : (GV < 0 ? kV < VV : kV <= VV) ? {
          text: FV.text.slice(kV - FV.from),
          from: kV
        } : {
          text: FV.text.slice(0, kV - FV.from),
          from: FV.from
        } : FV
      }
      textAfterPos(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && VV == this.options.simulateBreak) return "";
        let {
          text: FV,
          from: kV
        } = this.lineAt(VV, GV);
        return FV.slice(VV - kV, Math.min(FV.length, VV + 100 - kV))
      }
      column(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: FV,
            from: kV
          } = this.lineAt(VV, GV),
          iV = this.countColumn(FV, VV - kV),
          lV = this.options.overrideIndentation ? this.options.overrideIndentation(kV) : -1;
        return lV > -1 && (iV += lV - this.countColumn(FV, FV.search(/\S|$/))), iV
      }
      countColumn(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV.length;
        return (0, lV.Y)(VV, this.state.tabSize, GV)
      }
      lineIndent(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: FV,
            from: kV
          } = this.lineAt(VV, GV),
          iV = this.options.overrideIndentation;
        if (iV) {
          let VV = iV(kV);
          if (VV > -1) return VV
        }
        return this.countColumn(FV, FV.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const JV = new iV.k;

    function EV(VV, GV, FV) {
      for (let kV = VV; kV; kV = kV.next) {
        let VV = uV(kV.node);
        if (VV) return VV(ZV.create(GV, FV, kV))
      }
      return 0
    }

    function uV(VV) {
      let GV = VV.type.prop(JV);
      if (GV) return GV;
      let FV, kV = VV.firstChild;
      if (kV && (FV = kV.type.prop(iV.k.closedBy))) {
        let GV = VV.lastChild,
          kV = GV && FV.indexOf(GV.name) > -1;
        return VV => SV(VV, !0, 1, void 0, kV && ! function(VV) {
          return VV.pos == VV.options.simulateBreak && VV.options.simulateDoubleBreak
        }(VV) ? GV.from : void 0)
      }
      return null == VV.parent ? rV : null
    }

    function rV() {
      return 0
    }
    class ZV extends UV {
      constructor(VV, GV, FV) {
        super(VV.state, VV.options), this.base = VV, this.pos = GV, this.context = FV
      }
      get node() {
        return this.context.node
      }
      static create(VV, GV, FV) {
        return new ZV(VV, GV, FV)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(VV) {
        let GV = this.state.doc.lineAt(VV.from);
        for (;;) {
          let FV = VV.resolve(GV.from);
          for (; FV.parent && FV.parent.from == FV.from;) FV = FV.parent;
          if (WV(FV, VV)) break;
          GV = this.state.doc.lineAt(FV.from)
        }
        return this.lineIndent(GV.from)
      }
      continue () {
        return EV(this.context.next, this.base, this.pos)
      }
    }

    function WV(VV, GV) {
      for (let FV = GV; FV; FV = FV.parent)
        if (VV == FV) return !0;
      return !1
    }

    function vV(VV) {
      let {
        closing: GV,
        align: FV = !0,
        units: kV = 1
      } = VV;
      return VV => SV(VV, FV, kV, GV)
    }

    function SV(VV, GV, FV, kV, iV) {
      let lV = VV.textAfter,
        fV = lV.match(/^\s*/)[0].length,
        KV = kV && lV.slice(fV, fV + kV.length) == kV || iV == VV.pos + fV,
        yV = GV ? function(VV) {
          let GV = VV.node,
            FV = GV.childAfter(GV.from),
            kV = GV.lastChild;
          if (!FV) return null;
          let iV = VV.options.simulateBreak,
            lV = VV.state.doc.lineAt(FV.from),
            fV = null == iV || iV <= lV.from ? lV.to : Math.min(lV.to, iV);
          for (let KV = FV.to;;) {
            let VV = GV.childAfter(KV);
            if (!VV || VV == kV) return null;
            if (!VV.type.isSkipped) {
              if (VV.from >= fV) return null;
              let GV = /^ */.exec(lV.text.slice(FV.to - lV.from))[0].length;
              return {
                from: FV.from,
                to: FV.to + GV
              }
            }
            KV = VV.to
          }
        }(VV) : null;
      return yV ? KV ? VV.column(yV.from) : VV.column(yV.to) : VV.baseIndent + (KV ? 0 : VV.unit * FV)
    }
    const PV = VV => VV.baseIndent;

    function HV() {
      let {
        except: VV,
        units: GV = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return FV => {
        let kV = VV && VV.test(FV.textAfter);
        return FV.baseIndent + (kV ? 0 : GV * FV.unit)
      }
    }
    const nV = 200;

    function xV() {
      return lV.n.transactionFilter.of((VV => {
        if (!VV.docChanged || !VV.isUserEvent("input.type") && !VV.isUserEvent("input.complete")) return VV;
        let GV = VV.startState.languageDataAt("indentOnInput", VV.startState.selection.main.head);
        if (!GV.length) return VV;
        let FV = VV.newDoc,
          {
            head: kV
          } = VV.newSelection.main,
          iV = FV.lineAt(kV);
        if (kV > iV.from + nV) return VV;
        let lV = FV.sliceString(iV.from, kV);
        if (!GV.some((VV => VV.test(lV)))) return VV;
        let {
          state: fV
        } = VV, KV = -1, yV = [];
        for (let {
            head: IV
          }
          of fV.selection.ranges) {
          let VV = fV.doc.lineAt(IV);
          if (VV.from == KV) continue;
          KV = VV.from;
          let GV = CV(fV, VV.from);
          if (null == GV) continue;
          let FV = /^\s*/.exec(VV.text)[0],
            kV = DV(fV, GV);
          FV != kV && yV.push({
            from: VV.from,
            to: VV.from + FV.length,
            insert: kV
          })
        }
        return yV.length ? [VV, {
          changes: yV,
          sequential: !0
        }] : VV
      }))
    }
    const sV = lV.p.define(),
      NV = new iV.k;

    function zV(VV) {
      let GV = VV.firstChild,
        FV = VV.lastChild;
      return GV && GV.to < FV.from ? {
        from: GV.to,
        to: FV.type.isError ? VV.to : FV.from
      } : null
    }

    function bV(VV) {
      let GV = VV.lastChild;
      return GV && GV.to == VV.to && GV.type.isError
    }

    function hV(VV, GV, FV) {
      for (let kV of VV.facet(sV)) {
        let iV = kV(VV, GV, FV);
        if (iV) return iV
      }
      return function(VV, GV, FV) {
        let kV = RV(VV);
        if (kV.length < FV) return null;
        let iV = null;
        for (let lV = kV.resolveStack(FV, 1); lV; lV = lV.next) {
          let fV = lV.node;
          if (fV.to <= FV || fV.from > FV) continue;
          if (iV && fV.from < GV) break;
          let KV = fV.type.prop(NV);
          if (KV && (fV.to < kV.length - 50 || kV.length == VV.doc.length || !bV(fV))) {
            let kV = KV(fV, VV);
            kV && kV.from <= FV && kV.from >= GV && kV.to > FV && (iV = kV)
          }
        }
        return iV
      }(VV, GV, FV)
    }

    function QV(VV, GV) {
      let FV = GV.mapPos(VV.from, 1),
        kV = GV.mapPos(VV.to, -1);
      return FV >= kV ? void 0 : {
        from: FV,
        to: kV
      }
    }
    const VG = lV.C.define({
        map: QV
      }),
      GG = lV.C.define({
        map: QV
      });

    function FG(VV) {
      let GV = [];
      for (let {
          head: FV
        }
        of VV.state.selection.ranges) GV.some((VV => VV.from <= FV && VV.to >= FV)) || GV.push(VV.lineBlockAt(FV));
      return GV
    }
    const kG = lV.F.define({
      create: () => fV.d.none,
      update(VV, GV) {
        GV.isUserEvent("delete") && GV.changes.iterChangedRanges(((GV, FV) => VV = iG(VV, GV, FV))), VV = VV.map(GV.changes);
        for (let FV of GV.effects)
          if (FV.is(VG) && !fG(VV, FV.value.from, FV.value.to)) {
            let {
              preparePlaceholder: kV
            } = GV.state.facet(XG), iV = kV ? fV.d.replace({
              widget: new RG(kV(GV.state, FV.value))
            }) : jG;
            VV = VV.update({
              add: [iV.range(FV.value.from, FV.value.to)]
            })
          } else FV.is(GG) && (VV = VV.update({
            filter: (VV, GV) => FV.value.from != VV || FV.value.to != GV,
            filterFrom: FV.value.from,
            filterTo: FV.value.to
          }));
        return GV.selection && (VV = iG(VV, GV.selection.main.head)), VV
      },
      provide: VV => fV.l.ZF.from(VV),
      toJSON(VV, GV) {
        let FV = [];
        return VV.between(0, GV.doc.length, ((VV, GV) => {
          FV.push(VV, GV)
        })), FV
      },
      fromJSON(VV) {
        if (!Array.isArray(VV) || VV.length % 2) throw new RangeError("Invalid JSON for fold state");
        let GV = [];
        for (let FV = 0; FV < VV.length;) {
          let kV = VV[FV++],
            iV = VV[FV++];
          if ("number" != typeof kV || "number" != typeof iV) throw new RangeError("Invalid JSON for fold state");
          GV.push(jG.range(kV, iV))
        }
        return fV.d.set(GV, !0)
      }
    });

    function iG(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GV,
        kV = !1;
      return VV.between(GV, FV, ((VV, iV) => {
        VV < FV && iV > GV && (kV = !0)
      })), kV ? VV.update({
        filterFrom: GV,
        filterTo: FV,
        filter: (VV, kV) => VV >= FV || kV <= GV
      }) : VV
    }

    function lG(VV, GV, FV) {
      var kV;
      let iV = null;
      return null === (kV = VV.field(kG, !1)) || void 0 === kV || kV.between(GV, FV, ((VV, GV) => {
        (!iV || iV.from > VV) && (iV = {
          from: VV,
          to: GV
        })
      })), iV
    }

    function fG(VV, GV, FV) {
      let kV = !1;
      return VV.between(GV, GV, ((VV, iV) => {
        VV == GV && iV == FV && (kV = !0)
      })), kV
    }

    function KG(VV, GV) {
      return VV.field(kG, !1) ? GV : GV.concat(lV.C.appendConfig.of(MG()))
    }

    function yG(VV, GV) {
      let FV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        kV = VV.state.doc.lineAt(GV.from).number,
        iV = VV.state.doc.lineAt(GV.to).number;
      return fV.l.announce.of(`${VV.state.phrase(FV?"Folded lines":"Unfolded lines")} ${kV} ${VV.state.phrase("to")} ${iV}.`)
    }
    const IG = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: VV => {
          for (let GV of FG(VV)) {
            let FV = hV(VV.state, GV.from, GV.to);
            if (FV) return VV.dispatch({
              effects: KG(VV.state, [VG.of(FV), yG(VV, FV)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: VV => {
          if (!VV.state.field(kG, !1)) return !1;
          let GV = [];
          for (let FV of FG(VV)) {
            let kV = lG(VV.state, FV.from, FV.to);
            kV && GV.push(GG.of(kV), yG(VV, kV, !1))
          }
          return GV.length && VV.dispatch({
            effects: GV
          }), GV.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: VV => {
          let {
            state: GV
          } = VV, FV = [];
          for (let kV = 0; kV < GV.doc.length;) {
            let iV = VV.lineBlockAt(kV),
              lV = hV(GV, iV.from, iV.to);
            lV && FV.push(VG.of(lV)), kV = (lV ? VV.lineBlockAt(lV.to) : iV).to + 1
          }
          return FV.length && VV.dispatch({
            effects: KG(VV.state, FV)
          }), !!FV.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: VV => {
          let GV = VV.state.field(kG, !1);
          if (!GV || !GV.size) return !1;
          let FV = [];
          return GV.between(0, VV.state.doc.length, ((VV, GV) => {
            FV.push(GG.of({
              from: VV,
              to: GV
            }))
          })), VV.dispatch({
            effects: FV
          }), !0
        }
      }],
      dG = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      XG = lV.p.define({
        combine: VV => (0, lV.U)(VV, dG)
      });

    function MG(VV) {
      let GV = [kG, wG];
      return VV && GV.push(XG.of(VV)), GV
    }

    function LG(VV, GV) {
      let {
        state: FV
      } = VV, kV = FV.facet(XG), iV = GV => {
        let FV = VV.lineBlockAt(VV.posAtDOM(GV.target)),
          kV = lG(VV.state, FV.from, FV.to);
        kV && VV.dispatch({
          effects: GG.of(kV)
        }), GV.preventDefault()
      };
      if (kV.placeholderDOM) return kV.placeholderDOM(VV, iV, GV);
      let lV = document.createElement("span");
      return lV.textContent = kV.placeholderText, lV.setAttribute("aria-label", FV.phrase("folded code")), lV.title = FV.phrase("unfold"), lV.className = "cm-foldPlaceholder", lV.onclick = iV, lV
    }
    const jG = fV.d.replace({
      widget: new class extends fV.w {
        toDOM(VV) {
          return LG(VV, null)
        }
      }
    });
    class RG extends fV.w {
      constructor(VV) {
        super(), this.value = VV
      }
      eq(VV) {
        return this.value == VV.value
      }
      toDOM(VV) {
        return LG(VV, this.value)
      }
    }
    const eG = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class gG extends fV.p {
      constructor(VV, GV) {
        super(), this.config = VV, this.open = GV
      }
      eq(VV) {
        return this.config == VV.config && this.open == VV.open
      }
      toDOM(VV) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let GV = document.createElement("span");
        return GV.textContent = this.open ? this.config.openText : this.config.closedText, GV.title = VV.state.phrase(this.open ? "Fold line" : "Unfold line"), GV
      }
    }

    function YG() {
      let VV = {
          ...eG,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        GV = new gG(VV, !0),
        FV = new gG(VV, !1),
        kV = fV.s.fromClass(class {
          constructor(VV) {
            this.from = VV.viewport.from, this.markers = this.buildMarkers(VV)
          }
          update(GV) {
            (GV.docChanged || GV.viewportChanged || GV.startState.facet(cV) != GV.state.facet(cV) || GV.startState.field(kG, !1) != GV.state.field(kG, !1) || RV(GV.startState) != RV(GV.state) || VV.foldingChanged(GV)) && (this.markers = this.buildMarkers(GV.view))
          }
          buildMarkers(VV) {
            let kV = new lV.y;
            for (let iV of VV.viewportLineBlocks) {
              let lV = lG(VV.state, iV.from, iV.to) ? FV : hV(VV.state, iV.from, iV.to) ? GV : null;
              lV && kV.add(iV.from, iV.from, lV)
            }
            return kV.finish()
          }
        }),
        {
          domEventHandlers: iV
        } = VV;
      return [kV, (0, fV.N)({
        class: "cm-foldGutter",
        markers(VV) {
          var GV;
          return (null === (GV = VV.plugin(kV)) || void 0 === GV ? void 0 : GV.markers) || lV.z.empty
        },
        initialSpacer: () => new gG(VV, !1),
        domEventHandlers: {
          ...iV,
          click: (VV, GV, FV) => {
            if (iV.click && iV.click(VV, GV, FV)) return !0;
            let kV = lG(VV.state, GV.from, GV.to);
            if (kV) return VV.dispatch({
              effects: GG.of(kV)
            }), !0;
            let lV = hV(VV.state, GV.from, GV.to);
            return !!lV && (VV.dispatch({
              effects: VG.of(lV)
            }), !0)
          }
        }
      }), MG()]
    }
    const wG = fV.l.baseTheme({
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
    class oG {
      constructor(VV, GV) {
        let FV;

        function kV(VV) {
          let GV = yV.d.newName();
          return (FV || (FV = Object.create(null)))["." + GV] = VV, GV
        }
        this.specs = VV;
        const iV = "string" == typeof GV.all ? GV.all : GV.all ? kV(GV.all) : void 0,
          lV = GV.scope;
        this.scope = lV instanceof MV ? VV => VV.prop(IV) == lV.data : lV ? VV => VV == lV : void 0, this.style = (0, KV.k)(VV.map((VV => ({
          tag: VV.tag,
          class: VV.class || kV(Object.assign({}, VV, {
            tag: null
          }))
        }))), {
          all: iV
        }).style, this.module = FV ? new yV.d(FV) : null, this.themeType = GV.themeType
      }
      static define(VV, GV) {
        return new oG(VV, GV || {})
      }
    }
    const OG = lV.p.define(),
      tG = lV.p.define({
        combine: VV => VV.length ? [VV[0]] : null
      });

    function qG(VV) {
      let GV = VV.facet(OG);
      return GV.length ? GV : VV.facet(tG)
    }

    function AG(VV, GV) {
      let FV, kV = [cG];
      return VV instanceof oG && (VV.module && kV.push(fV.l.styleModule.of(VV.module)), FV = VV.themeType), (null === GV || void 0 === GV ? void 0 : GV.fallback) ? kV.push(tG.of(VV)) : FV ? kV.push(OG.computeN([fV.l.darkTheme], (GV => GV.facet(fV.l.darkTheme) == ("dark" == FV) ? [VV] : []))) : kV.push(OG.of(VV)), kV
    }
    class TG {
      constructor(VV) {
        this.markCache = Object.create(null), this.tree = RV(VV.state), this.ZF = this.buildDeco(VV, qG(VV.state)), this.decoratedTo = VV.viewport.to
      }
      update(VV) {
        let GV = RV(VV.state),
          FV = qG(VV.state),
          kV = FV != qG(VV.startState),
          {
            viewport: iV
          } = VV.view,
          lV = VV.changes.mapPos(this.decoratedTo, 1);
        GV.length < iV.to && !kV && GV.type == this.tree.type && lV >= iV.to ? (this.ZF = this.ZF.map(VV.changes), this.decoratedTo = lV) : (GV != this.tree || VV.viewportChanged || kV) && (this.tree = GV, this.ZF = this.buildDeco(VV.view, FV), this.decoratedTo = iV.to)
      }
      buildDeco(VV, GV) {
        if (!GV || !this.tree.length) return fV.d.none;
        let FV = new lV.y;
        for (let {
            from: kV,
            to: iV
          }
          of VV.visibleRanges)(0, KV.e)(this.tree, GV, ((VV, GV, kV) => {
          FV.add(VV, GV, this.markCache[kV] || (this.markCache[kV] = fV.d.mark({
            class: kV
          })))
        }), kV, iV);
        return FV.finish()
      }
    }
    const cG = lV.u.high(fV.s.fromClass(TG, {
        ZF: VV => VV.ZF
      })),
      pG = oG.define([{
        tag: KV.m.meta,
        color: "#404740"
      }, {
        tag: KV.m.link,
        textDecoration: "underline"
      }, {
        tag: KV.m.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: KV.m.emphasis,
        fontStyle: "italic"
      }, {
        tag: KV.m.strong,
        fontWeight: "bold"
      }, {
        tag: KV.m.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: KV.m.keyword,
        color: "#708"
      }, {
        tag: [KV.m.atom, KV.m.bool, KV.m.url, KV.m.contentSeparator, KV.m.labelName],
        color: "#219"
      }, {
        tag: [KV.m.literal, KV.m.inserted],
        color: "#164"
      }, {
        tag: [KV.m.string, KV.m.deleted],
        color: "#a11"
      }, {
        tag: [KV.m.regexp, KV.m.escape, KV.m.special(KV.m.string)],
        color: "#e40"
      }, {
        tag: KV.m.definition(KV.m.variableName),
        color: "#00f"
      }, {
        tag: KV.m.local(KV.m.variableName),
        color: "#30a"
      }, {
        tag: [KV.m.typeName, KV.m.namespace],
        color: "#085"
      }, {
        tag: KV.m.className,
        color: "#167"
      }, {
        tag: [KV.m.special(KV.m.variableName), KV.m.macroName],
        color: "#256"
      }, {
        tag: KV.m.definition(KV.m.propertyName),
        color: "#00c"
      }, {
        tag: KV.m.comment,
        color: "#940"
      }, {
        tag: KV.m.invalid,
        color: "#f00"
      }]),
      aG = fV.l.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      BG = 1e4,
      mG = "()[]{}",
      DG = lV.p.define({
        combine: VV => (0, lV.U)(VV, {
          afterCursor: !0,
          brackets: mG,
          maxScanDistance: BG,
          renderMatch: JG
        })
      }),
      CG = fV.d.mark({
        class: "cm-matchingBracket"
      }),
      UG = fV.d.mark({
        class: "cm-nonmatchingBracket"
      });

    function JG(VV) {
      let GV = [],
        FV = VV.matched ? CG : UG;
      return GV.push(FV.range(VV.start.from, VV.start.to)), VV.end && GV.push(FV.range(VV.end.from, VV.end.to)), GV
    }

    function EG(VV) {
      let GV = [],
        FV = VV.facet(DG);
      for (let kV of VV.selection.ranges) {
        if (!kV.empty) continue;
        let iV = SG(VV, kV.head, -1, FV) || kV.head > 0 && SG(VV, kV.head - 1, 1, FV) || FV.afterCursor && (SG(VV, kV.head, 1, FV) || kV.head < VV.doc.length && SG(VV, kV.head + 1, -1, FV));
        iV && (GV = GV.concat(FV.renderMatch(iV, VV)))
      }
      return fV.d.set(GV, !0)
    }
    const uG = [fV.s.fromClass(class {
      constructor(VV) {
        this.paused = !1, this.ZF = EG(VV.state)
      }
      update(VV) {
        (VV.docChanged || VV.selectionSet || this.paused) && (VV.view.composing ? (this.ZF = this.ZF.map(VV.changes), this.paused = !0) : (this.ZF = EG(VV.state), this.paused = !1))
      }
    }, {
      ZF: VV => VV.ZF
    }), aG];

    function rG() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [DG.of(VV), uG]
    }
    const ZG = new iV.k;

    function WG(VV, GV, FV) {
      let kV = VV.prop(GV < 0 ? iV.k.openedBy : iV.k.closedBy);
      if (kV) return kV;
      if (1 == VV.name.length) {
        let kV = FV.indexOf(VV.name);
        if (kV > -1 && kV % 2 == (GV < 0 ? 1 : 0)) return [FV[kV + GV]]
      }
      return null
    }

    function vG(VV) {
      let GV = VV.type.prop(ZG);
      return GV ? GV(VV.node) : VV
    }

    function SG(VV, GV, FV) {
      let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        iV = kV.maxScanDistance || BG,
        lV = kV.brackets || mG,
        fV = RV(VV),
        KV = fV.resolveInner(GV, FV);
      for (let yV = KV; yV; yV = yV.parent) {
        let kV = WG(yV.type, FV, lV);
        if (kV && yV.from < yV.to) {
          let iV = vG(yV);
          if (iV && (FV > 0 ? GV >= iV.from && GV < iV.to : GV > iV.from && GV <= iV.to)) return PG(VV, GV, FV, yV, iV, kV, lV)
        }
      }
      return function(VV, GV, FV, kV, iV, lV, fV) {
        if (FV < 0 ? !GV : GV == VV.doc.length) return null;
        let KV = FV < 0 ? VV.sliceDoc(GV - 1, GV) : VV.sliceDoc(GV, GV + 1),
          yV = fV.indexOf(KV);
        if (yV < 0 || yV % 2 == 0 != FV > 0) return null;
        let IV = {
            from: FV < 0 ? GV - 1 : GV,
            to: FV > 0 ? GV + 1 : GV
          },
          dV = VV.doc.iterRange(GV, FV > 0 ? VV.doc.length : 0),
          XV = 0;
        for (let MV = 0; !dV.next().done && MV <= lV;) {
          let VV = dV.value;
          FV < 0 && (MV += VV.length);
          let lV = GV + MV * FV;
          for (let GV = FV > 0 ? 0 : VV.length - 1, KV = FV > 0 ? VV.length : -1; GV != KV; GV += FV) {
            let KV = fV.indexOf(VV[GV]);
            if (!(KV < 0 || kV.resolveInner(lV + GV, 1).type != iV))
              if (KV % 2 == 0 == FV > 0) XV++;
              else {
                if (1 == XV) return {
                  start: IV,
                  end: {
                    from: lV + GV,
                    to: lV + GV + 1
                  },
                  matched: KV >> 1 == yV >> 1
                };
                XV--
              }
          }
          FV > 0 && (MV += VV.length)
        }
        return dV.done ? {
          start: IV,
          matched: !1
        } : null
      }(VV, GV, FV, fV, KV.type, iV, lV)
    }

    function PG(VV, GV, FV, kV, iV, lV, fV) {
      let KV = kV.parent,
        yV = {
          from: iV.from,
          to: iV.to
        },
        IV = 0,
        dV = null === KV || void 0 === KV ? void 0 : KV.cursor();
      if (dV && (FV < 0 ? dV.childBefore(kV.from) : dV.childAfter(kV.to)))
        do {
          if (FV < 0 ? dV.to <= kV.from : dV.from >= kV.to) {
            if (0 == IV && lV.indexOf(dV.type.name) > -1 && dV.from < dV.to) {
              let VV = vG(dV);
              return {
                start: yV,
                end: VV ? {
                  from: VV.from,
                  to: VV.to
                } : void 0,
                matched: !0
              }
            }
            if (WG(dV.type, FV, fV)) IV++;
            else if (WG(dV.type, -FV, fV)) {
              if (0 == IV) {
                let VV = vG(dV);
                return {
                  start: yV,
                  end: VV && VV.from < VV.to ? {
                    from: VV.from,
                    to: VV.to
                  } : void 0,
                  matched: !1
                }
              }
              IV--
            }
          }
        } while (FV < 0 ? dV.prevSibling() : dV.nextSibling());
      return {
        start: yV,
        matched: !1
      }
    }
    const HG = Object.create(null),
      nG = [iV.p.none],
      xG = [],
      sG = Object.create(null),
      NG = Object.create(null);
    for (let [hG, QG] of [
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
      ]) NG[hG] = bG(HG, QG);

    function zG(VV, GV) {
      xG.indexOf(VV) > -1 || (xG.push(VV), console.warn(GV))
    }

    function bG(VV, GV) {
      let FV = [];
      for (let iV of GV.split(" ")) {
        let GV = [];
        for (let FV of iV.split(".")) {
          let kV = VV[FV] || KV.m[FV];
          kV ? "function" == typeof kV ? GV.length ? GV = GV.map(kV) : zG(FV, `Modifier ${FV} used at start of tag`) : GV.length ? zG(FV, `Tag ${FV} used as modifier`) : GV = Array.isArray(kV) ? kV : [kV] : zG(FV, `Unknown highlighting tag ${FV}`)
        }
        for (let VV of GV) FV.push(VV)
      }
      if (!FV.length) return 0;
      let kV = GV.replace(/ /g, "_"),
        lV = kV + " " + FV.map((VV => VV.id)),
        fV = sG[lV];
      if (fV) return fV.id;
      let yV = sG[lV] = iV.p.define({
        id: nG.length,
        name: kV,
        props: [(0, KV.g)({
          [kV]: FV
        })]
      });
      return nG.push(yV), yV.id
    }
    fV.h.RTL, fV.h.LTR
  },
  54512: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => wV,
      g: () => qV
    });
    var kV = FV(54467),
      iV = FV(54460),
      lV = FV(54477);
    class fV {
      constructor(VV, GV, FV) {
        this.from = VV, this.to = GV, this.diagnostic = FV
      }
    }
    class KV {
      constructor(VV, GV, FV) {
        this.diagnostics = VV, this.panel = GV, this.selected = FV
      }
      static init(VV, GV, FV) {
        let lV = FV.facet(OV).markerFilter;
        lV && (VV = lV(VV, FV));
        let fV = VV.slice().sort(((VV, GV) => VV.from - GV.from || VV.to - GV.to)),
          IV = new iV.y,
          dV = [],
          XV = 0,
          MV = FV.doc.iter(),
          LV = 0,
          jV = FV.doc.length;
        for (let iV = 0;;) {
          let VV, GV, FV = iV == fV.length ? null : fV[iV];
          if (!FV && !dV.length) break;
          if (dV.length) VV = XV, GV = dV.reduce(((VV, GV) => Math.min(VV, GV.to)), FV && FV.from > VV ? FV.from : 1e8);
          else {
            if (VV = FV.from, VV > jV) break;
            GV = FV.to, dV.push(FV), iV++
          }
          for (; iV < fV.length;) {
            let FV = fV[iV];
            if (FV.from != VV || !(FV.to > FV.from || FV.to == VV)) {
              GV = Math.min(FV.from, GV);
              break
            }
            dV.push(FV), iV++, GV = Math.min(FV.to, GV)
          }
          GV = Math.min(GV, jV);
          let lV = !1;
          if (dV.some((FV => FV.from == VV && (FV.to == GV || GV == jV))) && (lV = VV == GV, !lV && GV - VV < 10)) {
            let FV = VV - (LV + MV.value.length);
            FV > 0 && (MV.next(FV), LV = VV);
            for (let kV = VV;;) {
              if (kV >= GV) {
                lV = !0;
                break
              }
              if (!MV.lineBreak && LV + MV.value.length > kV) break;
              kV = LV + MV.value.length, LV += MV.value.length, MV.next()
            }
          }
          let KV = UV(dV);
          if (lV) IV.add(VV, VV, kV.d.widget({
            widget: new cV(KV),
            diagnostics: dV.slice()
          }));
          else {
            let FV = dV.reduce(((VV, GV) => GV.markClass ? VV + " " + GV.markClass : VV), "");
            IV.add(VV, GV, kV.d.mark({
              class: "cm-lintRange cm-lintRange-" + KV + FV,
              diagnostics: dV.slice(),
              inclusiveEnd: dV.some((VV => VV.to > GV))
            }))
          }
          if (XV = GV, XV == jV) break;
          for (let kV = 0; kV < dV.length; kV++) dV[kV].to <= XV && dV.splice(kV--, 1)
        }
        let RV = IV.finish();
        return new KV(RV, GV, yV(RV))
      }
    }

    function yV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        kV = null;
      return VV.between(FV, 1e9, ((VV, FV, iV) => {
        let {
          spec: lV
        } = iV;
        if (!(GV && lV.diagnostics.indexOf(GV) < 0))
          if (kV) {
            if (lV.diagnostics.indexOf(kV.diagnostic) < 0) return !1;
            kV = new fV(kV.from, FV, kV.diagnostic)
          } else kV = new fV(VV, FV, GV || lV.diagnostics[0])
      })), kV
    }

    function IV(VV, GV) {
      let FV = GV.pos,
        kV = GV.end || FV,
        iV = VV.state.facet(OV).hideOn(VV, FV, kV);
      if (null != iV) return iV;
      let lV = VV.startState.doc.lineAt(GV.pos);
      return !(!VV.effects.some((VV => VV.is(XV))) && !VV.changes.touchesRange(lV.from, Math.max(lV.to, kV)))
    }

    function dV(VV, GV) {
      return VV.field(jV, !1) ? GV : GV.concat(iV.C.appendConfig.of(JV))
    }
    const XV = iV.C.define(),
      MV = iV.C.define(),
      LV = iV.C.define(),
      jV = iV.F.define({
        create: () => new KV(kV.d.none, null, null),
        update(VV, GV) {
          if (GV.docChanged && VV.diagnostics.size) {
            let FV = VV.diagnostics.map(GV.changes),
              kV = null,
              iV = VV.panel;
            if (VV.selected) {
              let iV = GV.changes.mapPos(VV.selected.from, 1);
              kV = yV(FV, VV.selected.diagnostic, iV) || yV(FV, null, iV)
            }!FV.size && iV && GV.state.facet(OV).autoPanel && (iV = null), VV = new KV(FV, iV, kV)
          }
          for (let FV of GV.effects)
            if (FV.is(XV)) {
              let kV = GV.state.facet(OV).autoPanel ? FV.value.length ? aV.open : null : VV.panel;
              VV = KV.init(FV.value, kV, GV.state)
            } else FV.is(MV) ? VV = new KV(VV.diagnostics, FV.value ? aV.open : null, VV.selected) : FV.is(LV) && (VV = new KV(VV.diagnostics, VV.panel, FV.value));
          return VV
        },
        provide: VV => [kV.tb.from(VV, (VV => VV.panel)), kV.l.ZF.from(VV, (VV => VV.diagnostics))]
      });
    const RV = kV.d.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function eV(VV, GV, FV) {
      let kV, {
          diagnostics: iV
        } = VV.state.field(jV),
        lV = -1,
        fV = -1;
      iV.between(GV - (FV < 0 ? 1 : 0), GV + (FV > 0 ? 1 : 0), ((VV, iV, KV) => {
        let {
          spec: yV
        } = KV;
        if (GV >= VV && GV <= iV && (VV == iV || (GV > VV || FV > 0) && (GV < iV || FV < 0))) return kV = yV.diagnostics, lV = VV, fV = iV, !1
      }));
      let KV = VV.state.facet(OV).tooltipFilter;
      return kV && KV && (kV = KV(kV, VV.state)), kV ? {
        pos: lV,
        end: fV,
        above: VV.state.doc.lineAt(lV).to < fV,
        create: () => ({
          dom: gV(VV, kV)
        })
      } : null
    }

    function gV(VV, GV) {
      return (0, lV.e)("ul", {
        class: "cm-tooltip-lint"
      }, GV.map((GV => TV(VV, GV, !1))))
    }
    const YV = VV => {
        let GV = VV.state.field(jV, !1);
        return !(!GV || !GV.panel) && (VV.dispatch({
          effects: MV.of(!1)
        }), !0)
      },
      wV = [{
        key: "Mod-Shift-m",
        run: VV => {
          let GV = VV.state.field(jV, !1);
          GV && GV.panel || VV.dispatch({
            effects: dV(VV.state, [MV.of(!0)])
          });
          let FV = (0, kV.K)(VV, aV.open);
          return FV && FV.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: VV => {
          let GV = VV.state.field(jV, !1);
          if (!GV) return !1;
          let FV = VV.state.selection.main,
            kV = yV(GV.diagnostics, null, FV.to + 1);
          return !(!kV && (kV = yV(GV.diagnostics, null, 0), !kV || kV.from == FV.from && kV.to == FV.to)) && (VV.dispatch({
            selection: {
              anchor: kV.from,
              head: kV.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      oV = kV.s.fromClass(class {
        constructor(VV) {
          this.view = VV, this.timeout = -1, this.set = !0;
          let {
            delay: GV
          } = VV.state.facet(OV);
          this.lintTime = Date.now() + GV, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, GV)
        }
        run() {
          clearTimeout(this.timeout);
          let VV = Date.now();
          if (VV < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - VV);
          else {
            this.set = !1;
            let {
              state: VV
            } = this.view, {
              sources: GV
            } = VV.facet(OV);
            GV.length && function(VV, GV, FV) {
              let kV = [],
                iV = -1;
              for (let lV of VV) lV.then((FV => {
                kV.push(FV), clearTimeout(iV), kV.length == VV.length ? GV(kV) : iV = setTimeout((() => GV(kV)), 200)
              }), FV)
            }(GV.map((VV => Promise.resolve(VV(this.view)))), (GV => {
              this.view.state.doc == VV.doc && this.view.dispatch(function(VV, GV) {
                return {
                  effects: dV(VV, [XV.of(GV)])
                }
              }(this.view.state, GV.reduce(((VV, GV) => VV.concat(GV)))))
            }), (VV => {
              (0, kV.eb)(this.view.state, VV)
            }))
          }
        }
        update(VV) {
          let GV = VV.state.facet(OV);
          (VV.docChanged || GV != VV.startState.facet(OV) || GV.needsRefresh && GV.needsRefresh(VV)) && (this.lintTime = Date.now() + GV.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, GV.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const OV = iV.p.define({
      combine: VV => ({
        sources: VV.map((VV => VV.source)).filter((VV => null != VV)),
        ...(0, iV.U)(VV.map((VV => VV.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: tV,
          tooltipFilter: tV,
          needsRefresh: (VV, GV) => VV ? GV ? FV => VV(FV) || GV(FV) : VV : GV,
          hideOn: (VV, GV) => VV ? GV ? (FV, kV, iV) => VV(FV, kV, iV) || GV(FV, kV, iV) : VV : GV,
          autoPanel: (VV, GV) => VV || GV
        })
      })
    });

    function tV(VV, GV) {
      return VV ? GV ? (FV, kV) => GV(VV(FV, kV), kV) : VV : GV
    }

    function qV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [OV.of({
        source: VV,
        config: GV
      }), oV, JV]
    }

    function AV(VV) {
      let GV = [];
      if (VV) VV: for (let {
          name: FV
        }
        of VV) {
        for (let VV = 0; VV < FV.length; VV++) {
          let kV = FV[VV];
          if (/[a-zA-Z]/.test(kV) && !GV.some((VV => VV.toLowerCase() == kV.toLowerCase()))) {
            GV.push(kV);
            continue VV
          }
        }
        GV.push("")
      }
      return GV
    }

    function TV(VV, GV, FV) {
      var kV;
      let iV = FV ? AV(GV.actions) : [];
      return (0, lV.e)("li", {
        class: "cm-diagnostic cm-diagnostic-" + GV.severity
      }, (0, lV.e)("span", {
        class: "cm-diagnosticText"
      }, GV.renderMessage ? GV.renderMessage(VV) : GV.message), null === (kV = GV.actions) || void 0 === kV ? void 0 : kV.map(((FV, kV) => {
        let fV = !1,
          KV = kV => {
            if (kV.preventDefault(), fV) return;
            fV = !0;
            let iV = yV(VV.state.field(jV).diagnostics, GV);
            iV && FV.apply(VV, iV.from, iV.to)
          },
          {
            name: IV
          } = FV,
          dV = iV[kV] ? IV.indexOf(iV[kV]) : -1,
          XV = dV < 0 ? IV : [IV.slice(0, dV), (0, lV.e)("u", IV.slice(dV, dV + 1)), IV.slice(dV + 1)],
          MV = FV.markClass ? " " + FV.markClass : "";
        return (0, lV.e)("button", {
          type: "button",
          class: "cm-diagnosticAction" + MV,
          onclick: KV,
          onmousedown: KV,
          "aria-label": ` Action: ${IV}${dV<0?"":` (access key "${iV[kV]})"`}.`
        }, XV)
      })), GV.source && (0, lV.e)("div", {
        class: "cm-diagnosticSource"
      }, GV.source))
    }
    class cV extends kV.w {
      constructor(VV) {
        super(), this.sev = VV
      }
      eq(VV) {
        return VV.sev == this.sev
      }
      toDOM() {
        return (0, lV.e)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class pV {
      constructor(VV, GV) {
        this.diagnostic = GV, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = TV(VV, GV, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class aV {
      constructor(VV) {
        this.view = VV, this.items = [];
        this.list = (0, lV.e)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: GV => {
            if (!(GV.ctrlKey || GV.altKey || GV.metaKey)) {
              if (27 == GV.keyCode) YV(this.view), this.view.focus();
              else if (38 == GV.keyCode || 33 == GV.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == GV.keyCode || 34 == GV.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == GV.keyCode) this.moveSelection(0);
              else if (35 == GV.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == GV.keyCode) this.view.focus();
              else {
                if (!(GV.keyCode >= 65 && GV.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: FV
                  } = this.items[this.selectedIndex], kV = AV(FV.actions);
                  for (let iV = 0; iV < kV.length; iV++)
                    if (kV[iV].toUpperCase().charCodeAt(0) == GV.keyCode) {
                      let GV = yV(this.view.state.field(jV).diagnostics, FV);
                      GV && FV.actions[iV].apply(VV, GV.from, GV.to)
                    }
                }
              }
              GV.preventDefault()
            }
          },
          onclick: VV => {
            for (let GV = 0; GV < this.items.length; GV++) this.items[GV].dom.contains(VV.target) && this.moveSelection(GV)
          }
        }), this.dom = (0, lV.e)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, lV.e)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => YV(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let VV = this.view.state.field(jV).selected;
        if (!VV) return -1;
        for (let GV = 0; GV < this.items.length; GV++)
          if (this.items[GV].diagnostic == VV.diagnostic) return GV;
        return -1
      }
      update() {
        let {
          diagnostics: VV,
          selected: GV
        } = this.view.state.field(jV), FV = 0, kV = !1, iV = null, lV = new Set;
        for (VV.between(0, this.view.state.doc.length, ((VV, fV, KV) => {
            let {
              spec: yV
            } = KV;
            for (let IV of yV.diagnostics) {
              if (lV.has(IV)) continue;
              lV.add(IV);
              let VV, fV = -1;
              for (let GV = FV; GV < this.items.length; GV++)
                if (this.items[GV].diagnostic == IV) {
                  fV = GV;
                  break
                } fV < 0 ? (VV = new pV(this.view, IV), this.items.splice(FV, 0, VV), kV = !0) : (VV = this.items[fV], fV > FV && (this.items.splice(FV, fV - FV), kV = !0)), GV && VV.diagnostic == GV.diagnostic ? VV.dom.hasAttribute("aria-selected") || (VV.dom.setAttribute("aria-selected", "true"), iV = VV) : VV.dom.hasAttribute("aria-selected") && VV.dom.removeAttribute("aria-selected"), FV++
            }
          })); FV < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) kV = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new pV(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), kV = !0), iV ? (this.list.setAttribute("aria-activedescendant", iV.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: iV.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: VV => {
            let {
              sel: GV,
              panel: FV
            } = VV, kV = FV.height / this.list.offsetHeight;
            GV.top < FV.top ? this.list.scrollTop -= (FV.top - GV.top) / kV : GV.bottom > FV.bottom && (this.list.scrollTop += (GV.bottom - FV.bottom) / kV)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), kV && this.sync()
      }
      sync() {
        let VV = this.list.firstChild;

        function GV() {
          let GV = VV;
          VV = GV.nextSibling, GV.remove()
        }
        for (let FV of this.items)
          if (FV.dom.parentNode == this.list) {
            for (; VV != FV.dom;) GV();
            VV = FV.dom.nextSibling
          } else this.list.insertBefore(FV.dom, VV);
        for (; VV;) GV()
      }
      moveSelection(VV) {
        if (this.selectedIndex < 0) return;
        let GV = yV(this.view.state.field(jV).diagnostics, this.items[VV].diagnostic);
        GV && this.view.dispatch({
          selection: {
            anchor: GV.from,
            head: GV.to
          },
          scrollIntoView: !0,
          effects: LV.of(GV)
        })
      }
      static open(VV) {
        return new aV(VV)
      }
    }

    function BV(VV) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(VV)}</svg>')`
    }

    function mV(VV) {
      return BV(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${VV}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const DV = kV.l.baseTheme({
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
        backgroundImage: mV("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: mV("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: mV("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: mV("#66d")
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

    function CV(VV) {
      return "error" == VV ? 4 : "warning" == VV ? 3 : "info" == VV ? 2 : 1
    }

    function UV(VV) {
      let GV = "hint",
        FV = 1;
      for (let kV of VV) {
        let VV = CV(kV.severity);
        VV > FV && (FV = VV, GV = kV.severity)
      }
      return GV
    }
    kV.p;
    const JV = [jV, kV.l.ZF.compute([jV], (VV => {
      let {
        selected: GV,
        panel: FV
      } = VV.field(jV);
      return GV && FV && GV.from != GV.to ? kV.d.set([RV.range(GV.from, GV.to)]) : kV.d.none
    })), (0, kV._)(eV, {
      hideOn: IV
    }), DV]
  },
  54504: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => hV,
      h: () => gV,
      j: () => QV
    });
    var kV = FV(54467),
      iV = FV(54460),
      lV = FV(54477);
    const fV = "function" == typeof String.prototype.normalize ? VV => VV.normalize("NFKD") : VV => VV;
    class KV {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VV.length,
          iV = arguments.length > 4 ? arguments[4] : void 0,
          lV = arguments.length > 5 ? arguments[5] : void 0;
        this.test = lV, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = VV.iterRange(FV, kV), this.bufferStart = FV, this.normalize = iV ? VV => iV(fV(VV)) : fV, this.query = this.normalize(GV)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, iV.R)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let VV = this.peek();
          if (VV < 0) return this.done = !0, this;
          let GV = (0, iV.gb)(VV),
            FV = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, iV.T)(VV);
          let kV = this.normalize(GV);
          if (kV.length)
            for (let iV = 0, lV = FV;; iV++) {
              let VV = kV.charCodeAt(iV),
                fV = this.match(VV, lV, this.bufferPos + this.bufferStart);
              if (iV == kV.length - 1) {
                if (fV) return this.value = fV, this;
                break
              }
              lV == FV && iV < GV.length && GV.charCodeAt(iV) == VV && lV++
            }
        }
      }
      match(VV, GV, FV) {
        let kV = null;
        for (let iV = 0; iV < this.matches.length; iV += 2) {
          let GV = this.matches[iV],
            lV = !1;
          this.query.charCodeAt(GV) == VV && (GV == this.query.length - 1 ? kV = {
            from: this.matches[iV + 1],
            to: FV
          } : (this.matches[iV]++, lV = !0)), lV || (this.matches.splice(iV, 2), iV -= 2)
        }
        return this.query.charCodeAt(0) == VV && (1 == this.query.length ? kV = {
          from: GV,
          to: FV
        } : this.matches.push(1, GV)), kV && this.test && !this.test(kV.from, kV.to, this.buffer, this.bufferStart) && (kV = null), kV
      }
    }
    "undefined" != typeof Symbol && (KV.prototype[Symbol.iterator] = function() {
      return this
    });
    const yV = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      IV = "gm" + (null == /x/.unicode ? "" : "u");
    class dV {
      constructor(VV, GV, FV) {
        let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : VV.length;
        if (this.text = VV, this.to = iV, this.curLine = "", this.done = !1, this.value = yV, /\\[sWDnr]|\n|\r|\[\^/.test(GV)) return new LV(VV, GV, FV, kV, iV);
        this.re = new RegExp(GV, IV + ((null === FV || void 0 === FV ? void 0 : FV.ignoreCase) ? "i" : "")), this.test = null === FV || void 0 === FV ? void 0 : FV.test, this.iter = VV.iter();
        let lV = VV.lineAt(kV);
        this.curLineStart = lV.from, this.matchPos = jV(VV, kV), this.getLine(this.curLineStart)
      }
      getLine(VV) {
        this.iter.next(VV), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let VV = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = VV;
          let GV = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (GV) {
            let FV = this.curLineStart + GV.index,
              kV = FV + GV[0].length;
            if (this.matchPos = jV(this.text, kV + (FV == kV ? 1 : 0)), FV == this.curLineStart + this.curLine.length && this.nextLine(), (FV < kV || FV > this.value.to) && (!this.test || this.test(FV, kV, GV))) return this.value = {
              from: FV,
              to: kV,
              match: GV
            }, this;
            VV = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), VV = 0
          }
        }
      }
    }
    const XV = new WeakMap;
    class MV {
      constructor(VV, GV) {
        this.from = VV, this.text = GV
      }
      get to() {
        return this.from + this.text.length
      }
      static get(VV, GV, FV) {
        let kV = XV.get(VV);
        if (!kV || kV.from >= FV || kV.to <= GV) {
          let kV = new MV(GV, VV.sliceString(GV, FV));
          return XV.set(VV, kV), kV
        }
        if (kV.from == GV && kV.to == FV) return kV;
        let {
          text: iV,
          from: lV
        } = kV;
        return lV > GV && (iV = VV.sliceString(GV, lV) + iV, lV = GV), kV.to < FV && (iV += VV.sliceString(kV.to, FV)), XV.set(VV, new MV(lV, iV)), new MV(GV, iV.slice(GV - lV, FV - lV))
      }
    }
    class LV {
      constructor(VV, GV, FV, kV, iV) {
        this.text = VV, this.to = iV, this.done = !1, this.value = yV, this.matchPos = jV(VV, kV), this.re = new RegExp(GV, IV + ((null === FV || void 0 === FV ? void 0 : FV.ignoreCase) ? "i" : "")), this.test = null === FV || void 0 === FV ? void 0 : FV.test, this.flat = MV.get(VV, kV, this.chunkEnd(kV + 5e3))
      }
      chunkEnd(VV) {
        return VV >= this.to ? this.to : this.text.lineAt(VV).to
      }
      next() {
        for (;;) {
          let VV = this.re.lastIndex = this.matchPos - this.flat.from,
            GV = this.re.exec(this.flat.text);
          if (GV && !GV[0] && GV.index == VV && (this.re.lastIndex = VV + 1, GV = this.re.exec(this.flat.text)), GV) {
            let VV = this.flat.from + GV.index,
              FV = VV + GV[0].length;
            if ((this.flat.to >= this.to || GV.index + GV[0].length <= this.flat.text.length - 10) && (!this.test || this.test(VV, FV, GV))) return this.value = {
              from: VV,
              to: FV,
              match: GV
            }, this.matchPos = jV(this.text, FV + (VV == FV ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = MV.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function jV(VV, GV) {
      if (GV >= VV.length) return GV;
      let FV, kV = VV.lineAt(GV);
      for (; GV < kV.to && (FV = kV.text.charCodeAt(GV - kV.from)) >= 56320 && FV < 57344;) GV++;
      return GV
    }
    "undefined" != typeof Symbol && (dV.prototype[Symbol.iterator] = LV.prototype[Symbol.iterator] = function() {
      return this
    });
    const RV = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      eV = iV.p.define({
        combine: VV => (0, iV.U)(VV, RV, {
          highlightWordAroundCursor: (VV, GV) => VV || GV,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function gV(VV) {
      let GV = [tV, OV];
      return VV && GV.push(eV.of(VV)), GV
    }
    const YV = kV.d.mark({
        class: "cm-selectionMatch"
      }),
      wV = kV.d.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function oV(VV, GV, FV, kV) {
      return (0 == FV || VV(GV.sliceDoc(FV - 1, FV)) != iV.h.Word) && (kV == GV.doc.length || VV(GV.sliceDoc(kV, kV + 1)) != iV.h.Word)
    }
    const OV = kV.s.fromClass(class {
        constructor(VV) {
          this.ZF = this.getDeco(VV)
        }
        update(VV) {
          (VV.selectionSet || VV.docChanged || VV.viewportChanged) && (this.ZF = this.getDeco(VV.view))
        }
        getDeco(VV) {
          let GV = VV.state.facet(eV),
            {
              state: FV
            } = VV,
            lV = FV.selection;
          if (lV.ranges.length > 1) return kV.d.none;
          let fV, yV = lV.main,
            IV = null;
          if (yV.empty) {
            if (!GV.highlightWordAroundCursor) return kV.d.none;
            let VV = FV.wordAt(yV.head);
            if (!VV) return kV.d.none;
            IV = FV.charCategorizer(yV.head), fV = FV.sliceDoc(VV.from, VV.to)
          } else {
            let VV = yV.to - yV.from;
            if (VV < GV.minSelectionLength || VV > 200) return kV.d.none;
            if (GV.wholeWords) {
              if (fV = FV.sliceDoc(yV.from, yV.to), IV = FV.charCategorizer(yV.head), !oV(IV, FV, yV.from, yV.to) || ! function(VV, GV, FV, kV) {
                  return VV(GV.sliceDoc(FV, FV + 1)) == iV.h.Word && VV(GV.sliceDoc(kV - 1, kV)) == iV.h.Word
                }(IV, FV, yV.from, yV.to)) return kV.d.none
            } else if (fV = FV.sliceDoc(yV.from, yV.to), !fV) return kV.d.none
          }
          let dV = [];
          for (let iV of VV.visibleRanges) {
            let VV = new KV(FV.doc, fV, iV.from, iV.to);
            for (; !VV.next().done;) {
              let {
                from: iV,
                to: lV
              } = VV.value;
              if ((!IV || oV(IV, FV, iV, lV)) && (yV.empty && iV <= yV.from && lV >= yV.to ? dV.push(wV.range(iV, lV)) : (iV >= yV.to || lV <= yV.from) && dV.push(YV.range(iV, lV)), dV.length > GV.maxMatches)) return kV.d.none
            }
          }
          return kV.d.set(dV)
        }
      }, {
        ZF: VV => VV.ZF
      }),
      tV = kV.l.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const qV = iV.p.define({
      combine: VV => (0, iV.U)(VV, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: VV => new VG(VV),
        scrollToMatch: VV => kV.l.scrollIntoView(VV)
      })
    });
    class AV {
      constructor(VV) {
        this.search = VV.search, this.caseSensitive = !!VV.caseSensitive, this.literal = !!VV.literal, this.regexp = !!VV.regexp, this.replace = VV.replace || "", this.valid = !!this.search && (!this.regexp || function(VV) {
          try {
            return new RegExp(VV, IV), !0
          } catch (GV) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!VV.wholeWord, this.test = VV.test
      }
      unquote(VV) {
        return this.literal ? VV : VV.replace(/\\([nrt\\])/g, ((VV, GV) => "n" == GV ? "\n" : "r" == GV ? "\r" : "t" == GV ? "\t" : "\\"))
      }
      eq(VV) {
        return this.search == VV.search && this.replace == VV.replace && this.caseSensitive == VV.caseSensitive && this.regexp == VV.regexp && this.wholeWord == VV.wholeWord && this.test == VV.test
      }
      create() {
        return this.regexp ? new DV(this) : new pV(this)
      }
      getCursor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FV = arguments.length > 2 ? arguments[2] : void 0,
          kV = VV.doc ? VV : iV.n.create({
            doc: VV
          });
        return null == FV && (FV = kV.doc.length), this.regexp ? aV(this, kV, GV, FV) : cV(this, kV, GV, FV)
      }
    }
    class TV {
      constructor(VV) {
        this.spec = VV
      }
    }

    function cV(VV, GV, FV, kV) {
      let lV;
      var fV, yV;
      return VV.wholeWord && (fV = GV.doc, yV = GV.charCategorizer(GV.selection.main.head), lV = (VV, GV, FV, kV) => ((kV > VV || kV + FV.length < GV) && (kV = Math.max(0, VV - 2), FV = fV.sliceString(kV, Math.min(fV.length, GV + 2))), (yV(BV(FV, VV - kV)) != iV.h.Word || yV(mV(FV, VV - kV)) != iV.h.Word) && (yV(mV(FV, GV - kV)) != iV.h.Word || yV(BV(FV, GV - kV)) != iV.h.Word))), VV.test && (lV = function(VV, GV, FV) {
        return (kV, iV, lV, fV) => {
          if (FV && !FV(kV, iV, lV, fV)) return !1;
          let KV = kV >= fV && iV <= fV + lV.length ? lV.slice(kV - fV, iV - fV) : GV.doc.sliceString(kV, iV);
          return VV(KV, GV, kV, iV)
        }
      }(VV.test, GV, lV)), new KV(GV.doc, VV.unquoted, FV, kV, VV.caseSensitive ? void 0 : VV => VV.toLowerCase(), lV)
    }
    class pV extends TV {
      constructor(VV) {
        super(VV)
      }
      nextMatch(VV, GV, FV) {
        let kV = cV(this.spec, VV, FV, VV.doc.length).nextOverlapping();
        if (kV.done) {
          let FV = Math.min(VV.doc.length, GV + this.spec.unquoted.length);
          kV = cV(this.spec, VV, 0, FV).nextOverlapping()
        }
        return kV.done || kV.value.from == GV && kV.value.to == FV ? null : kV.value
      }
      prevMatchInRange(VV, GV, FV) {
        for (let kV = FV;;) {
          let FV = Math.max(GV, kV - 1e4 - this.spec.unquoted.length),
            iV = cV(this.spec, VV, FV, kV),
            lV = null;
          for (; !iV.nextOverlapping().done;) lV = iV.value;
          if (lV) return lV;
          if (FV == GV) return null;
          kV -= 1e4
        }
      }
      prevMatch(VV, GV, FV) {
        let kV = this.prevMatchInRange(VV, 0, GV);
        return kV || (kV = this.prevMatchInRange(VV, Math.max(0, FV - this.spec.unquoted.length), VV.doc.length)), !kV || kV.from == GV && kV.to == FV ? null : kV
      }
      getReplacement(VV) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(VV, GV) {
        let FV = cV(this.spec, VV, 0, VV.doc.length),
          kV = [];
        for (; !FV.next().done;) {
          if (kV.length >= GV) return null;
          kV.push(FV.value)
        }
        return kV
      }
      highlight(VV, GV, FV, kV) {
        let iV = cV(this.spec, VV, Math.max(0, GV - this.spec.unquoted.length), Math.min(FV + this.spec.unquoted.length, VV.doc.length));
        for (; !iV.next().done;) kV(iV.value.from, iV.value.to)
      }
    }

    function aV(VV, GV, FV, kV) {
      let lV;
      var fV;
      return VV.wholeWord && (fV = GV.charCategorizer(GV.selection.main.head), lV = (VV, GV, FV) => !FV[0].length || (fV(BV(FV.input, FV.index)) != iV.h.Word || fV(mV(FV.input, FV.index)) != iV.h.Word) && (fV(mV(FV.input, FV.index + FV[0].length)) != iV.h.Word || fV(BV(FV.input, FV.index + FV[0].length)) != iV.h.Word)), VV.test && (lV = function(VV, GV, FV) {
        return (kV, iV, lV) => (!FV || FV(kV, iV, lV)) && VV(lV[0], GV, kV, iV)
      }(VV.test, GV, lV)), new dV(GV.doc, VV.search, {
        ignoreCase: !VV.caseSensitive,
        test: lV
      }, FV, kV)
    }

    function BV(VV, GV) {
      return VV.slice((0, iV.$)(VV, GV, !1), GV)
    }

    function mV(VV, GV) {
      return VV.slice(GV, (0, iV.$)(VV, GV))
    }
    class DV extends TV {
      nextMatch(VV, GV, FV) {
        let kV = aV(this.spec, VV, FV, VV.doc.length).next();
        return kV.done && (kV = aV(this.spec, VV, 0, GV).next()), kV.done ? null : kV.value
      }
      prevMatchInRange(VV, GV, FV) {
        for (let kV = 1;; kV++) {
          let iV = Math.max(GV, FV - 1e4 * kV),
            lV = aV(this.spec, VV, iV, FV),
            fV = null;
          for (; !lV.next().done;) fV = lV.value;
          if (fV && (iV == GV || fV.from > iV + 10)) return fV;
          if (iV == GV) return null
        }
      }
      prevMatch(VV, GV, FV) {
        return this.prevMatchInRange(VV, 0, GV) || this.prevMatchInRange(VV, FV, VV.doc.length)
      }
      getReplacement(VV) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((GV, FV) => {
          if ("&" == FV) return VV.match[0];
          if ("$" == FV) return "$";
          for (let kV = FV.length; kV > 0; kV--) {
            let GV = +FV.slice(0, kV);
            if (GV > 0 && GV < VV.match.length) return VV.match[GV] + FV.slice(kV)
          }
          return GV
        }))
      }
      matchAll(VV, GV) {
        let FV = aV(this.spec, VV, 0, VV.doc.length),
          kV = [];
        for (; !FV.next().done;) {
          if (kV.length >= GV) return null;
          kV.push(FV.value)
        }
        return kV
      }
      highlight(VV, GV, FV, kV) {
        let iV = aV(this.spec, VV, Math.max(0, GV - 250), Math.min(FV + 250, VV.doc.length));
        for (; !iV.next().done;) kV(iV.value.from, iV.value.to)
      }
    }
    const CV = iV.C.define(),
      UV = iV.C.define(),
      JV = iV.F.define({
        create: VV => new EV(sV(VV).create(), null),
        update(VV, GV) {
          for (let FV of GV.effects) FV.is(CV) ? VV = new EV(FV.value.create(), VV.panel) : FV.is(UV) && (VV = new EV(VV.query, FV.value ? xV : null));
          return VV
        },
        provide: VV => kV.tb.from(VV, (VV => VV.panel))
      });
    class EV {
      constructor(VV, GV) {
        this.query = VV, this.panel = GV
      }
    }
    const uV = kV.d.mark({
        class: "cm-searchMatch"
      }),
      rV = kV.d.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      ZV = kV.s.fromClass(class {
        constructor(VV) {
          this.view = VV, this.ZF = this.highlight(VV.state.field(JV))
        }
        update(VV) {
          let GV = VV.state.field(JV);
          (GV != VV.startState.field(JV) || VV.docChanged || VV.selectionSet || VV.viewportChanged) && (this.ZF = this.highlight(GV))
        }
        highlight(VV) {
          let {
            query: GV,
            panel: FV
          } = VV;
          if (!FV || !GV.spec.valid) return kV.d.none;
          let {
            view: lV
          } = this, fV = new iV.y;
          for (let kV = 0, iV = lV.visibleRanges, KV = iV.length; kV < KV; kV++) {
            let {
              from: VV,
              to: FV
            } = iV[kV];
            for (; kV < KV - 1 && FV > iV[kV + 1].from - 500;) FV = iV[++kV].to;
            GV.highlight(lV.state, VV, FV, ((VV, GV) => {
              let FV = lV.state.selection.ranges.some((FV => FV.from == VV && FV.to == GV));
              fV.add(VV, GV, FV ? rV : uV)
            }))
          }
          return fV.finish()
        }
      }, {
        ZF: VV => VV.ZF
      });

    function WV(VV) {
      return GV => {
        let FV = GV.state.field(JV, !1);
        return FV && FV.query.spec.valid ? VV(GV, FV) : bV(GV)
      }
    }
    const vV = WV(((VV, GV) => {
        let {
          query: FV
        } = GV, {
          to: kV
        } = VV.state.selection.main, lV = FV.nextMatch(VV.state, kV, kV);
        if (!lV) return !1;
        let fV = iV.k.single(lV.from, lV.to),
          KV = VV.state.facet(qV);
        return VV.dispatch({
          selection: fV,
          effects: [iG(VV, lV), KV.scrollToMatch(fV.main, VV)],
          userEvent: "select.search"
        }), zV(VV), !0
      })),
      SV = WV(((VV, GV) => {
        let {
          query: FV
        } = GV, {
          state: kV
        } = VV, {
          from: lV
        } = kV.selection.main, fV = FV.prevMatch(kV, lV, lV);
        if (!fV) return !1;
        let KV = iV.k.single(fV.from, fV.to),
          yV = VV.state.facet(qV);
        return VV.dispatch({
          selection: KV,
          effects: [iG(VV, fV), yV.scrollToMatch(KV.main, VV)],
          userEvent: "select.search"
        }), zV(VV), !0
      })),
      PV = WV(((VV, GV) => {
        let {
          query: FV
        } = GV, kV = FV.matchAll(VV.state, 1e3);
        return !(!kV || !kV.length) && (VV.dispatch({
          selection: iV.k.create(kV.map((VV => iV.k.range(VV.from, VV.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      HV = WV(((VV, GV) => {
        let {
          query: FV
        } = GV, {
          state: lV
        } = VV, {
          from: fV,
          to: KV
        } = lV.selection.main;
        if (lV.readOnly) return !1;
        let yV = FV.nextMatch(lV, fV, fV);
        if (!yV) return !1;
        let IV, dV, XV = yV,
          MV = [],
          LV = [];
        XV.from == fV && XV.to == KV && (dV = lV.toText(FV.getReplacement(XV)), MV.push({
          from: XV.from,
          to: XV.to,
          insert: dV
        }), XV = FV.nextMatch(lV, XV.from, XV.to), LV.push(kV.l.announce.of(lV.phrase("replaced match on line $", lV.doc.lineAt(fV).number) + ".")));
        let jV = VV.state.changes(MV);
        return XV && (IV = iV.k.single(XV.from, XV.to).map(jV), LV.push(iG(VV, XV)), LV.push(lV.facet(qV).scrollToMatch(IV.main, VV))), VV.dispatch({
          changes: jV,
          selection: IV,
          effects: LV,
          userEvent: "input.replace"
        }), !0
      })),
      nV = WV(((VV, GV) => {
        let {
          query: FV
        } = GV;
        if (VV.state.readOnly) return !1;
        let iV = FV.matchAll(VV.state, 1e9).map((VV => {
          let {
            from: GV,
            to: kV
          } = VV;
          return {
            from: GV,
            to: kV,
            insert: FV.getReplacement(VV)
          }
        }));
        if (!iV.length) return !1;
        let lV = VV.state.phrase("replaced $ matches", iV.length) + ".";
        return VV.dispatch({
          changes: iV,
          effects: kV.l.announce.of(lV),
          userEvent: "input.replace.all"
        }), !0
      }));

    function xV(VV) {
      return VV.state.facet(qV).createPanel(VV)
    }

    function sV(VV, GV) {
      var FV, kV, iV, lV, fV;
      let KV = VV.selection.main,
        yV = KV.empty || KV.to > KV.from + 100 ? "" : VV.sliceDoc(KV.from, KV.to);
      if (GV && !yV) return GV;
      let IV = VV.facet(qV);
      return new AV({
        search: (null !== (FV = null === GV || void 0 === GV ? void 0 : GV.literal) && void 0 !== FV ? FV : IV.literal) ? yV : yV.replace(/\n/g, "\\n"),
        caseSensitive: null !== (kV = null === GV || void 0 === GV ? void 0 : GV.caseSensitive) && void 0 !== kV ? kV : IV.caseSensitive,
        literal: null !== (iV = null === GV || void 0 === GV ? void 0 : GV.literal) && void 0 !== iV ? iV : IV.literal,
        regexp: null !== (lV = null === GV || void 0 === GV ? void 0 : GV.regexp) && void 0 !== lV ? lV : IV.regexp,
        wholeWord: null !== (fV = null === GV || void 0 === GV ? void 0 : GV.wholeWord) && void 0 !== fV ? fV : IV.wholeWord
      })
    }

    function NV(VV) {
      let GV = (0, kV.K)(VV, xV);
      return GV && GV.dom.querySelector("[main-field]")
    }

    function zV(VV) {
      let GV = NV(VV);
      GV && GV == VV.root.activeElement && GV.select()
    }
    const bV = VV => {
        let GV = VV.state.field(JV, !1);
        if (GV && GV.panel) {
          let FV = NV(VV);
          if (FV && FV != VV.root.activeElement) {
            let kV = sV(VV.state, GV.query.spec);
            kV.valid && VV.dispatch({
              effects: CV.of(kV)
            }), FV.focus(), FV.select()
          }
        } else VV.dispatch({
          effects: [UV.of(!0), GV ? CV.of(sV(VV.state, GV.query.spec)) : iV.C.appendConfig.of(fG)]
        });
        return !0
      },
      hV = VV => {
        let GV = VV.state.field(JV, !1);
        if (!GV || !GV.panel) return !1;
        let FV = (0, kV.K)(VV, xV);
        return FV && FV.dom.contains(VV.root.activeElement) && VV.focus(), VV.dispatch({
          effects: UV.of(!1)
        }), !0
      },
      QV = [{
        key: "Mod-f",
        run: bV,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: vV,
        shift: SV,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: vV,
        shift: SV,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: hV,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: VV => {
          let {
            state: GV,
            dispatch: FV
          } = VV, kV = GV.selection;
          if (kV.ranges.length > 1 || kV.main.empty) return !1;
          let {
            from: lV,
            to: fV
          } = kV.main, yV = [], IV = 0;
          for (let dV = new KV(GV.doc, GV.sliceDoc(lV, fV)); !dV.next().done;) {
            if (yV.length > 1e3) return !1;
            dV.value.from == lV && (IV = yV.length), yV.push(iV.k.range(dV.value.from, dV.value.to))
          }
          return FV(GV.update({
            selection: iV.k.create(yV, IV),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: VV => {
          let {
            state: GV
          } = VV, FV = String(GV.doc.lineAt(VV.state.selection.main.head).number), {
            close: lV,
            result: fV
          } = (0, kV.pb)(VV, {
            label: GV.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: FV
            },
            focus: !0,
            submitLabel: GV.phrase("go")
          });
          return fV.then((FV => {
            let fV = FV && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(FV.elements.line.value);
            if (!fV) return void VV.dispatch({
              effects: lV
            });
            let KV = GV.doc.lineAt(GV.selection.main.head),
              [, yV, IV, dV, XV] = fV,
              MV = dV ? +dV.slice(1) : 0,
              LV = IV ? +IV : KV.number;
            if (IV && XV) {
              let VV = LV / 100;
              yV && (VV = VV * ("-" == yV ? -1 : 1) + KV.number / GV.doc.lines), LV = Math.round(GV.doc.lines * VV)
            } else IV && yV && (LV = LV * ("-" == yV ? -1 : 1) + KV.number);
            let jV = GV.doc.line(Math.max(1, Math.min(GV.doc.lines, LV))),
              RV = iV.k.cursor(jV.from + Math.max(0, Math.min(MV, jV.length)));
            VV.dispatch({
              effects: [lV, kV.l.scrollIntoView(RV.from, {
                y: "center"
              })],
              selection: RV
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: VV => {
          let {
            state: GV,
            dispatch: FV
          } = VV, {
            ranges: lV
          } = GV.selection;
          if (lV.some((VV => VV.from === VV.to))) return (VV => {
            let {
              state: GV,
              dispatch: FV
            } = VV, {
              selection: kV
            } = GV, lV = iV.k.create(kV.ranges.map((VV => GV.wordAt(VV.head) || iV.k.cursor(VV.head))), kV.mainIndex);
            return !lV.eq(kV) && (FV(GV.update({
              selection: lV
            })), !0)
          })({
            state: GV,
            dispatch: FV
          });
          let fV = GV.sliceDoc(lV[0].from, lV[0].to);
          if (GV.selection.ranges.some((VV => GV.sliceDoc(VV.from, VV.to) != fV))) return !1;
          let yV = function(VV, GV) {
            let {
              main: FV,
              ranges: kV
            } = VV.selection, iV = VV.wordAt(FV.head), lV = iV && iV.from == FV.from && iV.to == FV.to;
            for (let fV = !1, yV = new KV(VV.doc, GV, kV[kV.length - 1].to);;) {
              if (yV.next(), !yV.done) {
                if (fV && kV.some((VV => VV.from == yV.value.from))) continue;
                if (lV) {
                  let GV = VV.wordAt(yV.value.from);
                  if (!GV || GV.from != yV.value.from || GV.to != yV.value.to) continue
                }
                return yV.value
              }
              if (fV) return null;
              yV = new KV(VV.doc, GV, 0, Math.max(0, kV[kV.length - 1].from - 1)), fV = !0
            }
          }(GV, fV);
          return !!yV && (FV(GV.update({
            selection: GV.selection.addRange(iV.k.range(yV.from, yV.to), !1),
            effects: kV.l.scrollIntoView(yV.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class VG {
      constructor(VV) {
        this.view = VV;
        let GV = this.query = VV.state.field(JV).query.spec;

        function FV(VV, GV, FV) {
          return (0, lV.e)("button", {
            class: "cm-button",
            name: VV,
            onclick: GV,
            type: "button"
          }, FV)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, lV.e)("input", {
          value: GV.search,
          placeholder: GG(VV, "Find"),
          "aria-label": GG(VV, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, lV.e)("input", {
          value: GV.replace,
          placeholder: GG(VV, "Replace"),
          "aria-label": GG(VV, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, lV.e)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: GV.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, lV.e)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: GV.regexp,
          onchange: this.commit
        }), this.wordField = (0, lV.e)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: GV.wholeWord,
          onchange: this.commit
        }), this.dom = (0, lV.e)("div", {
          onkeydown: VV => this.keydown(VV),
          class: "cm-search"
        }, [this.searchField, FV("next", (() => vV(VV)), [GG(VV, "next")]), FV("prev", (() => SV(VV)), [GG(VV, "previous")]), FV("select", (() => PV(VV)), [GG(VV, "all")]), (0, lV.e)("label", null, [this.caseField, GG(VV, "match case")]), (0, lV.e)("label", null, [this.reField, GG(VV, "regexp")]), (0, lV.e)("label", null, [this.wordField, GG(VV, "by word")]), ...VV.state.readOnly ? [] : [(0, lV.e)("br"), this.replaceField, FV("replace", (() => HV(VV)), [GG(VV, "replace")]), FV("replaceAll", (() => nV(VV)), [GG(VV, "replace all")])], (0, lV.e)("button", {
          name: "close",
          onclick: () => hV(VV),
          "aria-label": GG(VV, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let VV = new AV({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        VV.eq(this.query) || (this.query = VV, this.view.dispatch({
          effects: CV.of(VV)
        }))
      }
      keydown(VV) {
        (0, kV.lb)(this.view, VV, "search-panel") ? VV.preventDefault(): 13 == VV.keyCode && VV.target == this.searchField ? (VV.preventDefault(), (VV.shiftKey ? SV : vV)(this.view)) : 13 == VV.keyCode && VV.target == this.replaceField && (VV.preventDefault(), HV(this.view))
      }
      update(VV) {
        for (let GV of VV.transactions)
          for (let VV of GV.effects) VV.is(CV) && !VV.value.eq(this.query) && this.setQuery(VV.value)
      }
      setQuery(VV) {
        this.query = VV, this.searchField.value = VV.search, this.replaceField.value = VV.replace, this.caseField.checked = VV.caseSensitive, this.reField.checked = VV.regexp, this.wordField.checked = VV.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(qV).top
      }
    }

    function GG(VV, GV) {
      return VV.state.phrase(GV)
    }
    const FG = 30,
      kG = /[\s\.,:;?!]/;

    function iG(VV, GV) {
      let {
        from: FV,
        to: iV
      } = GV, lV = VV.state.doc.lineAt(FV), fV = VV.state.doc.lineAt(iV).to, KV = Math.max(lV.from, FV - FG), yV = Math.min(fV, iV + FG), IV = VV.state.sliceDoc(KV, yV);
      if (KV != lV.from)
        for (let kV = 0; kV < FG; kV++)
          if (!kG.test(IV[kV + 1]) && kG.test(IV[kV])) {
            IV = IV.slice(kV);
            break
          } if (yV != fV)
        for (let kV = IV.length - 1; kV > IV.length - FG; kV--)
          if (!kG.test(IV[kV - 1]) && kG.test(IV[kV])) {
            IV = IV.slice(0, kV);
            break
          } return kV.l.announce.of(`${VV.state.phrase("current match")}. ${IV} ${VV.state.phrase("on line")} ${lV.number}.`)
    }
    const lG = kV.l.baseTheme({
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
      fG = [JV, iV.u.low(ZV), lG]
  },
  54467: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => DV,
      h: () => IG,
      l: () => ci,
      p: () => If,
      s: () => zG,
      w: () => BV,
      y: () => Dl,
      C: () => Qi,
      G: () => yl,
      K: () => Ql,
      L: () => zl,
      N: () => jf,
      T: () => ol,
      Q: () => Jf,
      X: () => el,
      _: () => Nl,
      bb: () => Ei,
      cb: () => mf,
      eb: () => nG,
      fb: () => Al,
      ib: () => al,
      lb: () => Zi,
      pb: () => lf,
      tb: () => kf,
      ub: () => Sl
    });
    for (var kV = FV(54460), iV = FV(54469), lV = {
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
      }, fV = {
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
      }, KV = "undefined" != typeof navigator && /Mac/.test(navigator.platform), yV = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), IV = 0; IV < 10; IV++) lV[48 + IV] = lV[96 + IV] = String(IV);
    for (IV = 1; IV <= 24; IV++) lV[IV + 111] = "F" + IV;
    for (IV = 65; IV <= 90; IV++) lV[IV] = String.fromCharCode(IV + 32), fV[IV] = String.fromCharCode(IV);
    for (var dV in lV) fV.hasOwnProperty(dV) || (fV[dV] = lV[dV]);
    var XV = FV(54477);
    let MV = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      LV = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const jV = /Edge\/(\d+)/.exec(MV.userAgent),
      RV = /MSIE \d/.test(MV.userAgent),
      eV = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(MV.userAgent),
      gV = !!(RV || eV || jV),
      YV = !gV && /gecko\/(\d+)/i.test(MV.userAgent),
      wV = !gV && /Chrome\/(\d+)/.exec(MV.userAgent),
      oV = "webkitFontSmoothing" in LV.documentElement.style,
      OV = !gV && /Apple Computer/.test(MV.vendor),
      tV = OV && (/Mobile\/\w+/.test(MV.userAgent) || MV.maxTouchPoints > 2);
    var qV = {
      mac: tV || /Mac/.test(MV.platform),
      windows: /Win/.test(MV.platform),
      linux: /Linux|X11/.test(MV.platform),
      ie: gV,
      ie_version: RV ? LV.documentMode || 6 : eV ? +eV[1] : jV ? +jV[1] : 0,
      gecko: YV,
      gecko_version: YV ? +(/Firefox\/(\d+)/.exec(MV.userAgent) || [0, 0])[1] : 0,
      chrome: !!wV,
      chrome_version: wV ? +wV[1] : 0,
      ios: tV,
      android: /Android\b/.test(MV.userAgent),
      webkit: oV,
      webkit_version: oV ? +(/\bAppleWebKit\/(\d+)/.exec(MV.userAgent) || [0, 0])[1] : 0,
      safari: OV,
      safari_version: OV ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(MV.userAgent) || [0, 0])[1] : 0,
      tabSize: null != LV.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function AV(VV, GV) {
      for (let FV in VV) "class" == FV && GV.class ? GV.class += " " + VV.class : "style" == FV && GV.style ? GV.style += ";" + VV.style : GV[FV] = VV[FV];
      return GV
    }
    const TV = Object.create(null);

    function cV(VV, GV, FV) {
      if (VV == GV) return !0;
      VV || (VV = TV), GV || (GV = TV);
      let kV = Object.keys(VV),
        iV = Object.keys(GV);
      if (kV.length - (FV && kV.indexOf(FV) > -1 ? 1 : 0) != iV.length - (FV && iV.indexOf(FV) > -1 ? 1 : 0)) return !1;
      for (let lV of kV)
        if (lV != FV && (-1 == iV.indexOf(lV) || VV[lV] !== GV[lV])) return !1;
      return !0
    }

    function pV(VV, GV, FV) {
      let kV = !1;
      if (GV)
        for (let iV in GV) FV && iV in FV || (kV = !0, "style" == iV ? VV.style.cssText = "" : VV.removeAttribute(iV));
      if (FV)
        for (let iV in FV) GV && GV[iV] == FV[iV] || (kV = !0, "style" == iV ? VV.style.cssText = FV[iV] : VV.setAttribute(iV, FV[iV]));
      return kV
    }

    function aV(VV) {
      let GV = Object.create(null);
      for (let FV = 0; FV < VV.attributes.length; FV++) {
        let kV = VV.attributes[FV];
        GV[kV.name] = kV.value
      }
      return GV
    }
    class BV {
      eq(VV) {
        return !1
      }
      updateDOM(VV, GV, FV) {
        return !1
      }
      compare(VV) {
        return this == VV || this.constructor == VV.constructor && this.eq(VV)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(VV) {
        return !0
      }
      coordsAt(VV, GV, FV) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(VV) {}
    }
    var mV = function(VV) {
      return VV[VV.Text = 0] = "Text", VV[VV.WidgetBefore = 1] = "WidgetBefore", VV[VV.WidgetAfter = 2] = "WidgetAfter", VV[VV.WidgetRange = 3] = "WidgetRange", VV
    }(mV || (mV = {}));
    class DV extends kV.B {
      constructor(VV, GV, FV, kV) {
        super(), this.startSide = VV, this.endSide = GV, this.widget = FV, this.spec = kV
      }
      get heightRelevant() {
        return !1
      }
      static mark(VV) {
        return new CV(VV)
      }
      static widget(VV) {
        let GV = Math.max(-1e4, Math.min(1e4, VV.side || 0)),
          FV = !!VV.block;
        return GV += FV && !VV.inlineOrder ? GV > 0 ? 3e8 : -4e8 : GV > 0 ? 1e8 : -1e8, new JV(VV, GV, GV, FV, VV.widget || null, !1)
      }
      static replace(VV) {
        let GV, FV, kV = !!VV.block;
        if (VV.isBlockGap) GV = -5e8, FV = 4e8;
        else {
          let {
            start: iV,
            end: lV
          } = EV(VV, kV);
          GV = (iV ? kV ? -3e8 : -1 : 5e8) - 1, FV = 1 + (lV ? kV ? 2e8 : 1 : -6e8)
        }
        return new JV(VV, GV, FV, kV, VV.widget || null, !0)
      }
      static line(VV) {
        return new UV(VV)
      }
      static set(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return kV.z.of(VV, GV)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    DV.none = kV.z.empty;
    class CV extends DV {
      constructor(VV) {
        let {
          start: GV,
          end: FV
        } = EV(VV);
        super(GV ? -1 : 5e8, FV ? 1 : -6e8, null, VV), this.tagName = VV.tagName || "span", this.attrs = VV.class && VV.attributes ? AV(VV.attributes, {
          class: VV.class
        }) : VV.class ? {
          class: VV.class
        } : VV.attributes || TV
      }
      eq(VV) {
        return this == VV || VV instanceof CV && this.tagName == VV.tagName && cV(this.attrs, VV.attrs)
      }
      range(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV;
        if (VV >= GV) throw new RangeError("Mark decorations may not be empty");
        return super.range(VV, GV)
      }
    }
    CV.prototype.point = !1;
    class UV extends DV {
      constructor(VV) {
        super(-2e8, -2e8, null, VV)
      }
      eq(VV) {
        return VV instanceof UV && this.spec.class == VV.spec.class && cV(this.spec.attributes, VV.spec.attributes)
      }
      range(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV;
        if (GV != VV) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(VV, GV)
      }
    }
    UV.prototype.mapMode = kV.q.TrackBefore, UV.prototype.point = !0;
    class JV extends DV {
      constructor(VV, GV, FV, iV, lV, fV) {
        super(GV, FV, lV, VV), this.block = iV, this.isReplace = fV, this.mapMode = iV ? GV <= 0 ? kV.q.TrackBefore : kV.q.TrackAfter : kV.q.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? mV.WidgetRange : this.startSide <= 0 ? mV.WidgetBefore : mV.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(VV) {
        return VV instanceof JV && (GV = this.widget, FV = VV.widget, GV == FV || !!(GV && FV && GV.compare(FV))) && this.block == VV.block && this.startSide == VV.startSide && this.endSide == VV.endSide;
        var GV, FV
      }
      range(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV;
        if (this.isReplace && (VV > GV || VV == GV && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && GV != VV) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(VV, GV)
      }
    }

    function EV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: FV,
          inclusiveEnd: kV
        } = VV;
      return null == FV && (FV = VV.inclusive), null == kV && (kV = VV.inclusive), {
        start: null !== FV && void 0 !== FV ? FV : GV,
        end: null !== kV && void 0 !== kV ? kV : GV
      }
    }

    function uV(VV, GV, FV) {
      let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        iV = FV.length - 1;
      iV >= 0 && FV[iV] + kV >= VV ? FV[iV] = Math.max(FV[iV], GV) : FV.push(VV, GV)
    }
    JV.prototype.point = !0;
    class rV extends kV.B {
      constructor(VV, GV) {
        super(), this.tagName = VV, this.attributes = GV
      }
      eq(VV) {
        return VV == this || VV instanceof rV && this.tagName == VV.tagName && cV(this.attributes, VV.attributes)
      }
      static create(VV) {
        return new rV(VV.tagName, VV.attributes || TV)
      }
      static set(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return kV.z.of(VV, GV)
      }
    }

    function ZV(VV) {
      let GV;
      return GV = 11 == VV.nodeType ? VV.getSelection ? VV : VV.ownerDocument : VV, GV.getSelection()
    }

    function WV(VV, GV) {
      return !!GV && (VV == GV || VV.contains(1 != GV.nodeType ? GV.parentNode : GV))
    }

    function vV(VV, GV) {
      if (!GV.anchorNode) return !1;
      try {
        return WV(VV, GV.anchorNode)
      } catch (FV) {
        return !1
      }
    }

    function SV(VV) {
      return 3 == VV.nodeType ? kG(VV, 0, VV.nodeValue.length).getClientRects() : 1 == VV.nodeType ? VV.getClientRects() : []
    }

    function PV(VV, GV, FV, kV) {
      return !!FV && (xV(VV, GV, FV, kV, -1) || xV(VV, GV, FV, kV, 1))
    }

    function HV(VV) {
      for (var GV = 0;; GV++)
        if (!(VV = VV.previousSibling)) return GV
    }

    function nV(VV) {
      return 1 == VV.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(VV.nodeName)
    }

    function xV(VV, GV, FV, kV, iV) {
      for (;;) {
        if (VV == FV && GV == kV) return !0;
        if (GV == (iV < 0 ? 0 : sV(VV))) {
          if ("DIV" == VV.nodeName) return !1;
          let FV = VV.parentNode;
          if (!FV || 1 != FV.nodeType) return !1;
          GV = HV(VV) + (iV < 0 ? 0 : 1), VV = FV
        } else {
          if (1 != VV.nodeType) return !1;
          if (1 == (VV = VV.childNodes[GV + (iV < 0 ? -1 : 0)]).nodeType && "false" == VV.contentEditable) return !1;
          GV = iV < 0 ? sV(VV) : 0
        }
      }
    }

    function sV(VV) {
      return 3 == VV.nodeType ? VV.nodeValue.length : VV.childNodes.length
    }

    function NV(VV, GV) {
      let FV = GV ? VV.left : VV.right;
      return {
        left: FV,
        right: FV,
        top: VV.top,
        bottom: VV.bottom
      }
    }

    function zV(VV) {
      let GV = VV.visualViewport;
      return GV ? {
        left: 0,
        right: GV.width,
        top: 0,
        bottom: GV.height
      } : {
        left: 0,
        right: VV.innerWidth,
        top: 0,
        bottom: VV.innerHeight
      }
    }

    function bV(VV, GV) {
      let FV = GV.width / VV.offsetWidth,
        kV = GV.height / VV.offsetHeight;
      return (FV > .995 && FV < 1.005 || !isFinite(FV) || Math.abs(GV.width - VV.offsetWidth) < 1) && (FV = 1), (kV > .995 && kV < 1.005 || !isFinite(kV) || Math.abs(GV.height - VV.offsetHeight) < 1) && (kV = 1), {
        scaleX: FV,
        scaleY: kV
      }
    }

    function hV(VV) {
      let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        FV = VV.ownerDocument,
        kV = null,
        iV = null;
      for (let lV = VV.parentNode; lV && (lV != FV.body && (GV && !kV || !iV));)
        if (1 == lV.nodeType) !iV && lV.scrollHeight > lV.clientHeight && (iV = lV), GV && !kV && lV.scrollWidth > lV.clientWidth && (kV = lV), lV = lV.assignedSlot || lV.parentNode;
        else {
          if (11 != lV.nodeType) break;
          lV = lV.host
        } return {
        x: kV,
        y: iV
      }
    }
    rV.prototype.startSide = rV.prototype.endSide = -1;
    class QV {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(VV) {
        return this.anchorNode == VV.anchorNode && this.anchorOffset == VV.anchorOffset && this.focusNode == VV.focusNode && this.focusOffset == VV.focusOffset
      }
      setRange(VV) {
        let {
          anchorNode: GV,
          focusNode: FV
        } = VV;
        this.set(GV, Math.min(VV.anchorOffset, GV ? sV(GV) : 0), FV, Math.min(VV.focusOffset, FV ? sV(FV) : 0))
      }
      set(VV, GV, FV, kV) {
        this.anchorNode = VV, this.anchorOffset = GV, this.focusNode = FV, this.focusOffset = kV
      }
    }
    let VG, GG = null;

    function FG(VV) {
      if (VV.setActive) return VV.setActive();
      if (GG) return VV.focus(GG);
      let GV = [];
      for (let FV = VV; FV && (GV.push(FV, FV.scrollTop, FV.scrollLeft), FV != FV.ownerDocument); FV = FV.parentNode);
      if (VV.focus(null == GG ? {
          get preventScroll() {
            return GG = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !GG) {
        GG = !1;
        for (let VV = 0; VV < GV.length;) {
          let FV = GV[VV++],
            kV = GV[VV++],
            iV = GV[VV++];
          FV.scrollTop != kV && (FV.scrollTop = kV), FV.scrollLeft != iV && (FV.scrollLeft = iV)
        }
      }
    }

    function kG(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GV,
        kV = VG || (VG = document.createRange());
      return kV.setEnd(VV, FV), kV.setStart(VV, GV), kV
    }

    function iG(VV, GV, FV, kV) {
      let iV = {
        key: GV,
        code: GV,
        keyCode: FV,
        which: FV,
        cancelable: !0
      };
      kV && ({
        altKey: iV.altKey,
        ctrlKey: iV.ctrlKey,
        shiftKey: iV.shiftKey,
        metaKey: iV.metaKey
      } = kV);
      let lV = new KeyboardEvent("keydown", iV);
      lV.synthetic = !0, VV.dispatchEvent(lV);
      let fV = new KeyboardEvent("keyup", iV);
      return fV.synthetic = !0, VV.dispatchEvent(fV), lV.defaultPrevented || fV.defaultPrevented
    }

    function lG(VV) {
      return VV instanceof Window ? VV.pageYOffset > Math.max(0, VV.document.documentElement.scrollHeight - VV.innerHeight - 4) : VV.scrollTop > Math.max(1, VV.scrollHeight - VV.clientHeight - 4)
    }

    function fG(VV, GV) {
      for (let FV = VV, kV = GV;;) {
        if (3 == FV.nodeType && kV > 0) return {
          node: FV,
          offset: kV
        };
        if (1 == FV.nodeType && kV > 0) {
          if ("false" == FV.contentEditable) return null;
          FV = FV.childNodes[kV - 1], kV = sV(FV)
        } else {
          if (!FV.parentNode || nV(FV)) return null;
          kV = HV(FV), FV = FV.parentNode
        }
      }
    }

    function KG(VV, GV) {
      for (let FV = VV, kV = GV;;) {
        if (3 == FV.nodeType && kV < FV.nodeValue.length) return {
          node: FV,
          offset: kV
        };
        if (1 == FV.nodeType && kV < FV.childNodes.length) {
          if ("false" == FV.contentEditable) return null;
          FV = FV.childNodes[kV], kV = 0
        } else {
          if (!FV.parentNode || nV(FV)) return null;
          kV = HV(FV) + 1, FV = FV.parentNode
        }
      }
    }
    qV.safari && qV.safari_version >= 26 && (GG = !1);
    class yG {
      constructor(VV, GV) {
        let FV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = VV, this.offset = GV, this.precise = FV
      }
      static before(VV, GV) {
        return new yG(VV.parentNode, HV(VV), GV)
      }
      static after(VV, GV) {
        return new yG(VV.parentNode, HV(VV) + 1, GV)
      }
    }
    var IG = function(VV) {
      return VV[VV.LTR = 0] = "LTR", VV[VV.RTL = 1] = "RTL", VV
    }(IG || (IG = {}));
    const dG = IG.LTR,
      XG = IG.RTL;

    function MG(VV) {
      let GV = [];
      for (let FV = 0; FV < VV.length; FV++) GV.push(1 << +VV[FV]);
      return GV
    }
    const LG = MG("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      jG = MG("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      RG = Object.create(null),
      eG = [];
    for (let Ef of ["()", "[]", "{}"]) {
      let VV = Ef.charCodeAt(0),
        GV = Ef.charCodeAt(1);
      RG[VV] = GV, RG[GV] = -VV
    }

    function gG(VV) {
      return VV <= 247 ? LG[VV] : 1424 <= VV && VV <= 1524 ? 2 : 1536 <= VV && VV <= 1785 ? jG[VV - 1536] : 1774 <= VV && VV <= 2220 ? 4 : 8192 <= VV && VV <= 8204 ? 256 : 64336 <= VV && VV <= 65023 ? 4 : 1
    }
    const YG = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class wG {
      get dir() {
        return this.level % 2 ? XG : dG
      }
      constructor(VV, GV, FV) {
        this.from = VV, this.to = GV, this.level = FV
      }
      side(VV, GV) {
        return this.dir == GV == VV ? this.to : this.from
      }
      forward(VV, GV) {
        return VV == (this.dir == GV)
      }
      static find(VV, GV, FV, kV) {
        let iV = -1;
        for (let lV = 0; lV < VV.length; lV++) {
          let fV = VV[lV];
          if (fV.from <= GV && fV.to >= GV) {
            if (fV.level == FV) return lV;
            (iV < 0 || (0 != kV ? kV < 0 ? fV.from < GV : fV.to > GV : VV[iV].level > fV.level)) && (iV = lV)
          }
        }
        if (iV < 0) throw new RangeError("Index out of range");
        return iV
      }
    }

    function oG(VV, GV) {
      if (VV.length != GV.length) return !1;
      for (let FV = 0; FV < VV.length; FV++) {
        let kV = VV[FV],
          iV = GV[FV];
        if (kV.from != iV.from || kV.to != iV.to || kV.direction != iV.direction || !oG(kV.inner, iV.inner)) return !1
      }
      return !0
    }
    const OG = [];

    function tG(VV, GV, FV, kV, iV, lV, fV) {
      let KV = kV % 2 ? 2 : 1;
      if (kV % 2 == iV % 2)
        for (let yV = GV, IV = 0; yV < FV;) {
          let GV = !0,
            dV = !1;
          if (IV == lV.length || yV < lV[IV].from) {
            let VV = OG[yV];
            VV != KV && (GV = !1, dV = 16 == VV)
          }
          let XV = GV || 1 != KV ? null : [],
            MV = GV ? kV : kV + 1,
            LV = yV;
          VV: for (;;)
            if (IV < lV.length && LV == lV[IV].from) {
              if (dV) break VV;
              let jV = lV[IV];
              if (!GV)
                for (let VV = jV.to, GV = IV + 1;;) {
                  if (VV == FV) break VV;
                  if (!(GV < lV.length && lV[GV].from == VV)) {
                    if (OG[VV] == KV) break VV;
                    break
                  }
                  VV = lV[GV++].to
                }
              if (IV++, XV) XV.push(jV);
              else {
                jV.from > yV && fV.push(new wG(yV, jV.from, MV)), qG(VV, jV.direction == dG != !(MV % 2) ? kV + 1 : kV, iV, jV.inner, jV.from, jV.to, fV), yV = jV.to
              }
              LV = jV.to
            } else {
              if (LV == FV || (GV ? OG[LV] != KV : OG[LV] == KV)) break;
              LV++
            } XV ? tG(VV, yV, LV, kV + 1, iV, XV, fV) : yV < LV && fV.push(new wG(yV, LV, MV)), yV = LV
        } else
          for (let yV = FV, IV = lV.length; yV > GV;) {
            let FV = !0,
              dV = !1;
            if (!IV || yV > lV[IV - 1].to) {
              let VV = OG[yV - 1];
              VV != KV && (FV = !1, dV = 16 == VV)
            }
            let XV = FV || 1 != KV ? null : [],
              MV = FV ? kV : kV + 1,
              LV = yV;
            VV: for (;;)
              if (IV && LV == lV[IV - 1].to) {
                if (dV) break VV;
                let jV = lV[--IV];
                if (!FV)
                  for (let VV = jV.from, FV = IV;;) {
                    if (VV == GV) break VV;
                    if (!FV || lV[FV - 1].to != VV) {
                      if (OG[VV - 1] == KV) break VV;
                      break
                    }
                    VV = lV[--FV].from
                  }
                if (XV) XV.push(jV);
                else {
                  jV.to < yV && fV.push(new wG(jV.to, yV, MV)), qG(VV, jV.direction == dG != !(MV % 2) ? kV + 1 : kV, iV, jV.inner, jV.from, jV.to, fV), yV = jV.from
                }
                LV = jV.from
              } else {
                if (LV == GV || (FV ? OG[LV - 1] != KV : OG[LV - 1] == KV)) break;
                LV--
              } XV ? tG(VV, LV, yV, kV + 1, iV, XV, fV) : LV < yV && fV.push(new wG(LV, yV, MV)), yV = LV
          }
    }

    function qG(VV, GV, FV, kV, iV, lV, fV) {
      let KV = GV % 2 ? 2 : 1;
      ! function(VV, GV, FV, kV, iV) {
        for (let lV = 0; lV <= kV.length; lV++) {
          let fV = lV ? kV[lV - 1].to : GV,
            KV = lV < kV.length ? kV[lV].from : FV,
            yV = lV ? 256 : iV;
          for (let GV = fV, FV = yV, kV = yV; GV < KV; GV++) {
            let iV = gG(VV.charCodeAt(GV));
            512 == iV ? iV = FV : 8 == iV && 4 == kV && (iV = 16), OG[GV] = 4 == iV ? 2 : iV, 7 & iV && (kV = iV), FV = iV
          }
          for (let VV = fV, GV = yV, kV = yV; VV < KV; VV++) {
            let iV = OG[VV];
            if (128 == iV) VV < KV - 1 && GV == OG[VV + 1] && 24 & GV ? iV = OG[VV] = GV : OG[VV] = 256;
            else if (64 == iV) {
              let iV = VV + 1;
              for (; iV < KV && 64 == OG[iV];) iV++;
              let lV = VV && 8 == GV || iV < FV && 8 == OG[iV] ? 1 == kV ? 1 : 8 : 256;
              for (let GV = VV; GV < iV; GV++) OG[GV] = lV;
              VV = iV - 1
            } else 8 == iV && 1 == kV && (OG[VV] = 1);
            GV = iV, 7 & iV && (kV = iV)
          }
        }
      }(VV, iV, lV, kV, KV),
      function(VV, GV, FV, kV, iV) {
        let lV = 1 == iV ? 2 : 1;
        for (let fV = 0, KV = 0, yV = 0; fV <= kV.length; fV++) {
          let IV = fV ? kV[fV - 1].to : GV,
            dV = fV < kV.length ? kV[fV].from : FV;
          for (let GV, FV, kV, fV = IV; fV < dV; fV++)
            if (FV = RG[GV = VV.charCodeAt(fV)])
              if (FV < 0) {
                for (let VV = KV - 3; VV >= 0; VV -= 3)
                  if (eG[VV + 1] == -FV) {
                    let GV = eG[VV + 2],
                      FV = 2 & GV ? iV : 4 & GV ? 1 & GV ? lV : iV : 0;
                    FV && (OG[fV] = OG[eG[VV]] = FV), KV = VV;
                    break
                  }
              } else {
                if (189 == eG.length) break;
                eG[KV++] = fV, eG[KV++] = GV, eG[KV++] = yV
              }
          else if (2 == (kV = OG[fV]) || 1 == kV) {
            let VV = kV == iV;
            yV = VV ? 0 : 1;
            for (let GV = KV - 3; GV >= 0; GV -= 3) {
              let FV = eG[GV + 2];
              if (2 & FV) break;
              if (VV) eG[GV + 2] |= 2;
              else {
                if (4 & FV) break;
                eG[GV + 2] |= 4
              }
            }
          }
        }
      }(VV, iV, lV, kV, KV),
      function(VV, GV, FV, kV) {
        for (let iV = 0, lV = kV; iV <= FV.length; iV++) {
          let fV = iV ? FV[iV - 1].to : VV,
            KV = iV < FV.length ? FV[iV].from : GV;
          for (let yV = fV; yV < KV;) {
            let fV = OG[yV];
            if (256 == fV) {
              let fV = yV + 1;
              for (;;)
                if (fV == KV) {
                  if (iV == FV.length) break;
                  fV = FV[iV++].to, KV = iV < FV.length ? FV[iV].from : GV
                } else {
                  if (256 != OG[fV]) break;
                  fV++
                } let IV = 1 == lV,
                dV = IV == (1 == (fV < GV ? OG[fV] : kV)) ? IV ? 1 : 2 : kV;
              for (let GV = fV, kV = iV, lV = kV ? FV[kV - 1].to : VV; GV > yV;) GV == lV && (GV = FV[--kV].from, lV = kV ? FV[kV - 1].to : VV), OG[--GV] = dV;
              yV = fV
            } else lV = fV, yV++
          }
        }
      }(iV, lV, kV, KV), tG(VV, iV, lV, GV, FV, kV, fV)
    }

    function AG(VV, GV, FV) {
      if (!VV) return [new wG(0, 0, GV == XG ? 1 : 0)];
      if (GV == dG && !FV.length && !YG.test(VV)) return TG(VV.length);
      if (FV.length)
        for (; VV.length > OG.length;) OG[OG.length] = 256;
      let kV = [],
        iV = GV == dG ? 0 : 1;
      return qG(VV, iV, iV, FV, 0, VV.length, kV), kV
    }

    function TG(VV) {
      return [new wG(0, VV, 0)]
    }
    let cG = "";

    function pG(VV, GV, FV, iV, lV) {
      var fV;
      let KV = iV.head - VV.from,
        yV = wG.find(GV, KV, null !== (fV = iV.bidiLevel) && void 0 !== fV ? fV : -1, iV.assoc),
        IV = GV[yV],
        dV = IV.side(lV, FV);
      if (KV == dV) {
        let VV = yV += lV ? 1 : -1;
        if (VV < 0 || VV >= GV.length) return null;
        IV = GV[yV = VV], KV = IV.side(!lV, FV), dV = IV.side(lV, FV)
      }
      let XV = (0, kV.$)(VV.text, KV, IV.forward(lV, FV));
      (XV < IV.from || XV > IV.to) && (XV = dV), cG = VV.text.slice(Math.min(KV, XV), Math.max(KV, XV));
      let MV = yV == (lV ? GV.length - 1 : 0) ? null : GV[yV + (lV ? 1 : -1)];
      return MV && XV == dV && MV.level + (lV ? 0 : 1) < IV.level ? kV.k.cursor(MV.side(!lV, FV) + VV.from, MV.forward(lV, FV) ? 1 : -1, MV.level) : kV.k.cursor(XV + VV.from, IV.forward(lV, FV) ? -1 : 1, IV.level)
    }

    function aG(VV, GV, FV) {
      for (let kV = GV; kV < FV; kV++) {
        let GV = gG(VV.charCodeAt(kV));
        if (1 == GV) return dG;
        if (2 == GV || 4 == GV) return XG
      }
      return dG
    }
    const BG = kV.p.define(),
      mG = kV.p.define(),
      DG = kV.p.define(),
      CG = kV.p.define(),
      UG = kV.p.define(),
      JG = kV.p.define(),
      EG = kV.p.define(),
      uG = kV.p.define(),
      rG = kV.p.define(),
      ZG = kV.p.define({
        combine: VV => VV.some((VV => VV))
      }),
      WG = kV.p.define({
        combine: VV => VV.some((VV => VV))
      }),
      vG = kV.p.define();
    class SG {
      constructor(VV, GV, FV, kV, iV) {
        let lV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = VV, this.y = GV, this.x = FV, this.yMargin = kV, this.xMargin = iV, this.isSnapshot = lV
      }
      map(VV) {
        return VV.empty ? this : new SG(this.range.map(VV), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(VV) {
        return this.range.to <= VV.doc.length ? this : new SG(kV.k.cursor(VV.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const PG = kV.C.define({
        map: (VV, GV) => VV.map(GV)
      }),
      HG = kV.C.define();

    function nG(VV, GV, FV) {
      let kV = VV.facet(CG);
      kV.length ? kV[0](GV) : window.onerror && window.onerror(String(GV), FV, void 0, void 0, GV) || (FV ? console.error(FV + ":", GV) : console.error(GV))
    }
    const xG = kV.p.define({
      combine: VV => !VV.length || VV[0]
    });
    let sG = 0;
    const NG = kV.p.define({
      combine: VV => VV.filter(((GV, FV) => {
        for (let kV = 0; kV < FV; kV++)
          if (VV[kV].plugin == GV.plugin) return !1;
        return !0
      }))
    });
    class zG {
      constructor(VV, GV, FV, kV, iV) {
        this.id = VV, this.create = GV, this.domEventHandlers = FV, this.domEventObservers = kV, this.baseExtensions = iV(this), this.extension = this.baseExtensions.concat(NG.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(VV) {
        return this.baseExtensions.concat(NG.of({
          plugin: this,
          arg: VV
        }))
      }
      static define(VV, GV) {
        const {
          eventHandlers: FV,
          eventObservers: kV,
          provide: iV,
          ZF: lV
        } = GV || {};
        return new zG(sG++, VV, FV, kV, (VV => {
          let GV = [];
          return lV && GV.push(VF.of((GV => {
            let FV = GV.plugin(VV);
            return FV ? lV(FV) : DV.none
          }))), iV && GV.push(iV(VV)), GV
        }))
      }
      static fromClass(VV, GV) {
        return zG.define(((GV, FV) => new VV(GV, FV)), GV)
      }
    }
    class bG {
      constructor(VV) {
        this.spec = VV, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(VV) {
        if (this.value) {
          if (this.mustUpdate) {
            let VV = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(VV)
            } catch (GV) {
              if (nG(VV.state, GV, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (FV) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(VV, this.spec.arg)
        } catch (GV) {
          nG(VV.state, GV, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(VV) {
        var GV;
        if (null === (GV = this.value) || void 0 === GV ? void 0 : GV.destroy) try {
          this.value.destroy()
        } catch (FV) {
          nG(VV.state, FV, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const hG = kV.p.define(),
      QG = kV.p.define(),
      VF = kV.p.define(),
      GF = kV.p.define(),
      FF = kV.p.define(),
      kF = kV.p.define(),
      iF = kV.p.define();

    function lF(VV, GV) {
      let FV = VV.state.facet(iF);
      if (!FV.length) return FV;
      let iV = FV.map((GV => GV instanceof Function ? GV(VV) : GV)),
        lV = [];
      return kV.z.spans(iV, GV.from, GV.to, {
        point() {},
        span(VV, FV, kV, iV) {
          let fV = VV - GV.from,
            KV = FV - GV.from,
            yV = lV;
          for (let lV = kV.length - 1; lV >= 0; lV--, iV--) {
            let VV, FV = kV[lV].spec.bidiIsolate;
            if (null == FV && (FV = aG(GV.text, fV, KV)), iV > 0 && yV.length && (VV = yV[yV.length - 1]).to == fV && VV.direction == FV) VV.to = KV, yV = VV.inner;
            else {
              let VV = {
                from: fV,
                to: KV,
                direction: FV,
                inner: []
              };
              yV.push(VV), yV = VV.inner
            }
          }
        }
      }), lV
    }
    const fF = kV.p.define();

    function KF(VV) {
      let GV = 0,
        FV = 0,
        kV = 0,
        iV = 0;
      for (let lV of VV.state.facet(fF)) {
        let fV = lV(VV);
        fV && (null != fV.left && (GV = Math.max(GV, fV.left)), null != fV.right && (FV = Math.max(FV, fV.right)), null != fV.top && (kV = Math.max(kV, fV.top)), null != fV.bottom && (iV = Math.max(iV, fV.bottom)))
      }
      return {
        left: GV,
        right: FV,
        top: kV,
        bottom: iV
      }
    }
    const yF = kV.p.define();
    class IF {
      constructor(VV, GV, FV, kV) {
        this.fromA = VV, this.toA = GV, this.fromB = FV, this.toB = kV
      }
      join(VV) {
        return new IF(Math.min(this.fromA, VV.fromA), Math.max(this.toA, VV.toA), Math.min(this.fromB, VV.fromB), Math.max(this.toB, VV.toB))
      }
      addToSet(VV) {
        let GV = VV.length,
          FV = this;
        for (; GV > 0; GV--) {
          let kV = VV[GV - 1];
          if (!(kV.fromA > FV.toA)) {
            if (kV.toA < FV.fromA) break;
            FV = FV.join(kV), VV.splice(GV - 1, 1)
          }
        }
        return VV.splice(GV, 0, FV), VV
      }
      static extendWithRanges(VV, GV) {
        if (0 == GV.length) return VV;
        let FV = [];
        for (let kV = 0, iV = 0, lV = 0;;) {
          let fV = kV < VV.length ? VV[kV].fromB : 1e9,
            KV = iV < GV.length ? GV[iV] : 1e9,
            yV = Math.min(fV, KV);
          if (1e9 == yV) break;
          let IV = yV + lV,
            dV = yV,
            XV = IV;
          for (;;)
            if (iV < GV.length && GV[iV] <= dV) {
              let FV = GV[iV + 1];
              iV += 2, dV = Math.max(dV, FV);
              for (let GV = kV; GV < VV.length && VV[GV].fromB <= dV; GV++) lV = VV[GV].toA - VV[GV].toB;
              XV = Math.max(XV, FV + lV)
            } else {
              if (!(kV < VV.length && VV[kV].fromB <= dV)) break;
              {
                let GV = VV[kV++];
                dV = Math.max(dV, GV.toB), XV = Math.max(XV, GV.toA), lV = GV.toA - GV.toB
              }
            } FV.push(new IF(IV, XV, yV, dV))
        }
        return FV
      }
    }
    class dF {
      constructor(VV, GV, FV) {
        this.view = VV, this.state = GV, this.transactions = FV, this.flags = 0, this.startState = VV.state, this.changes = kV.ChangeSet.empty(this.startState.doc.length);
        for (let kV of FV) this.changes = this.changes.compose(kV.changes);
        let iV = [];
        this.changes.iterChangedRanges(((VV, GV, FV, kV) => iV.push(new IF(VV, GV, FV, kV)))), this.changedRanges = iV
      }
      static create(VV, GV, FV) {
        return new dF(VV, GV, FV)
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
        return this.transactions.some((VV => VV.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const XF = [];
    class MF {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = VV, this.length = GV, this.flags = FV, this.parent = null, VV.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return XF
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
      sync(VV) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let VV = this.domAttrs;
          VV && function(VV, GV) {
            for (let FV = VV.attributes.length - 1; FV >= 0; FV--) {
              let kV = VV.attributes[FV].name;
              null == GV[kV] && VV.removeAttribute(kV)
            }
            for (let FV in GV) {
              let kV = GV[FV];
              "style" == FV ? VV.style.cssText = kV : VV.getAttribute(FV) != kV && VV.setAttribute(FV, kV)
            }
          }(this.dom, VV)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(VV) {
        this.dom = VV, VV.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let FV of this.children) {
          if (FV == VV) return GV;
          GV += FV.length + FV.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(VV) {
        return this.posBefore(VV) + VV.length
      }
      covers(VV) {
        return !0
      }
      coordsIn(VV, GV) {
        return null
      }
      domPosFor(VV, GV) {
        let FV = HV(this.dom),
          kV = this.length ? VV > 0 : GV > 0;
        return new yG(this.parent.dom, FV + (kV ? 1 : 0), 0 == VV || VV == this.length)
      }
      markDirty(VV) {
        this.flags &= -3, VV && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let VV = this; VV; VV = VV.parent)
          if (VV instanceof RF) return VV;
        return null
      }
      static get(VV) {
        return VV.cmTile
      }
    }
    class LF extends MF {
      constructor(VV) {
        super(VV, 0), this._children = []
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
      append(VV) {
        this.children.push(VV), VV.parent = this
      }
      sync(VV) {
        if (2 & this.flags) return;
        super.sync(VV);
        let GV, FV = this.dom,
          kV = null,
          iV = (null === VV || void 0 === VV ? void 0 : VV.node) == FV ? VV : null,
          lV = 0;
        for (let fV of this.children) {
          if (fV.sync(VV), lV += fV.length + fV.breakAfter, GV = kV ? kV.nextSibling : FV.firstChild, iV && GV != fV.dom && (iV.written = !0), fV.dom.parentNode == FV)
            for (; GV && GV != fV.dom;) GV = jF(GV);
          else FV.insertBefore(fV.dom, GV);
          kV = fV.dom
        }
        for (GV = kV ? kV.nextSibling : FV.firstChild, iV && GV && (iV.written = !0); GV;) GV = jF(GV);
        this.length = lV
      }
    }

    function jF(VV) {
      let GV = VV.nextSibling;
      return VV.parentNode.removeChild(VV), GV
    }
    class RF extends LF {
      constructor(VV, GV) {
        super(GV), this.view = VV
      }
      owns(VV) {
        for (; VV; VV = VV.parent)
          if (VV == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(VV) {
        for (;;) {
          if (!VV) return null;
          let GV = MF.get(VV);
          if (GV && this.owns(GV)) return GV;
          VV = VV.parentNode
        }
      }
      blockTiles(VV) {
        for (let GV = [], FV = this, kV = 0, iV = 0;;)
          if (kV == FV.children.length) {
            if (!GV.length) return;
            FV = FV.parent, FV.breakAfter && iV++, kV = GV.pop()
          } else {
            let lV = FV.children[kV++];
            if (lV instanceof eF) GV.push(kV), FV = lV, kV = 0;
            else {
              let GV = iV + lV.length,
                FV = VV(lV, iV);
              if (void 0 !== FV) return FV;
              iV = GV + lV.breakAfter
            }
          }
      }
      resolveBlock(VV, GV) {
        let FV, kV, iV = -1,
          lV = -1;
        if (this.blockTiles(((fV, KV) => {
            let yV = KV + fV.length;
            if (VV >= KV && VV <= yV) {
              if (fV.isWidget() && GV >= -1 && GV <= 1) {
                if (32 & fV.flags) return !0;
                16 & fV.flags && (FV = void 0)
              }(KV < VV || VV == yV && (GV < -1 ? fV.length : fV.covers(1))) && (!FV || !fV.isWidget() && FV.isWidget()) && (FV = fV, iV = VV - KV), (yV > VV || VV == KV && (GV > 1 ? fV.length : fV.covers(-1))) && (!kV || !fV.isWidget() && kV.isWidget()) && (kV = fV, lV = VV - KV)
            }
          })), !FV && !kV) throw new Error("No tile at position " + VV);
        return FV && GV < 0 || !kV ? {
          tile: FV,
          offset: iV
        } : {
          tile: kV,
          offset: lV
        }
      }
    }
    class eF extends LF {
      constructor(VV, GV) {
        super(VV), this.wrapper = GV
      }
      isBlock() {
        return !0
      }
      covers(VV) {
        return !!this.children.length && (VV < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (VV, GV) {
        let FV = new eF(GV || document.createElement(VV.tagName), VV);
        return GV || (FV.flags |= 4), FV
      }
    }
    class gF extends LF {
      constructor(VV, GV) {
        super(VV), this.attrs = GV
      }
      isLine() {
        return !0
      }
      static start(VV, GV, FV) {
        let kV = new gF(GV || document.createElement("div"), VV);
        return GV && FV || (kV.flags |= 4), kV
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(VV, GV, FV) {
        let kV = null,
          iV = -1,
          lV = null,
          fV = -1;
        ! function VV(KV, yV) {
          for (let IV = 0, dV = 0; IV < KV.children.length && dV <= yV; IV++) {
            let XV = KV.children[IV],
              MV = dV + XV.length;
            MV >= yV && (XV.isComposite() ? VV(XV, yV - dV) : (!lV || lV.isHidden && (GV > 0 || FV && YF(lV, XV))) && (MV > yV || 32 & XV.flags) ? (lV = XV, fV = yV - dV) : (dV < yV || 16 & XV.flags && !XV.isHidden) && (kV = XV, iV = yV - dV)), dV = MV
          }
        }(this, VV);
        let KV = (GV < 0 ? kV : lV) || kV || lV;
        return KV ? {
          tile: KV,
          offset: KV == kV ? iV : fV
        } : null
      }
      coordsIn(VV, GV) {
        let FV = this.resolveInline(VV, GV, !0);
        return FV ? FV.tile.coordsIn(Math.max(0, FV.offset), GV) : function(VV) {
          let GV = VV.dom.lastChild;
          if (!GV) return VV.dom.getBoundingClientRect();
          let FV = SV(GV);
          return FV[FV.length - 1] || null
        }(this)
      }
      domIn(VV, GV) {
        let FV = this.resolveInline(VV, GV);
        if (FV) {
          let {
            tile: VV,
            offset: kV
          } = FV;
          if (this.dom.contains(VV.dom)) return VV.isText() ? new yG(VV.dom, Math.min(VV.dom.nodeValue.length, kV)) : VV.domPosFor(kV, 16 & VV.flags ? 1 : 32 & VV.flags ? -1 : GV);
          let iV = FV.tile.parent,
            lV = !1;
          for (let GV of iV.children) {
            if (lV) return new yG(GV.dom, 0);
            GV == FV.tile && (lV = !0)
          }
        }
        return new yG(this.dom, 0)
      }
    }

    function YF(VV, GV) {
      let FV = VV.coordsIn(0, 1),
        kV = GV.coordsIn(0, 1);
      return FV && kV && kV.top < FV.bottom
    }
    class wF extends LF {
      constructor(VV, GV) {
        super(VV), this.mark = GV
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (VV, GV) {
        let FV = new wF(GV || document.createElement(VV.tagName), VV);
        return GV || (FV.flags |= 4), FV
      }
    }
    class oF extends MF {
      constructor(VV, GV) {
        super(VV, GV.length), this.text = GV
      }
      sync(VV) {
        2 & this.flags || (super.sync(VV), this.dom.nodeValue != this.text && (VV && VV.node == this.dom && (VV.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(VV, GV) {
        let FV = this.dom.nodeValue.length;
        VV > FV && (VV = FV);
        let kV = VV,
          iV = VV,
          lV = 0;
        0 == VV && GV < 0 || VV == FV && GV >= 0 ? qV.chrome || qV.gecko || (VV ? (kV--, lV = 1) : iV < FV && (iV++, lV = -1)) : GV < 0 ? kV-- : iV < FV && iV++;
        let fV = kG(this.dom, kV, iV).getClientRects();
        if (!fV.length) return null;
        let KV = fV[(lV ? lV < 0 : GV >= 0) ? 0 : fV.length - 1];
        return qV.safari && !lV && 0 == KV.width && (KV = Array.prototype.find.call(fV, (VV => VV.width)) || KV), lV ? NV(KV, lV < 0) : KV || null
      }
      static of (VV, GV) {
        let FV = new oF(GV || document.createTextNode(VV), VV);
        return GV || (FV.flags |= 2), FV
      }
    }
    class OF extends MF {
      constructor(VV, GV, FV, kV) {
        super(VV, GV, kV), this.widget = FV
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(VV) {
        return !(48 & this.flags) && (this.flags & (VV < 0 ? 64 : 128)) > 0
      }
      coordsIn(VV, GV) {
        return this.coordsInWidget(VV, GV, !1)
      }
      coordsInWidget(VV, GV, FV) {
        let kV = this.widget.coordsAt(this.dom, VV, GV);
        if (kV) return kV;
        if (FV) return NV(this.dom.getBoundingClientRect(), this.length ? 0 == VV : GV <= 0);
        {
          let GV = this.dom.getClientRects(),
            FV = null;
          if (!GV.length) return null;
          let kV = !!(16 & this.flags) || !(32 & this.flags) && VV > 0;
          for (let iV = kV ? GV.length - 1 : 0; FV = GV[iV], !(VV > 0 ? 0 == iV : iV == GV.length - 1 || FV.top < FV.bottom); iV += kV ? -1 : 1);
          return NV(FV, !kV)
        }
      }
      get overrideDOMText() {
        if (!this.length) return kV.J.empty;
        let {
          root: VV
        } = this;
        if (!VV) return kV.J.empty;
        let GV = this.posAtStart;
        return VV.view.state.doc.slice(GV, GV + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (VV, GV, FV, kV, iV) {
        return iV || (iV = VV.toDOM(GV), VV.editable || (iV.contentEditable = "false")), new OF(iV, FV, VV, kV)
      }
    }
    class tF extends MF {
      constructor(VV) {
        let GV = document.createElement("img");
        GV.className = "cm-widgetBuffer", GV.setAttribute("aria-hidden", "true"), super(GV, 0, VV)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return kV.J.empty
      }
      coordsIn(VV) {
        return this.dom.getBoundingClientRect()
      }
    }
    class qF {
      constructor(VV) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = VV
      }
      advance(VV, GV, FV) {
        let {
          tile: kV,
          index: iV,
          beforeBreak: lV,
          parents: fV
        } = this;
        for (; VV || GV > 0;)
          if (kV.isComposite())
            if (lV) {
              if (!VV) break;
              FV && FV.break(), VV--, lV = !1
            } else if (iV == kV.children.length) {
          if (!VV && !fV.length) break;
          FV && FV.leave(kV), lV = !!kV.breakAfter, ({
            tile: kV,
            index: iV
          } = fV.pop()), iV++
        } else {
          let KV = kV.children[iV],
            yV = KV.breakAfter;
          !(GV > 0 ? KV.length <= VV : KV.length < VV) || FV && !1 === FV.skip(KV, 0, KV.length) && KV.isComposite ? (fV.push({
            tile: kV,
            index: iV
          }), kV = KV, iV = 0, FV && KV.isComposite() && FV.enter(KV)) : (lV = !!yV, iV++, VV -= KV.length)
        } else if (iV == kV.length) lV = !!kV.breakAfter, ({
          tile: kV,
          index: iV
        } = fV.pop()), iV++;
        else {
          if (!VV) break;
          {
            let GV = Math.min(VV, kV.length - iV);
            FV && FV.skip(kV, iV, iV + GV), VV -= GV, iV += GV
          }
        }
        return this.tile = kV, this.index = iV, this.beforeBreak = lV, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class AF {
      constructor(VV, GV, FV, kV) {
        this.from = VV, this.to = GV, this.wrapper = FV, this.rank = kV
      }
    }
    class TF {
      constructor(VV, GV, FV) {
        this.cache = VV, this.root = GV, this.blockWrappers = FV, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(VV, GV, FV, kV) {
        var iV;
        this.flushBuffer();
        let lV = this.ensureMarks(GV, FV),
          fV = lV.lastChild;
        if (fV && fV.isText() && !(8 & fV.flags) && fV.length + VV.length < 512) {
          this.cache.reused.set(fV, 2), (lV.children[lV.children.length - 1] = new oF(fV.dom, fV.text + VV)).parent = lV
        } else lV.append(kV || oF.of(VV, null === (iV = this.cache.find(oF)) || void 0 === iV ? void 0 : iV.dom));
        this.pos += VV.length, this.afterWidget = null
      }
      addComposition(VV, GV) {
        let FV = this.curLine;
        FV.dom != GV.line.dom && (FV.setDOM(this.cache.reused.has(GV.line) ? CF(GV.line.dom) : GV.line.dom), this.cache.reused.set(GV.line, 2));
        let kV = FV;
        for (let fV = GV.marks.length - 1; fV >= 0; fV--) {
          let VV = GV.marks[fV],
            FV = kV.lastChild;
          if (FV instanceof wF && FV.mark.eq(VV.mark)) FV.dom != VV.dom && FV.setDOM(CF(VV.dom)), kV = FV;
          else {
            if (this.cache.reused.get(VV)) {
              let GV = MF.get(VV.dom);
              GV && GV.setDOM(CF(VV.dom))
            }
            let GV = wF.of(VV.mark, VV.dom);
            kV.append(GV), kV = GV
          }
          this.cache.reused.set(VV, 2)
        }
        let iV = MF.get(VV.text);
        iV && this.cache.reused.set(iV, 2);
        let lV = new oF(VV.text, VV.text.nodeValue);
        lV.flags |= 8, kV.append(lV)
      }
      addInlineWidget(VV, GV, FV) {
        let kV = this.afterWidget && 48 & VV.flags && (48 & this.afterWidget.flags) == (48 & VV.flags);
        kV || this.flushBuffer();
        let iV = this.ensureMarks(GV, FV);
        kV || 16 & VV.flags || iV.append(this.getBuffer(1)), iV.append(VV), this.pos += VV.length, this.afterWidget = VV
      }
      addMark(VV, GV, FV) {
        this.flushBuffer(), this.ensureMarks(GV, FV).append(VV), this.pos += VV.length, this.afterWidget = null
      }
      addBlockWidget(VV) {
        this.getBlockPos().append(VV), this.pos += VV.length, this.lastBlock = VV, this.endLine()
      }
      continueWidget(VV) {
        (this.afterWidget || this.lastBlock).length += VV, this.pos += VV
      }
      addLineStart(VV, GV) {
        var FV;
        VV || (VV = DF);
        let kV = gF.start(VV, GV || (null === (FV = this.cache.find(gF)) || void 0 === FV ? void 0 : FV.dom), !!GV);
        this.getBlockPos().append(this.lastBlock = this.curLine = kV)
      }
      addLine(VV) {
        this.getBlockPos().append(VV), this.pos += VV.length, this.lastBlock = VV, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(VV) {
        this.blockPosCovered() || this.addLineStart(VV)
      }
      ensureLine(VV) {
        this.curLine || this.addLineStart(VV)
      }
      ensureMarks(VV, GV) {
        var FV;
        let kV = this.curLine;
        for (let iV = VV.length - 1; iV >= 0; iV--) {
          let lV, fV = VV[iV];
          if (GV > 0 && (lV = kV.lastChild) && lV instanceof wF && lV.mark.eq(fV)) kV = lV, GV--;
          else {
            let VV = wF.of(fV, null === (FV = this.cache.find(wF, (VV => VV.mark.eq(fV)))) || void 0 === FV ? void 0 : FV.dom);
            kV.append(VV), kV = VV, GV = 0
          }
        }
        return kV
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let VV = this.curLine.lastChild;
          VV && mF(this.curLine, !1) && ("BR" == VV.dom.nodeName || !VV.isWidget() || qV.ios && mF(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(JF, 0, 32) || new OF(JF.toDOM(), 0, JF, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let VV = this.wrappers.length - 1; VV >= 0; VV--) this.wrappers[VV].to < this.pos && this.wrappers.splice(VV, 1);
        for (let VV = this.blockWrappers; VV.value && VV.from <= this.pos; VV.next())
          if (VV.to >= this.pos) {
            let GV = new AF(VV.from, VV.to, VV.value, VV.rank),
              FV = this.wrappers.length;
            for (; FV > 0 && (this.wrappers[FV - 1].rank - GV.rank || this.wrappers[FV - 1].to - GV.to) < 0;) FV--;
            this.wrappers.splice(FV, 0, GV)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var VV;
        this.updateBlockWrappers();
        let GV = this.root;
        for (let FV of this.wrappers) {
          let kV = GV.lastChild;
          if (FV.from < this.pos && kV instanceof eF && kV.wrapper.eq(FV.wrapper)) GV = kV;
          else {
            let kV = eF.of(FV.wrapper, null === (VV = this.cache.find(eF, (VV => VV.wrapper.eq(FV.wrapper)))) || void 0 === VV ? void 0 : VV.dom);
            GV.append(kV), GV = kV
          }
        }
        return GV
      }
      blockPosCovered() {
        let VV = this.lastBlock;
        return null != VV && !VV.breakAfter && (!VV.isWidget() || (160 & VV.flags) > 0)
      }
      getBuffer(VV) {
        let GV = 2 | (VV < 0 ? 16 : 32),
          FV = this.cache.find(tF, void 0, 1);
        return FV && (FV.flags = GV), FV || new tF(GV)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class cF {
      constructor(VV) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = VV.iter()
      }
      skip(VV) {
        this.textOff + VV <= this.text.length ? this.textOff += VV : (this.skipCount += VV - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(VV) {
        if (this.textOff == this.text.length) {
          let {
            value: GV,
            lineBreak: FV,
            done: kV
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, kV) throw new Error("Ran out of text content when drawing inline views");
          this.text = GV;
          let iV = this.textOff = Math.min(VV, GV.length);
          return FV ? null : GV.slice(0, iV)
        }
        let GV = Math.min(this.text.length, this.textOff + VV),
          FV = this.text.slice(this.textOff, GV);
        return this.textOff = GV, FV
      }
    }
    const pF = [OF, gF, oF, wF, tF, eF, RF];
    for (let Ef = 0; Ef < pF.length; Ef++) pF[Ef].bucket = Ef;
    class aF {
      constructor(VV) {
        this.view = VV, this.buckets = pF.map((() => [])), this.index = pF.map((() => 0)), this.reused = new Map
      }
      add(VV) {
        let GV = VV.constructor.bucket,
          FV = this.buckets[GV];
        FV.length < 6 ? FV.push(VV) : FV[this.index[GV] = (this.index[GV] + 1) % 6] = VV
      }
      find(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          kV = VV.bucket,
          iV = this.buckets[kV],
          lV = this.index[kV];
        for (let fV = iV.length - 1; fV >= 0; fV--) {
          let VV = (fV + lV) % iV.length,
            KV = iV[VV];
          if ((!GV || GV(KV)) && !this.reused.has(KV)) return iV.splice(VV, 1), VV < lV && this.index[kV]--, this.reused.set(KV, FV), KV
        }
        return null
      }
      findWidget(VV, GV, FV) {
        let kV = this.buckets[0];
        if (kV.length)
          for (let iV = 0, lV = 0;; iV++) {
            if (iV == kV.length) {
              if (lV) return null;
              lV = 1, iV = 0
            }
            let fV = kV[iV];
            if (!this.reused.has(fV) && (0 == lV ? fV.widget.compare(VV) : fV.widget.constructor == VV.constructor && VV.updateDOM(fV.dom, this.view, fV.widget))) return kV.splice(iV, 1), iV < this.index[0] && this.index[0]--, fV.widget == VV && fV.length == GV && (497 & fV.flags) == FV ? (this.reused.set(fV, 1), fV) : (this.reused.set(fV, 2), new OF(fV.dom, GV, VV, -498 & fV.flags | FV))
          }
      }
      reuse(VV) {
        return this.reused.set(VV, 1), VV
      }
      maybeReuse(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(VV)) return this.reused.set(VV, GV), VV.dom
      }
      clear() {
        for (let VV = 0; VV < this.buckets.length; VV++) this.buckets[VV].length = this.index[VV] = 0
      }
    }
    class BF {
      constructor(VV, GV, FV, iV, lV) {
        this.view = VV, this.ZF = iV, this.disallowBlockEffectsFor = lV, this.openWidget = !1, this.openMarks = 0, this.cache = new aF(VV), this.text = new cF(VV.state.doc), this.builder = new TF(this.cache, new RF(VV, VV.contentDOM), kV.z.iter(FV)), this.cache.reused.set(GV, 2), this.old = new qF(GV), this.reuseWalker = {
          skip: (VV, GV, FV) => {
            if (this.cache.add(VV), VV.isComposite()) return !1
          },
          enter: VV => this.cache.add(VV),
          leave: () => {},
          break: () => {}
        }
      }
      run(VV, GV) {
        let FV = GV && this.getCompositionContext(GV.text);
        for (let kV = 0, iV = 0, lV = 0;;) {
          let fV = lV < VV.length ? VV[lV++] : null,
            KV = fV ? fV.fromA : this.old.root.length;
          if (KV > kV) {
            let VV = KV - kV;
            this.preserve(VV, !lV, !fV), kV = KV, iV += VV
          }
          if (!fV) break;
          GV && fV.fromA <= GV.range.fromA && fV.toA >= GV.range.toA ? (this.forward(fV.fromA, GV.range.fromA, GV.range.fromA < GV.range.toA ? 1 : -1), this.emit(iV, GV.range.fromB), this.cache.clear(), this.builder.addComposition(GV, FV), this.text.skip(GV.range.toB - GV.range.fromB), this.forward(GV.range.fromA, fV.toA), this.emit(GV.range.toB, fV.toB)) : (this.forward(fV.fromA, fV.toA), this.emit(iV, fV.toB)), iV = fV.toB, kV = fV.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(VV, GV, FV) {
        let kV = function(VV) {
            let GV = [];
            for (let FV = VV.parents.length; FV > 1; FV--) {
              let kV = FV == VV.parents.length ? VV.tile : VV.parents[FV].tile;
              kV instanceof wF && GV.push(kV.mark)
            }
            return GV
          }(this.old),
          iV = this.openMarks;
        this.old.advance(VV, FV ? 1 : -1, {
          skip: (VV, GV, FV) => {
            if (VV.isWidget())
              if (this.openWidget) this.builder.continueWidget(FV - GV);
              else {
                let lV = FV > 0 || GV < VV.length ? OF.of(VV.widget, this.view, FV - GV, 496 & VV.flags, this.cache.maybeReuse(VV)) : this.cache.reuse(VV);
                256 & lV.flags ? (lV.flags &= -2, this.builder.addBlockWidget(lV)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(lV, kV, iV), iV = kV.length)
              }
            else if (VV.isText()) this.builder.ensureLine(null), GV || FV != VV.length || this.cache.reused.has(VV) ? (this.cache.add(VV), this.builder.addText(VV.text.slice(GV, FV), kV, iV)) : this.builder.addText(VV.text, kV, iV, this.cache.reuse(VV)), iV = kV.length;
            else if (VV.isLine()) VV.flags &= -2, this.cache.reused.set(VV, 1), this.builder.addLine(VV);
            else if (VV instanceof tF) this.cache.add(VV);
            else {
              if (!(VV instanceof wF)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(VV, kV, iV), this.cache.reused.set(VV, 1), iV = kV.length
            }
            this.openWidget = !1
          },
          enter: VV => {
            VV.isLine() ? this.builder.addLineStart(VV.attrs, this.cache.maybeReuse(VV)) : (this.cache.add(VV), VV instanceof wF && kV.unshift(VV.mark)), this.openWidget = !1
          },
          leave: VV => {
            VV.isLine() ? kV.length && (kV.length = iV = 0) : VV instanceof wF && (kV.shift(), iV = Math.min(iV, kV.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(VV)
      }
      emit(VV, GV) {
        let FV = null,
          iV = this.builder,
          lV = 0,
          fV = kV.z.spans(this.ZF, VV, GV, {
            point: (VV, GV, kV, fV, KV, yV) => {
              if (kV instanceof JV) {
                if (this.disallowBlockEffectsFor[yV]) {
                  if (kV.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (GV > this.view.state.doc.lineAt(VV).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (lV = fV.length, KV > fV.length) iV.continueWidget(GV - VV);
                else {
                  let lV = kV.widget || (kV.block ? UF.block : UF.inline),
                    yV = function(VV) {
                      let GV = VV.isReplace ? (VV.startSide < 0 ? 64 : 0) | (VV.endSide > 0 ? 128 : 0) : VV.startSide > 0 ? 32 : 16;
                      VV.block && (GV |= 256);
                      return GV
                    }(kV),
                    IV = this.cache.findWidget(lV, GV - VV, yV) || OF.of(lV, this.view, GV - VV, yV);
                  kV.block ? (kV.startSide > 0 && iV.addLineStartIfNotCovered(FV), iV.addBlockWidget(IV)) : (iV.ensureLine(FV), iV.addInlineWidget(IV, fV, KV))
                }
                FV = null
              } else FV = function(VV, GV) {
                let FV = GV.spec.attributes,
                  kV = GV.spec.class;
                if (!FV && !kV) return VV;
                VV || (VV = {
                  class: "cm-line"
                });
                FV && AV(FV, VV);
                kV && (VV.class += " " + kV);
                return VV
              }(FV, kV);
              GV > VV && this.text.skip(GV - VV)
            },
            span: (VV, GV, kV, lV) => {
              for (let fV = VV; fV < GV;) {
                let KV = this.text.next(Math.min(512, GV - fV));
                null == KV ? (iV.addLineStartIfNotCovered(FV), iV.addBreak(), fV++) : (iV.ensureLine(FV), iV.addText(KV, kV, fV == VV ? lV : kV.length), fV += KV.length), FV = null
              }
            }
          });
        iV.addLineStartIfNotCovered(FV), this.openWidget = fV > lV, this.openMarks = fV
      }
      forward(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        GV - VV <= 10 ? this.old.advance(GV - VV, FV, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(GV - VV - 10, -1), this.old.advance(5, FV, this.reuseWalker))
      }
      getCompositionContext(VV) {
        let GV = [],
          FV = null;
        for (let kV = VV.parentNode;; kV = kV.parentNode) {
          let VV = MF.get(kV);
          if (kV == this.view.contentDOM) break;
          VV instanceof wF ? GV.push(VV) : (null === VV || void 0 === VV ? void 0 : VV.isLine()) ? FV = VV : VV instanceof eF || ("DIV" != kV.nodeName || FV || kV == this.view.contentDOM ? FV || GV.push(wF.of(new CV({
            tagName: kV.nodeName.toLowerCase(),
            attributes: aV(kV)
          }), kV)) : FV = new gF(kV, DF))
        }
        return {
          line: FV,
          marks: GV
        }
      }
    }

    function mF(VV, GV) {
      let FV = VV => {
        for (let kV of VV.children)
          if ((GV ? kV.isText() : kV.length) || FV(kV)) return !0;
        return !1
      };
      return FV(VV)
    }
    const DF = {
      class: "cm-line"
    };

    function CF(VV) {
      let GV = MF.get(VV);
      return GV && GV.setDOM(VV.cloneNode()), VV
    }
    class UF extends BV {
      constructor(VV) {
        super(), this.tag = VV
      }
      eq(VV) {
        return VV.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(VV) {
        return VV.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    UF.inline = new UF("span"), UF.block = new UF("div");
    const JF = new class extends BV {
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
    class EF {
      constructor(VV) {
        this.view = VV, this.ZF = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = DV.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new RF(VV, VV.contentDOM), this.updateInner([new IF(0, 0, 0, VV.state.doc.length)], null)
      }
      update(VV) {
        var GV;
        let FV = VV.changedRanges;
        this.minWidth > 0 && FV.length && (FV.every((VV => {
          let {
            fromA: GV,
            toA: FV
          } = VV;
          return FV < this.minWidthFrom || GV > this.minWidthTo
        })) ? (this.minWidthFrom = VV.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = VV.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(VV);
        let iV = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (GV = this.domChanged) || void 0 === GV ? void 0 : GV.newSel) ? iV = this.domChanged.newSel.head : function(VV, GV) {
          let FV = !1;
          GV && VV.iterChangedRanges(((VV, kV) => {
            VV < GV.to && kV > GV.from && (FV = !0)
          }));
          return FV
        }(VV.changes, this.hasComposition) || VV.selectionSet || (iV = VV.state.selection.main.head));
        let lV = iV > -1 ? function(VV, GV, FV) {
          let kV = rF(VV, FV);
          if (!kV) return null;
          let {
            node: iV,
            from: lV,
            to: fV
          } = kV, KV = iV.nodeValue;
          if (/[\n\r]/.test(KV)) return null;
          if (VV.state.doc.sliceString(kV.from, kV.to) != KV) return null;
          let yV = GV.invertedDesc;
          return {
            range: new IF(yV.mapPos(lV), yV.mapPos(fV), lV, fV),
            text: iV
          }
        }(this.view, VV.changes, iV) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: GV,
            to: kV
          } = this.hasComposition;
          FV = new IF(GV, kV, VV.changes.mapPos(GV, -1), VV.changes.mapPos(kV, 1)).addToSet(FV.slice())
        }
        this.hasComposition = lV ? {
          from: lV.range.fromB,
          to: lV.range.toB
        } : null, (qV.ie || qV.chrome) && !lV && VV && VV.state.doc.lines != VV.startState.doc.lines && (this.forceSelection = !0);
        let fV = this.ZF,
          KV = this.blockWrappers;
        this.updateDeco();
        let yV = function(VV, GV, FV) {
          let iV = new ZF;
          return kV.z.compare(VV, GV, FV, iV), iV.changes
        }(fV, this.ZF, VV.changes);
        yV.length && (FV = IF.extendWithRanges(FV, yV));
        let IV = function(VV, GV, FV) {
          let iV = new WF;
          return kV.z.compare(VV, GV, FV, iV), iV.changes
        }(KV, this.blockWrappers, VV.changes);
        return IV.length && (FV = IF.extendWithRanges(FV, IV)), lV && !FV.some((VV => VV.fromA <= lV.range.fromA && VV.toA >= lV.range.toA)) && (FV = lV.range.addToSet(FV.slice())), !(2 & this.tile.flags && 0 == FV.length) && (this.updateInner(FV, lV), VV.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(VV, GV) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: FV
        } = this.view;
        FV.ignore((() => {
          if (GV || VV.length) {
            let FV = this.tile,
              kV = new BF(this.view, FV, this.blockWrappers, this.ZF, this.dynamicDecorationMap);
            GV && MF.get(GV.text) && kV.cache.reused.set(MF.get(GV.text), 2), this.tile = kV.run(VV, GV), uF(FV, kV.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let kV = qV.chrome || qV.ios ? {
            node: FV.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(kV), !kV || !kV.written && FV.selectionRange.focusNode == kV.node && this.tile.dom.contains(kV.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let kV = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let iV of this.tile.children) iV.isWidget() && iV.widget instanceof vF && kV.push(iV.dom);
        FV.updateGaps(kV)
      }
      updateEditContextFormatting(VV) {
        this.editContextFormatting = this.editContextFormatting.map(VV.changes);
        for (let GV of VV.transactions)
          for (let VV of GV.effects) VV.is(HG) && (this.editContextFormatting = VV.value)
      }
      updateSelection() {
        let VV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: GV
        } = this.tile, FV = this.view.root.activeElement, kV = FV == GV, iV = !kV && !(this.view.state.facet(xG) || GV.tabIndex > -1) && vV(GV, this.view.observer.selectionRange) && !(FV && GV.contains(FV));
        if (!(kV || VV || iV)) return;
        let lV = this.forceSelection;
        this.forceSelection = !1;
        let fV, KV, yV = this.view.state.selection.main;
        if (yV.empty ? KV = fV = this.inlineDOMNearPos(yV.anchor, yV.assoc || 1) : (KV = this.inlineDOMNearPos(yV.head, yV.head == yV.from ? 1 : -1), fV = this.inlineDOMNearPos(yV.anchor, yV.anchor == yV.from ? 1 : -1)), qV.gecko && yV.empty && !this.hasComposition && (1 == (IV = fV).node.nodeType && IV.node.firstChild && (0 == IV.offset || "false" == IV.node.childNodes[IV.offset - 1].contentEditable) && (IV.offset == IV.node.childNodes.length || "false" == IV.node.childNodes[IV.offset].contentEditable))) {
          let VV = document.createTextNode("");
          this.view.observer.ignore((() => fV.node.insertBefore(VV, fV.node.childNodes[fV.offset] || null))), fV = KV = new yG(VV, 0), lV = !0
        }
        var IV;
        let dV = this.view.observer.selectionRange;
        !lV && dV.focusNode && (PV(fV.node, fV.offset, dV.anchorNode, dV.anchorOffset) && PV(KV.node, KV.offset, dV.focusNode, dV.focusOffset) || this.suppressWidgetCursorChange(dV, yV)) || (this.view.observer.ignore((() => {
          qV.android && qV.chrome && GV.contains(dV.focusNode) && function(VV, GV) {
            for (let FV = VV; FV && FV != GV; FV = FV.assignedSlot || FV.parentNode)
              if (1 == FV.nodeType && "false" == FV.contentEditable) return !0;
            return !1
          }(dV.focusNode, GV) && (GV.blur(), GV.focus({
            preventScroll: !0
          }));
          let VV = ZV(this.view.root);
          if (VV)
            if (yV.empty) {
              if (qV.gecko) {
                let VV = (kV = fV.node, lV = fV.offset, 1 != kV.nodeType ? 0 : (lV && "false" == kV.childNodes[lV - 1].contentEditable ? 1 : 0) | (lV < kV.childNodes.length && "false" == kV.childNodes[lV].contentEditable ? 2 : 0));
                if (VV && 3 != VV) {
                  let GV = (1 == VV ? fG : KG)(fV.node, fV.offset);
                  GV && (fV = new yG(GV.node, GV.offset))
                }
              }
              VV.collapse(fV.node, fV.offset), null != yV.bidiLevel && void 0 !== VV.caretBidiLevel && (VV.caretBidiLevel = yV.bidiLevel)
            } else if (VV.extend) {
            VV.collapse(fV.node, fV.offset);
            try {
              VV.extend(KV.node, KV.offset)
            } catch (IV) {}
          } else {
            let GV = document.createRange();
            yV.anchor > yV.head && ([fV, KV] = [KV, fV]), GV.setEnd(KV.node, KV.offset), GV.setStart(fV.node, fV.offset), VV.removeAllRanges(), VV.addRange(GV)
          } else;
          var kV, lV;
          iV && this.view.root.activeElement == GV && (GV.blur(), FV && FV.focus())
        })), this.view.observer.setSelectionRange(fV, KV)), this.impreciseAnchor = fV.precise ? null : new yG(dV.anchorNode, dV.anchorOffset), this.impreciseHead = KV.precise ? null : new yG(dV.focusNode, dV.focusOffset)
      }
      suppressWidgetCursorChange(VV, GV) {
        return this.hasComposition && GV.empty && PV(VV.focusNode, VV.focusOffset, VV.anchorNode, VV.anchorOffset) && this.posFromDOM(VV.focusNode, VV.focusOffset) == GV.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: VV
        } = this, GV = VV.state.selection.main, FV = ZV(VV.root), {
          anchorNode: kV,
          anchorOffset: iV
        } = VV.observer.selectionRange;
        if (!FV || !GV.empty || !GV.assoc || !FV.modify) return;
        let lV = this.lineAt(GV.head, GV.assoc);
        if (!lV) return;
        let fV = lV.posAtStart;
        if (GV.head == fV || GV.head == fV + lV.length) return;
        let KV = this.coordsAt(GV.head, -1),
          yV = this.coordsAt(GV.head, 1);
        if (!KV || !yV || KV.bottom > yV.top) return;
        let IV = this.domAtPos(GV.head + GV.assoc, GV.assoc);
        FV.collapse(IV.node, IV.offset), FV.modify("move", GV.assoc < 0 ? "forward" : "backward", "lineboundary"), VV.observer.readSelectionRange();
        let dV = VV.observer.selectionRange;
        VV.docView.posFromDOM(dV.anchorNode, dV.anchorOffset) != GV.from && FV.collapse(kV, iV)
      }
      posFromDOM(VV, GV) {
        let FV = this.tile.nearest(VV);
        if (!FV) return 2 & this.tile.dom.compareDocumentPosition(VV) ? 0 : this.view.state.doc.length;
        let kV = FV.posAtStart;
        if (!FV.isComposite()) return FV.isText() ? VV == FV.dom ? kV + GV : kV + (GV ? FV.length : 0) : kV;
        {
          let iV;
          if (VV == FV.dom) iV = FV.dom.childNodes[GV];
          else {
            let kV = 0 == sV(VV) ? 0 : 0 == GV ? -1 : 1;
            for (;;) {
              let GV = VV.parentNode;
              if (GV == FV.dom) break;
              0 == kV && GV.firstChild != GV.lastChild && (kV = VV == GV.firstChild ? -1 : 1), VV = GV
            }
            iV = kV < 0 ? VV : VV.nextSibling
          }
          if (iV == FV.dom.firstChild) return kV;
          for (; iV && !MF.get(iV);) iV = iV.nextSibling;
          if (!iV) return kV + FV.length;
          for (let VV = 0, GV = kV;; VV++) {
            let kV = FV.children[VV];
            if (kV.dom == iV) return GV;
            GV += kV.length + kV.breakAfter
          }
        }
      }
      domAtPos(VV, GV) {
        let {
          tile: FV,
          offset: kV
        } = this.tile.resolveBlock(VV, GV);
        return FV.isWidget() ? FV.domPosFor(VV, GV) : FV.domIn(kV, GV)
      }
      inlineDOMNearPos(VV, GV) {
        let FV, kV, iV = -1,
          lV = !1,
          fV = -1,
          KV = !1;
        return this.tile.blockTiles(((GV, yV) => {
          if (GV.isWidget()) {
            if (32 & GV.flags && yV >= VV) return !0;
            16 & GV.flags && (lV = !0)
          } else {
            let IV = yV + GV.length;
            if (yV <= VV && (FV = GV, iV = VV - yV, lV = IV < VV), IV >= VV && !kV && (kV = GV, fV = VV - yV, KV = yV > VV), yV > VV && kV) return !0
          }
        })), FV || kV ? (lV && kV ? FV = null : KV && FV && (kV = null), FV && GV < 0 || !kV ? FV.domIn(iV, GV) : kV.domIn(fV, GV)) : this.domAtPos(VV, GV)
      }
      coordsAt(VV, GV) {
        let {
          tile: FV,
          offset: kV
        } = this.tile.resolveBlock(VV, GV);
        return FV.isWidget() ? FV.widget instanceof vF ? null : FV.coordsInWidget(kV, GV, !0) : FV.coordsIn(kV, GV)
      }
      lineAt(VV, GV) {
        let {
          tile: FV
        } = this.tile.resolveBlock(VV, GV);
        return FV.isLine() ? FV : null
      }
      coordsForChar(VV) {
        let {
          tile: GV,
          offset: FV
        } = this.tile.resolveBlock(VV, 1);
        if (!GV.isLine()) return null;
        return function VV(GV, FV) {
          if (GV.isComposite())
            for (let kV of GV.children) {
              if (kV.length >= FV) {
                let GV = VV(kV, FV);
                if (GV) return GV
              }
              if ((FV -= kV.length) < 0) break
            } else if (GV.isText() && FV < GV.length) {
              let VV = (0, kV.$)(GV.text, FV);
              if (VV == FV) return null;
              let iV = kG(GV.dom, FV, VV).getClientRects();
              for (let GV = 0; GV < iV.length; GV++) {
                let VV = iV[GV];
                if (GV == iV.length - 1 || VV.top < VV.bottom && VV.left < VV.right) return VV
              }
            } return null
        }(GV, FV)
      }
      measureVisibleLineHeights(VV) {
        let GV = [],
          {
            from: FV,
            to: kV
          } = VV,
          iV = this.view.contentDOM.clientWidth,
          lV = iV > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          fV = -1,
          KV = this.view.textDirection == IG.LTR,
          yV = 0,
          IV = (VV, dV, XV) => {
            for (let MV = 0; MV < VV.children.length && !(dV > kV); MV++) {
              let kV = VV.children[MV],
                LV = dV + kV.length,
                jV = kV.dom.getBoundingClientRect(),
                {
                  height: RV
                } = jV;
              if (XV && !MV && (yV += jV.top - XV.top), kV instanceof eF) LV > FV && IV(kV, dV, jV);
              else if (dV >= FV && (yV > 0 && GV.push(-yV), GV.push(RV + yV), yV = 0, lV)) {
                let VV = kV.dom.lastChild,
                  GV = VV ? SV(VV) : [];
                if (GV.length) {
                  let VV = GV[GV.length - 1],
                    FV = KV ? VV.right - jV.left : jV.right - VV.left;
                  FV > fV && (fV = FV, this.minWidth = iV, this.minWidthFrom = dV, this.minWidthTo = LV)
                }
              }
              XV && MV == VV.children.length - 1 && (yV += XV.bottom - jV.bottom), dV = LV + kV.breakAfter
            }
          };
        return IV(this.tile, 0, null), GV
      }
      textDirectionAt(VV) {
        let {
          tile: GV
        } = this.tile.resolveBlock(VV, 1);
        return "rtl" == getComputedStyle(GV.dom).direction ? IG.RTL : IG.LTR
      }
      measureTextSize() {
        let VV = this.tile.blockTiles((VV => {
          if (VV.isLine() && VV.children.length && VV.length <= 20) {
            let GV, FV = 0;
            for (let kV of VV.children) {
              if (!kV.isText() || /[^ -~]/.test(kV.text)) return;
              let VV = SV(kV.dom);
              if (1 != VV.length) return;
              FV += VV[0].width, GV = VV[0].height
            }
            if (FV) return {
              lineHeight: VV.dom.getBoundingClientRect().height,
              charWidth: FV / VV.length,
              textHeight: GV
            }
          }
        }));
        if (VV) return VV;
        let GV, FV, kV, iV = document.createElement("div");
        return iV.className = "cm-line", iV.style.width = "99999px", iV.style.position = "absolute", iV.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(iV);
          let VV = SV(iV.firstChild)[0];
          GV = iV.getBoundingClientRect().height, FV = VV && VV.width ? VV.width / 27 : 7, kV = VV && VV.height ? VV.height : GV, iV.remove()
        })), {
          lineHeight: GV,
          charWidth: FV,
          textHeight: kV
        }
      }
      computeBlockGapDeco() {
        let VV = [],
          GV = this.view.viewState;
        for (let FV = 0, kV = 0;; kV++) {
          let iV = kV == GV.viewports.length ? null : GV.viewports[kV],
            lV = iV ? iV.from - 1 : this.view.state.doc.length;
          if (lV > FV) {
            let kV = (GV.lineBlockAt(lV).bottom - GV.lineBlockAt(FV).top) / this.view.scaleY;
            VV.push(DV.replace({
              widget: new vF(kV),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(FV, lV))
          }
          if (!iV) break;
          FV = iV.to + 1
        }
        return DV.set(VV)
      }
      updateDeco() {
        let VV = 1,
          GV = this.view.state.facet(VF).map((GV => (this.dynamicDecorationMap[VV++] = "function" == typeof GV) ? GV(this.view) : GV)),
          FV = !1,
          iV = this.view.state.facet(FF).map(((VV, GV) => {
            let kV = "function" == typeof VV;
            return kV && (FV = !0), kV ? VV(this.view) : VV
          }));
        for (iV.length && (this.dynamicDecorationMap[VV++] = FV, GV.push(kV.z.join(iV))), this.ZF = [this.editContextFormatting, ...GV, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; VV < this.ZF.length;) this.dynamicDecorationMap[VV++] = !1;
        this.blockWrappers = this.view.state.facet(GF).map((VV => "function" == typeof VV ? VV(this.view) : VV))
      }
      scrollIntoView(VV) {
        var GV;
        if (VV.isSnapshot) {
          let GV = this.view.viewState.lineBlockAt(VV.range.head);
          return this.view.scrollDOM.scrollTop = GV.top - VV.yMargin, void(this.view.scrollDOM.scrollLeft = VV.xMargin)
        }
        for (let dV of this.view.state.facet(vG)) try {
          if (dV(this.view, VV.range, VV)) return !0
        } catch (IV) {
          nG(this.view.state, IV, "scroll handler")
        }
        let FV, {
            range: kV
          } = VV,
          iV = this.coordsAt(kV.head, null !== (GV = kV.assoc) && void 0 !== GV ? GV : kV.empty ? 0 : kV.head > kV.anchor ? -1 : 1);
        if (!iV) return;
        !kV.empty && (FV = this.coordsAt(kV.anchor, kV.anchor > kV.head ? -1 : 1)) && (iV = {
          left: Math.min(iV.left, FV.left),
          top: Math.min(iV.top, FV.top),
          right: Math.max(iV.right, FV.right),
          bottom: Math.max(iV.bottom, FV.bottom)
        });
        let lV = KF(this.view),
          fV = {
            left: iV.left - lV.left,
            top: iV.top - lV.top,
            right: iV.right + lV.right,
            bottom: iV.bottom + lV.bottom
          },
          {
            offsetWidth: KV,
            offsetHeight: yV
          } = this.view.scrollDOM;
        if (function(VV, GV, FV, kV, iV, lV, fV, KV) {
            let yV = VV.ownerDocument,
              IV = yV.defaultView || window;
            for (let dV = VV, XV = !1; dV && !XV;)
              if (1 == dV.nodeType) {
                let VV, MV = dV == yV.body,
                  LV = 1,
                  jV = 1;
                if (MV) VV = zV(IV);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(dV).position) && (XV = !0), dV.scrollHeight <= dV.clientHeight && dV.scrollWidth <= dV.clientWidth) {
                    dV = dV.assignedSlot || dV.parentNode;
                    continue
                  }
                  let GV = dV.getBoundingClientRect();
                  ({
                    scaleX: LV,
                    scaleY: jV
                  } = bV(dV, GV)), VV = {
                    left: GV.left,
                    right: GV.left + dV.clientWidth * LV,
                    top: GV.top,
                    bottom: GV.top + dV.clientHeight * jV
                  }
                }
                let RV = 0,
                  eV = 0;
                if ("nearest" == iV) GV.top < VV.top + fV ? (eV = GV.top - (VV.top + fV), FV > 0 && GV.bottom > VV.bottom + eV && (eV = GV.bottom - VV.bottom + fV)) : GV.bottom > VV.bottom - fV && (eV = GV.bottom - VV.bottom + fV, FV < 0 && GV.top - eV < VV.top && (eV = GV.top - (VV.top + fV)));
                else {
                  let kV = GV.bottom - GV.top,
                    lV = VV.bottom - VV.top;
                  eV = ("center" == iV && kV <= lV ? GV.top + kV / 2 - lV / 2 : "start" == iV || "center" == iV && FV < 0 ? GV.top - fV : GV.bottom - lV + fV) - VV.top
                }
                if ("nearest" == kV ? GV.left < VV.left + lV ? (RV = GV.left - (VV.left + lV), FV > 0 && GV.right > VV.right + RV && (RV = GV.right - VV.right + lV)) : GV.right > VV.right - lV && (RV = GV.right - VV.right + lV, FV < 0 && GV.left < VV.left + RV && (RV = GV.left - (VV.left + lV))) : RV = ("center" == kV ? GV.left + (GV.right - GV.left) / 2 - (VV.right - VV.left) / 2 : "start" == kV == KV ? GV.left - lV : GV.right - (VV.right - VV.left) + lV) - VV.left, RV || eV)
                  if (MV) IV.scrollBy(RV, eV);
                  else {
                    let VV = 0,
                      FV = 0;
                    if (eV) {
                      let VV = dV.scrollTop;
                      dV.scrollTop += eV / jV, FV = (dV.scrollTop - VV) * jV
                    }
                    if (RV) {
                      let GV = dV.scrollLeft;
                      dV.scrollLeft += RV / LV, VV = (dV.scrollLeft - GV) * LV
                    }
                    GV = {
                      left: GV.left - VV,
                      top: GV.top - FV,
                      right: GV.right - VV,
                      bottom: GV.bottom - FV
                    }, VV && Math.abs(VV - RV) < 1 && (kV = "nearest"), FV && Math.abs(FV - eV) < 1 && (iV = "nearest")
                  } if (MV) break;
                (GV.top < VV.top || GV.bottom > VV.bottom || GV.left < VV.left || GV.right > VV.right) && (GV = {
                  left: Math.max(GV.left, VV.left),
                  right: Math.min(GV.right, VV.right),
                  top: Math.max(GV.top, VV.top),
                  bottom: Math.min(GV.bottom, VV.bottom)
                }), dV = dV.assignedSlot || dV.parentNode
              } else {
                if (11 != dV.nodeType) break;
                dV = dV.host
              }
          }(this.view.scrollDOM, fV, kV.head < kV.anchor ? -1 : 1, VV.x, VV.y, Math.max(Math.min(VV.xMargin, KV), -KV), Math.max(Math.min(VV.yMargin, yV), -yV), this.view.textDirection == IG.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (iV.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || iV.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let VV = this.view.docView.lineAt(kV.head, 1);
          VV && VV.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(VV) {
        let GV = VV => VV.isWidget() || VV.children.some(GV);
        return GV(this.tile.resolveBlock(VV, 1).tile)
      }
      destroy() {
        uF(this.tile)
      }
    }

    function uF(VV, GV) {
      let FV = null === GV || void 0 === GV ? void 0 : GV.get(VV);
      if (1 != FV) {
        null == FV && VV.destroy();
        for (let FV of VV.children) uF(FV, GV)
      }
    }

    function rF(VV, GV) {
      let FV = VV.observer.selectionRange;
      if (!FV.focusNode) return null;
      let kV = fG(FV.focusNode, FV.focusOffset),
        iV = KG(FV.focusNode, FV.focusOffset),
        lV = kV || iV;
      if (iV && kV && iV.node != kV.node) {
        let GV = MF.get(iV.node);
        if (!GV || GV.isText() && GV.text != iV.node.nodeValue) lV = iV;
        else if (VV.docView.lastCompositionAfterCursor) {
          let VV = MF.get(kV.node);
          !VV || VV.isText() && VV.text != kV.node.nodeValue || (lV = iV)
        }
      }
      if (VV.docView.lastCompositionAfterCursor = lV != kV, !lV) return null;
      let fV = GV - lV.offset;
      return {
        from: fV,
        to: fV + lV.node.nodeValue.length,
        node: lV.node
      }
    }
    let ZF = class {
      constructor() {
        this.changes = []
      }
      compareRange(VV, GV) {
        uV(VV, GV, this.changes)
      }
      comparePoint(VV, GV) {
        uV(VV, GV, this.changes)
      }
      boundChange(VV) {
        uV(VV, VV, this.changes)
      }
    };
    class WF {
      constructor() {
        this.changes = []
      }
      compareRange(VV, GV) {
        uV(VV, GV, this.changes)
      }
      comparePoint() {}
      boundChange(VV) {
        uV(VV, VV, this.changes)
      }
    }
    class vF extends BV {
      constructor(VV) {
        super(), this.height = VV
      }
      toDOM() {
        let VV = document.createElement("div");
        return VV.className = "cm-gap", this.updateDOM(VV), VV
      }
      eq(VV) {
        return VV.height == this.height
      }
      updateDOM(VV) {
        return VV.style.height = this.height + "px", !0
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

    function SF(VV, GV, FV) {
      let kV = VV.lineBlockAt(GV);
      if (Array.isArray(kV.type)) {
        let VV;
        for (let iV of kV.type) {
          if (iV.from > GV) break;
          if (!(iV.to < GV)) {
            if (iV.from < GV && iV.to > GV) return iV;
            VV && (iV.type != mV.Text || VV.type == iV.type && !(FV < 0 ? iV.from < GV : iV.to > GV)) || (VV = iV)
          }
        }
        return VV || kV
      }
      return kV
    }

    function PF(VV, GV, FV, kV) {
      let iV = VV.state.doc.lineAt(GV.head),
        lV = VV.bidiSpans(iV),
        fV = VV.textDirectionAt(iV.from);
      for (let KV = GV, yV = null;;) {
        let GV = pG(iV, lV, fV, KV, FV),
          IV = cG;
        if (!GV) {
          if (iV.number == (FV ? VV.state.doc.lines : 1)) return KV;
          IV = "\n", iV = VV.state.doc.line(iV.number + (FV ? 1 : -1)), lV = VV.bidiSpans(iV), GV = VV.visualLineSide(iV, !FV)
        }
        if (yV) {
          if (!yV(IV)) return KV
        } else {
          if (!kV) return GV;
          yV = kV(IV)
        }
        KV = GV
      }
    }

    function HF(VV, GV, FV) {
      for (;;) {
        let kV = 0;
        for (let iV of VV) iV.between(GV - 1, GV + 1, ((VV, iV, lV) => {
          if (GV > VV && GV < iV) {
            let lV = kV || FV || (GV - VV < iV - GV ? -1 : 1);
            GV = lV < 0 ? VV : iV, kV = lV
          }
        }));
        if (!kV) return GV
      }
    }

    function nF(VV, GV) {
      let FV = null;
      for (let iV = 0; iV < GV.ranges.length; iV++) {
        let lV = GV.ranges[iV],
          fV = null;
        if (lV.empty) {
          let GV = HF(VV, lV.from, 0);
          GV != lV.from && (fV = kV.k.cursor(GV, -1))
        } else {
          let GV = HF(VV, lV.from, -1),
            FV = HF(VV, lV.to, 1);
          GV == lV.from && FV == lV.to || (fV = kV.k.range(lV.from == lV.anchor ? GV : FV, lV.from == lV.head ? GV : FV))
        }
        fV && (FV || (FV = GV.ranges.slice()), FV[iV] = fV)
      }
      return FV ? kV.k.create(FV, GV.mainIndex) : GV
    }

    function xF(VV, GV, FV) {
      let iV = HF(VV.state.facet(kF).map((GV => GV(VV))), FV.from, GV.head > FV.from ? -1 : 1);
      return iV == FV.from ? FV : kV.k.cursor(iV, iV < FV.from ? 1 : -1)
    }
    class sF {
      constructor(VV, GV) {
        this.pos = VV, this.assoc = GV
      }
    }

    function NF(VV, GV, FV, iV) {
      let lV, fV = VV.contentDOM.getBoundingClientRect(),
        KV = fV.top + VV.viewState.paddingTop,
        {
          x: yV,
          y: IV
        } = GV,
        dV = IV - KV;
      for (;;) {
        if (dV < 0) return new sF(0, 1);
        if (dV > VV.viewState.docHeight) return new sF(VV.state.doc.length, -1);
        if (lV = VV.elementAtHeight(dV), null == iV) break;
        if (lV.type == mV.Text) {
          if (iV < 0 ? lV.to < VV.viewport.from : lV.from > VV.viewport.to) break;
          let GV = VV.docView.coordsAt(iV < 0 ? lV.from : lV.to, iV > 0 ? -1 : 1);
          if (GV && (iV < 0 ? GV.top <= dV + KV : GV.bottom >= dV + KV)) break
        }
        let GV = VV.viewState.heightOracle.textHeight / 2;
        dV = iV > 0 ? lV.bottom + GV : lV.top - GV
      }
      if (VV.viewport.from >= lV.to || VV.viewport.to <= lV.from) {
        if (FV) return null;
        if (lV.type == mV.Text) {
          let GV = function(VV, GV, FV, iV, lV) {
            let fV = Math.round((iV - GV.left) * VV.defaultCharacterWidth);
            if (VV.lineWrapping && FV.height > 1.5 * VV.defaultLineHeight) {
              let GV = VV.viewState.heightOracle.textHeight;
              fV += Math.floor((lV - FV.top - .5 * (VV.defaultLineHeight - GV)) / GV) * VV.viewState.heightOracle.lineLength
            }
            let KV = VV.state.sliceDoc(FV.from, FV.to);
            return FV.from + (0, kV.db)(KV, fV, VV.state.tabSize)
          }(VV, fV, lV, yV, IV);
          return new sF(GV, GV == lV.from ? 1 : -1)
        }
      }
      if (lV.type != mV.Text) return dV < (lV.top + lV.bottom) / 2 ? new sF(lV.from, 1) : new sF(lV.to, -1);
      let XV = VV.docView.lineAt(lV.from, 2);
      return XV && XV.length == lV.length || (XV = VV.docView.lineAt(lV.from, -2)), new zF(VV, yV, IV, VV.textDirectionAt(lV.from)).scanTile(XV, lV.from)
    }
    class zF {
      constructor(VV, GV, FV, kV) {
        this.view = VV, this.x = GV, this.y = FV, this.baseDir = kV, this.line = null, this.spans = null
      }
      bidiSpansAt(VV) {
        return (!this.line || this.line.from > VV || this.line.to < VV) && (this.line = this.view.state.doc.lineAt(VV), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(VV, GV) {
        let {
          line: FV,
          spans: kV
        } = this.bidiSpansAt(VV);
        return kV[wG.find(kV, VV - FV.from, -1, GV)].level == this.baseDir
      }
      dirAt(VV, GV) {
        let {
          line: FV,
          spans: kV
        } = this.bidiSpansAt(VV);
        return kV[wG.find(kV, VV - FV.from, -1, GV)].dir
      }
      bidiIn(VV, GV) {
        let {
          spans: FV,
          line: kV
        } = this.bidiSpansAt(VV);
        return FV.length > 1 || FV.length && (FV[0].level != this.baseDir || FV[0].to + kV.from < GV)
      }
      scan(VV, GV) {
        let FV, kV, iV, lV = 0,
          fV = VV.length - 1,
          KV = new Set,
          yV = this.bidiIn(VV[0], VV[fV]),
          IV = -1,
          dV = 1e9;
        VV: for (; lV < fV;) {
          let XV = fV - lV,
            MV = lV + fV >> 1;
          GV: if (KV.has(MV)) {
            let VV = lV + Math.floor(Math.random() * XV);
            for (let GV = 0; GV < XV; GV++) {
              if (!KV.has(VV)) {
                MV = VV;
                break GV
              }
              VV++, VV == fV && (VV = lV)
            }
            break VV
          } KV.add(MV);
          let LV = GV(MV);
          if (LV)
            for (let GV = 0; GV < LV.length; GV++) {
              let KV = LV[GV],
                XV = 0;
              if (!(0 == KV.width && LV.length > 1)) {
                if (KV.bottom < this.y)(!FV || FV.bottom < KV.bottom) && (FV = KV), XV = 1;
                else if (KV.top > this.y)(!kV || kV.top > KV.top) && (kV = KV), XV = -1;
                else {
                  let VV = KV.left > this.x ? this.x - KV.left : KV.right < this.x ? this.x - KV.right : 0,
                    GV = Math.abs(VV);
                  GV < dV && (IV = MV, dV = GV, iV = KV), VV && (XV = VV < 0 == (this.baseDir == IG.LTR) ? -1 : 1)
                } - 1 != XV || yV && !this.baseDirAt(VV[MV], 1) ? 1 != XV || yV && !this.baseDirAt(VV[MV + 1], -1) || (lV = MV + 1) : fV = MV
              }
            }
        }
        if (!iV) {
          let iV = FV && (!kV || this.y - FV.bottom < kV.top - this.y) ? FV : kV;
          return this.y = (iV.top + iV.bottom) / 2, this.scan(VV, GV)
        }
        if (dV) {
          if (FV && FV.bottom > iV.top) return this.y = FV.bottom - 1, this.scan(VV, GV);
          if (kV && kV.top < iV.bottom) return this.y = kV.top + 1, this.scan(VV, GV)
        }
        let XV = (yV ? this.dirAt(VV[IV], 1) : this.baseDir) == IG.LTR;
        return {
          i: IV,
          after: this.x > (iV.left + iV.right) / 2 == XV
        }
      }
      scanText(VV, GV) {
        let FV = [];
        for (let lV = 0; lV < VV.length; lV = (0, kV.$)(VV.text, lV)) FV.push(GV + lV);
        FV.push(GV + VV.length);
        let iV = this.scan(FV, (kV => {
          let iV = FV[kV] - GV,
            lV = FV[kV + 1] - GV;
          return kG(VV.dom, iV, lV).getClientRects()
        }));
        return iV.after ? new sF(FV[iV.i + 1], -1) : new sF(FV[iV.i], 1)
      }
      scanTile(VV, GV) {
        if (!VV.length) return new sF(GV, 1);
        if (1 == VV.children.length) {
          let FV = VV.children[0];
          if (FV.isText()) return this.scanText(FV, GV);
          if (FV.isComposite()) return this.scanTile(FV, GV)
        }
        let FV = [GV];
        for (let fV = 0, KV = GV; fV < VV.children.length; fV++) FV.push(KV += VV.children[fV].length);
        let kV = this.scan(FV, (GV => {
            let FV = VV.children[GV];
            return 48 & FV.flags ? null : (1 == FV.dom.nodeType ? FV.dom : kG(FV.dom, 0, FV.length)).getClientRects()
          })),
          iV = VV.children[kV.i],
          lV = FV[kV.i];
        return iV.isText() ? this.scanText(iV, lV) : iV.isComposite() ? this.scanTile(iV, lV) : kV.after ? new sF(FV[kV.i + 1], -1) : new sF(lV, 1)
      }
    }
    const bF = "\uffff";
    class hF {
      constructor(VV, GV) {
        this.points = VV, this.view = GV, this.text = "", this.lineSeparator = GV.state.facet(kV.n.lineSeparator)
      }
      append(VV) {
        this.text += VV
      }
      lineBreak() {
        this.text += bF
      }
      readRange(VV, GV) {
        if (!VV) return this;
        let FV = VV.parentNode;
        for (let kV = VV;;) {
          this.findPointBefore(FV, kV);
          let VV = this.text.length;
          this.readNode(kV);
          let iV = MF.get(kV),
            lV = kV.nextSibling;
          if (lV == GV) {
            (null === iV || void 0 === iV ? void 0 : iV.breakAfter) && !lV && FV != this.view.contentDOM && this.lineBreak();
            break
          }
          let fV = MF.get(lV);
          (iV && fV ? iV.breakAfter : (iV ? iV.breakAfter : nV(kV)) || nV(lV) && ("BR" != kV.nodeName || (null === iV || void 0 === iV ? void 0 : iV.isWidget())) && this.text.length > VV) && !Vk(lV, GV) && this.lineBreak(), kV = lV
        }
        return this.findPointBefore(FV, GV), this
      }
      readTextNode(VV) {
        let GV = VV.nodeValue;
        for (let FV of this.points) FV.node == VV && (FV.pos = this.text.length + Math.min(FV.offset, GV.length));
        for (let FV = 0, kV = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let iV, lV = -1,
            fV = 1;
          if (this.lineSeparator ? (lV = GV.indexOf(this.lineSeparator, FV), fV = this.lineSeparator.length) : (iV = kV.exec(GV)) && (lV = iV.index, fV = iV[0].length), this.append(GV.slice(FV, lV < 0 ? GV.length : lV)), lV < 0) break;
          if (this.lineBreak(), fV > 1)
            for (let GV of this.points) GV.node == VV && GV.pos > this.text.length && (GV.pos -= fV - 1);
          FV = lV + fV
        }
      }
      readNode(VV) {
        let GV = MF.get(VV),
          FV = GV && GV.overrideDOMText;
        if (null != FV) {
          this.findPointInside(VV, FV.length);
          for (let VV = FV.iter(); !VV.next().done;) VV.lineBreak ? this.lineBreak() : this.append(VV.value)
        } else 3 == VV.nodeType ? this.readTextNode(VV) : "BR" == VV.nodeName ? VV.nextSibling && this.lineBreak() : 1 == VV.nodeType && this.readRange(VV.firstChild, null)
      }
      findPointBefore(VV, GV) {
        for (let FV of this.points) FV.node == VV && VV.childNodes[FV.offset] == GV && (FV.pos = this.text.length)
      }
      findPointInside(VV, GV) {
        for (let FV of this.points)(3 == VV.nodeType ? FV.node == VV : VV.contains(FV.node)) && (FV.pos = this.text.length + (QF(VV, FV.node, FV.offset) ? GV : 0))
      }
    }

    function QF(VV, GV, FV) {
      for (;;) {
        if (!GV || FV < sV(GV)) return !1;
        if (GV == VV) return !0;
        FV = HV(GV) + 1, GV = GV.parentNode
      }
    }

    function Vk(VV, GV) {
      let FV;
      for (; VV != GV && VV; VV = VV.nextSibling) {
        let GV = MF.get(VV);
        if (!(null === GV || void 0 === GV ? void 0 : GV.isWidget())) return !1;
        GV && (FV || (FV = [])).push(GV)
      }
      if (FV)
        for (let kV of FV) {
          let VV = kV.overrideDOMText;
          if (null === VV || void 0 === VV ? void 0 : VV.length) return !1
        }
      return !0
    }
    class Gk {
      constructor(VV, GV) {
        this.node = VV, this.offset = GV, this.pos = -1
      }
    }
    class Fk {
      constructor(VV, GV, FV, iV) {
        this.typeOver = iV, this.bounds = null, this.text = "", this.domChanged = GV > -1;
        let {
          impreciseHead: lV,
          impreciseAnchor: fV
        } = VV.docView, KV = VV.state.selection;
        if (VV.state.readOnly && GV > -1) this.newSel = null;
        else if (GV > -1 && (this.bounds = kk(VV.docView.tile, GV, FV, 0))) {
          let GV = lV || fV ? [] : function(VV) {
              let GV = [];
              if (VV.root.activeElement != VV.contentDOM) return GV;
              let {
                anchorNode: FV,
                anchorOffset: kV,
                focusNode: iV,
                focusOffset: lV
              } = VV.observer.selectionRange;
              FV && (GV.push(new Gk(FV, kV)), iV == FV && lV == kV || GV.push(new Gk(iV, lV)));
              return GV
            }(VV),
            FV = new hF(GV, VV);
          FV.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = FV.text, this.newSel = function(VV, GV) {
            if (0 == VV.length) return null;
            let FV = VV[0].pos,
              iV = 2 == VV.length ? VV[1].pos : FV;
            return FV > -1 && iV > -1 ? kV.k.single(FV + GV, iV + GV) : null
          }(GV, this.bounds.from)
        } else {
          let GV = VV.observer.selectionRange,
            FV = lV && lV.node == GV.focusNode && lV.offset == GV.focusOffset || !WV(VV.contentDOM, GV.focusNode) ? KV.main.head : VV.docView.posFromDOM(GV.focusNode, GV.focusOffset),
            iV = fV && fV.node == GV.anchorNode && fV.offset == GV.anchorOffset || !WV(VV.contentDOM, GV.anchorNode) ? KV.main.anchor : VV.docView.posFromDOM(GV.anchorNode, GV.anchorOffset),
            yV = VV.viewport;
          if ((qV.ios || qV.chrome) && KV.main.empty && FV != iV && (yV.from > 0 || yV.to < VV.state.doc.length)) {
            let GV = Math.min(FV, iV),
              kV = Math.max(FV, iV),
              lV = yV.from - GV,
              fV = yV.to - kV;
            0 != lV && 1 != lV && 0 != GV || 0 != fV && -1 != fV && kV != VV.state.doc.length || (FV = 0, iV = VV.state.doc.length)
          }
          if (VV.inputState.composing > -1 && KV.ranges.length > 1) this.newSel = KV.replaceRange(kV.k.range(iV, FV));
          else if (VV.lineWrapping && iV == FV && (!KV.main.empty || KV.main.head != FV) && VV.inputState.lastTouchTime > Date.now() - 100) {
            let GV = VV.coordsAtPos(FV, -1),
              iV = 0;
            GV && (iV = VV.inputState.lastTouchY <= GV.bottom ? -1 : 1), this.newSel = kV.k.create([kV.k.cursor(FV, iV)])
          } else this.newSel = kV.k.single(iV, FV)
        }
      }
    }

    function kk(VV, GV, FV, kV) {
      if (VV.isComposite()) {
        let iV = -1,
          lV = -1,
          fV = -1,
          KV = -1;
        for (let yV = 0, IV = kV, dV = kV; yV < VV.children.length; yV++) {
          let kV = VV.children[yV],
            XV = IV + kV.length;
          if (IV < GV && XV > FV) return kk(kV, GV, FV, IV);
          if (XV >= GV && -1 == iV && (iV = yV, lV = IV), IV > FV && kV.dom.parentNode == VV.dom) {
            fV = yV, KV = dV;
            break
          }
          dV = XV, IV = XV + kV.breakAfter
        }
        return {
          from: lV,
          to: KV < 0 ? kV + VV.length : KV,
          startDOM: (iV ? VV.children[iV - 1].dom.nextSibling : null) || VV.dom.firstChild,
          endDOM: fV < VV.children.length && fV >= 0 ? VV.children[fV].dom : null
        }
      }
      return VV.isText() ? {
        from: kV,
        to: kV + VV.length,
        startDOM: VV.dom,
        endDOM: VV.dom.nextSibling
      } : null
    }

    function ik(VV, GV) {
      let FV, {
          newSel: iV
        } = GV,
        {
          state: lV
        } = VV,
        fV = lV.selection.main,
        KV = VV.inputState.lastKeyTime > Date.now() - 100 ? VV.inputState.lastKeyCode : -1;
      if (GV.bounds) {
        let {
          from: VV,
          to: iV
        } = GV.bounds, yV = fV.from, IV = null;
        (8 === KV || qV.android && GV.text.length < iV - VV) && (yV = fV.to, IV = "end");
        let dV, XV, MV = lV.doc.sliceString(VV, iV, bF);
        !fV.empty && fV.from >= VV && fV.to <= iV && (GV.typeOver || MV != GV.text) && MV.slice(0, fV.from - VV) == GV.text.slice(0, fV.from - VV) && MV.slice(fV.to - VV) == GV.text.slice(dV = GV.text.length - (MV.length - (fV.to - VV))) ? FV = {
          from: fV.from,
          to: fV.to,
          insert: kV.J.of(GV.text.slice(fV.from - VV, dV).split(bF))
        } : (XV = fk(MV, GV.text, yV - VV, IV)) && (qV.chrome && 13 == KV && XV.toB == XV.from + 2 && GV.text.slice(XV.from, XV.toB) == bF + bF && XV.toB--, FV = {
          from: VV + XV.from,
          to: VV + XV.toA,
          insert: kV.J.of(GV.text.slice(XV.from, XV.toB).split(bF))
        })
      } else iV && (!VV.hasFocus && lV.facet(xG) || Kk(iV, fV)) && (iV = null);
      if (!FV && !iV) return !1;
      if ((qV.mac || qV.android) && FV && FV.from == FV.to && FV.from == fV.head - 1 && /^\. ?$/.test(FV.insert.toString()) && "off" == VV.contentDOM.getAttribute("autocorrect") ? (iV && 2 == FV.insert.length && (iV = kV.k.single(iV.main.anchor - 1, iV.main.head - 1)), FV = {
          from: FV.from,
          to: FV.to,
          insert: kV.J.of([FV.insert.toString().replace(".", " ")])
        }) : lV.doc.lineAt(fV.from).to < fV.to && VV.docView.lineHasWidget(fV.to) && VV.inputState.insertingTextAt > Date.now() - 50 ? FV = {
          from: fV.from,
          to: fV.to,
          insert: lV.toText(VV.inputState.insertingText)
        } : qV.chrome && FV && FV.from == FV.to && FV.from == fV.head && "\n " == FV.insert.toString() && VV.lineWrapping && (iV && (iV = kV.k.single(iV.main.anchor - 1, iV.main.head - 1)), FV = {
          from: fV.from,
          to: fV.to,
          insert: kV.J.of([" "])
        }), FV) return lk(VV, FV, iV, KV);
      if (iV && !Kk(iV, fV)) {
        let GV = !1,
          FV = "select";
        return VV.inputState.lastSelectionTime > Date.now() - 50 && ("select" == VV.inputState.lastSelectionOrigin && (GV = !0), FV = VV.inputState.lastSelectionOrigin, "select.pointer" == FV && (iV = nF(lV.facet(kF).map((GV => GV(VV))), iV))), VV.dispatch({
          selection: iV,
          scrollIntoView: GV,
          userEvent: FV
        }), !0
      }
      return !1
    }

    function lk(VV, GV, FV) {
      let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (qV.ios && VV.inputState.flushIOSKey(GV)) return !0;
      let lV = VV.state.selection.main;
      if (qV.android && (GV.to == lV.to && (GV.from == lV.from || GV.from == lV.from - 1 && " " == VV.state.sliceDoc(GV.from, lV.from)) && 1 == GV.insert.length && 2 == GV.insert.lines && iG(VV.contentDOM, "Enter", 13) || (GV.from == lV.from - 1 && GV.to == lV.to && 0 == GV.insert.length || 8 == iV && GV.insert.length < GV.to - GV.from && GV.to > lV.head) && iG(VV.contentDOM, "Backspace", 8) || GV.from == lV.from && GV.to == lV.to + 1 && 0 == GV.insert.length && iG(VV.contentDOM, "Delete", 46))) return !0;
      let fV, KV = GV.insert.toString();
      VV.inputState.composing >= 0 && VV.inputState.composing++;
      let yV = () => fV || (fV = function(VV, GV, FV) {
        let iV, lV = VV.state,
          fV = lV.selection.main,
          KV = -1;
        if (GV.from == GV.to && GV.from < fV.from || GV.from > fV.to) {
          let FV = GV.from < fV.from ? -1 : 1,
            kV = FV < 0 ? fV.from : fV.to,
            iV = HF(lV.facet(kF).map((GV => GV(VV))), kV, FV);
          GV.from == iV && (KV = iV)
        }
        if (KV > -1) iV = {
          changes: GV,
          selection: kV.k.cursor(GV.from + GV.insert.length, -1)
        };
        else if (GV.from >= fV.from && GV.to <= fV.to && GV.to - GV.from >= (fV.to - fV.from) / 3 && (!FV || FV.main.empty && FV.main.from == GV.from + GV.insert.length) && VV.inputState.composing < 0) {
          let FV = fV.from < GV.from ? lV.sliceDoc(fV.from, GV.from) : "",
            kV = fV.to > GV.to ? lV.sliceDoc(GV.to, fV.to) : "";
          iV = lV.replaceSelection(VV.state.toText(FV + GV.insert.sliceString(0, void 0, VV.state.lineBreak) + kV))
        } else {
          let KV = lV.changes(GV),
            yV = FV && FV.main.to <= KV.newLength ? FV.main : void 0;
          if (lV.selection.ranges.length > 1 && (VV.inputState.composing >= 0 || VV.inputState.compositionPendingChange) && GV.to <= fV.to + 10 && GV.to >= fV.to - 10) {
            let IV, dV = VV.state.sliceDoc(GV.from, GV.to),
              XV = FV && rF(VV, FV.main.head);
            if (XV) {
              let VV = GV.insert.length - (GV.to - GV.from);
              IV = {
                from: XV.from,
                to: XV.to - VV
              }
            } else IV = VV.state.doc.lineAt(fV.head);
            let MV = fV.to - GV.to;
            iV = lV.changeByRange((FV => {
              if (FV.from == fV.from && FV.to == fV.to) return {
                changes: KV,
                range: yV || FV.map(KV)
              };
              let iV = FV.to - MV,
                XV = iV - dV.length;
              if (VV.state.sliceDoc(XV, iV) != dV || iV >= IV.from && XV <= IV.to) return {
                range: FV
              };
              let LV = lV.changes({
                  from: XV,
                  to: iV,
                  insert: GV.insert
                }),
                jV = FV.to - fV.to;
              return {
                changes: LV,
                range: yV ? kV.k.range(Math.max(0, yV.anchor + jV), Math.max(0, yV.head + jV)) : FV.map(LV)
              }
            }))
          } else iV = {
            changes: KV,
            selection: yV && lV.selection.replaceRange(yV)
          }
        }
        let yV = "input.type";
        (VV.composing || VV.inputState.compositionPendingChange && VV.inputState.compositionEndedAt > Date.now() - 50) && (VV.inputState.compositionPendingChange = !1, yV += ".compose", VV.inputState.compositionFirstChange && (yV += ".start", VV.inputState.compositionFirstChange = !1));
        return lV.update(iV, {
          userEvent: yV,
          scrollIntoView: !0
        })
      }(VV, GV, FV));
      return VV.state.facet(JG).some((FV => FV(VV, GV.from, GV.to, KV, yV))) || VV.dispatch(yV()), !0
    }

    function fk(VV, GV, FV, kV) {
      let iV = Math.min(VV.length, GV.length),
        lV = 0;
      for (; lV < iV && VV.charCodeAt(lV) == GV.charCodeAt(lV);) lV++;
      if (lV == iV && VV.length == GV.length) return null;
      let fV = VV.length,
        KV = GV.length;
      for (; fV > 0 && KV > 0 && VV.charCodeAt(fV - 1) == GV.charCodeAt(KV - 1);) fV--, KV--;
      if ("end" == kV) {
        FV -= fV + Math.max(0, lV - Math.min(fV, KV)) - lV
      }
      if (fV < lV && VV.length < GV.length) {
        lV -= FV <= lV && FV >= fV ? lV - FV : 0, KV = lV + (KV - fV), fV = lV
      } else if (KV < lV) {
        lV -= FV <= lV && FV >= KV ? lV - FV : 0, fV = lV + (fV - KV), KV = lV
      }
      return {
        from: lV,
        toA: fV,
        toB: KV
      }
    }

    function Kk(VV, GV) {
      return GV.head == VV.main.head && GV.anchor == VV.main.anchor
    }
    class yk {
      setSelectionOrigin(VV) {
        this.lastSelectionOrigin = VV, this.lastSelectionTime = Date.now()
      }
      constructor(VV) {
        this.view = VV, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = VV.hasFocus, qV.safari && VV.contentDOM.addEventListener("input", (() => null)), qV.gecko && function(VV) {
          Uk.has(VV) || (Uk.add(VV), VV.addEventListener("copy", (() => {})), VV.addEventListener("cut", (() => {})))
        }(VV.contentDOM.ownerDocument)
      }
      handleEvent(VV) {
        (function(VV, GV) {
          if (!GV.bubbles) return !0;
          if (GV.defaultPrevented) return !1;
          for (let FV, kV = GV.target; kV != VV.contentDOM; kV = kV.parentNode)
            if (!kV || 11 == kV.nodeType || (FV = MF.get(kV)) && FV.isWidget() && !FV.isHidden && FV.widget.ignoreEvent(GV)) return !1;
          return !0
        })(this.view, VV) && !this.ignoreDuringComposition(VV) && ("keydown" == VV.type && this.keydown(VV) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(VV.type, VV))) : this.runHandlers(VV.type, VV)))
      }
      runHandlers(VV, GV) {
        let FV = this.handlers[VV];
        if (FV) {
          for (let VV of FV.observers) VV(this.view, GV);
          for (let VV of FV.handlers) {
            if (GV.defaultPrevented) break;
            if (VV(this.view, GV)) {
              GV.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(VV) {
        let GV = dk(VV),
          FV = this.handlers,
          kV = this.view.contentDOM;
        for (let iV in GV)
          if ("scroll" != iV) {
            let VV = !GV[iV].handlers.length,
              lV = FV[iV];
            lV && VV != !lV.handlers.length && (kV.removeEventListener(iV, this.handleEvent), lV = null), lV || kV.addEventListener(iV, this.handleEvent, {
              passive: VV
            })
          } for (let iV in FV) "scroll" == iV || GV[iV] || kV.removeEventListener(iV, this.handleEvent);
        this.handlers = GV
      }
      keydown(VV) {
        if (this.lastKeyCode = VV.keyCode, this.lastKeyTime = Date.now(), 9 == VV.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != VV.keyCode && Lk.indexOf(VV.keyCode) < 0 && (this.tabFocusMode = -1), qV.android && qV.chrome && !VV.synthetic && (13 == VV.keyCode || 8 == VV.keyCode)) return this.view.observer.delayAndroidKey(VV.key, VV.keyCode), !0;
        let GV;
        return !qV.ios || VV.synthetic || VV.altKey || VV.metaKey || VV.shiftKey || !((GV = Xk.find((GV => GV.keyCode == VV.keyCode))) && !VV.ctrlKey || Mk.indexOf(VV.key) > -1 && VV.ctrlKey) ? (229 != VV.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = GV || VV, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(VV) {
        let GV = this.pendingIOSKey;
        return !!GV && (!("Enter" == GV.key && VV && VV.from < VV.to && /^\S+$/.test(VV.insert.toString())) && (this.pendingIOSKey = void 0, iG(this.view.contentDOM, GV.key, GV.keyCode, GV instanceof KeyboardEvent ? GV : void 0)))
      }
      ignoreDuringComposition(VV) {
        return !(!/^key/.test(VV.type) || VV.synthetic) && (this.composing > 0 || !!(qV.safari && !qV.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(VV) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = VV
      }
      update(VV) {
        this.view.observer.update(VV), this.mouseSelection && this.mouseSelection.update(VV), this.draggedContent && VV.docChanged && (this.draggedContent = this.draggedContent.map(VV.changes)), VV.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function Ik(VV, GV) {
      return (FV, kV) => {
        try {
          return GV.call(VV, kV, FV)
        } catch (iV) {
          nG(FV.state, iV)
        }
      }
    }

    function dk(VV) {
      let GV = Object.create(null);

      function FV(VV) {
        return GV[VV] || (GV[VV] = {
          observers: [],
          handlers: []
        })
      }
      for (let kV of VV) {
        let VV = kV.spec,
          GV = VV && VV.plugin.domEventHandlers,
          iV = VV && VV.plugin.domEventObservers;
        if (GV)
          for (let lV in GV) {
            let VV = GV[lV];
            VV && FV(lV).handlers.push(Ik(kV.value, VV))
          }
        if (iV)
          for (let lV in iV) {
            let VV = iV[lV];
            VV && FV(lV).observers.push(Ik(kV.value, VV))
          }
      }
      for (let kV in ek) FV(kV).handlers.push(ek[kV]);
      for (let kV in gk) FV(kV).observers.push(gk[kV]);
      return GV
    }
    const Xk = [{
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
      Mk = "dthko",
      Lk = [16, 17, 18, 20, 91, 92, 224, 225];

    function jk(VV) {
      return .7 * Math.max(0, VV) + 8
    }
    class Rk {
      constructor(VV, GV, FV, iV) {
        this.view = VV, this.startEvent = GV, this.style = FV, this.mustSelect = iV, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = GV, this.scrollParents = hV(VV.contentDOM), this.atoms = VV.state.facet(kF).map((GV => GV(VV)));
        let lV = VV.contentDOM.ownerDocument;
        lV.addEventListener("mousemove", this.move = this.move.bind(this)), lV.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = GV.shiftKey, this.multiple = VV.state.facet(kV.n.allowMultipleSelections) && function(VV, GV) {
          let FV = VV.state.facet(BG);
          return FV.length ? FV[0](GV) : qV.mac ? GV.metaKey : GV.ctrlKey
        }(VV, GV), this.dragging = !(! function(VV, GV) {
          let {
            main: FV
          } = VV.state.selection;
          if (FV.empty) return !1;
          let kV = ZV(VV.root);
          if (!kV || 0 == kV.rangeCount) return !0;
          let iV = kV.getRangeAt(0).getClientRects();
          for (let lV = 0; lV < iV.length; lV++) {
            let VV = iV[lV];
            if (VV.left <= GV.clientX && VV.right >= GV.clientX && VV.top <= GV.clientY && VV.bottom >= GV.clientY) return !0
          }
          return !1
        }(VV, GV) || 1 != pk(GV)) && null
      }
      start(VV) {
        !1 === this.dragging && this.select(VV)
      }
      move(VV) {
        if (0 == VV.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (GV = this.startEvent, FV = VV, Math.max(Math.abs(GV.clientX - FV.clientX), Math.abs(GV.clientY - FV.clientY)) < 10)) return;
        var GV, FV;
        this.select(this.lastEvent = VV);
        let kV = 0,
          iV = 0,
          lV = 0,
          fV = 0,
          KV = this.view.win.innerWidth,
          yV = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: lV,
          right: KV
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: fV,
          bottom: yV
        } = this.scrollParents.y.getBoundingClientRect());
        let IV = KF(this.view);
        VV.clientX - IV.left <= lV + 6 ? kV = -jk(lV - VV.clientX) : VV.clientX + IV.right >= KV - 6 && (kV = jk(VV.clientX - KV)), VV.clientY - IV.top <= fV + 6 ? iV = -jk(fV - VV.clientY) : VV.clientY + IV.bottom >= yV - 6 && (iV = jk(VV.clientY - yV)), this.setScrollSpeed(kV, iV)
      }
      up(VV) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || VV.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let VV = this.view.contentDOM.ownerDocument;
        VV.removeEventListener("mousemove", this.move), VV.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(VV, GV) {
        this.scrollSpeed = {
          x: VV,
          y: GV
        }, VV || GV ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: VV,
          y: GV
        } = this.scrollSpeed;
        VV && this.scrollParents.x && (this.scrollParents.x.scrollLeft += VV, VV = 0), GV && this.scrollParents.y && (this.scrollParents.y.scrollTop += GV, GV = 0), (VV || GV) && this.view.win.scrollBy(VV, GV), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(VV) {
        let {
          view: GV
        } = this, FV = nF(this.atoms, this.style.get(VV, this.extend, this.multiple));
        !this.mustSelect && FV.eq(GV.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: FV,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(VV) {
        VV.transactions.some((VV => VV.isUserEvent("input.type"))) ? this.destroy() : this.style.update(VV) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const ek = Object.create(null),
      gk = Object.create(null),
      Yk = qV.ie && qV.ie_version < 15 || qV.ios && qV.webkit_version < 604;

    function wk(VV, GV, FV) {
      for (let kV of VV.facet(GV)) FV = kV(FV, VV);
      return FV
    }

    function Ok(VV, GV) {
      GV = wk(VV.state, uG, GV);
      let FV, {
          state: iV
        } = VV,
        lV = 1,
        fV = iV.toText(GV),
        KV = fV.lines == iV.selection.ranges.length;
      if (null != Bk && iV.selection.ranges.every((VV => VV.empty)) && Bk == fV.toString()) {
        let VV = -1;
        FV = iV.changeByRange((FV => {
          let yV = iV.doc.lineAt(FV.from);
          if (yV.from == VV) return {
            range: FV
          };
          VV = yV.from;
          let IV = iV.toText((KV ? fV.line(lV++).text : GV) + iV.lineBreak);
          return {
            changes: {
              from: yV.from,
              insert: IV
            },
            range: kV.k.cursor(FV.from + IV.length)
          }
        }))
      } else FV = KV ? iV.changeByRange((VV => {
        let GV = fV.line(lV++);
        return {
          changes: {
            from: VV.from,
            to: VV.to,
            insert: GV.text
          },
          range: kV.k.cursor(VV.from + GV.length)
        }
      })) : iV.replaceSelection(fV);
      VV.dispatch(FV, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function tk(VV, GV, FV, iV) {
      if (1 == iV) return kV.k.cursor(GV, FV);
      if (2 == iV) return function(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          iV = VV.charCategorizer(GV),
          lV = VV.doc.lineAt(GV),
          fV = GV - lV.from;
        if (0 == lV.length) return kV.k.cursor(GV);
        0 == fV ? FV = 1 : fV == lV.length && (FV = -1);
        let KV = fV,
          yV = fV;
        FV < 0 ? KV = (0, kV.$)(lV.text, fV, !1) : yV = (0, kV.$)(lV.text, fV);
        let IV = iV(lV.text.slice(KV, yV));
        for (; KV > 0;) {
          let VV = (0, kV.$)(lV.text, KV, !1);
          if (iV(lV.text.slice(VV, KV)) != IV) break;
          KV = VV
        }
        for (; yV < lV.length;) {
          let VV = (0, kV.$)(lV.text, yV);
          if (iV(lV.text.slice(yV, VV)) != IV) break;
          yV = VV
        }
        return kV.k.range(KV + lV.from, yV + lV.from)
      }(VV.state, GV, FV);
      {
        let iV = VV.docView.lineAt(GV, FV),
          lV = VV.state.doc.lineAt(iV ? iV.posAtEnd : GV),
          fV = iV ? iV.posAtStart : lV.from,
          KV = iV ? iV.posAtEnd : lV.to;
        return KV < VV.state.doc.length && KV == lV.to && KV++, kV.k.range(fV, KV)
      }
    }
    gk.scroll = VV => {
      VV.inputState.lastScrollTop = VV.scrollDOM.scrollTop, VV.inputState.lastScrollLeft = VV.scrollDOM.scrollLeft
    }, gk.wheel = gk.mousewheel = VV => {
      VV.inputState.lastWheelEvent = Date.now()
    }, ek.keydown = (VV, GV) => (VV.inputState.setSelectionOrigin("select"), 27 == GV.keyCode && 0 != VV.inputState.tabFocusMode && (VV.inputState.tabFocusMode = Date.now() + 2e3), !1), gk.touchstart = (VV, GV) => {
      let FV = VV.inputState,
        kV = GV.targetTouches[0];
      FV.lastTouchTime = Date.now(), kV && (FV.lastTouchX = kV.clientX, FV.lastTouchY = kV.clientY), FV.setSelectionOrigin("select.pointer")
    }, gk.touchmove = VV => {
      VV.inputState.setSelectionOrigin("select.pointer")
    }, ek.mousedown = (VV, GV) => {
      if (VV.observer.flush(), VV.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let FV = null;
      for (let kV of VV.state.facet(DG))
        if (FV = kV(VV, GV), FV) break;
      if (FV || 0 != GV.button || (FV = function(VV, GV) {
          let FV = VV.posAndSideAtCoords({
              x: GV.clientX,
              y: GV.clientY
            }, !1),
            iV = pk(GV),
            lV = VV.state.selection;
          return {
            update(VV) {
              VV.docChanged && (FV.pos = VV.changes.mapPos(FV.pos), lV = lV.map(VV.changes))
            },
            get(GV, fV, KV) {
              let yV, IV = VV.posAndSideAtCoords({
                  x: GV.clientX,
                  y: GV.clientY
                }, !1),
                dV = tk(VV, IV.pos, IV.assoc, iV);
              if (FV.pos != IV.pos && !fV) {
                let GV = tk(VV, FV.pos, FV.assoc, iV),
                  lV = Math.min(GV.from, dV.from),
                  fV = Math.max(GV.to, dV.to);
                dV = lV < dV.from ? kV.k.range(lV, fV, dV.assoc) : kV.k.range(fV, lV, dV.assoc)
              }
              return fV ? lV.replaceRange(lV.main.extend(dV.from, dV.to, dV.assoc)) : KV && 1 == iV && lV.ranges.length > 1 && (yV = function(VV, GV) {
                for (let FV = 0; FV < VV.ranges.length; FV++) {
                  let {
                    from: iV,
                    to: lV
                  } = VV.ranges[FV];
                  if (iV <= GV && lV >= GV) return kV.k.create(VV.ranges.slice(0, FV).concat(VV.ranges.slice(FV + 1)), VV.mainIndex == FV ? 0 : VV.mainIndex - (VV.mainIndex > FV ? 1 : 0))
                }
                return null
              }(lV, IV.pos)) ? yV : KV ? lV.addRange(dV) : kV.k.create([dV])
            }
          }
        }(VV, GV)), FV) {
        let kV = !VV.hasFocus;
        VV.inputState.startMouseSelection(new Rk(VV, GV, FV, kV)), kV && VV.observer.ignore((() => {
          FG(VV.contentDOM);
          let GV = VV.root.activeElement;
          GV && !GV.contains(VV.contentDOM) && GV.blur()
        }));
        let iV = VV.inputState.mouseSelection;
        if (iV) return iV.start(GV), !1 === iV.dragging
      } else VV.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const qk = qV.ie && qV.ie_version <= 11;
    let Ak = null,
      Tk = 0,
      ck = 0;

    function pk(VV) {
      if (!qk) return VV.detail;
      let GV = Ak,
        FV = ck;
      return Ak = VV, ck = Date.now(), Tk = !GV || FV > Date.now() - 400 && Math.abs(GV.clientX - VV.clientX) < 2 && Math.abs(GV.clientY - VV.clientY) < 2 ? (Tk + 1) % 3 : 1
    }

    function ak(VV, GV, FV, kV) {
      if (!(FV = wk(VV.state, uG, FV))) return;
      let iV = VV.posAtCoords({
          x: GV.clientX,
          y: GV.clientY
        }, !1),
        {
          draggedContent: lV
        } = VV.inputState,
        fV = kV && lV && function(VV, GV) {
          let FV = VV.state.facet(mG);
          return FV.length ? FV[0](GV) : qV.mac ? !GV.altKey : !GV.ctrlKey
        }(VV, GV) ? {
          from: lV.from,
          to: lV.to
        } : null,
        KV = {
          from: iV,
          insert: FV
        },
        yV = VV.state.changes(fV ? [fV, KV] : KV);
      VV.focus(), VV.dispatch({
        changes: yV,
        selection: {
          anchor: yV.mapPos(iV, -1),
          head: yV.mapPos(iV, 1)
        },
        userEvent: fV ? "move.drop" : "input.drop"
      }), VV.inputState.draggedContent = null
    }
    ek.dragstart = (VV, GV) => {
      let {
        selection: {
          main: FV
        }
      } = VV.state;
      if (GV.target.draggable) {
        let iV = VV.docView.tile.nearest(GV.target);
        if (iV && iV.isWidget()) {
          let VV = iV.posAtStart,
            GV = VV + iV.length;
          (VV >= FV.to || GV <= FV.from) && (FV = kV.k.range(VV, GV))
        }
      }
      let {
        inputState: iV
      } = VV;
      return iV.mouseSelection && (iV.mouseSelection.dragging = !0), iV.draggedContent = FV, GV.dataTransfer && (GV.dataTransfer.setData("Text", wk(VV.state, rG, VV.state.sliceDoc(FV.from, FV.to))), GV.dataTransfer.effectAllowed = "copyMove"), !1
    }, ek.dragend = VV => (VV.inputState.draggedContent = null, !1), ek.drop = (VV, GV) => {
      if (!GV.dataTransfer) return !1;
      if (VV.state.readOnly) return !0;
      let FV = GV.dataTransfer.files;
      if (FV && FV.length) {
        let kV = Array(FV.length),
          iV = 0,
          lV = () => {
            ++iV == FV.length && ak(VV, GV, kV.filter((VV => null != VV)).join(VV.state.lineBreak), !1)
          };
        for (let VV = 0; VV < FV.length; VV++) {
          let GV = new FileReader;
          GV.onerror = lV, GV.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(GV.result) || (kV[VV] = GV.result), lV()
          }, GV.readAsText(FV[VV])
        }
        return !0
      } {
        let FV = GV.dataTransfer.getData("Text");
        if (FV) return ak(VV, GV, FV, !0), !0
      }
      return !1
    }, ek.paste = (VV, GV) => {
      if (VV.state.readOnly) return !0;
      VV.observer.flush();
      let FV = Yk ? null : GV.clipboardData;
      return FV ? (Ok(VV, FV.getData("text/plain") || FV.getData("text/uri-list")), !0) : (function(VV) {
        let GV = VV.dom.parentNode;
        if (!GV) return;
        let FV = GV.appendChild(document.createElement("textarea"));
        FV.style.cssText = "position: fixed; left: -10000px; top: 10px", FV.focus(), setTimeout((() => {
          VV.focus(), FV.remove(), Ok(VV, FV.value)
        }), 50)
      }(VV), !1)
    };
    let Bk = null;
    ek.copy = ek.cut = (VV, GV) => {
      if (!vV(VV.contentDOM, VV.observer.selectionRange)) return !1;
      let {
        text: FV,
        ranges: kV,
        linewise: iV
      } = function(VV) {
        let GV = [],
          FV = [],
          kV = !1;
        for (let iV of VV.selection.ranges) iV.empty || (GV.push(VV.sliceDoc(iV.from, iV.to)), FV.push(iV));
        if (!GV.length) {
          let iV = -1;
          for (let {
              from: kV
            }
            of VV.selection.ranges) {
            let lV = VV.doc.lineAt(kV);
            lV.number > iV && (GV.push(lV.text), FV.push({
              from: lV.from,
              to: Math.min(VV.doc.length, lV.to + 1)
            })), iV = lV.number
          }
          kV = !0
        }
        return {
          text: wk(VV, rG, GV.join(VV.lineBreak)),
          ranges: FV,
          linewise: kV
        }
      }(VV.state);
      if (!FV && !iV) return !1;
      Bk = iV ? FV : null, "cut" != GV.type || VV.state.readOnly || VV.dispatch({
        changes: kV,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let lV = Yk ? null : GV.clipboardData;
      return lV ? (lV.clearData(), lV.setData("text/plain", FV), !0) : (function(VV, GV) {
        let FV = VV.dom.parentNode;
        if (!FV) return;
        let kV = FV.appendChild(document.createElement("textarea"));
        kV.style.cssText = "position: fixed; left: -10000px; top: 10px", kV.value = GV, kV.focus(), kV.selectionEnd = GV.length, kV.selectionStart = 0, setTimeout((() => {
          kV.remove(), VV.focus()
        }), 50)
      }(VV, FV), !1)
    };
    const mk = kV.b.define();

    function Dk(VV, GV) {
      let FV = [];
      for (let kV of VV.facet(EG)) {
        let iV = kV(VV, GV);
        iV && FV.push(iV)
      }
      return FV.length ? VV.update({
        effects: FV,
        annotations: mk.of(!0)
      }) : null
    }

    function Ck(VV) {
      setTimeout((() => {
        let GV = VV.hasFocus;
        if (GV != VV.inputState.notifiedFocused) {
          let FV = Dk(VV.state, GV);
          FV ? VV.dispatch(FV) : VV.update([])
        }
      }), 10)
    }
    gk.focus = VV => {
      VV.inputState.lastFocusTime = Date.now(), VV.scrollDOM.scrollTop || !VV.inputState.lastScrollTop && !VV.inputState.lastScrollLeft || (VV.scrollDOM.scrollTop = VV.inputState.lastScrollTop, VV.scrollDOM.scrollLeft = VV.inputState.lastScrollLeft), Ck(VV)
    }, gk.blur = VV => {
      VV.observer.clearSelectionRange(), Ck(VV)
    }, gk.compositionstart = gk.compositionupdate = VV => {
      VV.observer.editContext || (null == VV.inputState.compositionFirstChange && (VV.inputState.compositionFirstChange = !0), VV.inputState.composing < 0 && (VV.inputState.composing = 0))
    }, gk.compositionend = VV => {
      VV.observer.editContext || (VV.inputState.composing = -1, VV.inputState.compositionEndedAt = Date.now(), VV.inputState.compositionPendingKey = !0, VV.inputState.compositionPendingChange = VV.observer.pendingRecords().length > 0, VV.inputState.compositionFirstChange = null, qV.chrome && qV.android ? VV.observer.flushSoon() : VV.inputState.compositionPendingChange ? Promise.resolve().then((() => VV.observer.flush())) : setTimeout((() => {
        VV.inputState.composing < 0 && VV.docView.hasComposition && VV.update([])
      }), 50))
    }, gk.contextmenu = VV => {
      VV.inputState.lastContextMenu = Date.now()
    }, ek.beforeinput = (VV, GV) => {
      var FV, kV;
      if ("insertText" != GV.inputType && "insertCompositionText" != GV.inputType || (VV.inputState.insertingText = GV.data, VV.inputState.insertingTextAt = Date.now()), "insertReplacementText" == GV.inputType && VV.observer.editContext) {
        let kV = null === (FV = GV.dataTransfer) || void 0 === FV ? void 0 : FV.getData("text/plain"),
          iV = GV.getTargetRanges();
        if (kV && iV.length) {
          let GV = iV[0],
            FV = VV.posAtDOM(GV.startContainer, GV.startOffset),
            lV = VV.posAtDOM(GV.endContainer, GV.endOffset);
          return lk(VV, {
            from: FV,
            to: lV,
            insert: VV.state.toText(kV)
          }, null), !0
        }
      }
      let iV;
      if (qV.chrome && qV.android && (iV = Xk.find((VV => VV.inputType == GV.inputType))) && (VV.observer.delayAndroidKey(iV.key, iV.keyCode), "Backspace" == iV.key || "Delete" == iV.key)) {
        let GV = (null === (kV = window.visualViewport) || void 0 === kV ? void 0 : kV.height) || 0;
        setTimeout((() => {
          var FV;
          ((null === (FV = window.visualViewport) || void 0 === FV ? void 0 : FV.height) || 0) > GV + 10 && VV.hasFocus && (VV.contentDOM.blur(), VV.focus())
        }), 100)
      }
      return qV.ios && "deleteContentForward" == GV.inputType && VV.observer.flushSoon(), qV.safari && "insertText" == GV.inputType && VV.inputState.composing >= 0 && setTimeout((() => gk.compositionend(VV, GV)), 20), !1
    };
    const Uk = new Set;
    const Jk = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let Ek = !1;

    function uk() {
      Ek = !1
    }
    class rk {
      constructor(VV) {
        this.lineWrapping = VV, this.doc = kV.J.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(VV, GV) {
        let FV = this.doc.lineAt(GV).number - this.doc.lineAt(VV).number + 1;
        return this.lineWrapping && (FV += Math.max(0, Math.ceil((GV - VV - FV * this.lineLength * .5) / this.lineLength))), this.lineHeight * FV
      }
      heightForLine(VV) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((VV - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(VV) {
        return this.doc = VV, this
      }
      mustRefreshForWrapping(VV) {
        return Jk.indexOf(VV) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(VV) {
        let GV = !1;
        for (let FV = 0; FV < VV.length; FV++) {
          let kV = VV[FV];
          kV < 0 ? FV++ : this.heightSamples[Math.floor(10 * kV)] || (GV = !0, this.heightSamples[Math.floor(10 * kV)] = !0)
        }
        return GV
      }
      refresh(VV, GV, FV, kV, iV, lV) {
        let fV = Jk.indexOf(VV) > -1,
          KV = Math.abs(GV - this.lineHeight) > .3 || this.lineWrapping != fV || Math.abs(FV - this.charWidth) > .1;
        if (this.lineWrapping = fV, this.lineHeight = GV, this.charWidth = FV, this.textHeight = kV, this.lineLength = iV, KV) {
          this.heightSamples = {};
          for (let VV = 0; VV < lV.length; VV++) {
            let GV = lV[VV];
            GV < 0 ? VV++ : this.heightSamples[Math.floor(10 * GV)] = !0
          }
        }
        return KV
      }
    }
    class Zk {
      constructor(VV, GV) {
        this.from = VV, this.heights = GV, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class Wk {
      constructor(VV, GV, FV, kV, iV) {
        this.from = VV, this.length = GV, this.top = FV, this.height = kV, this._content = iV
      }
      get type() {
        return "number" == typeof this._content ? mV.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof JV ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(VV) {
        let GV = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(VV._content) ? VV._content : [VV]);
        return new Wk(this.from, this.length + VV.length, this.top, this.height + VV.height, GV)
      }
    }
    var vk = function(VV) {
      return VV[VV.ByPos = 0] = "ByPos", VV[VV.ByHeight = 1] = "ByHeight", VV[VV.ByPosNoHeight = 2] = "ByPosNoHeight", VV
    }(vk || (vk = {}));
    const Sk = .001;
    class Pk {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = VV, this.height = GV, this.flags = FV
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(VV) {
        this.flags = (VV ? 2 : 0) | -3 & this.flags
      }
      setHeight(VV) {
        this.height != VV && (Math.abs(this.height - VV) > Sk && (Ek = !0), this.height = VV)
      }
      replace(VV, GV, FV) {
        return Pk.of(FV)
      }
      decomposeLeft(VV, GV) {
        GV.push(this)
      }
      decomposeRight(VV, GV) {
        GV.push(this)
      }
      applyChanges(VV, GV, FV, kV) {
        let iV = this,
          lV = FV.doc;
        for (let fV = kV.length - 1; fV >= 0; fV--) {
          let {
            fromA: KV,
            toA: yV,
            fromB: IV,
            toB: dV
          } = kV[fV], XV = iV.lineAt(KV, vk.ByPosNoHeight, FV.setDoc(GV), 0, 0), MV = XV.to >= yV ? XV : iV.lineAt(yV, vk.ByPosNoHeight, FV, 0, 0);
          for (dV += MV.to - yV, yV = MV.to; fV > 0 && XV.from <= kV[fV - 1].toA;) KV = kV[fV - 1].fromA, IV = kV[fV - 1].fromB, fV--, KV < XV.from && (XV = iV.lineAt(KV, vk.ByPosNoHeight, FV, 0, 0));
          IV += XV.from - KV, KV = XV.from;
          let LV = hk.build(FV.setDoc(lV), VV, IV, dV);
          iV = Hk(iV, iV.replace(KV, yV, LV))
        }
        return iV.updateHeight(FV, 0)
      }
      static empty() {
        return new sk(0, 0, 0)
      }
      static of (VV) {
        if (1 == VV.length) return VV[0];
        let GV = 0,
          FV = VV.length,
          kV = 0,
          iV = 0;
        for (;;)
          if (GV == FV)
            if (kV > 2 * iV) {
              let iV = VV[GV - 1];
              iV.break ? VV.splice(--GV, 1, iV.left, null, iV.right) : VV.splice(--GV, 1, iV.left, iV.right), FV += 1 + iV.break, kV -= iV.size
            } else {
              if (!(iV > 2 * kV)) break;
              {
                let GV = VV[FV];
                GV.break ? VV.splice(FV, 1, GV.left, null, GV.right) : VV.splice(FV, 1, GV.left, GV.right), FV += 2 + GV.break, iV -= GV.size
              }
            }
        else if (kV < iV) {
          let FV = VV[GV++];
          FV && (kV += FV.size)
        } else {
          let GV = VV[--FV];
          GV && (iV += GV.size)
        }
        let lV = 0;
        return null == VV[GV - 1] ? (lV = 1, GV--) : null == VV[GV] && (lV = 1, FV++), new zk(Pk.of(VV.slice(0, GV)), lV, Pk.of(VV.slice(FV)))
      }
    }

    function Hk(VV, GV) {
      return VV == GV ? VV : (VV.constructor != GV.constructor && (Ek = !0), GV)
    }
    Pk.prototype.size = 1;
    const nk = DV.replace({});
    class xk extends Pk {
      constructor(VV, GV, FV) {
        super(VV, GV), this.deco = FV, this.spaceAbove = 0
      }
      mainBlock(VV, GV) {
        return new Wk(GV, this.length, VV + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(VV, GV, FV, kV) {
        return this.spaceAbove && VV < FV + this.spaceAbove ? new Wk(kV, 0, FV, this.spaceAbove, nk) : this.mainBlock(FV, kV)
      }
      lineAt(VV, GV, FV, kV, iV) {
        let lV = this.mainBlock(kV, iV);
        return this.spaceAbove ? this.blockAt(0, FV, kV, iV).join(lV) : lV
      }
      forEachLine(VV, GV, FV, kV, iV, lV) {
        VV <= iV + this.length && GV >= iV && lV(this.lineAt(0, vk.ByPos, FV, kV, iV))
      }
      setMeasuredHeight(VV) {
        let GV = VV.heights[VV.index++];
        GV < 0 ? (this.spaceAbove = -GV, GV = VV.heights[VV.index++]) : this.spaceAbove = 0, this.setHeight(GV)
      }
      updateHeight(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FV = arguments.length > 3 ? arguments[3] : void 0;
        return FV && FV.from <= GV && FV.more && this.setMeasuredHeight(FV), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class sk extends xk {
      constructor(VV, GV, FV) {
        super(VV, GV, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = FV
      }
      mainBlock(VV, GV) {
        return new Wk(GV, this.length, VV + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(VV, GV, FV) {
        let kV = FV[0];
        return 1 == FV.length && (kV instanceof sk || kV instanceof Nk && 4 & kV.flags) && Math.abs(this.length - kV.length) < 10 ? (kV instanceof Nk ? kV = new sk(kV.length, this.height, this.spaceAbove) : kV.height = this.height, this.outdated || (kV.outdated = !1), kV) : Pk.of(FV)
      }
      updateHeight(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          kV = arguments.length > 3 ? arguments[3] : void 0;
        return kV && kV.from <= GV && kV.more ? this.setMeasuredHeight(kV) : (FV || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, VV.heightForLine(this.length - this.collapsed)) + this.breaks * VV.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class Nk extends Pk {
      constructor(VV) {
        super(VV, 0)
      }
      heightMetrics(VV, GV) {
        let FV, kV = VV.doc.lineAt(GV).number,
          iV = VV.doc.lineAt(GV + this.length).number,
          lV = iV - kV + 1,
          fV = 0;
        if (VV.lineWrapping) {
          let GV = Math.min(this.height, VV.lineHeight * lV);
          FV = GV / lV, this.length > lV + 1 && (fV = (this.height - GV) / (this.length - lV - 1))
        } else FV = this.height / lV;
        return {
          firstLine: kV,
          lastLine: iV,
          perLine: FV,
          perChar: fV
        }
      }
      blockAt(VV, GV, FV, kV) {
        let {
          firstLine: iV,
          lastLine: lV,
          perLine: fV,
          perChar: KV
        } = this.heightMetrics(GV, kV);
        if (GV.lineWrapping) {
          let iV = kV + (VV < GV.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (VV - FV) / this.height)) * this.length)),
            lV = GV.doc.lineAt(iV),
            yV = fV + lV.length * KV,
            IV = Math.max(FV, VV - yV / 2);
          return new Wk(lV.from, lV.length, IV, yV, 0)
        } {
          let kV = Math.max(0, Math.min(lV - iV, Math.floor((VV - FV) / fV))),
            {
              from: KV,
              length: yV
            } = GV.doc.line(iV + kV);
          return new Wk(KV, yV, FV + fV * kV, fV, 0)
        }
      }
      lineAt(VV, GV, FV, kV, iV) {
        if (GV == vk.ByHeight) return this.blockAt(VV, FV, kV, iV);
        if (GV == vk.ByPosNoHeight) {
          let {
            from: GV,
            to: kV
          } = FV.doc.lineAt(VV);
          return new Wk(GV, kV - GV, 0, 0, 0)
        }
        let {
          firstLine: lV,
          perLine: fV,
          perChar: KV
        } = this.heightMetrics(FV, iV), yV = FV.doc.lineAt(VV), IV = fV + yV.length * KV, dV = yV.number - lV, XV = kV + fV * dV + KV * (yV.from - iV - dV);
        return new Wk(yV.from, yV.length, Math.max(kV, Math.min(XV, kV + this.height - IV)), IV, 0)
      }
      forEachLine(VV, GV, FV, kV, iV, lV) {
        VV = Math.max(VV, iV), GV = Math.min(GV, iV + this.length);
        let {
          firstLine: fV,
          perLine: KV,
          perChar: yV
        } = this.heightMetrics(FV, iV);
        for (let IV = VV, dV = kV; IV <= GV;) {
          let GV = FV.doc.lineAt(IV);
          if (IV == VV) {
            let FV = GV.number - fV;
            dV += KV * FV + yV * (VV - iV - FV)
          }
          let kV = KV + yV * GV.length;
          lV(new Wk(GV.from, GV.length, dV, kV, 0)), dV += kV, IV = GV.to + 1
        }
      }
      replace(VV, GV, FV) {
        let kV = this.length - GV;
        if (kV > 0) {
          let VV = FV[FV.length - 1];
          VV instanceof Nk ? FV[FV.length - 1] = new Nk(VV.length + kV) : FV.push(null, new Nk(kV - 1))
        }
        if (VV > 0) {
          let GV = FV[0];
          GV instanceof Nk ? FV[0] = new Nk(VV + GV.length) : FV.unshift(new Nk(VV - 1), null)
        }
        return Pk.of(FV)
      }
      decomposeLeft(VV, GV) {
        GV.push(new Nk(VV - 1), null)
      }
      decomposeRight(VV, GV) {
        GV.push(null, new Nk(this.length - VV - 1))
      }
      updateHeight(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          kV = arguments.length > 3 ? arguments[3] : void 0,
          iV = GV + this.length;
        if (kV && kV.from <= GV + this.length && kV.more) {
          let FV = [],
            lV = Math.max(GV, kV.from),
            fV = -1;
          for (kV.from > GV && FV.push(new Nk(kV.from - GV - 1).updateHeight(VV, GV)); lV <= iV && kV.more;) {
            let GV = VV.doc.lineAt(lV).length;
            FV.length && FV.push(null);
            let iV = kV.heights[kV.index++],
              KV = 0;
            iV < 0 && (KV = -iV, iV = kV.heights[kV.index++]), -1 == fV ? fV = iV : Math.abs(iV - fV) >= Sk && (fV = -2);
            let yV = new sk(GV, iV, KV);
            yV.outdated = !1, FV.push(yV), lV += GV + 1
          }
          lV <= iV && FV.push(null, new Nk(iV - lV).updateHeight(VV, lV));
          let KV = Pk.of(FV);
          return (fV < 0 || Math.abs(KV.height - this.height) >= Sk || Math.abs(fV - this.heightMetrics(VV, GV).perLine) >= Sk) && (Ek = !0), Hk(this, KV)
        }
        return (FV || this.outdated) && (this.setHeight(VV.heightForGap(GV, GV + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class zk extends Pk {
      constructor(VV, GV, FV) {
        super(VV.length + GV + FV.length, VV.height + FV.height, GV | (VV.outdated || FV.outdated ? 2 : 0)), this.left = VV, this.right = FV, this.size = VV.size + FV.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(VV, GV, FV, kV) {
        let iV = FV + this.left.height;
        return VV < iV ? this.left.blockAt(VV, GV, FV, kV) : this.right.blockAt(VV, GV, iV, kV + this.left.length + this.break)
      }
      lineAt(VV, GV, FV, kV, iV) {
        let lV = kV + this.left.height,
          fV = iV + this.left.length + this.break,
          KV = GV == vk.ByHeight ? VV < lV : VV < fV,
          yV = KV ? this.left.lineAt(VV, GV, FV, kV, iV) : this.right.lineAt(VV, GV, FV, lV, fV);
        if (this.break || (KV ? yV.to < fV : yV.from > fV)) return yV;
        let IV = GV == vk.ByPosNoHeight ? vk.ByPosNoHeight : vk.ByPos;
        return KV ? yV.join(this.right.lineAt(fV, IV, FV, lV, fV)) : this.left.lineAt(fV, IV, FV, kV, iV).join(yV)
      }
      forEachLine(VV, GV, FV, kV, iV, lV) {
        let fV = kV + this.left.height,
          KV = iV + this.left.length + this.break;
        if (this.break) VV < KV && this.left.forEachLine(VV, GV, FV, kV, iV, lV), GV >= KV && this.right.forEachLine(VV, GV, FV, fV, KV, lV);
        else {
          let yV = this.lineAt(KV, vk.ByPos, FV, kV, iV);
          VV < yV.from && this.left.forEachLine(VV, yV.from - 1, FV, kV, iV, lV), yV.to >= VV && yV.from <= GV && lV(yV), GV > yV.to && this.right.forEachLine(yV.to + 1, GV, FV, fV, KV, lV)
        }
      }
      replace(VV, GV, FV) {
        let kV = this.left.length + this.break;
        if (GV < kV) return this.balanced(this.left.replace(VV, GV, FV), this.right);
        if (VV > this.left.length) return this.balanced(this.left, this.right.replace(VV - kV, GV - kV, FV));
        let iV = [];
        VV > 0 && this.decomposeLeft(VV, iV);
        let lV = iV.length;
        for (let fV of FV) iV.push(fV);
        if (VV > 0 && bk(iV, lV - 1), GV < this.length) {
          let VV = iV.length;
          this.decomposeRight(GV, iV), bk(iV, VV)
        }
        return Pk.of(iV)
      }
      decomposeLeft(VV, GV) {
        let FV = this.left.length;
        if (VV <= FV) return this.left.decomposeLeft(VV, GV);
        GV.push(this.left), this.break && (FV++, VV >= FV && GV.push(null)), VV > FV && this.right.decomposeLeft(VV - FV, GV)
      }
      decomposeRight(VV, GV) {
        let FV = this.left.length,
          kV = FV + this.break;
        if (VV >= kV) return this.right.decomposeRight(VV - kV, GV);
        VV < FV && this.left.decomposeRight(VV, GV), this.break && VV < kV && GV.push(null), GV.push(this.right)
      }
      balanced(VV, GV) {
        return VV.size > 2 * GV.size || GV.size > 2 * VV.size ? Pk.of(this.break ? [VV, null, GV] : [VV, GV]) : (this.left = Hk(this.left, VV), this.right = Hk(this.right, GV), this.setHeight(VV.height + GV.height), this.outdated = VV.outdated || GV.outdated, this.size = VV.size + GV.size, this.length = VV.length + this.break+GV.length, this)
      }
      updateHeight(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          kV = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: iV,
            right: lV
          } = this,
          fV = GV + iV.length + this.break,
          KV = null;
        return kV && kV.from <= GV + iV.length && kV.more ? KV = iV = iV.updateHeight(VV, GV, FV, kV) : iV.updateHeight(VV, GV, FV), kV && kV.from <= fV + lV.length && kV.more ? KV = lV = lV.updateHeight(VV, fV, FV, kV) : lV.updateHeight(VV, fV, FV), KV ? this.balanced(iV, lV) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function bk(VV, GV) {
      let FV, kV;
      null == VV[GV] && (FV = VV[GV - 1]) instanceof Nk && (kV = VV[GV + 1]) instanceof Nk && VV.splice(GV - 1, 3, new Nk(FV.length + 1 + kV.length))
    }
    class hk {
      constructor(VV, GV) {
        this.pos = VV, this.oracle = GV, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = VV
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(VV, GV) {
        if (this.lineStart > -1) {
          let VV = Math.min(GV, this.lineEnd),
            FV = this.nodes[this.nodes.length - 1];
          FV instanceof sk ? FV.length += VV - this.pos : (VV > this.pos || !this.isCovered) && this.nodes.push(new sk(VV - this.pos, -1, 0)), this.writtenTo = VV, GV > VV && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = GV
      }
      point(VV, GV, FV) {
        if (VV < GV || FV.heightRelevant) {
          let kV = FV.widget ? FV.widget.estimatedHeight : 0,
            iV = FV.widget ? FV.widget.lineBreaks : 0;
          kV < 0 && (kV = this.oracle.lineHeight);
          let lV = GV - VV;
          FV.block ? this.RkV(new xk(lV, kV, FV)) : (lV || iV || kV >= 5) && this.addLineDeco(kV, iV, lV)
        } else GV > VV && this.span(VV, GV);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: VV,
          to: GV
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = VV, this.lineEnd = GV, this.writtenTo < VV && ((this.writtenTo < VV - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, VV - 1)), this.nodes.push(null)), this.pos > VV && this.nodes.push(new sk(this.pos - VV, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(VV, GV) {
        let FV = new Nk(GV - VV);
        return this.oracle.doc.lineAt(VV).to == GV && (FV.flags |= 4), FV
      }
      ensureLine() {
        this.enterLine();
        let VV = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (VV instanceof sk) return VV;
        let GV = new sk(0, -1, 0);
        return this.nodes.push(GV), GV
      }
      RkV(VV) {
        this.enterLine();
        let GV = VV.deco;
        GV && GV.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(VV), this.writtenTo = this.pos = this.pos + VV.length, GV && GV.endSide > 0 && (this.covering = VV)
      }
      addLineDeco(VV, GV, FV) {
        let kV = this.ensureLine();
        kV.length += FV, kV.collapsed += FV, kV.widgetHeight = Math.max(kV.widgetHeight, VV), kV.breaks += GV, this.writtenTo = this.pos = this.pos + FV
      }
      finish(VV) {
        let GV = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || GV instanceof sk || this.isCovered ? (this.writtenTo < this.pos || null == GV) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new sk(0, -1, 0));
        let FV = VV;
        for (let kV of this.nodes) kV instanceof sk && kV.updateHeight(this.oracle, FV), FV += kV ? kV.length : 1;
        return this.nodes
      }
      static build(VV, GV, FV, iV) {
        let lV = new hk(FV, VV);
        return kV.z.spans(GV, FV, iV, lV, 0), lV.finish(FV)
      }
    }
    class Qk {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(VV, GV, FV, kV) {
        (VV < GV || FV && FV.heightRelevant || kV && kV.heightRelevant) && uV(VV, GV, this.changes, 5)
      }
    }

    function Vi(VV, GV) {
      let FV = VV.getBoundingClientRect(),
        kV = VV.ownerDocument,
        iV = kV.defaultView || window,
        lV = Math.max(0, FV.left),
        fV = Math.min(iV.innerWidth, FV.right),
        KV = Math.max(0, FV.top),
        yV = Math.min(iV.innerHeight, FV.bottom);
      for (let IV = VV.parentNode; IV && IV != kV.body;)
        if (1 == IV.nodeType) {
          let GV = IV,
            FV = window.getComputedStyle(GV);
          if ((GV.scrollHeight > GV.clientHeight || GV.scrollWidth > GV.clientWidth) && "visible" != FV.overflow) {
            let FV = GV.getBoundingClientRect();
            lV = Math.max(lV, FV.left), fV = Math.min(fV, FV.right), KV = Math.max(KV, FV.top), yV = Math.min(IV == VV.parentNode ? iV.innerHeight : yV, FV.bottom)
          }
          IV = "absolute" == FV.position || "fixed" == FV.position ? GV.offsetParent : GV.parentNode
        } else {
          if (11 != IV.nodeType) break;
          IV = IV.host
        } return {
        left: lV - FV.left,
        right: Math.max(lV, fV) - FV.left,
        top: KV - (FV.top + GV),
        bottom: Math.max(KV, yV) - (FV.top + GV)
      }
    }

    function Gi(VV, GV) {
      let FV = VV.getBoundingClientRect();
      return {
        left: 0,
        right: FV.right - FV.left,
        top: GV,
        bottom: FV.bottom - (FV.top + GV)
      }
    }
    class Fi {
      constructor(VV, GV, FV, kV) {
        this.from = VV, this.to = GV, this.size = FV, this.displaySize = kV
      }
      static same(VV, GV) {
        if (VV.length != GV.length) return !1;
        for (let FV = 0; FV < VV.length; FV++) {
          let kV = VV[FV],
            iV = GV[FV];
          if (kV.from != iV.from || kV.to != iV.to || kV.size != iV.size) return !1
        }
        return !0
      }
      draw(VV, GV) {
        return DV.replace({
          widget: new ki(this.displaySize * (GV ? VV.scaleY : VV.scaleX), GV)
        }).range(this.from, this.to)
      }
    }
    class ki extends BV {
      constructor(VV, GV) {
        super(), this.size = VV, this.vertical = GV
      }
      eq(VV) {
        return VV.size == this.size && VV.vertical == this.vertical
      }
      toDOM() {
        let VV = document.createElement("div");
        return this.vertical ? VV.style.height = this.size + "px" : (VV.style.width = this.size + "px", VV.style.height = "2px", VV.style.display = "inline-block"), VV
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class ii {
      constructor(VV, GV) {
        this.view = VV, this.state = GV, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = yi, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = IG.LTR, this.visibleRanges = [], this.mustEnforceCursorAssoc = !1;
        let FV = GV.facet(QG).some((VV => "function" != typeof VV && "cm-lineWrapping" == VV.class));
        this.heightOracle = new rk(FV), this.stateDeco = Ii(GV), this.heightMap = Pk.empty().applyChanges(this.stateDeco, kV.J.empty, this.heightOracle.setDoc(GV.doc), [new IF(0, 0, 0, GV.doc.length)]);
        for (let kV = 0; kV < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); kV++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = DV.set(this.lineGaps.map((VV => VV.draw(this, !1)))), this.scrollParent = VV.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let VV = [this.viewport],
          {
            main: GV
          } = this.state.selection;
        for (let FV = 0; FV <= 1; FV++) {
          let kV = FV ? GV.head : GV.anchor;
          if (!VV.some((VV => {
              let {
                from: GV,
                to: FV
              } = VV;
              return kV >= GV && kV <= FV
            }))) {
            let {
              from: GV,
              to: FV
            } = this.lineBlockAt(kV);
            VV.push(new li(GV, FV))
          }
        }
        return this.viewports = VV.sort(((VV, GV) => VV.from - GV.from)), this.updateScaler()
      }
      updateScaler() {
        let VV = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? yi : new di(this.heightOracle, this.heightMap, this.viewports), VV.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (VV => {
          this.viewportLines.push(Xi(VV, this.scaler))
        }))
      }
      update(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = VV.state;
        let FV = this.stateDeco;
        this.stateDeco = Ii(this.state);
        let iV = VV.changedRanges,
          lV = IF.extendWithRanges(iV, function(VV, GV, FV) {
            let iV = new Qk;
            return kV.z.compare(VV, GV, FV, iV, 0), iV.changes
          }(FV, this.stateDeco, VV ? VV.changes : kV.ChangeSet.empty(this.state.doc.length))),
          fV = this.heightMap.height,
          KV = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        uk(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, VV.startState.doc, this.heightOracle.setDoc(this.state.doc), lV), (this.heightMap.height != fV || Ek) && (VV.flags |= 2), KV ? (this.scrollAnchorPos = VV.changes.mapPos(KV.from, -1), this.scrollAnchorHeight = KV.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = fV);
        let yV = lV.length ? this.mapViewport(this.viewport, VV.changes) : this.viewport;
        (GV && (GV.range.head < yV.from || GV.range.head > yV.to) || !this.viewportIsAppropriate(yV)) && (yV = this.getViewport(0, GV));
        let IV = yV.from != this.viewport.from || yV.to != this.viewport.to;
        this.viewport = yV, VV.flags |= this.updateForViewport(), (IV || !VV.changes.empty || 2 & VV.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, VV.changes))), VV.flags |= this.computeVisibleRanges(VV.changes), GV && (this.scrollTarget = GV), !this.mustEnforceCursorAssoc && (VV.selectionSet || VV.focusChanged) && VV.view.lineWrapping && VV.state.selection.main.empty && VV.state.selection.main.assoc && !VV.state.facet(WG) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: VV
        } = this, GV = VV.contentDOM, FV = window.getComputedStyle(GV), iV = this.heightOracle, lV = FV.whiteSpace;
        this.defaultTextDirection = "rtl" == FV.direction ? IG.RTL : IG.LTR;
        let fV = this.heightOracle.mustRefreshForWrapping(lV) || "refresh" === this.mustMeasureContent,
          KV = GV.getBoundingClientRect(),
          yV = fV || this.mustMeasureContent || this.contentDOMHeight != KV.height;
        this.contentDOMHeight = KV.height, this.mustMeasureContent = !1;
        let IV = 0,
          dV = 0;
        if (KV.width && KV.height) {
          let {
            scaleX: VV,
            scaleY: FV
          } = bV(GV, KV);
          (VV > .005 && Math.abs(this.scaleX - VV) > .005 || FV > .005 && Math.abs(this.scaleY - FV) > .005) && (this.scaleX = VV, this.scaleY = FV, IV |= 16, fV = yV = !0)
        }
        let XV = (parseInt(FV.paddingTop) || 0) * this.scaleY,
          MV = (parseInt(FV.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == XV && this.paddingBottom == MV || (this.paddingTop = XV, this.paddingBottom = MV, IV |= 18), this.editorWidth != VV.scrollDOM.clientWidth && (iV.lineWrapping && (yV = !0), this.editorWidth = VV.scrollDOM.clientWidth, IV |= 16);
        let LV = hV(this.view.contentDOM, !1).y;
        LV != this.scrollParent && (this.scrollParent = LV, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let jV = this.getScrollOffset();
        this.scrollOffset != jV && (this.scrollAnchorHeight = -1, this.scrollOffset = jV), this.scrolledToBottom = lG(this.scrollParent || VV.win);
        let RV = (this.printing ? Gi : Vi)(GV, this.paddingTop),
          eV = RV.top - this.pixelViewport.top,
          gV = RV.bottom - this.pixelViewport.bottom;
        this.pixelViewport = RV;
        let YV = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (YV != this.inView && (this.inView = YV, YV && (yV = !0)), !this.inView && !this.scrollTarget && ! function(VV) {
            let GV = VV.getBoundingClientRect(),
              FV = VV.ownerDocument.defaultView || window;
            return GV.left < FV.innerWidth && GV.right > 0 && GV.top < FV.innerHeight && GV.bottom > 0
          }(VV.dom)) return 0;
        let wV = KV.width;
        if (this.contentDOMWidth == wV && this.editorHeight == VV.scrollDOM.clientHeight || (this.contentDOMWidth = KV.width, this.editorHeight = VV.scrollDOM.clientHeight, IV |= 16), yV) {
          let GV = VV.docView.measureVisibleLineHeights(this.viewport);
          if (iV.mustRefreshForHeights(GV) && (fV = !0), fV || iV.lineWrapping && Math.abs(wV - this.contentDOMWidth) > iV.charWidth) {
            let {
              lineHeight: FV,
              charWidth: kV,
              textHeight: KV
            } = VV.docView.measureTextSize();
            fV = FV > 0 && iV.refresh(lV, FV, kV, KV, Math.max(5, wV / kV), GV), fV && (VV.docView.minWidth = 0, IV |= 16)
          }
          eV > 0 && gV > 0 ? dV = Math.max(eV, gV) : eV < 0 && gV < 0 && (dV = Math.min(eV, gV)), uk();
          for (let FV of this.viewports) {
            let lV = FV.from == this.viewport.from ? GV : VV.docView.measureVisibleLineHeights(FV);
            this.heightMap = (fV ? Pk.empty().applyChanges(this.stateDeco, kV.J.empty, this.heightOracle, [new IF(0, 0, 0, VV.state.doc.length)]) : this.heightMap).updateHeight(iV, 0, fV, new Zk(FV.from, lV))
          }
          Ek && (IV |= 2)
        }
        let oV = !this.viewportIsAppropriate(this.viewport, dV) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return oV && (2 & IV && (IV |= this.updateScaler()), this.viewport = this.getViewport(dV, this.scrollTarget), IV |= this.updateForViewport()), (2 & IV || oV) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(fV ? [] : this.lineGaps, VV)), IV |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, VV.docView.enforceCursorAssoc()), IV
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(VV, GV) {
        let FV = .5 - Math.max(-.5, Math.min(.5, VV / 1e3 / 2)),
          kV = this.heightMap,
          iV = this.heightOracle,
          {
            visibleTop: lV,
            visibleBottom: fV
          } = this,
          KV = new li(kV.lineAt(lV - 1e3 * FV, vk.ByHeight, iV, 0, 0).from, kV.lineAt(fV + 1e3 * (1 - FV), vk.ByHeight, iV, 0, 0).to);
        if (GV) {
          let {
            head: VV
          } = GV.range;
          if (VV < KV.from || VV > KV.to) {
            let FV, lV = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              fV = kV.lineAt(VV, vk.ByPos, iV, 0, 0);
            FV = "center" == GV.y ? (fV.top + fV.bottom) / 2 - lV / 2 : "start" == GV.y || "nearest" == GV.y && VV < KV.from ? fV.top : fV.bottom - lV, KV = new li(kV.lineAt(FV - 500, vk.ByHeight, iV, 0, 0).from, kV.lineAt(FV + lV + 500, vk.ByHeight, iV, 0, 0).to)
          }
        }
        return KV
      }
      mapViewport(VV, GV) {
        let FV = GV.mapPos(VV.from, -1),
          kV = GV.mapPos(VV.to, 1);
        return new li(this.heightMap.lineAt(FV, vk.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(kV, vk.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(VV) {
        let {
          from: GV,
          to: FV
        } = VV, kV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: iV
        } = this.heightMap.lineAt(GV, vk.ByPos, this.heightOracle, 0, 0), {
          bottom: lV
        } = this.heightMap.lineAt(FV, vk.ByPos, this.heightOracle, 0, 0), {
          visibleTop: fV,
          visibleBottom: KV
        } = this;
        return (0 == GV || iV <= fV - Math.max(10, Math.min(-kV, 250))) && (FV == this.state.doc.length || lV >= KV + Math.max(10, Math.min(kV, 250))) && iV > fV - 2e3 && lV < KV + 2e3
      }
      mapLineGaps(VV, GV) {
        if (!VV.length || GV.empty) return VV;
        let FV = [];
        for (let kV of VV) GV.touchesRange(kV.from, kV.to) || FV.push(new Fi(GV.mapPos(kV.from), GV.mapPos(kV.to), kV.size, kV.displaySize));
        return FV
      }
      ensureLineGaps(VV, GV) {
        let FV = this.heightOracle.lineWrapping,
          iV = FV ? 1e4 : 2e3,
          lV = iV >> 1,
          fV = iV << 1;
        if (this.defaultTextDirection != IG.LTR && !FV) return [];
        let KV = [],
          yV = (iV, fV, IV, dV) => {
            if (fV - iV < lV) return;
            let XV = this.state.selection.main,
              MV = [XV.from];
            XV.empty || MV.push(XV.to);
            for (let VV of MV)
              if (VV > iV && VV < fV) return yV(iV, VV - 10, IV, dV), void yV(VV + 10, fV, IV, dV);
            let LV = function(VV, GV) {
              for (let FV of VV)
                if (GV(FV)) return FV;
              return
            }(VV, (VV => VV.from >= IV.from && VV.to <= IV.to && Math.abs(VV.from - iV) < lV && Math.abs(VV.to - fV) < lV && !MV.some((GV => VV.from < GV && VV.to > GV))));
            if (!LV) {
              if (fV < IV.to && GV && FV && GV.visibleRanges.some((VV => VV.from <= fV && VV.to >= fV))) {
                let VV = GV.moveToLineBoundary(kV.k.cursor(fV), !1, !0).head;
                VV > iV && (fV = VV)
              }
              let VV = this.gapSize(IV, iV, fV, dV);
              LV = new Fi(iV, fV, VV, FV || VV < 2e6 ? VV : 2e6)
            }
            KV.push(LV)
          },
          IV = GV => {
            if (GV.length < fV || GV.type != mV.Text) return;
            let lV = function(VV, GV, FV) {
              let iV = [],
                lV = VV,
                fV = 0;
              kV.z.spans(FV, VV, GV, {
                span() {},
                point(VV, GV) {
                  VV > lV && (iV.push({
                    from: lV,
                    to: VV
                  }), fV += VV - lV), lV = GV
                }
              }, 20), lV < GV && (iV.push({
                from: lV,
                to: GV
              }), fV += GV - lV);
              return {
                total: fV,
                ranges: iV
              }
            }(GV.from, GV.to, this.stateDeco);
            if (lV.total < fV) return;
            let KV, IV, dV = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (FV) {
              let VV, FV, kV = iV / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != dV) {
                let iV = Ki(lV, dV),
                  fV = ((this.visibleBottom - this.visibleTop) / 2 + kV) / GV.height;
                VV = iV - fV, FV = iV + fV
              } else VV = (this.visibleTop - GV.top - kV) / GV.height, FV = (this.visibleBottom - GV.top + kV) / GV.height;
              KV = fi(lV, VV), IV = fi(lV, FV)
            } else {
              let FV = lV.total * this.heightOracle.charWidth,
                kV = iV * this.heightOracle.charWidth,
                fV = 0;
              if (FV > 2e6)
                for (let iV of VV) iV.from >= GV.from && iV.from < GV.to && iV.size != iV.displaySize && iV.from * this.heightOracle.charWidth + fV < this.pixelViewport.left && (fV = iV.size - iV.displaySize);
              let yV, XV, MV = this.pixelViewport.left + fV,
                LV = this.pixelViewport.right + fV;
              if (null != dV) {
                let VV = Ki(lV, dV),
                  GV = ((LV - MV) / 2 + kV) / FV;
                yV = VV - GV, XV = VV + GV
              } else yV = (MV - kV) / FV, XV = (LV + kV) / FV;
              KV = fi(lV, yV), IV = fi(lV, XV)
            }
            KV > GV.from && yV(GV.from, KV, GV, lV), IV < GV.to && yV(IV, GV.to, GV, lV)
          };
        for (let kV of this.viewportLines) Array.isArray(kV.type) ? kV.type.forEach(IV) : IV(kV);
        return KV
      }
      gapSize(VV, GV, FV, kV) {
        let iV = Ki(kV, FV) - Ki(kV, GV);
        return this.heightOracle.lineWrapping ? VV.height * iV : kV.total * this.heightOracle.charWidth * iV
      }
      updateLineGaps(VV) {
        Fi.same(VV, this.lineGaps) || (this.lineGaps = VV, this.lineGapDeco = DV.set(VV.map((VV => VV.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(VV) {
        let GV = this.stateDeco;
        this.lineGaps.length && (GV = GV.concat(this.lineGapDeco));
        let FV = [];
        kV.z.spans(GV, this.viewport.from, this.viewport.to, {
          span(VV, GV) {
            FV.push({
              from: VV,
              to: GV
            })
          },
          point() {}
        }, 20);
        let iV = 0;
        if (FV.length != this.visibleRanges.length) iV = 12;
        else
          for (let kV = 0; kV < FV.length && !(8 & iV); kV++) {
            let GV = this.visibleRanges[kV],
              lV = FV[kV];
            GV.from == lV.from && GV.to == lV.to || (iV |= 4, VV && VV.mapPos(GV.from, -1) == lV.from && VV.mapPos(GV.to, 1) == lV.to || (iV |= 8))
          }
        return this.visibleRanges = FV, iV
      }
      lineBlockAt(VV) {
        return VV >= this.viewport.from && VV <= this.viewport.to && this.viewportLines.find((GV => GV.from <= VV && GV.to >= VV)) || Xi(this.heightMap.lineAt(VV, vk.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(VV) {
        return VV >= this.viewportLines[0].top && VV <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((GV => GV.top <= VV && GV.bottom >= VV)) || Xi(this.heightMap.lineAt(this.scaler.fromDOM(VV), vk.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(VV) {
        let GV = this.lineBlockAtHeight(VV + 8);
        return GV.from >= this.viewport.from || this.viewportLines[0].top - VV > 200 ? GV : this.viewportLines[0]
      }
      elementAtHeight(VV) {
        return Xi(this.heightMap.blockAt(this.scaler.fromDOM(VV), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class li {
      constructor(VV, GV) {
        this.from = VV, this.to = GV
      }
    }

    function fi(VV, GV) {
      let {
        total: FV,
        ranges: kV
      } = VV;
      if (GV <= 0) return kV[0].from;
      if (GV >= 1) return kV[kV.length - 1].to;
      let iV = Math.floor(FV * GV);
      for (let lV = 0;; lV++) {
        let {
          from: VV,
          to: GV
        } = kV[lV], FV = GV - VV;
        if (iV <= FV) return VV + iV;
        iV -= FV
      }
    }

    function Ki(VV, GV) {
      let FV = 0;
      for (let {
          from: kV,
          to: iV
        }
        of VV.ranges) {
        if (GV <= iV) {
          FV += GV - kV;
          break
        }
        FV += iV - kV
      }
      return FV / VV.total
    }
    const yi = {
      toDOM: VV => VV,
      fromDOM: VV => VV,
      scale: 1,
      eq(VV) {
        return VV == this
      }
    };

    function Ii(VV) {
      let GV = VV.facet(VF).filter((VV => "function" != typeof VV)),
        FV = VV.facet(FF).filter((VV => "function" != typeof VV));
      return FV.length && GV.push(kV.z.join(FV)), GV
    }
    class di {
      constructor(VV, GV, FV) {
        let kV = 0,
          iV = 0,
          lV = 0;
        this.viewports = FV.map((FV => {
          let {
            from: iV,
            to: lV
          } = FV, fV = GV.lineAt(iV, vk.ByPos, VV, 0, 0).top, KV = GV.lineAt(lV, vk.ByPos, VV, 0, 0).bottom;
          return kV += KV - fV, {
            from: iV,
            to: lV,
            top: fV,
            bottom: KV,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - kV) / (GV.height - kV);
        for (let fV of this.viewports) fV.domTop = lV + (fV.top - iV) * this.scale, lV = fV.domBottom = fV.domTop + (fV.bottom - fV.top), iV = fV.bottom
      }
      toDOM(VV) {
        for (let GV = 0, FV = 0, kV = 0;; GV++) {
          let iV = GV < this.viewports.length ? this.viewports[GV] : null;
          if (!iV || VV < iV.top) return kV + (VV - FV) * this.scale;
          if (VV <= iV.bottom) return iV.domTop + (VV - iV.top);
          FV = iV.bottom, kV = iV.domBottom
        }
      }
      fromDOM(VV) {
        for (let GV = 0, FV = 0, kV = 0;; GV++) {
          let iV = GV < this.viewports.length ? this.viewports[GV] : null;
          if (!iV || VV < iV.domTop) return FV + (VV - kV) / this.scale;
          if (VV <= iV.domBottom) return iV.top + (VV - iV.domTop);
          FV = iV.bottom, kV = iV.domBottom
        }
      }
      eq(VV) {
        return VV instanceof di && (this.scale == VV.scale && this.viewports.length == VV.viewports.length && this.viewports.every(((GV, FV) => GV.from == VV.viewports[FV].from && GV.to == VV.viewports[FV].to)))
      }
    }

    function Xi(VV, GV) {
      if (1 == GV.scale) return VV;
      let FV = GV.toDOM(VV.top),
        kV = GV.toDOM(VV.bottom);
      return new Wk(VV.from, VV.length, FV, kV - FV, Array.isArray(VV._content) ? VV._content.map((VV => Xi(VV, GV))) : VV._content)
    }
    const Mi = kV.p.define({
        combine: VV => VV.join(" ")
      }),
      Li = kV.p.define({
        combine: VV => VV.indexOf(!0) > -1
      }),
      ji = iV.d.newName(),
      Ri = iV.d.newName(),
      ei = iV.d.newName(),
      gi = {
        "&light": "." + Ri,
        "&dark": "." + ei
      };

    function Yi(VV, GV, FV) {
      return new iV.d(GV, {
        finish: GV => /&/.test(GV) ? GV.replace(/&\w*/, (GV => {
          if ("&" == GV) return VV;
          if (!FV || !FV[GV]) throw new RangeError(`Unsupported selector: ${GV}`);
          return FV[GV]
        })) : VV + " " + GV
      })
    }
    const wi = Yi("." + ji, {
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
      }, gi),
      oi = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      Oi = qV.ie && qV.ie_version <= 11;
    class ti {
      constructor(VV) {
        this.view = VV, this.active = !1, this.editContext = null, this.selectionRange = new QV, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = VV.contentDOM, this.observer = new MutationObserver((GV => {
          for (let VV of GV) this.queue.push(VV);
          (qV.ie && qV.ie_version <= 11 || qV.ios && VV.composing) && GV.some((VV => "childList" == VV.type && VV.removedNodes.length || "characterData" == VV.type && VV.oldValue.length > VV.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !qV.android || !1 === VV.constructor.EDIT_CONTEXT || qV.chrome && qV.chrome_version < 126 || (this.editContext = new Ti(VV), VV.state.facet(xG) && (VV.contentDOM.editContext = this.editContext.editContext)), Oi && (this.onCharData = VV => {
          this.queue.push({
            target: VV.target,
            type: "characterData",
            oldValue: VV.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.vY = this.vY.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var VV;
          (null === (VV = this.view.docView) || void 0 === VV ? void 0 : VV.lastUpdate) < Date.now() - 75 && this.vY()
        })), this.resizeScroll.observe(VV.scrollDOM)), this.addWindowListeners(this.win = VV.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((VV => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), VV.length > 0 && VV[VV.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((VV => {
          VV.length > 0 && VV[VV.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(VV) {
        this.view.inputState.runHandlers("scroll", VV), this.intersecting && this.view.measure()
      }
      onScroll(VV) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(VV)
      }
      vY() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(VV) {
        ("change" != VV.type && VV.type || VV.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(VV) {
        if (this.gapIntersection && (VV.length != this.gaps.length || this.gaps.some(((GV, FV) => GV != VV[FV])))) {
          this.gapIntersection.disconnect();
          for (let GV of VV) this.gapIntersection.observe(GV);
          this.gaps = VV
        }
      }
      onSelectionChange(VV) {
        let GV = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: FV
        } = this, kV = this.selectionRange;
        if (FV.state.facet(xG) ? FV.root.activeElement != this.dom : !vV(this.dom, kV)) return;
        let iV = kV.anchorNode && FV.docView.tile.nearest(kV.anchorNode);
        iV && iV.isWidget() && iV.widget.ignoreEvent(VV) ? GV || (this.selectionChanged = !1) : (qV.ie && qV.ie_version <= 11 || qV.android && qV.chrome) && !FV.state.selection.main.empty && kV.focusNode && PV(kV.focusNode, kV.focusOffset, kV.anchorNode, kV.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: VV
        } = this, GV = ZV(VV.root);
        if (!GV) return !1;
        let FV = qV.safari && 11 == VV.root.nodeType && VV.root.activeElement == this.dom && function(VV, GV) {
          if (GV.getComposedRanges) {
            let FV = GV.getComposedRanges(VV.root)[0];
            if (FV) return Ai(VV, FV)
          }
          let FV = null;

          function kV(VV) {
            VV.preventDefault(), VV.stopImmediatePropagation(), FV = VV.getTargetRanges()[0]
          }
          return VV.contentDOM.addEventListener("beforeinput", kV, !0), VV.dom.ownerDocument.execCommand("indent"), VV.contentDOM.removeEventListener("beforeinput", kV, !0), FV ? Ai(VV, FV) : null
        }(this.view, GV) || GV;
        if (!FV || this.selectionRange.eq(FV)) return !1;
        let kV = vV(this.dom, FV);
        return kV && !this.selectionChanged && VV.inputState.lastFocusTime > Date.now() - 200 && VV.inputState.lastTouchTime < Date.now() - 300 && function(VV, GV) {
          let FV = GV.focusNode,
            kV = GV.focusOffset;
          if (!FV || GV.anchorNode != FV || GV.anchorOffset != kV) return !1;
          for (kV = Math.min(kV, sV(FV));;)
            if (kV) {
              if (1 != FV.nodeType) return !1;
              let VV = FV.childNodes[kV - 1];
              "false" == VV.contentEditable ? kV-- : (FV = VV, kV = sV(FV))
            } else {
              if (FV == VV) return !0;
              kV = HV(FV), FV = FV.parentNode
            }
        }(this.dom, FV) ? (this.view.inputState.lastFocusTime = 0, VV.docView.updateSelection(), !1) : (this.selectionRange.setRange(FV), kV && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(VV, GV) {
        this.selectionRange.set(VV.node, VV.offset, GV.node, GV.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let VV = 0,
          GV = null;
        for (let FV = this.dom; FV;)
          if (1 == FV.nodeType) !GV && VV < this.scrollTargets.length && this.scrollTargets[VV] == FV ? VV++ : GV || (GV = this.scrollTargets.slice(0, VV)), GV && GV.push(FV), FV = FV.assignedSlot || FV.parentNode;
          else {
            if (11 != FV.nodeType) break;
            FV = FV.host
          } if (VV < this.scrollTargets.length && !GV && (GV = this.scrollTargets.slice(0, VV)), GV) {
          for (let VV of this.scrollTargets) VV.removeEventListener("scroll", this.onScroll);
          for (let VV of this.scrollTargets = GV) VV.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(VV) {
        if (!this.active) return VV();
        try {
          return this.stop(), VV()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, oi), Oi && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), Oi && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(VV, GV) {
        var FV;
        if (!this.delayedAndroidKey) {
          let VV = () => {
            let VV = this.delayedAndroidKey;
            if (VV) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = VV.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && VV.force && iG(this.dom, VV.key, VV.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(VV)
        }
        this.delayedAndroidKey && "Enter" != VV || (this.delayedAndroidKey = {
          key: VV,
          keyCode: GV,
          force: this.lastChange < Date.now() - 50 || !!(null === (FV = this.delayedAndroidKey) || void 0 === FV ? void 0 : FV.force)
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
        for (let VV of this.observer.takeRecords()) this.queue.push(VV);
        return this.queue
      }
      processRecords() {
        let VV = this.pendingRecords();
        VV.length && (this.queue = []);
        let GV = -1,
          FV = -1,
          kV = !1;
        for (let iV of VV) {
          let VV = this.readMutation(iV);
          VV && (VV.typeOver && (kV = !0), -1 == GV ? ({
            from: GV,
            to: FV
          } = VV) : (GV = Math.min(VV.from, GV), FV = Math.max(VV.to, FV)))
        }
        return {
          from: GV,
          to: FV,
          typeOver: kV
        }
      }
      readChange() {
        let {
          from: VV,
          to: GV,
          typeOver: FV
        } = this.processRecords(), kV = this.selectionChanged && vV(this.dom, this.selectionRange);
        if (VV < 0 && !kV) return null;
        VV > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let iV = new Fk(this.view, VV, GV, FV);
        return this.view.docView.domChanged = {
          newSel: iV.newSel ? iV.newSel.main : null
        }, iV
      }
      flush() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        VV && this.readSelectionRange();
        let GV = this.readChange();
        if (!GV) return this.view.requestMeasure(), !1;
        let FV = this.view.state,
          kV = ik(this.view, GV);
        return this.view.state == FV && (GV.domChanged || GV.newSel && !Kk(this.view.state.selection, GV.newSel.main)) && this.view.update([]), kV
      }
      readMutation(VV) {
        let GV = this.view.docView.tile.nearest(VV.target);
        if (!GV || GV.isWidget()) return null;
        if (GV.markDirty("attributes" == VV.type), "childList" == VV.type) {
          let FV = qi(GV, VV.previousSibling || VV.target.previousSibling, -1),
            kV = qi(GV, VV.nextSibling || VV.target.nextSibling, 1);
          return {
            from: FV ? GV.posAfter(FV) : GV.posAtStart,
            to: kV ? GV.posBefore(kV) : GV.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == VV.type ? {
          from: GV.posAtStart,
          to: GV.posAtEnd,
          typeOver: VV.target.nodeValue == VV.oldValue
        } : null
      }
      setWindow(VV) {
        VV != this.win && (this.removeWindowListeners(this.win), this.win = VV, this.addWindowListeners(this.win))
      }
      addWindowListeners(VV) {
        VV.addEventListener("resize", this.vY), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : VV.addEventListener("beforeprint", this.onPrint), VV.addEventListener("scroll", this.onScroll), VV.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(VV) {
        VV.removeEventListener("scroll", this.onScroll), VV.removeEventListener("resize", this.vY), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : VV.removeEventListener("beforeprint", this.onPrint), VV.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(VV) {
        this.editContext && (this.editContext.update(VV), VV.startState.facet(xG) != VV.state.facet(xG) && (VV.view.contentDOM.editContext = VV.state.facet(xG) ? this.editContext.editContext : null))
      }
      destroy() {
        var VV, GV, FV;
        this.stop(), null === (VV = this.intersection) || void 0 === VV || VV.disconnect(), null === (GV = this.gapIntersection) || void 0 === GV || GV.disconnect(), null === (FV = this.resizeScroll) || void 0 === FV || FV.disconnect();
        for (let kV of this.scrollTargets) kV.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function qi(VV, GV, FV) {
      for (; GV;) {
        let kV = MF.get(GV);
        if (kV && kV.parent == VV) return kV;
        let iV = GV.parentNode;
        GV = iV != VV.dom ? iV : FV > 0 ? GV.nextSibling : GV.previousSibling
      }
      return null
    }

    function Ai(VV, GV) {
      let FV = GV.startContainer,
        kV = GV.startOffset,
        iV = GV.endContainer,
        lV = GV.endOffset,
        fV = VV.docView.domAtPos(VV.state.selection.main.anchor, 1);
      return PV(fV.node, fV.offset, iV, lV) && ([FV, kV, iV, lV] = [iV, lV, FV, kV]), {
        anchorNode: FV,
        anchorOffset: kV,
        focusNode: iV,
        focusOffset: lV
      }
    }
    class Ti {
      constructor(VV) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(VV.state);
        let GV = this.editContext = new window.EditContext({
          text: VV.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, VV.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(VV.state.selection.main.head)
        });
        this.handlers.textupdate = FV => {
          let iV = VV.state.selection.main,
            {
              anchor: lV,
              head: fV
            } = iV,
            KV = this.toEditorPos(FV.updateRangeStart),
            yV = this.toEditorPos(FV.updateRangeEnd);
          VV.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: FV.updateRangeStart,
            editorBase: KV,
            drifted: !1
          });
          let IV = yV - KV > FV.text.length;
          KV == this.from && lV < this.from ? KV = lV : yV == this.to && lV > this.to && (yV = lV);
          let dV = fk(VV.state.sliceDoc(KV, yV), FV.text, (IV ? iV.from : iV.to) - KV, IV ? "end" : null);
          if (!dV) {
            let GV = kV.k.single(this.toEditorPos(FV.selectionStart), this.toEditorPos(FV.selectionEnd));
            return void(Kk(GV, iV) || VV.dispatch({
              selection: GV,
              userEvent: "select"
            }))
          }
          let XV = {
            from: dV.from + KV,
            to: dV.toA + KV,
            insert: kV.J.of(FV.text.slice(dV.from, dV.toB).split("\n"))
          };
          if ((qV.mac || qV.android) && XV.from == fV - 1 && /^\. ?$/.test(FV.text) && "off" == VV.contentDOM.getAttribute("autocorrect") && (XV = {
              from: KV,
              to: yV,
              insert: kV.J.of([FV.text.replace(".", " ")])
            }), this.pendingContextChange = XV, !VV.state.readOnly) {
            let GV = this.to - this.from + (XV.to - XV.from + XV.insert.length);
            lk(VV, XV, kV.k.single(this.toEditorPos(FV.selectionStart, GV), this.toEditorPos(FV.selectionEnd, GV)))
          }
          this.pendingContextChange && (this.revertPending(VV.state), this.setSelection(VV.state)), XV.from < XV.to && !XV.insert.length && VV.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(GV.text.slice(Math.max(0, FV.updateRangeStart - 1), Math.min(GV.text.length, FV.updateRangeStart + 1))) && this.handlers.compositionend(FV)
        }, this.handlers.characterboundsupdate = FV => {
          let kV = [],
            iV = null;
          for (let GV = this.toEditorPos(FV.rangeStart), lV = this.toEditorPos(FV.rangeEnd); GV < lV; GV++) {
            let FV = VV.coordsForChar(GV);
            iV = FV && new DOMRect(FV.left, FV.top, FV.right - FV.left, FV.bottom - FV.top) || iV || new DOMRect, kV.push(iV)
          }
          GV.updateCharacterBounds(FV.rangeStart, kV)
        }, this.handlers.textformatupdate = GV => {
          let FV = [];
          for (let VV of GV.getTextFormats()) {
            let GV = VV.underlineStyle,
              kV = VV.underlineThickness;
            if (!/none/i.test(GV) && !/none/i.test(kV)) {
              let iV = this.toEditorPos(VV.rangeStart),
                lV = this.toEditorPos(VV.rangeEnd);
              if (iV < lV) {
                let VV = `text-decoration: underline ${/^[a-z]/.test(GV)?GV+" ":"Dashed"==GV?"dashed ":"Squiggle"==GV?"wavy ":""}${/thin/i.test(kV)?1:2}px`;
                FV.push(DV.mark({
                  attributes: {
                    style: VV
                  }
                }).range(iV, lV))
              }
            }
          }
          VV.dispatch({
            effects: HG.of(DV.set(FV))
          })
        }, this.handlers.compositionstart = () => {
          VV.inputState.composing < 0 && (VV.inputState.composing = 0, VV.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (VV.inputState.composing = -1, VV.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: GV
            } = this.composing;
            this.composing = null, GV && this.reset(VV.state)
          }
        };
        for (let FV in this.handlers) GV.addEventListener(FV, this.handlers[FV]);
        this.measureReq = {
          read: VV => {
            this.editContext.updateControlBounds(VV.contentDOM.getBoundingClientRect());
            let GV = ZV(VV.root);
            GV && GV.rangeCount && this.editContext.updateSelectionBounds(GV.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(VV) {
        let GV = 0,
          FV = !1,
          kV = this.pendingContextChange;
        return VV.changes.iterChanges(((iV, lV, fV, KV, yV) => {
          if (FV) return;
          let IV = yV.length - (lV - iV);
          if (kV && lV >= kV.to) {
            if (kV.from == iV && kV.to == lV && kV.insert.eq(yV)) return kV = this.pendingContextChange = null, GV += IV, void(this.to += IV);
            kV = null, this.revertPending(VV.state)
          }
          if (iV += GV, (lV += GV) <= this.from) this.from += IV, this.to += IV;
          else if (iV < this.to) {
            if (iV < this.from || lV > this.to || this.to - this.from + yV.length > 3e4) return void(FV = !0);
            this.editContext.updateText(this.toContextPos(iV), this.toContextPos(lV), yV.toString()), this.to += IV
          }
          GV += IV
        })), kV && !FV && this.revertPending(VV.state), !FV
      }
      update(VV) {
        let GV = this.pendingContextChange,
          FV = VV.startState.selection.main;
        this.composing && (this.composing.drifted || !VV.changes.touchesRange(FV.from, FV.to) && VV.transactions.some((VV => !VV.isUserEvent("input.type") && VV.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = VV.changes.mapPos(this.composing.editorBase)) : this.applyEdits(VV) && this.rangeIsValid(VV.state) ? (VV.docChanged || VV.selectionSet || GV) && this.setSelection(VV.state) : (this.pendingContextChange = null, this.reset(VV.state)), (VV.geometryChanged || VV.docChanged || VV.selectionSet) && VV.view.requestMeasure(this.measureReq)
      }
      resetRange(VV) {
        let {
          head: GV
        } = VV.selection.main;
        this.from = Math.max(0, GV - 1e4), this.to = Math.min(VV.doc.length, GV + 1e4)
      }
      reset(VV) {
        this.resetRange(VV), this.editContext.updateText(0, this.editContext.text.length, VV.doc.sliceString(this.from, this.to)), this.setSelection(VV)
      }
      revertPending(VV) {
        let GV = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(GV.from), this.toContextPos(GV.from + GV.insert.length), VV.doc.sliceString(GV.from, GV.to))
      }
      setSelection(VV) {
        let {
          main: GV
        } = VV.selection, FV = this.toContextPos(Math.max(this.from, Math.min(this.to, GV.anchor))), kV = this.toContextPos(GV.head);
        this.editContext.selectionStart == FV && this.editContext.selectionEnd == kV || this.editContext.updateSelection(FV, kV)
      }
      rangeIsValid(VV) {
        let {
          head: GV
        } = VV.selection.main;
        return !(this.from > 0 && GV - this.from < 500 || this.to < VV.doc.length && this.to - GV < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        VV = Math.min(VV, GV);
        let FV = this.composing;
        return FV && FV.drifted ? FV.editorBase + (VV - FV.contextBase) : VV + this.from
      }
      toContextPos(VV) {
        let GV = this.composing;
        return GV && GV.drifted ? GV.contextBase + (VV - GV.editorBase) : VV - this.from
      }
      destroy() {
        for (let VV in this.handlers) this.editContext.removeEventListener(VV, this.handlers[VV])
      }
    }
    class ci {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get visibleRanges() {
        return this.viewState.visibleRanges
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
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var GV;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), VV.parent && VV.parent.appendChild(this.dom);
        let {
          dispatch: FV
        } = VV;
        this.dispatchTransactions = VV.dispatchTransactions || FV && (VV => VV.forEach((VV => FV(VV, this)))) || (VV => this.update(VV)), this.dispatch = this.dispatch.bind(this), this._root = VV.root || function(VV) {
          for (; VV;) {
            if (VV && (9 == VV.nodeType || 11 == VV.nodeType && VV.host)) return VV;
            VV = VV.assignedSlot || VV.parentNode
          }
          return null
        }(VV.parent) || document, this.viewState = new ii(this, VV.state || kV.n.create(VV)), VV.scrollTo && VV.scrollTo.is(PG) && (this.viewState.scrollTarget = VV.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(NG).map((VV => new bG(VV)));
        for (let kV of this.plugins) kV.update(this);
        this.observer = new ti(this), this.inputState = new yk(this), this.inputState.ensureHandlers(this.plugins), this.docView = new EF(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (GV = document.fonts) || void 0 === GV ? void 0 : GV.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
        let iV = 1 == GV.length && GV[0] instanceof kV.N ? GV : 1 == GV.length && Array.isArray(GV[0]) ? GV[0] : [this.state.update(...GV)];
        this.dispatchTransactions(iV, this)
      }
      update(VV) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let GV, FV = !1,
          iV = !1,
          lV = this.state;
        for (let kV of VV) {
          if (kV.startState != lV) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          lV = kV.state
        }
        if (this.destroyed) return void(this.viewState.state = lV);
        let fV = this.hasFocus,
          KV = 0,
          yV = null;
        VV.some((VV => VV.annotation(mk))) ? (this.inputState.notifiedFocused = fV, KV = 1) : fV != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = fV, yV = Dk(lV, fV), yV || (KV = 1));
        let IV = this.observer.delayedAndroidKey,
          dV = null;
        if (IV ? (this.observer.clearDelayedAndroidKey(), dV = this.observer.readChange(), (dV && !this.state.doc.eq(lV.doc) || !this.state.selection.eq(lV.selection)) && (dV = null)) : this.observer.clear(), lV.facet(kV.n.phrases) != this.state.facet(kV.n.phrases)) return this.setState(lV);
        GV = dF.create(this, lV, VV), GV.flags |= KV;
        let XV = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let GV of VV) {
            if (XV && (XV = XV.map(GV.changes)), GV.scrollIntoView) {
              let {
                main: VV
              } = GV.state.selection, {
                x: FV,
                y: iV
              } = this.state.facet(ci.cursorScrollMargin);
              XV = new SG(VV.empty ? VV : kV.k.cursor(VV.head, VV.head > VV.anchor ? -1 : 1), "nearest", "nearest", iV, FV)
            }
            for (let VV of GV.effects) VV.is(PG) && (XV = VV.value.clip(this.state))
          }
          this.viewState.update(GV, XV), this.bidiCache = mi.update(this.bidiCache, GV.changes), GV.empty || (this.updatePlugins(GV), this.inputState.update(GV)), FV = this.docView.update(GV), this.state.facet(yF) != this.styleModules && this.mountStyles(), iV = this.updateAttrs(), this.showAnnouncements(VV), this.docView.updateSelection(FV, VV.some((VV => VV.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (GV.startState.facet(Mi) != GV.state.facet(Mi) && (this.viewState.mustMeasureContent = !0), (FV || iV || XV || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), FV && this.docViewUpdate(), !GV.empty)
          for (let kV of this.state.facet(UG)) try {
            kV(GV)
          } catch (MV) {
            nG(this.state, MV, "update listener")
          }(yV || dV) && Promise.resolve().then((() => {
            yV && this.state == yV.startState && this.dispatch(yV), dV && !ik(this, dV) && IV.force && iG(this.contentDOM, IV.key, IV.keyCode)
          }))
      }
      setState(VV) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = VV);
        this.updateState = 2;
        let GV = this.hasFocus;
        try {
          for (let VV of this.plugins) VV.destroy(this);
          this.viewState = new ii(this, VV), this.plugins = VV.facet(NG).map((VV => new bG(VV))), this.pluginMap.clear();
          for (let VV of this.plugins) VV.update(this);
          this.docView.destroy(), this.docView = new EF(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        GV && this.focus(), this.requestMeasure()
      }
      updatePlugins(VV) {
        let GV = VV.startState.facet(NG),
          FV = VV.state.facet(NG);
        if (GV != FV) {
          let kV = [];
          for (let iV of FV) {
            let FV = GV.indexOf(iV);
            if (FV < 0) kV.push(new bG(iV));
            else {
              let GV = this.plugins[FV];
              GV.mustUpdate = VV, kV.push(GV)
            }
          }
          for (let GV of this.plugins) GV.mustUpdate != VV && GV.destroy(this);
          this.plugins = kV, this.pluginMap.clear()
        } else
          for (let kV of this.plugins) kV.mustUpdate = VV;
        for (let kV = 0; kV < this.plugins.length; kV++) this.plugins[kV].update(this);
        GV != FV && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let GV of this.plugins) {
          let FV = GV.value;
          if (FV && FV.docViewUpdate) try {
            FV.docViewUpdate(this)
          } catch (VV) {
            nG(this.state, VV, "doc view update listener")
          }
        }
      }
      measure() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, VV && this.observer.forceFlush();
        let GV = null,
          FV = this.viewState.scrollParent,
          kV = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: iV,
            scrollAnchorHeight: lV
          } = this.viewState;
        Math.abs(kV - this.viewState.scrollOffset) > 1 && (lV = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let VV = 0;; VV++) {
            if (lV < 0)
              if (lG(FV || this.win)) iV = -1, lV = this.viewState.heightMap.height;
              else {
                let VV = this.viewState.scrollAnchorAt(kV);
                iV = VV.from, lV = VV.top
              } this.updateState = 1;
            let KV = this.viewState.measure();
            if (!KV && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (VV > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let yV = [];
            4 & KV || ([this.measureRequests, yV] = [yV, this.measureRequests]);
            let IV = yV.map((VV => {
                try {
                  return VV.read(this)
                } catch (GV) {
                  return nG(this.state, GV), Bi
                }
              })),
              dV = dF.create(this, this.state, []),
              XV = !1;
            dV.flags |= KV, GV ? GV.flags |= KV : GV = dV, this.updateState = 2, dV.empty || (this.updatePlugins(dV), this.inputState.update(dV), this.updateAttrs(), XV = this.docView.update(dV), XV && this.docViewUpdate());
            for (let VV = 0; VV < yV.length; VV++)
              if (IV[VV] != Bi) try {
                let GV = yV[VV];
                GV.write && GV.write(IV[VV], this)
              } catch (fV) {
                nG(this.state, fV)
              }
            if (XV && this.docView.updateSelection(!0), !dV.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, lV = -1;
                  continue
                } {
                  let VV = ((iV < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(iV).top) - lV) / this.scaleY;
                  if ((VV > 1 || VV < -1) && (FV == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    kV += VV, FV ? FV.scrollTop += VV : this.win.scrollBy(0, VV), lV = -1;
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
        if (GV && !GV.empty)
          for (let KV of this.state.facet(UG)) KV(GV)
      }
      get themeClasses() {
        return ji + " " + (this.state.facet(Li) ? ei : Ri) + " " + this.state.facet(Mi)
      }
      updateAttrs() {
        let VV = Di(this, hG, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          GV = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(xG) ? "true" : "false",
            class: "cm-content",
            style: `${qV.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (GV["aria-readonly"] = "true"), Di(this, QG, GV);
        let FV = this.observer.ignore((() => {
          let FV = pV(this.contentDOM, this.contentAttrs, GV),
            kV = pV(this.dom, this.editorAttrs, VV);
          return FV || kV
        }));
        return this.editorAttrs = VV, this.contentAttrs = GV, FV
      }
      showAnnouncements(VV) {
        let GV = !0;
        for (let FV of VV)
          for (let VV of FV.effects)
            if (VV.is(ci.announce)) {
              GV && (this.announceDOM.textContent = ""), GV = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = VV.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(yF);
        let VV = this.state.facet(ci.cspNonce);
        iV.d.mount(this.root, this.styleModules.concat(wi).reverse(), VV ? {
          nonce: VV
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(VV) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), VV) {
          if (this.measureRequests.indexOf(VV) > -1) return;
          if (null != VV.key)
            for (let GV = 0; GV < this.measureRequests.length; GV++)
              if (this.measureRequests[GV].key === VV.key) return void(this.measureRequests[GV] = VV);
          this.measureRequests.push(VV)
        }
      }
      plugin(VV) {
        let GV = this.pluginMap.get(VV);
        return (void 0 === GV || GV && GV.plugin != VV) && this.pluginMap.set(VV, GV = this.plugins.find((GV => GV.plugin == VV)) || null), GV && GV.update(this).value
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
      elementAtHeight(VV) {
        return this.readMeasured(), this.viewState.elementAtHeight(VV)
      }
      lineBlockAtHeight(VV) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(VV)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(VV) {
        return this.viewState.lineBlockAt(VV)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(VV, GV, FV) {
        return xF(this, VV, PF(this, VV, GV, FV))
      }
      moveByGroup(VV, GV) {
        return xF(this, VV, PF(this, VV, GV, (GV => function(VV, GV, FV) {
          let iV = VV.state.charCategorizer(GV),
            lV = iV(FV);
          return VV => {
            let GV = iV(VV);
            return lV == kV.h.Space && (lV = GV), lV == GV
          }
        }(this, VV.head, GV))))
      }
      visualLineSide(VV, GV) {
        let FV = this.bidiSpans(VV),
          iV = this.textDirectionAt(VV.from),
          lV = FV[GV ? FV.length - 1 : 0];
        return kV.k.cursor(lV.side(GV, iV) + VV.from, lV.forward(!GV, iV) ? 1 : -1)
      }
      moveToLineBoundary(VV, GV) {
        return function(VV, GV, FV, iV) {
          let lV = SF(VV, GV.head, GV.assoc || -1),
            fV = iV && lV.type == mV.Text && (VV.lineWrapping || lV.widgetLineBreaks) ? VV.coordsAtPos(GV.assoc < 0 && GV.head > lV.from ? GV.head - 1 : GV.head) : null;
          if (fV) {
            let GV = VV.dom.getBoundingClientRect(),
              iV = VV.textDirectionAt(lV.from),
              KV = VV.posAtCoords({
                x: FV == (iV == IG.LTR) ? GV.right - 1 : GV.left + 1,
                y: (fV.top + fV.bottom) / 2
              });
            if (null != KV) return kV.k.cursor(KV, FV ? -1 : 1)
          }
          return kV.k.cursor(FV ? lV.to : lV.from, FV ? -1 : 1)
        }(this, VV, GV, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(VV, GV, FV) {
        return xF(this, VV, function(VV, GV, FV, iV) {
          let lV = GV.head,
            fV = FV ? 1 : -1;
          if (lV == (FV ? VV.state.doc.length : 0)) return kV.k.cursor(lV, GV.assoc);
          let KV, yV = GV.goalColumn,
            IV = VV.contentDOM.getBoundingClientRect(),
            dV = VV.coordsAtPos(lV, GV.assoc || ((GV.empty ? FV : GV.head == GV.from) ? 1 : -1)),
            XV = VV.documentTop;
          if (dV) null == yV && (yV = dV.left - IV.left), KV = fV < 0 ? dV.top : dV.bottom;
          else {
            let GV = VV.viewState.lineBlockAt(lV);
            null == yV && (yV = Math.min(IV.right - IV.left, VV.defaultCharacterWidth * (lV - GV.from))), KV = (fV < 0 ? GV.top : GV.bottom) + XV
          }
          let MV = IV.left + yV,
            LV = VV.viewState.heightOracle.textHeight >> 1,
            jV = null !== iV && void 0 !== iV ? iV : LV;
          for (let RV = 0;; RV += LV) {
            let GV = KV + (jV + RV) * fV,
              iV = NF(VV, {
                x: MV,
                y: GV
              }, !1, fV);
            if (FV ? GV > IV.bottom : GV < IV.top) return kV.k.cursor(iV.pos, iV.assoc);
            let lV = VV.coordsAtPos(iV.pos, iV.assoc),
              dV = lV ? (lV.top + lV.bottom) / 2 : 0;
            if (!lV || (FV ? dV > KV : dV < KV)) return kV.k.cursor(iV.pos, iV.assoc, void 0, yV)
          }
        }(this, VV, GV, FV))
      }
      domAtPos(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(VV, GV)
      }
      posAtDOM(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(VV, GV)
      }
      posAtCoords(VV) {
        let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let FV = NF(this, VV, GV);
        return FV && FV.pos
      }
      posAndSideAtCoords(VV) {
        let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), NF(this, VV, GV)
      }
      coordsAtPos(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let FV = this.docView.coordsAt(VV, GV);
        if (!FV || FV.left == FV.right) return FV;
        let kV = this.state.doc.lineAt(VV),
          iV = this.bidiSpans(kV);
        return NV(FV, iV[wG.find(iV, VV - kV.from, -1, GV)].dir == IG.LTR == GV > 0)
      }
      coordsForChar(VV) {
        return this.readMeasured(), this.docView.coordsForChar(VV)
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
      textDirectionAt(VV) {
        return !this.state.facet(ZG) || VV < this.viewport.from || VV > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(VV))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(VV) {
        if (VV.length > ai) return TG(VV.length);
        let GV, FV = this.textDirectionAt(VV.from);
        for (let iV of this.bidiCache)
          if (iV.from == VV.from && iV.dir == FV && (iV.fresh || oG(iV.isolates, GV = lF(this, VV)))) return iV.order;
        GV || (GV = lF(this, VV));
        let kV = AG(VV.text, FV, GV);
        return this.bidiCache.push(new mi(VV.from, VV.to, FV, GV, !0, kV)), kV
      }
      get hasFocus() {
        var VV;
        return (this.dom.ownerDocument.hasFocus() || qV.safari && (null === (VV = this.inputState) || void 0 === VV ? void 0 : VV.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          FG(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(VV) {
        this._root != VV && (this._root = VV, this.observer.setWindow((9 == VV.nodeType ? VV : VV.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let VV of this.plugins) VV.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var FV, iV, lV, fV;
        return PG.of(new SG("number" == typeof VV ? kV.k.cursor(VV) : VV, null !== (FV = GV.y) && void 0 !== FV ? FV : "nearest", null !== (iV = GV.x) && void 0 !== iV ? iV : "nearest", null !== (lV = GV.yMargin) && void 0 !== lV ? lV : 5, null !== (fV = GV.xMargin) && void 0 !== fV ? fV : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: VV,
          scrollLeft: GV
        } = this.scrollDOM, FV = this.viewState.scrollAnchorAt(VV);
        return PG.of(new SG(kV.k.cursor(FV.from), "start", "start", FV.top - VV, GV, !0))
      }
      setTabFocusMode(VV) {
        null == VV ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof VV ? this.inputState.tabFocusMode = VV ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + VV)
      }
      static domEventHandlers(VV) {
        return zG.define((() => ({})), {
          eventHandlers: VV
        })
      }
      static domEventObservers(VV) {
        return zG.define((() => ({})), {
          eventObservers: VV
        })
      }
      static theme(VV, GV) {
        let FV = iV.d.newName(),
          kV = [Mi.of(FV), yF.of(Yi(`.${FV}`, VV))];
        return GV && GV.dark && kV.push(Li.of(!0)), kV
      }
      static baseTheme(VV) {
        return kV.u.lowest(yF.of(Yi("." + ji, VV, gi)))
      }
      static findFromDOM(VV) {
        var GV;
        let FV = VV.querySelector(".cm-content"),
          kV = FV && MF.get(FV) || MF.get(VV);
        return (null === (GV = null === kV || void 0 === kV ? void 0 : kV.root) || void 0 === GV ? void 0 : GV.view) || null
      }
    }
    ci.styleModule = yF, ci.inputHandler = JG, ci.clipboardInputFilter = uG, ci.clipboardOutputFilter = rG, ci.scrollHandler = vG, ci.focusChangeEffect = EG, ci.perLineTextDirection = ZG, ci.exceptionSink = CG, ci.updateListener = UG, ci.editable = xG, ci.mouseSelectionStyle = DG, ci.dragMovesSelection = mG, ci.clickAddsSelectionRange = BG, ci.ZF = VF, ci.blockWrappers = GF, ci.outerDecorations = FF, ci.atomicRanges = kF, ci.bidiIsolatedRanges = iF, ci.cursorScrollMargin = kV.p.define({
      combine: VV => {
        let GV = 5,
          FV = 5;
        for (let kV of VV) "number" == typeof kV ? GV = FV = kV : ({
          x: GV,
          y: FV
        } = kV);
        return {
          x: GV,
          y: FV
        }
      }
    }), ci.scrollMargins = fF, ci.darkTheme = Li, ci.cspNonce = kV.p.define({
      combine: VV => VV.length ? VV[0] : ""
    }), ci.contentAttributes = QG, ci.editorAttributes = hG, ci.lineWrapping = ci.contentAttributes.of({
      class: "cm-lineWrapping"
    }), ci.announce = kV.C.define();
    const ai = 4096,
      Bi = {};
    class mi {
      constructor(VV, GV, FV, kV, iV, lV) {
        this.from = VV, this.to = GV, this.dir = FV, this.isolates = kV, this.fresh = iV, this.order = lV
      }
      static update(VV, GV) {
        if (GV.empty && !VV.some((VV => VV.fresh))) return VV;
        let FV = [],
          kV = VV.length ? VV[VV.length - 1].dir : IG.LTR;
        for (let iV = Math.max(0, VV.length - 10); iV < VV.length; iV++) {
          let lV = VV[iV];
          lV.dir != kV || GV.touchesRange(lV.from, lV.to) || FV.push(new mi(GV.mapPos(lV.from, 1), GV.mapPos(lV.to, -1), lV.dir, lV.isolates, !1, lV.order))
        }
        return FV
      }
    }

    function Di(VV, GV, FV) {
      for (let kV = VV.state.facet(GV), iV = kV.length - 1; iV >= 0; iV--) {
        let GV = kV[iV],
          lV = "function" == typeof GV ? GV(VV) : GV;
        lV && AV(lV, FV)
      }
      return FV
    }
    const Ci = qV.mac ? "mac" : qV.windows ? "win" : qV.linux ? "linux" : "key";

    function Ui(VV, GV, FV) {
      return GV.altKey && (VV = "Alt-" + VV), GV.ctrlKey && (VV = "Ctrl-" + VV), GV.metaKey && (VV = "Meta-" + VV), !1 !== FV && GV.shiftKey && (VV = "Shift-" + VV), VV
    }
    const Ji = kV.u.default(ci.domEventHandlers({
        keydown: (VV, GV) => Pi(ri(GV.state), VV, GV, "editor")
      })),
      Ei = kV.p.define({
        enables: Ji
      }),
      ui = new WeakMap;

    function ri(VV) {
      let GV = VV.facet(Ei),
        FV = ui.get(GV);
      return FV || ui.set(GV, FV = function(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ci,
          FV = Object.create(null),
          kV = Object.create(null),
          iV = (VV, GV) => {
            let FV = kV[VV];
            if (null == FV) kV[VV] = GV;
            else if (FV != GV) throw new Error("Key binding " + VV + " is used both as a regular binding and as a multi-stroke prefix")
          },
          lV = (VV, kV, lV, fV, KV) => {
            var yV, IV;
            let dV = FV[VV] || (FV[VV] = Object.create(null)),
              XV = kV.split(/ (?!$)/).map((VV => function(VV, GV) {
                const FV = VV.split(/-(?!$)/);
                let kV, iV, lV, fV, KV = FV[FV.length - 1];
                "Space" == KV && (KV = " ");
                for (let yV = 0; yV < FV.length - 1; ++yV) {
                  const VV = FV[yV];
                  if (/^(cmd|meta|m)$/i.test(VV)) fV = !0;
                  else if (/^a(lt)?$/i.test(VV)) kV = !0;
                  else if (/^(c|ctrl|control)$/i.test(VV)) iV = !0;
                  else if (/^s(hift)?$/i.test(VV)) lV = !0;
                  else {
                    if (!/^mod$/i.test(VV)) throw new Error("Unrecognized modifier name: " + VV);
                    "mac" == GV ? fV = !0 : iV = !0
                  }
                }
                return kV && (KV = "Alt-" + KV), iV && (KV = "Ctrl-" + KV), fV && (KV = "Meta-" + KV), lV && (KV = "Shift-" + KV), KV
              }(VV, GV)));
            for (let GV = 1; GV < XV.length; GV++) {
              let FV = XV.slice(0, GV).join(" ");
              iV(FV, !0), dV[FV] || (dV[FV] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [GV => {
                  let kV = Wi = {
                    view: GV,
                    prefix: FV,
                    scope: VV
                  };
                  return setTimeout((() => {
                    Wi == kV && (Wi = null)
                  }), vi), !0
                }]
              })
            }
            let MV = XV.join(" ");
            iV(MV, !1);
            let LV = dV[MV] || (dV[MV] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (IV = null === (yV = dV._any) || void 0 === yV ? void 0 : yV.run) || void 0 === IV ? void 0 : IV.slice()) || []
            });
            lV && LV.run.push(lV), fV && (LV.preventDefault = !0), KV && (LV.stopPropagation = !0)
          };
        for (let fV of VV) {
          let VV = fV.scope ? fV.scope.split(" ") : ["editor"];
          if (fV.any)
            for (let GV of VV) {
              let VV = FV[GV] || (FV[GV] = Object.create(null));
              VV._any || (VV._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: kV
              } = fV;
              for (let GV in VV) VV[GV].run.push((VV => kV(VV, Si)))
            }
          let kV = fV[GV] || fV.key;
          if (kV)
            for (let GV of VV) lV(GV, kV, fV.run, fV.preventDefault, fV.stopPropagation), fV.shift && lV(GV, "Shift-" + kV, fV.shift, fV.preventDefault, fV.stopPropagation)
        }
        return FV
      }(GV.reduce(((VV, GV) => VV.concat(GV)), []))), FV
    }

    function Zi(VV, GV, FV) {
      return Pi(ri(VV.state), GV, VV, FV)
    }
    let Wi = null;
    const vi = 4e3;
    let Si = null;

    function Pi(VV, GV, FV, iV) {
      Si = GV;
      let IV = function(VV) {
          var GV = !(KV && VV.metaKey && VV.shiftKey && !VV.ctrlKey && !VV.altKey || yV && VV.shiftKey && VV.key && 1 == VV.key.length || "Unidentified" == VV.key) && VV.key || (VV.shiftKey ? fV : lV)[VV.keyCode] || VV.key || "Unidentified";
          return "Esc" == GV && (GV = "Escape"), "Del" == GV && (GV = "Delete"), "Left" == GV && (GV = "ArrowLeft"), "Up" == GV && (GV = "ArrowUp"), "Right" == GV && (GV = "ArrowRight"), "Down" == GV && (GV = "ArrowDown"), GV
        }(GV),
        dV = (0, kV.R)(IV, 0),
        XV = (0, kV.T)(dV) == IV.length && " " != IV,
        MV = "",
        LV = !1,
        jV = !1,
        RV = !1;
      Wi && Wi.view == FV && Wi.scope == iV && (MV = Wi.prefix + " ", Lk.indexOf(GV.keyCode) < 0 && (jV = !0, Wi = null));
      let eV, gV, YV = new Set,
        wV = VV => {
          if (VV) {
            for (let GV of VV.run)
              if (!YV.has(GV) && (YV.add(GV), GV(FV))) return VV.stopPropagation && (RV = !0), !0;
            VV.preventDefault && (VV.stopPropagation && (RV = !0), jV = !0)
          }
          return !1
        },
        oV = VV[iV];
      return oV && (wV(oV[MV + Ui(IV, GV, !XV)]) ? LV = !0 : !XV || !(GV.altKey || GV.metaKey || GV.ctrlKey) || qV.windows && GV.ctrlKey && GV.altKey || qV.mac && GV.altKey && !GV.ctrlKey && !GV.metaKey || !(eV = lV[GV.keyCode]) || eV == IV ? XV && GV.shiftKey && wV(oV[MV + Ui(IV, GV, !0)]) && (LV = !0) : (wV(oV[MV + Ui(eV, GV, !0)]) || GV.shiftKey && (gV = fV[GV.keyCode]) != IV && gV != eV && wV(oV[MV + Ui(gV, GV, !1)])) && (LV = !0), !LV && wV(oV._any) && (LV = !0)), jV && (LV = !0), LV && RV && GV.stopPropagation(), Si = null, LV
    }
    class Hi {
      constructor(VV, GV, FV, kV, iV) {
        this.className = VV, this.left = GV, this.top = FV, this.width = kV, this.height = iV
      }
      draw() {
        let VV = document.createElement("div");
        return VV.className = this.className, this.adjust(VV), VV
      }
      update(VV, GV) {
        return GV.className == this.className && (this.adjust(VV), !0)
      }
      adjust(VV) {
        VV.style.left = this.left + "px", VV.style.top = this.top + "px", null != this.width && (VV.style.width = this.width + "px"), VV.style.height = this.height + "px"
      }
      eq(VV) {
        return this.left == VV.left && this.top == VV.top && this.width == VV.width && this.height == VV.height && this.className == VV.className
      }
      static forRange(VV, GV, FV) {
        if (FV.empty) {
          let kV = VV.coordsAtPos(FV.head, FV.assoc || 1);
          if (!kV) return [];
          let iV = ni(VV);
          return [new Hi(GV, kV.left - iV.left, kV.top - iV.top, null, kV.bottom - kV.top)]
        }
        return function(VV, GV, FV) {
          if (FV.to <= VV.viewport.from || FV.from >= VV.viewport.to) return [];
          let kV = Math.max(FV.from, VV.viewport.from),
            iV = Math.min(FV.to, VV.viewport.to),
            lV = VV.textDirection == IG.LTR,
            fV = VV.contentDOM,
            KV = fV.getBoundingClientRect(),
            yV = ni(VV),
            IV = fV.querySelector(".cm-line"),
            dV = IV && window.getComputedStyle(IV),
            XV = KV.left + (dV ? parseInt(dV.paddingLeft) + Math.min(0, parseInt(dV.textIndent)) : 0),
            MV = KV.right - (dV ? parseInt(dV.paddingRight) : 0),
            LV = SF(VV, kV, 1),
            jV = SF(VV, iV, -1),
            RV = LV.type == mV.Text ? LV : null,
            eV = jV.type == mV.Text ? jV : null;
          RV && (VV.lineWrapping || LV.widgetLineBreaks) && (RV = xi(VV, kV, 1, RV));
          eV && (VV.lineWrapping || jV.widgetLineBreaks) && (eV = xi(VV, iV, -1, eV));
          if (RV && eV && RV.from == eV.from && RV.to == eV.to) return YV(wV(FV.from, FV.to, RV));
          {
            let GV = RV ? wV(FV.from, null, RV) : oV(LV, !1),
              kV = eV ? wV(null, FV.to, eV) : oV(jV, !0),
              iV = [];
            return (RV || LV).to < (eV || jV).from - (RV && eV ? 1 : 0) || LV.widgetLineBreaks > 1 && GV.bottom + VV.defaultLineHeight / 2 < kV.top ? iV.push(gV(XV, GV.bottom, MV, kV.top)) : GV.bottom < kV.top && VV.elementAtHeight((GV.bottom + kV.top) / 2).type == mV.Text && (GV.bottom = kV.top = (GV.bottom + kV.top) / 2), YV(GV).concat(iV).concat(YV(kV))
          }

          function gV(VV, FV, kV, iV) {
            return new Hi(GV, VV - yV.left, FV - yV.top, Math.max(0, kV - VV), iV - FV)
          }

          function YV(VV) {
            let {
              top: GV,
              bottom: FV,
              horizontal: kV
            } = VV, iV = [];
            for (let lV = 0; lV < kV.length; lV += 2) iV.push(gV(kV[lV], GV, kV[lV + 1], FV));
            return iV
          }

          function wV(GV, FV, kV) {
            let iV = 1e9,
              fV = -1e9,
              KV = [];

            function yV(GV, FV, yV, IV, dV) {
              let LV = VV.coordsAtPos(GV, GV == kV.to ? -2 : 2),
                jV = VV.coordsAtPos(yV, yV == kV.from ? 2 : -2);
              LV && jV && (iV = Math.min(LV.top, jV.top, iV), fV = Math.max(LV.bottom, jV.bottom, fV), dV == IG.LTR ? KV.push(lV && FV ? XV : LV.left, lV && IV ? MV : jV.right) : KV.push(!lV && IV ? XV : jV.left, !lV && FV ? MV : LV.right))
            }
            let IV = null !== GV && void 0 !== GV ? GV : kV.from,
              dV = null !== FV && void 0 !== FV ? FV : kV.to;
            for (let lV of VV.visibleRanges)
              if (lV.to > IV && lV.from < dV)
                for (let kV = Math.max(lV.from, IV), iV = Math.min(lV.to, dV);;) {
                  let lV = VV.state.doc.lineAt(kV);
                  for (let fV of VV.bidiSpans(lV)) {
                    let VV = fV.from + lV.from,
                      KV = fV.to + lV.from;
                    if (VV >= iV) break;
                    KV > kV && yV(Math.max(VV, kV), null == GV && VV <= IV, Math.min(KV, iV), null == FV && KV >= dV, fV.dir)
                  }
                  if (kV = lV.to + 1, kV >= iV) break
                }
            return 0 == KV.length && yV(IV, null == GV, dV, null == FV, VV.textDirection), {
              top: iV,
              bottom: fV,
              horizontal: KV
            }
          }

          function oV(VV, GV) {
            let FV = KV.top + (GV ? VV.top : VV.bottom);
            return {
              top: FV,
              bottom: FV,
              horizontal: []
            }
          }
        }(VV, GV, FV)
      }
    }

    function ni(VV) {
      let GV = VV.scrollDOM.getBoundingClientRect();
      return {
        left: (VV.textDirection == IG.LTR ? GV.left : GV.right - VV.scrollDOM.clientWidth * VV.scaleX) - VV.scrollDOM.scrollLeft * VV.scaleX,
        top: GV.top - VV.scrollDOM.scrollTop * VV.scaleY
      }
    }

    function xi(VV, GV, FV, kV) {
      let iV = VV.coordsAtPos(GV, 2 * FV);
      if (!iV) return kV;
      let lV = VV.dom.getBoundingClientRect(),
        fV = (iV.top + iV.bottom) / 2,
        KV = VV.posAtCoords({
          x: lV.left + 1,
          y: fV
        }),
        yV = VV.posAtCoords({
          x: lV.right - 1,
          y: fV
        });
      return null == KV || null == yV ? kV : {
        from: Math.max(kV.from, Math.min(KV, yV)),
        to: Math.min(kV.to, Math.max(KV, yV))
      }
    }
    class si {
      constructor(VV, GV) {
        this.view = VV, this.layer = GV, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = VV.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), GV.above && this.dom.classList.add("cm-layer-above"), GV.class && this.dom.classList.add(GV.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(VV.state), VV.requestMeasure(this.measureReq), GV.mount && GV.mount(this.dom, VV)
      }
      update(VV) {
        VV.startState.facet(Ni) != VV.state.facet(Ni) && this.setOrder(VV.state), (this.layer.update(VV, this.dom) || VV.geometryChanged) && (this.scale(), VV.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(VV) {
        !1 !== this.layer.updateOnDocViewUpdate && VV.requestMeasure(this.measureReq)
      }
      setOrder(VV) {
        let GV = 0,
          FV = VV.facet(Ni);
        for (; GV < FV.length && FV[GV] != this.layer;) GV++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - GV)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: VV,
          scaleY: GV
        } = this.view;
        VV == this.scaleX && GV == this.scaleY || (this.scaleX = VV, this.scaleY = GV, this.dom.style.transform = `scale(${1/VV}, ${1/GV})`)
      }
      draw(VV) {
        if (VV.length != this.drawn.length || VV.some(((VV, GV) => {
            return FV = VV, kV = this.drawn[GV], !(FV.constructor == kV.constructor && FV.eq(kV));
            var FV, kV
          }))) {
          let GV = this.dom.firstChild,
            FV = 0;
          for (let kV of VV) kV.update && GV && kV.constructor && this.drawn[FV].constructor && kV.update(GV, this.drawn[FV]) ? (GV = GV.nextSibling, FV++) : this.dom.insertBefore(kV.draw(), GV);
          for (; GV;) {
            let VV = GV.nextSibling;
            GV.remove(), GV = VV
          }
          this.drawn = VV, qV.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const Ni = kV.p.define();

    function zi(VV) {
      return [zG.define((GV => new si(GV, VV))), Ni.of(VV)]
    }
    const bi = kV.p.define({
      combine: VV => (0, kV.U)(VV, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (VV, GV) => Math.min(VV, GV),
        drawRangeCursor: (VV, GV) => VV || GV
      })
    });

    function Qi() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [bi.of(VV), Gl, kl, il, WG.of(!0)]
    }

    function Vl(VV) {
      return VV.startState.facet(bi) != VV.state.facet(bi)
    }
    const Gl = zi({
      above: !0,
      markers(VV) {
        let {
          state: GV
        } = VV, FV = GV.facet(bi), iV = [];
        for (let lV of GV.selection.ranges) {
          let fV = lV == GV.selection.main;
          if (lV.empty || FV.drawRangeCursor && !(fV && qV.ios && FV.iosSelectionHandles)) {
            let GV = fV ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              FV = lV.empty ? lV : kV.k.cursor(lV.head, lV.assoc);
            for (let kV of Hi.forRange(VV, GV, FV)) iV.push(kV)
          }
        }
        return iV
      },
      update(VV, GV) {
        VV.transactions.some((VV => VV.selection)) && (GV.style.animationName = "cm-blink" == GV.style.animationName ? "cm-blink2" : "cm-blink");
        let FV = Vl(VV);
        return FV && Fl(VV.state, GV), VV.docChanged || VV.selectionSet || FV
      },
      mount(VV, GV) {
        Fl(GV.state, VV)
      },
      class: "cm-cursorLayer"
    });

    function Fl(VV, GV) {
      GV.style.animationDuration = VV.facet(bi).cursorBlinkRate + "ms"
    }
    const kl = zi({
        above: !1,
        markers(VV) {
          let GV = [],
            {
              main: FV,
              ranges: iV
            } = VV.state.selection;
          for (let kV of iV)
            if (!kV.empty)
              for (let FV of Hi.forRange(VV, "cm-selectionBackground", kV)) GV.push(FV);
          if (qV.ios && !FV.empty && VV.state.facet(bi).iosSelectionHandles) {
            for (let iV of Hi.forRange(VV, "cm-selectionHandle cm-selectionHandle-start", kV.k.cursor(FV.from, 1))) GV.push(iV);
            for (let iV of Hi.forRange(VV, "cm-selectionHandle cm-selectionHandle-end", kV.k.cursor(FV.to, 1))) GV.push(iV)
          }
          return GV
        },
        update: (VV, GV) => VV.docChanged || VV.selectionSet || VV.viewportChanged || Vl(VV),
        class: "cm-selectionLayer"
      }),
      il = kV.u.highest(ci.theme({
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
      ll = kV.C.define({
        map: (VV, GV) => null == VV ? null : GV.mapPos(VV)
      }),
      fl = kV.F.define({
        create: () => null,
        update: (VV, GV) => (null != VV && (VV = GV.changes.mapPos(VV)), GV.effects.reduce(((VV, GV) => GV.is(ll) ? GV.value : VV), VV))
      }),
      Kl = zG.fromClass(class {
        constructor(VV) {
          this.view = VV, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(VV) {
          var GV;
          let FV = VV.state.field(fl);
          null == FV ? null != this.cursor && (null === (GV = this.cursor) || void 0 === GV || GV.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (VV.startState.field(fl) != FV || VV.docChanged || VV.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: VV
          } = this, GV = VV.state.field(fl), FV = null != GV && VV.coordsAtPos(GV);
          if (!FV) return null;
          let kV = VV.scrollDOM.getBoundingClientRect();
          return {
            left: FV.left - kV.left + VV.scrollDOM.scrollLeft * VV.scaleX,
            top: FV.top - kV.top + VV.scrollDOM.scrollTop * VV.scaleY,
            height: FV.bottom - FV.top
          }
        }
        drawCursor(VV) {
          if (this.cursor) {
            let {
              scaleX: GV,
              scaleY: FV
            } = this.view;
            VV ? (this.cursor.style.left = VV.left / GV + "px", this.cursor.style.top = VV.top / FV + "px", this.cursor.style.height = VV.height / FV + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(VV) {
          this.view.state.field(fl) != VV && this.view.dispatch({
            effects: ll.of(VV)
          })
        }
      }, {
        eventObservers: {
          dragover(VV) {
            this.setDropPos(this.view.posAtCoords({
              x: VV.clientX,
              y: VV.clientY
            }))
          },
          dragleave(VV) {
            VV.target != this.view.contentDOM && this.view.contentDOM.contains(VV.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function yl() {
      return [fl, Kl]
    }

    function Il(VV, GV, FV, kV, iV) {
      GV.lastIndex = 0;
      for (let lV, fV = VV.iterRange(FV, kV), KV = FV; !fV.next().done; KV += fV.value.length)
        if (!fV.lineBreak)
          for (; lV = GV.exec(fV.value);) iV(KV + lV.index, lV)
    }
    class dl {
      constructor(VV) {
        const {
          regexp: GV,
          decoration: FV,
          decorate: kV,
          boundary: iV,
          maxLength: lV = 1e3
        } = VV;
        if (!GV.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = GV, kV) this.addMatch = (VV, GV, FV, iV) => kV(iV, FV, FV + VV[0].length, VV, GV);
        else if ("function" == typeof FV) this.addMatch = (VV, GV, kV, iV) => {
          let lV = FV(VV, GV, kV);
          lV && iV(kV, kV + VV[0].length, lV)
        };
        else {
          if (!FV) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (VV, GV, kV, iV) => iV(kV, kV + VV[0].length, FV)
        }
        this.boundary = iV, this.maxLength = lV
      }
      createDeco(VV) {
        let GV = new kV.y,
          FV = GV.add.bind(GV);
        for (let {
            from: kV,
            to: iV
          }
          of
          function(VV, GV) {
            let FV = VV.visibleRanges;
            if (1 == FV.length && FV[0].from == VV.viewport.from && FV[0].to == VV.viewport.to) return FV;
            let kV = [];
            for (let {
                from: iV,
                to: lV
              }
              of FV) iV = Math.max(VV.state.doc.lineAt(iV).from, iV - GV), lV = Math.min(VV.state.doc.lineAt(lV).to, lV + GV), kV.length && kV[kV.length - 1].to >= iV ? kV[kV.length - 1].to = lV : kV.push({
              from: iV,
              to: lV
            });
            return kV
          }(VV, this.maxLength)) Il(VV.state.doc, this.regexp, kV, iV, ((GV, kV) => this.addMatch(kV, VV, GV, FV)));
        return GV.finish()
      }
      updateDeco(VV, GV) {
        let FV = 1e9,
          kV = -1;
        return VV.docChanged && VV.changes.iterChanges(((GV, iV, lV, fV) => {
          fV >= VV.view.viewport.from && lV <= VV.view.viewport.to && (FV = Math.min(lV, FV), kV = Math.max(fV, kV))
        })), VV.viewportMoved || kV - FV > 1e3 ? this.createDeco(VV.view) : kV > -1 ? this.updateRange(VV.view, GV.map(VV.changes), FV, kV) : GV
      }
      updateRange(VV, GV, FV, kV) {
        for (let iV of VV.visibleRanges) {
          let lV = Math.max(iV.from, FV),
            fV = Math.min(iV.to, kV);
          if (fV >= lV) {
            let FV = VV.state.doc.lineAt(lV),
              kV = FV.to < fV ? VV.state.doc.lineAt(fV) : FV,
              KV = Math.max(iV.from, FV.from),
              yV = Math.min(iV.to, kV.to);
            if (this.boundary) {
              for (; lV > FV.from; lV--)
                if (this.boundary.test(FV.text[lV - 1 - FV.from])) {
                  KV = lV;
                  break
                } for (; fV < kV.to; fV++)
                if (this.boundary.test(kV.text[fV - kV.from])) {
                  yV = fV;
                  break
                }
            }
            let IV, dV = [],
              XV = (VV, GV, FV) => dV.push(FV.range(VV, GV));
            if (FV == kV)
              for (this.regexp.lastIndex = KV - FV.from;
                (IV = this.regexp.exec(FV.text)) && IV.index < yV - FV.from;) this.addMatch(IV, VV, IV.index + FV.from, XV);
            else Il(VV.state.doc, this.regexp, KV, yV, ((GV, FV) => this.addMatch(FV, VV, GV, XV)));
            GV = GV.update({
              filterFrom: KV,
              filterTo: yV,
              filter: (VV, GV) => VV < KV || GV > yV,
              add: dV
            })
          }
        }
        return GV
      }
    }
    const Xl = null != /x/.unicode ? "gu" : "g",
      Ml = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", Xl),
      Ll = {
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
    let jl = null;
    const Rl = kV.p.define({
      combine(VV) {
        let GV = (0, kV.U)(VV, {
          render: null,
          specialChars: Ml,
          addSpecialChars: null
        });
        return (GV.replaceTabs = ! function() {
          var VV;
          if (null == jl && "undefined" != typeof document && document.body) {
            let GV = document.body.style;
            jl = null != (null !== (VV = GV.tabSize) && void 0 !== VV ? VV : GV.MozTabSize)
          }
          return jl || !1
        }()) && (GV.specialChars = new RegExp("\t|" + GV.specialChars.source, Xl)), GV.addSpecialChars && (GV.specialChars = new RegExp(GV.specialChars.source + "|" + GV.addSpecialChars.source, Xl)), GV
      }
    });

    function el() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Rl.of(VV), gl || (gl = zG.fromClass(class {
        constructor(VV) {
          this.view = VV, this.ZF = DV.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(VV.state.facet(Rl)), this.ZF = this.decorator.createDeco(VV)
        }
        makeDecorator(VV) {
          return new dl({
            regexp: VV.specialChars,
            decoration: (GV, FV, iV) => {
              let {
                doc: lV
              } = FV.state, fV = (0, kV.R)(GV[0], 0);
              if (9 == fV) {
                let VV = lV.lineAt(iV),
                  GV = FV.state.tabSize,
                  fV = (0, kV.Y)(VV.text, GV, iV - VV.from);
                return DV.replace({
                  widget: new wl((GV - fV % GV) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[fV] || (this.decorationCache[fV] = DV.replace({
                widget: new Yl(VV, fV)
              }))
            },
            boundary: VV.replaceTabs ? void 0 : /[^]/
          })
        }
        update(VV) {
          let GV = VV.state.facet(Rl);
          VV.startState.facet(Rl) != GV ? (this.decorator = this.makeDecorator(GV), this.ZF = this.decorator.createDeco(VV.view)) : this.ZF = this.decorator.updateDeco(VV, this.ZF)
        }
      }, {
        ZF: VV => VV.ZF
      }))]
    }
    let gl = null;
    class Yl extends BV {
      constructor(VV, GV) {
        super(), this.options = VV, this.code = GV
      }
      eq(VV) {
        return VV.code == this.code
      }
      toDOM(VV) {
        let GV = function(VV) {
            return VV >= 32 ? "\u2022" : 10 == VV ? "\u2424" : String.fromCharCode(9216 + VV)
          }(this.code),
          FV = VV.state.phrase("Control character") + " " + (Ll[this.code] || "0x" + this.code.toString(16)),
          kV = this.options.render && this.options.render(this.code, FV, GV);
        if (kV) return kV;
        let iV = document.createElement("span");
        return iV.textContent = GV, iV.title = FV, iV.setAttribute("aria-label", FV), iV.className = "cm-specialChar", iV
      }
      ignoreEvent() {
        return !1
      }
    }
    class wl extends BV {
      constructor(VV) {
        super(), this.width = VV
      }
      eq(VV) {
        return VV.width == this.width
      }
      toDOM() {
        let VV = document.createElement("span");
        return VV.textContent = "\t", VV.className = "cm-tab", VV.style.width = this.width + "px", VV
      }
      ignoreEvent() {
        return !1
      }
    }

    function ol() {
      return tl
    }
    const Ol = DV.line({
        class: "cm-activeLine"
      }),
      tl = zG.fromClass(class {
        constructor(VV) {
          this.ZF = this.getDeco(VV)
        }
        update(VV) {
          (VV.docChanged || VV.selectionSet) && (this.ZF = this.getDeco(VV.view))
        }
        getDeco(VV) {
          let GV = -1,
            FV = [];
          for (let kV of VV.state.selection.ranges) {
            let iV = VV.lineBlockAt(kV.head);
            iV.from > GV && (FV.push(Ol.range(iV.from)), GV = iV.from)
          }
          return DV.set(FV)
        }
      }, {
        ZF: VV => VV.ZF
      });
    class ql extends BV {
      constructor(VV) {
        super(), this.content = VV
      }
      toDOM(VV) {
        let GV = document.createElement("span");
        return GV.className = "cm-placeholder", GV.style.pointerEvents = "none", GV.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(VV) : this.content.cloneNode(!0)), GV.setAttribute("aria-hidden", "true"), GV
      }
      coordsAt(VV) {
        let GV = VV.firstChild ? SV(VV.firstChild) : [];
        if (!GV.length) return null;
        let FV = window.getComputedStyle(VV.parentNode),
          kV = NV(GV[0], "rtl" != FV.direction),
          iV = parseInt(FV.lineHeight);
        return kV.bottom - kV.top > 1.5 * iV ? {
          left: kV.left,
          right: kV.right,
          top: kV.top,
          bottom: kV.top + iV
        } : kV
      }
      ignoreEvent() {
        return !1
      }
    }

    function Al(VV) {
      let GV = zG.fromClass(class {
        constructor(GV) {
          this.view = GV, this.placeholder = VV ? DV.set([DV.widget({
            widget: new ql(VV),
            side: 1
          }).range(0)]) : DV.none
        }
        get ZF() {
          return this.view.state.doc.length ? DV.none : this.placeholder
        }
      }, {
        ZF: VV => VV.ZF
      });
      return "string" == typeof VV ? [GV, ci.contentAttributes.of({
        "aria-placeholder": VV
      })] : GV
    }
    const Tl = 2e3;

    function cl(VV, GV) {
      let FV = VV.posAtCoords({
          x: GV.clientX,
          y: GV.clientY
        }, !1),
        iV = VV.state.doc.lineAt(FV),
        lV = FV - iV.from,
        fV = lV > Tl ? -1 : lV == iV.length ? function(VV, GV) {
          let FV = VV.coordsAtPos(VV.viewport.from);
          return FV ? Math.round(Math.abs((FV.left - GV) / VV.defaultCharacterWidth)) : -1
        }(VV, GV.clientX) : (0, kV.Y)(iV.text, VV.state.tabSize, FV - iV.from);
      return {
        line: iV.number,
        col: fV,
        off: lV
      }
    }

    function pl(VV, GV) {
      let FV = cl(VV, GV),
        iV = VV.state.selection;
      return FV ? {
        update(VV) {
          if (VV.docChanged) {
            let GV = VV.changes.mapPos(VV.startState.doc.line(FV.line).from),
              kV = VV.state.doc.lineAt(GV);
            FV = {
              line: kV.number,
              col: FV.col,
              off: Math.min(FV.off, kV.length)
            }, iV = iV.map(VV.changes)
          }
        },
        get(GV, lV, fV) {
          let KV = cl(VV, GV);
          if (!KV) return iV;
          let yV = function(VV, GV, FV) {
            let iV = Math.min(GV.line, FV.line),
              lV = Math.max(GV.line, FV.line),
              fV = [];
            if (GV.off > Tl || FV.off > Tl || GV.col < 0 || FV.col < 0) {
              let KV = Math.min(GV.off, FV.off),
                yV = Math.max(GV.off, FV.off);
              for (let GV = iV; GV <= lV; GV++) {
                let FV = VV.doc.line(GV);
                FV.length <= yV && fV.push(kV.k.range(FV.from + KV, FV.to + yV))
              }
            } else {
              let KV = Math.min(GV.col, FV.col),
                yV = Math.max(GV.col, FV.col);
              for (let GV = iV; GV <= lV; GV++) {
                let FV = VV.doc.line(GV),
                  iV = (0, kV.db)(FV.text, KV, VV.tabSize, !0);
                if (iV < 0) fV.push(kV.k.cursor(FV.to));
                else {
                  let GV = (0, kV.db)(FV.text, yV, VV.tabSize);
                  fV.push(kV.k.range(FV.from + iV, FV.from + GV))
                }
              }
            }
            return fV
          }(VV.state, FV, KV);
          return yV.length ? fV ? kV.k.create(yV.concat(iV.ranges)) : kV.k.create(yV) : iV
        }
      } : null
    }

    function al(VV) {
      let GV = (null === VV || void 0 === VV ? void 0 : VV.eventFilter) || (VV => VV.altKey && 0 == VV.button);
      return ci.mouseSelectionStyle.of(((VV, FV) => GV(FV) ? pl(VV, FV) : null))
    }
    const Bl = {
        Alt: [18, VV => !!VV.altKey],
        Control: [17, VV => !!VV.ctrlKey],
        Shift: [16, VV => !!VV.shiftKey],
        Meta: [91, VV => !!VV.metaKey]
      },
      ml = {
        style: "cursor: crosshair"
      };

    function Dl() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [GV, FV] = Bl[VV.key || "Alt"],
        kV = zG.fromClass(class {
          constructor(VV) {
            this.view = VV, this.isDown = !1
          }
          set(VV) {
            this.isDown != VV && (this.isDown = VV, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(VV) {
              this.set(VV.keyCode == GV || FV(VV))
            },
            keyup(VV) {
              VV.keyCode != GV && FV(VV) || this.set(!1)
            },
            mousemove(VV) {
              this.set(FV(VV))
            }
          }
        });
      return [kV, ci.contentAttributes.of((VV => {
        var GV;
        return (null === (GV = VV.plugin(kV)) || void 0 === GV ? void 0 : GV.isDown) ? ml : null
      }))]
    }
    const Cl = "-10000px";
    class Ul {
      constructor(VV, GV, FV, kV) {
        this.facet = GV, this.createTooltipView = FV, this.removeTooltipView = kV, this.input = VV.state.facet(GV), this.tooltips = this.input.filter((VV => VV));
        let iV = null;
        this.tooltipViews = this.tooltips.map((VV => iV = FV(VV, iV)))
      }
      update(VV, GV) {
        var FV;
        let kV = VV.state.facet(this.facet),
          iV = kV.filter((VV => VV));
        if (kV === this.input) {
          for (let GV of this.tooltipViews) GV.update && GV.update(VV);
          return !1
        }
        let lV = [],
          fV = GV ? [] : null;
        for (let KV = 0; KV < iV.length; KV++) {
          let FV = iV[KV],
            kV = -1;
          if (FV) {
            for (let VV = 0; VV < this.tooltips.length; VV++) {
              let GV = this.tooltips[VV];
              GV && GV.create == FV.create && (kV = VV)
            }
            if (kV < 0) lV[KV] = this.createTooltipView(FV, KV ? lV[KV - 1] : null), fV && (fV[KV] = !!FV.above);
            else {
              let FV = lV[KV] = this.tooltipViews[kV];
              fV && (fV[KV] = GV[kV]), FV.update && FV.update(VV)
            }
          }
        }
        for (let KV of this.tooltipViews) lV.indexOf(KV) < 0 && (this.removeTooltipView(KV), null === (FV = KV.destroy) || void 0 === FV || FV.call(KV));
        return GV && (fV.forEach(((VV, FV) => GV[FV] = VV)), GV.length = fV.length), this.input = kV, this.tooltips = iV, this.tooltipViews = lV, !0
      }
    }

    function Jl(VV) {
      let GV = VV.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: GV.clientHeight,
        right: GV.clientWidth
      }
    }
    const El = kV.p.define({
        combine: VV => {
          var GV, FV, kV;
          return {
            position: qV.ios ? "absolute" : (null === (GV = VV.find((VV => VV.position))) || void 0 === GV ? void 0 : GV.position) || "fixed",
            parent: (null === (FV = VV.find((VV => VV.parent))) || void 0 === FV ? void 0 : FV.parent) || null,
            tooltipSpace: (null === (kV = VV.find((VV => VV.tooltipSpace))) || void 0 === kV ? void 0 : kV.tooltipSpace) || Jl
          }
        }
      }),
      ul = new WeakMap,
      rl = zG.fromClass(class {
        constructor(VV) {
          this.view = VV, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let GV = VV.state.facet(El);
          this.position = GV.position, this.parent = GV.parent, this.classes = VV.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new Ul(VV, Sl, ((VV, GV) => this.createTooltip(VV, GV)), (VV => {
            this.resizeObserver && this.resizeObserver.unobserve(VV.dom), VV.dom.remove()
          })), this.above = this.manager.tooltips.map((VV => !!VV.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((VV => {
            Date.now() > this.lastTransaction - 50 && VV.length > 0 && VV[VV.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), VV.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let VV of this.manager.tooltipViews) this.intersectionObserver.observe(VV.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(VV) {
          VV.transactions.length && (this.lastTransaction = Date.now());
          let GV = this.manager.update(VV, this.above);
          GV && this.observeIntersection();
          let FV = GV || VV.geometryChanged,
            kV = VV.state.facet(El);
          if (kV.position != this.position && !this.madeAbsolute) {
            this.position = kV.position;
            for (let VV of this.manager.tooltipViews) VV.dom.style.position = this.position;
            FV = !0
          }
          if (kV.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = kV.parent, this.createContainer();
            for (let VV of this.manager.tooltipViews) this.container.appendChild(VV.dom);
            FV = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          FV && this.maybeMeasure()
        }
        createTooltip(VV, GV) {
          let FV = VV.create(this.view),
            kV = GV ? GV.dom : null;
          if (FV.dom.classList.add("cm-tooltip"), VV.arrow && !FV.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let VV = document.createElement("div");
            VV.className = "cm-tooltip-arrow", FV.dom.appendChild(VV)
          }
          return FV.dom.style.position = this.position, FV.dom.style.top = Cl, FV.dom.style.left = "0px", this.container.insertBefore(FV.dom, kV), FV.mount && FV.mount(this.view), this.resizeObserver && this.resizeObserver.observe(FV.dom), FV
        }
        destroy() {
          var VV, GV, FV;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let kV of this.manager.tooltipViews) kV.dom.remove(), null === (VV = kV.destroy) || void 0 === VV || VV.call(kV);
          this.parent && this.container.remove(), null === (GV = this.resizeObserver) || void 0 === GV || GV.disconnect(), null === (FV = this.intersectionObserver) || void 0 === FV || FV.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let VV = 1,
            GV = 1,
            FV = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: VV
            } = this.manager.tooltipViews[0];
            if (qV.safari) {
              let GV = VV.getBoundingClientRect();
              FV = Math.abs(GV.top + 1e4) > 1 || Math.abs(GV.left) > 1
            } else FV = !!VV.offsetParent && VV.offsetParent != this.container.ownerDocument.body
          }
          if (FV || "absolute" == this.position)
            if (this.parent) {
              let FV = this.parent.getBoundingClientRect();
              FV.width && FV.height && (VV = FV.width / this.parent.offsetWidth, GV = FV.height / this.parent.offsetHeight)
            } else({
              scaleX: VV,
              scaleY: GV
            } = this.view.viewState);
          let kV = this.view.scrollDOM.getBoundingClientRect(),
            iV = KF(this.view);
          return {
            visible: {
              left: kV.left + iV.left,
              top: kV.top + iV.top,
              right: kV.right - iV.right,
              bottom: kV.bottom - iV.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((VV, GV) => {
              let FV = this.manager.tooltipViews[GV];
              return FV.getCoords ? FV.getCoords(VV.pos) : this.view.coordsAtPos(VV.pos)
            })),
            size: this.manager.tooltipViews.map((VV => {
              let {
                dom: GV
              } = VV;
              return GV.getBoundingClientRect()
            })),
            space: this.view.state.facet(El).tooltipSpace(this.view),
            scaleX: VV,
            scaleY: GV,
            makeAbsolute: FV
          }
        }
        writeMeasure(VV) {
          var GV;
          if (VV.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let VV of this.manager.tooltipViews) VV.dom.style.position = "absolute"
          }
          let {
            visible: FV,
            space: kV,
            scaleX: iV,
            scaleY: lV
          } = VV, fV = [];
          for (let KV = 0; KV < this.manager.tooltips.length; KV++) {
            let yV = this.manager.tooltips[KV],
              IV = this.manager.tooltipViews[KV],
              {
                dom: dV
              } = IV,
              XV = VV.pos[KV],
              MV = VV.size[KV];
            if (!XV || !1 !== yV.clip && (XV.bottom <= Math.max(FV.top, kV.top) || XV.top >= Math.min(FV.bottom, kV.bottom) || XV.right < Math.max(FV.left, kV.left) - .1 || XV.left > Math.min(FV.right, kV.right) + .1)) {
              dV.style.top = Cl;
              continue
            }
            let LV = yV.arrow ? IV.dom.querySelector(".cm-tooltip-arrow") : null,
              jV = LV ? 7 : 0,
              RV = MV.right - MV.left,
              eV = null !== (GV = ul.get(IV)) && void 0 !== GV ? GV : MV.bottom - MV.top,
              gV = IV.offset || vl,
              YV = this.view.textDirection == IG.LTR,
              wV = MV.width > kV.right - kV.left ? YV ? kV.left : kV.right - MV.width : YV ? Math.max(kV.left, Math.min(XV.left - (LV ? 14 : 0) + gV.x, kV.right - RV)) : Math.min(Math.max(kV.left, XV.left - RV + (LV ? 14 : 0) - gV.x), kV.right - RV),
              oV = this.above[KV];
            !yV.strictSide && (oV ? XV.top - eV - jV - gV.y < kV.top : XV.bottom + eV + jV + gV.y > kV.bottom) && oV == kV.bottom - XV.bottom > XV.top - kV.top && (oV = this.above[KV] = !oV);
            let OV = (oV ? XV.top - kV.top : kV.bottom - XV.bottom) - jV;
            if (OV < eV && !1 !== IV.resize) {
              if (OV < this.view.defaultLineHeight) {
                dV.style.top = Cl;
                continue
              }
              ul.set(IV, eV), dV.style.height = (eV = OV) / lV + "px"
            } else dV.style.height && (dV.style.height = "");
            let tV = oV ? XV.top - eV - jV - gV.y : XV.bottom + jV + gV.y,
              qV = wV + RV;
            if (!0 !== IV.overlap)
              for (let VV of fV) VV.left < qV && VV.right > wV && VV.top < tV + eV && VV.bottom > tV && (tV = oV ? VV.top - eV - 2 - jV : VV.bottom + jV + 2);
            if ("absolute" == this.position ? (dV.style.top = (tV - VV.parent.top) / lV + "px", Zl(dV, (wV - VV.parent.left) / iV)) : (dV.style.top = tV / lV + "px", Zl(dV, wV / iV)), LV) {
              let VV = XV.left + (YV ? gV.x : -gV.x) - (wV + 14 - 7);
              LV.style.left = VV / iV + "px"
            }!0 !== IV.overlap && fV.push({
              left: wV,
              top: tV,
              right: qV,
              bottom: tV + eV
            }), dV.classList.toggle("cm-tooltip-above", oV), dV.classList.toggle("cm-tooltip-below", !oV), IV.positioned && IV.positioned(VV.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let VV of this.manager.tooltipViews) VV.dom.style.top = Cl
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function Zl(VV, GV) {
      let FV = parseInt(VV.style.left, 10);
      (isNaN(FV) || Math.abs(GV - FV) > 1) && (VV.style.left = GV + "px")
    }
    const Wl = ci.baseTheme({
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
      vl = {
        x: 0,
        y: 0
      },
      Sl = kV.p.define({
        enables: [rl, Wl]
      }),
      Pl = kV.p.define({
        combine: VV => VV.reduce(((VV, GV) => VV.concat(GV)), [])
      });
    class Hl {
      static create(VV) {
        return new Hl(VV)
      }
      constructor(VV) {
        this.view = VV, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new Ul(VV, Pl, ((VV, GV) => this.createHostedView(VV, GV)), (VV => VV.dom.remove()))
      }
      createHostedView(VV, GV) {
        let FV = VV.create(this.view);
        return FV.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(FV.dom, GV ? GV.dom.nextSibling : this.dom.firstChild), this.mounted && FV.mount && FV.mount(this.view), FV
      }
      mount(VV) {
        for (let GV of this.manager.tooltipViews) GV.mount && GV.mount(VV);
        this.mounted = !0
      }
      positioned(VV) {
        for (let GV of this.manager.tooltipViews) GV.positioned && GV.positioned(VV)
      }
      update(VV) {
        this.manager.update(VV)
      }
      destroy() {
        var VV;
        for (let GV of this.manager.tooltipViews) null === (VV = GV.destroy) || void 0 === VV || VV.call(GV)
      }
      passProp(VV) {
        let GV;
        for (let FV of this.manager.tooltipViews) {
          let kV = FV[VV];
          if (void 0 !== kV)
            if (void 0 === GV) GV = kV;
            else if (GV !== kV) return
        }
        return GV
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
    const nl = Sl.compute([Pl], (VV => {
      let GV = VV.facet(Pl);
      return 0 === GV.length ? null : {
        pos: Math.min(...GV.map((VV => VV.pos))),
        end: Math.max(...GV.map((VV => {
          var GV;
          return null !== (GV = VV.end) && void 0 !== GV ? GV : VV.pos
        }))),
        create: Hl.create,
        above: GV[0].above,
        arrow: GV.some((VV => VV.arrow))
      }
    }));
    class xl {
      constructor(VV, GV, FV, kV, iV) {
        this.view = VV, this.source = GV, this.field = FV, this.setHover = kV, this.hoverTime = iV, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: VV.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), VV.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), VV.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let VV = Date.now() - this.lastMove.time;
        VV < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - VV) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: VV,
          lastMove: GV
        } = this, FV = VV.docView.tile.nearest(GV.target);
        if (!FV) return;
        let kV, iV = 1;
        if (FV.isWidget()) kV = FV.posAtStart;
        else {
          if (kV = VV.posAtCoords(GV), null == kV) return;
          let FV = VV.coordsAtPos(kV);
          if (!FV || GV.y < FV.top || GV.y > FV.bottom || GV.x < FV.left - VV.defaultCharacterWidth || GV.x > FV.right + VV.defaultCharacterWidth) return;
          let lV = VV.bidiSpans(VV.state.doc.lineAt(kV)).find((VV => VV.from <= kV && VV.to >= kV)),
            fV = lV && lV.dir == IG.RTL ? -1 : 1;
          iV = GV.x < FV.left ? -fV : fV
        }
        let lV = this.source(VV, kV, iV);
        if (null === lV || void 0 === lV ? void 0 : lV.then) {
          let GV = this.pending = {
            pos: kV
          };
          lV.then((FV => {
            this.pending == GV && (this.pending = null, !FV || Array.isArray(FV) && !FV.length || VV.dispatch({
              effects: this.setHover.of(Array.isArray(FV) ? FV : [FV])
            }))
          }), (GV => nG(VV.state, GV, "hover tooltip")))
        } else !lV || Array.isArray(lV) && !lV.length || VV.dispatch({
          effects: this.setHover.of(Array.isArray(lV) ? lV : [lV])
        })
      }
      get tooltip() {
        let VV = this.view.plugin(rl),
          GV = VV ? VV.manager.tooltips.findIndex((VV => VV.create == Hl.create)) : -1;
        return GV > -1 ? VV.manager.tooltipViews[GV] : null
      }
      mousemove(VV) {
        var GV, FV;
        this.lastMove = {
          x: VV.clientX,
          y: VV.clientY,
          target: VV.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: kV,
          tooltip: iV
        } = this;
        if (kV.length && iV && ! function(VV, GV) {
            let FV, {
              left: kV,
              right: iV,
              top: lV,
              bottom: fV
            } = VV.getBoundingClientRect();
            if (FV = VV.querySelector(".cm-tooltip-arrow")) {
              let VV = FV.getBoundingClientRect();
              lV = Math.min(VV.top, lV), fV = Math.max(VV.bottom, fV)
            }
            return GV.clientX >= kV - sl && GV.clientX <= iV + sl && GV.clientY >= lV - sl && GV.clientY <= fV + sl
          }(iV.dom, VV) || this.pending) {
          let {
            pos: iV
          } = kV[0] || this.pending, lV = null !== (FV = null === (GV = kV[0]) || void 0 === GV ? void 0 : GV.end) && void 0 !== FV ? FV : iV;
          (iV == lV ? this.view.posAtCoords(this.lastMove) == iV : function(VV, GV, FV, kV, iV) {
            let lV = VV.scrollDOM.getBoundingClientRect(),
              fV = VV.documentTop + VV.documentPadding.top + VV.contentHeight;
            if (lV.left > kV || lV.right < kV || lV.top > iV || Math.min(lV.bottom, fV) < iV) return !1;
            let KV = VV.posAtCoords({
              x: kV,
              y: iV
            }, !1);
            return KV >= GV && KV <= FV
          }(this.view, iV, lV, VV.clientX, VV.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(VV) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: GV
        } = this;
        if (GV.length) {
          let {
            tooltip: GV
          } = this;
          GV && GV.dom.contains(VV.relatedTarget) ? this.watchTooltipLeave(GV.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(VV) {
        let GV = FV => {
          VV.removeEventListener("mouseleave", GV), this.active.length && !this.view.dom.contains(FV.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        VV.addEventListener("mouseleave", GV)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const sl = 4;

    function Nl(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        FV = kV.C.define(),
        iV = kV.F.define({
          create: () => [],
          update(VV, iV) {
            if (VV.length && (GV.hideOnChange && (iV.docChanged || iV.selection) ? VV = [] : GV.hideOn && (VV = VV.filter((VV => !GV.hideOn(iV, VV)))), iV.docChanged)) {
              let GV = [];
              for (let FV of VV) {
                let VV = iV.changes.mapPos(FV.pos, -1, kV.q.TrackDel);
                if (null != VV) {
                  let kV = Object.assign(Object.create(null), FV);
                  kV.pos = VV, null != kV.end && (kV.end = iV.changes.mapPos(kV.end)), GV.push(kV)
                }
              }
              VV = GV
            }
            for (let GV of iV.effects) GV.is(FV) && (VV = GV.value), GV.is(bl) && (VV = []);
            return VV
          },
          provide: VV => Pl.from(VV)
        });
      return {
        active: iV,
        extension: [iV, zG.define((kV => new xl(kV, VV, iV, FV, GV.hoverTime || 300))), nl]
      }
    }

    function zl(VV, GV) {
      let FV = VV.plugin(rl);
      if (!FV) return null;
      let kV = FV.manager.tooltips.indexOf(GV);
      return kV < 0 ? null : FV.manager.tooltipViews[kV]
    }
    const bl = kV.C.define();
    const hl = kV.p.define({
      combine(VV) {
        let GV, FV;
        for (let kV of VV) GV = GV || kV.topContainer, FV = FV || kV.bottomContainer;
        return {
          topContainer: GV,
          bottomContainer: FV
        }
      }
    });

    function Ql(VV, GV) {
      let FV = VV.plugin(Vf),
        kV = FV ? FV.specs.indexOf(GV) : -1;
      return kV > -1 ? FV.panels[kV] : null
    }
    const Vf = zG.fromClass(class {
      constructor(VV) {
        this.input = VV.state.facet(kf), this.specs = this.input.filter((VV => VV)), this.panels = this.specs.map((GV => GV(VV)));
        let GV = VV.state.facet(hl);
        this.top = new Gf(VV, !0, GV.topContainer), this.bottom = new Gf(VV, !1, GV.bottomContainer), this.top.sync(this.panels.filter((VV => VV.top))), this.bottom.sync(this.panels.filter((VV => !VV.top)));
        for (let FV of this.panels) FV.dom.classList.add("cm-panel"), FV.mount && FV.mount()
      }
      update(VV) {
        let GV = VV.state.facet(hl);
        this.top.container != GV.topContainer && (this.top.sync([]), this.top = new Gf(VV.view, !0, GV.topContainer)), this.bottom.container != GV.bottomContainer && (this.bottom.sync([]), this.bottom = new Gf(VV.view, !1, GV.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let FV = VV.state.facet(kf);
        if (FV != this.input) {
          let GV = FV.filter((VV => VV)),
            kV = [],
            iV = [],
            lV = [],
            fV = [];
          for (let FV of GV) {
            let GV, KV = this.specs.indexOf(FV);
            KV < 0 ? (GV = FV(VV.view), fV.push(GV)) : (GV = this.panels[KV], GV.update && GV.update(VV)), kV.push(GV), (GV.top ? iV : lV).push(GV)
          }
          this.specs = GV, this.panels = kV, this.top.sync(iV), this.bottom.sync(lV);
          for (let VV of fV) VV.dom.classList.add("cm-panel"), VV.mount && VV.mount()
        } else
          for (let kV of this.panels) kV.update && kV.update(VV)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: VV => ci.scrollMargins.of((GV => {
        let FV = GV.plugin(VV);
        return FV && {
          top: FV.top.scrollMargin(),
          bottom: FV.bottom.scrollMargin()
        }
      }))
    });
    class Gf {
      constructor(VV, GV, FV) {
        this.view = VV, this.top = GV, this.container = FV, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(VV) {
        for (let GV of this.panels) GV.destroy && VV.indexOf(GV) < 0 && GV.destroy();
        this.panels = VV, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let VV = this.container || this.view.dom;
          VV.insertBefore(this.dom, this.top ? VV.firstChild : null)
        }
        let VV = this.dom.firstChild;
        for (let GV of this.panels)
          if (GV.dom.parentNode == this.dom) {
            for (; VV != GV.dom;) VV = Ff(VV);
            VV = VV.nextSibling
          } else this.dom.insertBefore(GV.dom, VV);
        for (; VV;) VV = Ff(VV)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let VV of this.classes.split(" ")) VV && this.container.classList.remove(VV);
          for (let VV of (this.classes = this.view.themeClasses).split(" ")) VV && this.container.classList.add(VV)
        }
      }
    }

    function Ff(VV) {
      let GV = VV.nextSibling;
      return VV.remove(), GV
    }
    const kf = kV.p.define({
      enables: Vf
    });

    function lf(VV, GV) {
      let FV, iV = new Promise((VV => FV = VV)),
        lV = VV => function(VV, GV, FV) {
          let kV = GV.content ? GV.content(VV, (() => fV(null))) : null;
          if (!kV) {
            if (kV = (0, XV.e)("form"), GV.input) {
              let VV = (0, XV.e)("input", GV.input);
              /^(text|password|number|email|tel|url)$/.test(VV.type) && VV.classList.add("cm-textfield"), VV.name || (VV.name = "input"), kV.appendChild((0, XV.e)("label", (GV.label || "") + ": ", VV))
            } else kV.appendChild(document.createTextNode(GV.label || ""));
            kV.appendChild(document.createTextNode(" ")), kV.appendChild((0, XV.e)("button", {
              class: "cm-button",
              type: "submit"
            }, GV.submitLabel || "OK"))
          }
          let iV = "FORM" == kV.nodeName ? [kV] : kV.querySelectorAll("form");
          for (let KV = 0; KV < iV.length; KV++) {
            let VV = iV[KV];
            VV.addEventListener("keydown", (GV => {
              27 == GV.keyCode ? (GV.preventDefault(), fV(null)) : 13 == GV.keyCode && (GV.preventDefault(), fV(VV))
            })), VV.addEventListener("submit", (GV => {
              GV.preventDefault(), fV(VV)
            }))
          }
          let lV = (0, XV.e)("div", kV, (0, XV.e)("button", {
            onclick: () => fV(null),
            "aria-label": VV.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          GV.class && (lV.className = GV.class);

          function fV(GV) {
            lV.contains(lV.ownerDocument.activeElement) && VV.focus(), FV(GV)
          }
          return lV.classList.add("cm-dialog"), {
            dom: lV,
            top: GV.top,
            mount: () => {
              if (GV.focus) {
                let VV;
                VV = "string" == typeof GV.focus ? kV.querySelector(GV.focus) : kV.querySelector("input") || kV.querySelector("button"), VV && "select" in VV ? VV.select() : VV && "focus" in VV && VV.focus()
              }
            }
          }
        }(VV, GV, FV);
      VV.state.field(ff, !1) ? VV.dispatch({
        effects: Kf.of(lV)
      }) : VV.dispatch({
        effects: kV.C.appendConfig.of(ff.init((() => [lV])))
      });
      let fV = yf.of(lV);
      return {
        close: fV,
        result: iV.then((GV => ((VV.win.queueMicrotask || (GV => VV.win.setTimeout(GV, 10)))((() => {
          VV.state.field(ff).indexOf(lV) > -1 && VV.dispatch({
            effects: fV
          })
        })), GV)))
      }
    }
    const ff = kV.F.define({
        create: () => [],
        update(VV, GV) {
          for (let FV of GV.effects) FV.is(Kf) ? VV = [FV.value].concat(VV) : FV.is(yf) && (VV = VV.filter((VV => VV != FV.value)));
          return VV
        },
        provide: VV => kf.computeN([VV], (GV => GV.field(VV)))
      }),
      Kf = kV.C.define(),
      yf = kV.C.define();
    class If extends kV.B {
      compare(VV) {
        return this == VV || this.constructor == VV.constructor && this.eq(VV)
      }
      eq(VV) {
        return !1
      }
      destroy(VV) {}
    }
    If.prototype.elementClass = "", If.prototype.toDOM = void 0, If.prototype.mapMode = kV.q.TrackBefore, If.prototype.startSide = If.prototype.endSide = -1, If.prototype.point = !0;
    const df = kV.p.define(),
      Xf = kV.p.define(),
      Mf = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => kV.z.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      Lf = kV.p.define();

    function jf(VV) {
      return [ef(), Lf.of({
        ...Mf,
        ...VV
      })]
    }
    const Rf = kV.p.define({
      combine: VV => VV.some((VV => VV))
    });

    function ef(VV) {
      let GV = [gf];
      return VV && !1 === VV.fixed && GV.push(Rf.of(!0)), GV
    }
    const gf = zG.fromClass(class {
      constructor(VV) {
        this.view = VV, this.domAfter = null, this.prevViewport = VV.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = VV.state.facet(Lf).map((GV => new Of(VV, GV))), this.fixed = !VV.state.facet(Rf);
        for (let GV of this.gutters) "after" == GV.config.side ? this.getDOMAfter().appendChild(GV.dom) : this.dom.appendChild(GV.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), VV.scrollDOM.insertBefore(this.dom, VV.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(VV) {
        if (this.updateGutters(VV)) {
          let GV = this.prevViewport,
            FV = VV.view.viewport,
            kV = Math.min(GV.to, FV.to) - Math.max(GV.from, FV.from);
          this.syncGutters(kV < .8 * (FV.to - FV.from))
        }
        if (VV.geometryChanged) {
          let VV = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = VV, this.domAfter && (this.domAfter.style.minHeight = VV)
        }
        this.view.state.facet(Rf) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = VV.view.viewport
      }
      syncGutters(VV) {
        let GV = this.dom.nextSibling;
        VV && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let FV = kV.z.iter(this.view.state.facet(df), this.view.viewport.from),
          iV = [],
          lV = this.gutters.map((VV => new of(VV, this.view.viewport, -this.view.documentPadding.top)));
        for (let kV of this.view.viewportLineBlocks)
          if (iV.length && (iV = []), Array.isArray(kV.type)) {
            let VV = !0;
            for (let GV of kV.type)
              if (GV.type == mV.Text && VV) {
                wf(FV, iV, GV.from);
                for (let VV of lV) VV.line(this.view, GV, iV);
                VV = !1
              } else if (GV.widget)
              for (let VV of lV) VV.widget(this.view, GV)
          } else if (kV.type == mV.Text) {
          wf(FV, iV, kV.from);
          for (let VV of lV) VV.line(this.view, kV, iV)
        } else if (kV.widget)
          for (let VV of lV) VV.widget(this.view, kV);
        for (let kV of lV) kV.finish();
        VV && (this.view.scrollDOM.insertBefore(this.dom, GV), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(VV) {
        let GV = VV.startState.facet(Lf),
          FV = VV.state.facet(Lf),
          iV = VV.docChanged || VV.heightChanged || VV.viewportChanged || !kV.z.eq(VV.startState.facet(df), VV.state.facet(df), VV.view.viewport.from, VV.view.viewport.to);
        if (GV == FV)
          for (let kV of this.gutters) kV.update(VV) && (iV = !0);
        else {
          iV = !0;
          let kV = [];
          for (let iV of FV) {
            let FV = GV.indexOf(iV);
            FV < 0 ? kV.push(new Of(this.view, iV)) : (this.gutters[FV].update(VV), kV.push(this.gutters[FV]))
          }
          for (let VV of this.gutters) VV.dom.remove(), kV.indexOf(VV) < 0 && VV.destroy();
          for (let VV of kV) "after" == VV.config.side ? this.getDOMAfter().appendChild(VV.dom) : this.dom.appendChild(VV.dom);
          this.gutters = kV
        }
        return iV
      }
      destroy() {
        for (let VV of this.gutters) VV.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: VV => ci.scrollMargins.of((GV => {
        let FV = GV.plugin(VV);
        if (!FV || 0 == FV.gutters.length || !FV.fixed) return null;
        let kV = FV.dom.offsetWidth * GV.scaleX,
          iV = FV.domAfter ? FV.domAfter.offsetWidth * GV.scaleX : 0;
        return GV.textDirection == IG.LTR ? {
          left: kV,
          right: iV
        } : {
          right: kV,
          left: iV
        }
      }))
    });

    function Yf(VV) {
      return Array.isArray(VV) ? VV : [VV]
    }

    function wf(VV, GV, FV) {
      for (; VV.value && VV.from <= FV;) VV.from == FV && GV.push(VV.value), VV.next()
    }
    class of {
      constructor(VV, GV, FV) {
        this.gutter = VV, this.height = FV, this.i = 0, this.cursor = kV.z.iter(VV.markers, GV.from)
      }
      addElement(VV, GV, FV) {
        let {
          gutter: kV
        } = this, iV = (GV.top - this.height) / VV.scaleY, lV = GV.height / VV.scaleY;
        if (this.i == kV.elements.length) {
          let GV = new tf(VV, lV, iV, FV);
          kV.elements.push(GV), kV.dom.appendChild(GV.dom)
        } else kV.elements[this.i].update(VV, lV, iV, FV);
        this.height = GV.bottom, this.i++
      }
      line(VV, GV, FV) {
        let kV = [];
        wf(this.cursor, kV, GV.from), FV.length && (kV = kV.concat(FV));
        let iV = this.gutter.config.lineMarker(VV, GV, kV);
        iV && kV.unshift(iV);
        let lV = this.gutter;
        (0 != kV.length || lV.config.renderEmptyElements) && this.addElement(VV, GV, kV)
      }
      widget(VV, GV) {
        let FV = this.gutter.config.widgetMarker(VV, GV.widget, GV),
          kV = FV ? [FV] : null;
        for (let iV of VV.state.facet(Xf)) {
          let FV = iV(VV, GV.widget, GV);
          FV && (kV || (kV = [])).push(FV)
        }
        kV && this.addElement(VV, GV, kV)
      }
      finish() {
        let VV = this.gutter;
        for (; VV.elements.length > this.i;) {
          let GV = VV.elements.pop();
          VV.dom.removeChild(GV.dom), GV.destroy()
        }
      }
    }
    class Of {
      constructor(VV, GV) {
        this.view = VV, this.config = GV, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let FV in GV.domEventHandlers) this.dom.addEventListener(FV, (kV => {
          let iV, lV = kV.target;
          if (lV != this.dom && this.dom.contains(lV)) {
            for (; lV.parentNode != this.dom;) lV = lV.parentNode;
            let VV = lV.getBoundingClientRect();
            iV = (VV.top + VV.bottom) / 2
          } else iV = kV.clientY;
          let fV = VV.lineBlockAtHeight(iV - VV.documentTop);
          GV.domEventHandlers[FV](VV, fV, kV) && kV.preventDefault()
        }));
        this.markers = Yf(GV.markers(VV)), GV.initialSpacer && (this.spacer = new tf(VV, 0, 0, [GV.initialSpacer(VV)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(VV) {
        let GV = this.markers;
        if (this.markers = Yf(this.config.markers(VV.view)), this.spacer && this.config.updateSpacer) {
          let GV = this.config.updateSpacer(this.spacer.markers[0], VV);
          GV != this.spacer.markers[0] && this.spacer.update(VV.view, 0, 0, [GV])
        }
        let FV = VV.view.viewport;
        return !kV.z.eq(this.markers, GV, FV.from, FV.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(VV)
      }
      destroy() {
        for (let VV of this.elements) VV.destroy()
      }
    }
    class tf {
      constructor(VV, GV, FV, kV) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(VV, GV, FV, kV)
      }
      update(VV, GV, FV, kV) {
        this.height != GV && (this.height = GV, this.dom.style.height = GV + "px"), this.above != FV && (this.dom.style.marginTop = (this.above = FV) ? FV + "px" : ""),
          function(VV, GV) {
            if (VV.length != GV.length) return !1;
            for (let FV = 0; FV < VV.length; FV++)
              if (!VV[FV].compare(GV[FV])) return !1;
            return !0
          }(this.markers, kV) || this.setMarkers(VV, kV)
      }
      setMarkers(VV, GV) {
        let FV = "cm-gutterElement",
          kV = this.dom.firstChild;
        for (let iV = 0, lV = 0;;) {
          let fV = lV,
            KV = iV < GV.length ? GV[iV++] : null,
            yV = !1;
          if (KV) {
            let VV = KV.elementClass;
            VV && (FV += " " + VV);
            for (let GV = lV; GV < this.markers.length; GV++)
              if (this.markers[GV].compare(KV)) {
                fV = GV, yV = !0;
                break
              }
          } else fV = this.markers.length;
          for (; lV < fV;) {
            let VV = this.markers[lV++];
            if (VV.toDOM) {
              VV.destroy(kV);
              let GV = kV.nextSibling;
              kV.remove(), kV = GV
            }
          }
          if (!KV) break;
          KV.toDOM && (yV ? kV = kV.nextSibling : this.dom.insertBefore(KV.toDOM(VV), kV)), yV && lV++
        }
        this.dom.className = FV, this.markers = GV
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const qf = kV.p.define(),
      Af = kV.p.define(),
      Tf = kV.p.define({
        combine: VV => (0, kV.U)(VV, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(VV, GV) {
            let FV = Object.assign({}, VV);
            for (let kV in GV) {
              let VV = FV[kV],
                iV = GV[kV];
              FV[kV] = VV ? (GV, FV, kV) => VV(GV, FV, kV) || iV(GV, FV, kV) : iV
            }
            return FV
          }
        })
      });
    class pf extends If {
      constructor(VV) {
        super(), this.number = VV
      }
      eq(VV) {
        return this.number == VV.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function af(VV, GV) {
      return VV.state.facet(Tf).formatNumber(GV, VV.state)
    }
    const Bf = Lf.compute([Tf], (VV => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: VV => VV.state.facet(qf),
      lineMarker: (VV, GV, FV) => FV.some((VV => VV.toDOM)) ? null : new pf(af(VV, VV.state.doc.lineAt(GV.from).number)),
      widgetMarker: (VV, GV, FV) => {
        for (let kV of VV.state.facet(Af)) {
          let iV = kV(VV, GV, FV);
          if (iV) return iV
        }
        return null
      },
      lineMarkerChange: VV => VV.startState.facet(Tf) != VV.state.facet(Tf),
      initialSpacer: VV => new pf(af(VV, Df(VV.state.doc.lines))),
      updateSpacer(VV, GV) {
        let FV = af(GV.view, Df(GV.view.state.doc.lines));
        return FV == VV.number ? VV : new pf(FV)
      },
      domEventHandlers: VV.facet(Tf).domEventHandlers,
      side: "before"
    })));

    function mf() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Tf.of(VV), ef(), Bf]
    }

    function Df(VV) {
      let GV = 9;
      for (; GV < VV;) GV = 10 * GV + 9;
      return GV
    }
    const Cf = new class extends If {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      Uf = df.compute(["selection"], (VV => {
        let GV = [],
          FV = -1;
        for (let kV of VV.selection.ranges) {
          let iV = VV.doc.lineAt(kV.head).from;
          iV > FV && (FV = iV, GV.push(Cf.range(iV)))
        }
        return kV.z.of(GV)
      }));

    function Jf() {
      return Uf
    }
  },
  54484: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV,
      g: () => LV,
      k: () => fV,
      n: () => dV,
      p: () => IV,
      q: () => CV,
      r: () => JV,
      t: () => UV,
      x: () => jV
    });
    const kV = 1024;
    let iV = 0;
    class lV {
      constructor(VV, GV) {
        this.from = VV, this.to = GV
      }
    }
    class fV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = iV++, this.perNode = !!VV.perNode, this.deserialize = VV.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = VV.combine || null
      }
      add(VV) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof VV && (VV = IV.match(VV)), GV => {
          let FV = VV(GV);
          return void 0 === FV ? null : [this, FV]
        }
      }
    }
    fV.closedBy = new fV({
      deserialize: VV => VV.split(" ")
    }), fV.openedBy = new fV({
      deserialize: VV => VV.split(" ")
    }), fV.group = new fV({
      deserialize: VV => VV.split(" ")
    }), fV.isolate = new fV({
      deserialize: VV => {
        if (VV && "rtl" != VV && "ltr" != VV && "auto" != VV) throw new RangeError("Invalid value for isolate: " + VV);
        return VV || "auto"
      }
    }), fV.contextHash = new fV({
      perNode: !0
    }), fV.lookAhead = new fV({
      perNode: !0
    }), fV.mounted = new fV({
      perNode: !0
    });
    class KV {
      constructor(VV, GV, FV) {
        let kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = VV, this.overlay = GV, this.parser = FV, this.bracketed = kV
      }
      static get(VV) {
        return VV && VV.props && VV.props[fV.mounted.id]
      }
    }
    const yV = Object.create(null);
    class IV {
      constructor(VV, GV, FV) {
        let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = VV, this.props = GV, this.id = FV, this.flags = kV
      }
      static define(VV) {
        let GV = VV.props && VV.props.length ? Object.create(null) : yV,
          FV = (VV.top ? 1 : 0) | (VV.skipped ? 2 : 0) | (VV.error ? 4 : 0) | (null == VV.name ? 8 : 0),
          kV = new IV(VV.name || "", GV, VV.id, FV);
        if (VV.props)
          for (let iV of VV.props)
            if (Array.isArray(iV) || (iV = iV(kV)), iV) {
              if (iV[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              GV[iV[0].id] = iV[1]
            } return kV
      }
      prop(VV) {
        return this.props[VV.id]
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
      is(VV) {
        if ("string" == typeof VV) {
          if (this.name == VV) return !0;
          let GV = this.prop(fV.group);
          return !!GV && GV.indexOf(VV) > -1
        }
        return this.id == VV
      }
      static match(VV) {
        let GV = Object.create(null);
        for (let FV in VV)
          for (let kV of FV.split(" ")) GV[kV] = VV[FV];
        return VV => {
          for (let FV = VV.prop(fV.group), kV = -1; kV < (FV ? FV.length : 0); kV++) {
            let iV = GV[kV < 0 ? VV.name : FV[kV]];
            if (iV) return iV
          }
        }
      }
    }
    IV.none = new IV("", Object.create(null), 0, 8);
    class dV {
      constructor(VV) {
        this.types = VV;
        for (let GV = 0; GV < VV.length; GV++)
          if (VV[GV].id != GV) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let VV = [];
        for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
        for (let iV of this.types) {
          let GV = null;
          for (let VV of FV) {
            let FV = VV(iV);
            if (FV) {
              GV || (GV = Object.assign({}, iV.props));
              let VV = FV[1],
                kV = FV[0];
              kV.combine && kV.id in GV && (VV = kV.combine(GV[kV.id], VV)), GV[kV.id] = VV
            }
          }
          VV.push(GV ? new IV(iV.name, GV, iV.id, iV.flags) : iV)
        }
        return new dV(VV)
      }
    }
    const XV = new WeakMap,
      MV = new WeakMap;
    var LV;
    ! function(VV) {
      VV[VV.ExcludeBuffers = 1] = "ExcludeBuffers", VV[VV.IncludeAnonymous = 2] = "IncludeAnonymous", VV[VV.IgnoreMounts = 4] = "IgnoreMounts", VV[VV.IgnoreOverlays = 8] = "IgnoreOverlays", VV[VV.EnterBracketed = 16] = "EnterBracketed"
    }(LV || (LV = {}));
    class jV {
      constructor(VV, GV, FV, kV, iV) {
        if (this.type = VV, this.children = GV, this.positions = FV, this.length = kV, this.props = null, iV && iV.length) {
          this.props = Object.create(null);
          for (let [VV, GV] of iV) this.props["number" == typeof VV ? VV : VV.id] = GV
        }
      }
      toString() {
        let VV = KV.get(this);
        if (VV && !VV.overlay) return VV.tree.toString();
        let GV = "";
        for (let FV of this.children) {
          let VV = FV.toString();
          VV && (GV && (GV += ","), GV += VV)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (GV.length ? "(" + GV + ")" : "") : GV
      }
      cursor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new pV(this.topNode, VV)
      }
      cursorAt(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FV = XV.get(this) || this.topNode,
          kV = new pV(FV);
        return kV.moveTo(VV, GV), XV.set(this, kV._tree), kV
      }
      get topNode() {
        return new oV(this, 0, 0, null)
      }
      resolve(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FV = YV(XV.get(this) || this.topNode, VV, GV, !1);
        return XV.set(this, FV), FV
      }
      resolveInner(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FV = YV(MV.get(this) || this.topNode, VV, GV, !0);
        return MV.set(this, FV), FV
      }
      resolveStack(VV) {
        return function(VV, GV, FV) {
          let kV = VV.resolveInner(GV, FV),
            iV = null;
          for (let lV = kV instanceof oV ? kV : kV.context.parent; lV; lV = lV.parent)
            if (lV.index < 0) {
              let VV = lV.parent;
              (iV || (iV = [kV])).push(VV.resolve(GV, FV)), lV = VV
            } else {
              let VV = KV.get(lV.tree);
              if (VV && VV.overlay && VV.overlay[0].from <= GV && VV.overlay[VV.overlay.length - 1].to >= GV) {
                let fV = new oV(VV.tree, VV.overlay[0].from + lV.from, -1, lV);
                (iV || (iV = [kV])).push(YV(fV, GV, FV, !1))
              }
            } return iV ? TV(iV) : kV
        }(this, VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(VV) {
        let {
          enter: GV,
          leave: FV,
          from: kV = 0,
          to: iV = this.length
        } = VV, lV = VV.mode || 0, fV = (lV & LV.IncludeAnonymous) > 0;
        for (let KV = this.cursor(lV | LV.IncludeAnonymous);;) {
          let VV = !1;
          if (KV.from <= iV && KV.to >= kV && (!fV && KV.type.isAnonymous || !1 !== GV(KV))) {
            if (KV.firstChild()) continue;
            VV = !0
          }
          for (; VV && FV && (fV || !KV.type.isAnonymous) && FV(KV), !KV.nextSibling();) {
            if (!KV.parent()) return;
            VV = !0
          }
        }
      }
      prop(VV) {
        return VV.perNode ? this.props ? this.props[VV.id] : void 0 : this.type.prop(VV)
      }
      get propValues() {
        let VV = [];
        if (this.props)
          for (let GV in this.props) VV.push([+GV, this.props[GV]]);
        return VV
      }
      balance() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : DV(IV.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((VV, GV, FV) => new jV(this.type, VV, GV, FV, this.propValues)), VV.makeTree || ((VV, GV, FV) => new jV(IV.none, VV, GV, FV)))
      }
      static build(VV) {
        return function(VV) {
          var GV;
          let {
            buffer: FV,
            nodeSet: iV,
            maxBufferLength: lV = kV,
            reused: KV = [],
            minRepeatType: yV = iV.types.length
          } = VV, IV = Array.isArray(FV) ? new RV(FV, FV.length) : FV, dV = iV.types, XV = 0, MV = 0;

          function LV(VV, GV, FV, kV, fV, jV) {
            let {
              id: RV,
              start: qV,
              end: AV,
              size: TV
            } = IV, cV = MV, pV = XV;
            if (TV < 0) {
              if (IV.next(), -1 == TV) {
                let GV = KV[RV];
                return FV.push(GV), void kV.push(qV - VV)
              }
              if (-3 == TV) return void(XV = RV);
              if (-4 == TV) return void(MV = RV);
              throw new RangeError(`Unrecognized record size: ${TV}`)
            }
            let aV, BV, mV = dV[RV],
              CV = qV - VV;
            if (AV - qV <= lV && (BV = OV(IV.pos - GV, fV))) {
              let GV = new Uint16Array(BV.size - BV.skip),
                FV = IV.pos - BV.size,
                kV = GV.length;
              for (; IV.pos > FV;) kV = tV(BV.start, GV, kV);
              aV = new eV(GV, AV - BV.start, iV), CV = BV.start - VV
            } else {
              let VV = IV.pos - TV;
              IV.next();
              let GV = [],
                FV = [],
                kV = RV >= yV ? RV : -1,
                iV = 0,
                fV = AV;
              for (; IV.pos > VV;) kV >= 0 && IV.id == kV && IV.size >= 0 ? (IV.end <= fV - lV && (wV(GV, FV, qV, iV, IV.end, fV, kV, cV, pV), iV = GV.length, fV = IV.end), IV.next()) : jV > 2500 ? gV(qV, VV, GV, FV) : LV(qV, VV, GV, FV, kV, jV + 1);
              if (kV >= 0 && iV > 0 && iV < GV.length && wV(GV, FV, qV, iV, qV, fV, kV, cV, pV), GV.reverse(), FV.reverse(), kV > -1 && iV > 0) {
                let VV = YV(mV, pV);
                aV = DV(mV, GV, FV, 0, GV.length, 0, AV - qV, VV, VV)
              } else aV = oV(mV, GV, FV, AV - qV, cV - AV, pV)
            }
            FV.push(aV), kV.push(CV)
          }

          function gV(VV, GV, FV, kV) {
            let fV = [],
              KV = 0,
              yV = -1;
            for (; IV.pos > GV;) {
              let {
                id: VV,
                start: GV,
                end: FV,
                size: kV
              } = IV;
              if (kV > 4) IV.next();
              else {
                if (yV > -1 && GV < yV) break;
                yV < 0 && (yV = FV - lV), fV.push(VV, GV, FV), KV++, IV.next()
              }
            }
            if (KV) {
              let GV = new Uint16Array(4 * KV),
                lV = fV[fV.length - 2];
              for (let VV = fV.length - 3, FV = 0; VV >= 0; VV -= 3) GV[FV++] = fV[VV], GV[FV++] = fV[VV + 1] - lV, GV[FV++] = fV[VV + 2] - lV, GV[FV++] = FV;
              FV.push(new eV(GV, fV[2] - lV, iV)), kV.push(lV - VV)
            }
          }

          function YV(VV, GV) {
            return (FV, kV, iV) => {
              let lV, KV, yV = 0,
                IV = FV.length - 1;
              if (IV >= 0 && (lV = FV[IV]) instanceof jV) {
                if (!IV && lV.type == VV && lV.length == iV) return lV;
                (KV = lV.prop(fV.lookAhead)) && (yV = kV[IV] + lV.length + KV)
              }
              return oV(VV, FV, kV, iV, yV, GV)
            }
          }

          function wV(VV, GV, FV, kV, lV, fV, KV, yV, IV) {
            let dV = [],
              XV = [];
            for (; VV.length > kV;) dV.push(VV.pop()), XV.push(GV.pop() + FV - lV);
            VV.push(oV(iV.types[KV], dV, XV, fV - lV, yV - fV, IV)), GV.push(lV - FV)
          }

          function oV(VV, GV, FV, kV, iV, lV, KV) {
            if (lV) {
              let VV = [fV.contextHash, lV];
              KV = KV ? [VV].concat(KV) : [VV]
            }
            if (iV > 25) {
              let VV = [fV.lookAhead, iV];
              KV = KV ? [VV].concat(KV) : [VV]
            }
            return new jV(VV, GV, FV, kV, KV)
          }

          function OV(VV, GV) {
            let FV = IV.fork(),
              kV = 0,
              iV = 0,
              fV = 0,
              KV = FV.end - lV,
              dV = {
                size: 0,
                start: 0,
                skip: 0
              };
            VV: for (let lV = FV.pos - VV; FV.pos > lV;) {
              let VV = FV.size;
              if (FV.id == GV && VV >= 0) {
                dV.size = kV, dV.start = iV, dV.skip = fV, fV += 4, kV += 4, FV.next();
                continue
              }
              let IV = FV.pos - VV;
              if (VV < 0 || IV < lV || FV.start < KV) break;
              let XV = FV.id >= yV ? 4 : 0,
                MV = FV.start;
              for (FV.next(); FV.pos > IV;) {
                if (FV.size < 0) {
                  if (-3 != FV.size && -4 != FV.size) break VV;
                  XV += 4
                } else FV.id >= yV && (XV += 4);
                FV.next()
              }
              iV = MV, kV += VV, fV += XV
            }
            return (GV < 0 || kV == VV) && (dV.size = kV, dV.start = iV, dV.skip = fV), dV.size > 4 ? dV : void 0
          }

          function tV(VV, GV, FV) {
            let {
              id: kV,
              start: iV,
              end: lV,
              size: fV
            } = IV;
            if (IV.next(), fV >= 0 && kV < yV) {
              let KV = FV;
              if (fV > 4) {
                let kV = IV.pos - (fV - 4);
                for (; IV.pos > kV;) FV = tV(VV, GV, FV)
              }
              GV[--FV] = KV, GV[--FV] = lV - VV, GV[--FV] = iV - VV, GV[--FV] = kV
            } else - 3 == fV ? XV = kV : -4 == fV && (MV = kV);
            return FV
          }
          let qV = [],
            AV = [];
          for (; IV.pos > 0;) LV(VV.start || 0, VV.bufferStart || 0, qV, AV, -1, 0);
          let TV = null !== (GV = VV.length) && void 0 !== GV ? GV : qV.length ? AV[0] + qV[0].length : 0;
          return new jV(dV[VV.topID], qV.reverse(), AV.reverse(), TV)
        }(VV)
      }
    }
    jV.empty = new jV(IV.none, [], [], 0);
    class RV {
      constructor(VV, GV) {
        this.buffer = VV, this.index = GV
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
        return new RV(this.buffer, this.index)
      }
    }
    class eV {
      constructor(VV, GV, FV) {
        this.buffer = VV, this.length = GV, this.set = FV
      }
      get type() {
        return IV.none
      }
      toString() {
        let VV = [];
        for (let GV = 0; GV < this.buffer.length;) VV.push(this.childString(GV)), GV = this.buffer[GV + 3];
        return VV.join(",")
      }
      childString(VV) {
        let GV = this.buffer[VV],
          FV = this.buffer[VV + 3],
          kV = this.set.types[GV],
          iV = kV.name;
        if (/\W/.test(iV) && !kV.isError && (iV = JSON.stringify(iV)), FV == (VV += 4)) return iV;
        let lV = [];
        for (; VV < FV;) lV.push(this.childString(VV)), VV = this.buffer[VV + 3];
        return iV + "(" + lV.join(",") + ")"
      }
      findChild(VV, GV, FV, kV, iV) {
        let {
          buffer: lV
        } = this, fV = -1;
        for (let KV = VV; KV != GV && !(gV(iV, kV, lV[KV + 1], lV[KV + 2]) && (fV = KV, FV > 0)); KV = lV[KV + 3]);
        return fV
      }
      slice(VV, GV, FV) {
        let kV = this.buffer,
          iV = new Uint16Array(GV - VV),
          lV = 0;
        for (let fV = VV, KV = 0; fV < GV;) {
          iV[KV++] = kV[fV++], iV[KV++] = kV[fV++] - FV;
          let GV = iV[KV++] = kV[fV++] - FV;
          iV[KV++] = kV[fV++] - VV, lV = Math.max(lV, GV)
        }
        return new eV(iV, lV, this.set)
      }
    }

    function gV(VV, GV, FV, kV) {
      switch (VV) {
        case -2:
          return FV < GV;
        case -1:
          return kV >= GV && FV < GV;
        case 0:
          return FV < GV && kV > GV;
        case 1:
          return FV <= GV && kV > GV;
        case 2:
          return kV > GV;
        case 4:
          return !0
      }
    }

    function YV(VV, GV, FV, kV) {
      for (var iV; VV.from == VV.to || (FV < 1 ? VV.from >= GV : VV.from > GV) || (FV > -1 ? VV.to <= GV : VV.to < GV);) {
        let GV = !kV && VV instanceof oV && VV.index < 0 ? null : VV.parent;
        if (!GV) return VV;
        VV = GV
      }
      let lV = kV ? 0 : LV.IgnoreOverlays;
      if (kV)
        for (let fV = VV, KV = fV.parent; KV; fV = KV, KV = fV.parent) fV instanceof oV && fV.index < 0 && (null === (iV = KV.enter(GV, FV, lV)) || void 0 === iV ? void 0 : iV.from) != fV.from && (VV = KV);
      for (;;) {
        let kV = VV.enter(GV, FV, lV);
        if (!kV) return VV;
        VV = kV
      }
    }
    class wV {
      cursor() {
        return new pV(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(VV) {
        let GV = OV(this, VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return GV.length ? GV[0] : null
      }
      getChildren(VV) {
        return OV(this, VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(VV) {
        return YV(this, VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(VV) {
        return YV(this, VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(VV) {
        return tV(this.parent, VV)
      }
      enterUnfinishedNodesBefore(VV) {
        let GV = this.childBefore(VV),
          FV = this;
        for (; GV;) {
          let VV = GV.lastChild;
          if (!VV || VV.to != GV.to) break;
          VV.type.isError && VV.from == VV.to ? (FV = GV, GV = VV.prevSibling) : GV = VV
        }
        return FV
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class oV extends wV {
      constructor(VV, GV, FV, kV) {
        super(), this._tree = VV, this.from = GV, this.index = FV, this._parent = kV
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
      nextChild(VV, GV, FV, kV) {
        let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let lV = this;;) {
          for (let {
              children: fV,
              positions: yV
            } = lV._tree, IV = GV > 0 ? fV.length : -1; VV != IV; VV += GV) {
            let IV, dV = fV[VV],
              XV = yV[VV] + lV.from;
            if (iV & LV.EnterBracketed && dV instanceof jV && (IV = KV.get(dV)) && !IV.overlay && IV.bracketed && FV >= XV && FV <= XV + dV.length || gV(kV, FV, XV, XV + dV.length))
              if (dV instanceof eV) {
                if (iV & LV.ExcludeBuffers) continue;
                let fV = dV.findChild(0, dV.buffer.length, GV, FV - XV, kV);
                if (fV > -1) return new AV(new qV(lV, dV, VV, XV), null, fV)
              } else if (iV & LV.IncludeAnonymous || !dV.type.isAnonymous || aV(dV)) {
              let fV;
              if (!(iV & LV.IgnoreMounts) && (fV = KV.get(dV)) && !fV.overlay) return new oV(fV.tree, XV, VV, lV);
              let yV = new oV(dV, XV, VV, lV);
              return iV & LV.IncludeAnonymous || !yV.type.isAnonymous ? yV : yV.nextChild(GV < 0 ? dV.children.length - 1 : 0, GV, FV, kV, iV)
            }
          }
          if (iV & LV.IncludeAnonymous || !lV.type.isAnonymous) return null;
          if (VV = lV.index >= 0 ? lV.index + GV : GV < 0 ? -1 : lV._parent._tree.children.length, lV = lV._parent, !lV) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(VV) {
        return this.nextChild(0, 1, VV, 2)
      }
      childBefore(VV) {
        return this.nextChild(this._tree.children.length - 1, -1, VV, -2)
      }
      prop(VV) {
        return this._tree.prop(VV)
      }
      enter(VV, GV) {
        let FV, kV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(kV & LV.IgnoreOverlays) && (FV = KV.get(this._tree)) && FV.overlay) {
          let iV = VV - this.from,
            lV = kV & LV.EnterBracketed && FV.bracketed;
          for (let {
              from: VV,
              to: kV
            }
            of FV.overlay)
            if ((GV > 0 || lV ? VV <= iV : VV < iV) && (GV < 0 || lV ? kV >= iV : kV > iV)) return new oV(FV.tree, FV.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, VV, GV, kV)
      }
      nextSignificantParent() {
        let VV = this;
        for (; VV.type.isAnonymous && VV._parent;) VV = VV._parent;
        return VV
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

    function OV(VV, GV, FV, kV) {
      let iV = VV.cursor(),
        lV = [];
      if (!iV.firstChild()) return lV;
      if (null != FV)
        for (let fV = !1; !fV;)
          if (fV = iV.type.is(FV), !iV.nextSibling()) return lV;
      for (;;) {
        if (null != kV && iV.type.is(kV)) return lV;
        if (iV.type.is(GV) && lV.push(iV.node), !iV.nextSibling()) return null == kV ? lV : []
      }
    }

    function tV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GV.length - 1;
      for (let kV = VV; FV >= 0; kV = kV.parent) {
        if (!kV) return !1;
        if (!kV.type.isAnonymous) {
          if (GV[FV] && GV[FV] != kV.name) return !1;
          FV--
        }
      }
      return !0
    }
    class qV {
      constructor(VV, GV, FV, kV) {
        this.parent = VV, this.buffer = GV, this.index = FV, this.start = kV
      }
    }
    class AV extends wV {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(VV, GV, FV) {
        super(), this.context = VV, this._parent = GV, this.index = FV, this.type = VV.buffer.set.types[VV.buffer.buffer[FV]]
      }
      child(VV, GV, FV) {
        let {
          buffer: kV
        } = this.context, iV = kV.findChild(this.index + 4, kV.buffer[this.index + 3], VV, GV - this.context.start, FV);
        return iV < 0 ? null : new AV(this.context, this, iV)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(VV) {
        return this.child(1, VV, 2)
      }
      childBefore(VV) {
        return this.child(-1, VV, -2)
      }
      prop(VV) {
        return this.type.prop(VV)
      }
      enter(VV, GV) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & LV.ExcludeBuffers) return null;
        let {
          buffer: FV
        } = this.context, kV = FV.findChild(this.index + 4, FV.buffer[this.index + 3], GV > 0 ? 1 : -1, VV - this.context.start, GV);
        return kV < 0 ? null : new AV(this.context, this, kV)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(VV) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + VV, VV, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: VV
        } = this.context, GV = VV.buffer[this.index + 3];
        return GV < (this._parent ? VV.buffer[this._parent.index + 3] : VV.buffer.length) ? new AV(this.context, this._parent, GV) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: VV
        } = this.context, GV = this._parent ? this._parent.index + 4 : 0;
        return this.index == GV ? this.externalSibling(-1) : new AV(this.context, this._parent, VV.findChild(GV, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let VV = [],
          GV = [],
          {
            buffer: FV
          } = this.context,
          kV = this.index + 4,
          iV = FV.buffer[this.index + 3];
        if (iV > kV) {
          let lV = FV.buffer[this.index + 1];
          VV.push(FV.slice(kV, iV, lV)), GV.push(0)
        }
        return new jV(this.type, VV, GV, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function TV(VV) {
      if (!VV.length) return null;
      let GV = 0,
        FV = VV[0];
      for (let lV = 1; lV < VV.length; lV++) {
        let kV = VV[lV];
        (kV.from > FV.from || kV.to < FV.to) && (FV = kV, GV = lV)
      }
      let kV = FV instanceof oV && FV.index < 0 ? null : FV.parent,
        iV = VV.slice();
      return kV ? iV[GV] = kV : iV.splice(GV, 1), new cV(iV, FV)
    }
    class cV {
      constructor(VV, GV) {
        this.heads = VV, this.node = GV
      }
      get next() {
        return TV(this.heads)
      }
    }
    class pV {
      get name() {
        return this.type.name
      }
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = GV & ~LV.EnterBracketed, VV instanceof oV) this.yieldNode(VV);
        else {
          this._tree = VV.context.parent, this.buffer = VV.context;
          for (let GV = VV._parent; GV; GV = GV._parent) this.stack.unshift(GV.index);
          this.bufferNode = VV, this.yieldBuf(VV.index)
        }
      }
      yieldNode(VV) {
        return !!VV && (this._tree = VV, this.type = VV.type, this.from = VV.from, this.to = VV.to, !0)
      }
      yieldBuf(VV, GV) {
        this.index = VV;
        let {
          start: FV,
          buffer: kV
        } = this.buffer;
        return this.type = GV || kV.set.types[kV.buffer[VV]], this.from = FV + kV.buffer[VV + 1], this.to = FV + kV.buffer[VV + 2], !0
      }
      yield(VV) {
        return !!VV && (VV instanceof oV ? (this.buffer = null, this.yieldNode(VV)) : (this.buffer = VV.context, this.yieldBuf(VV.index, VV.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(VV, GV, FV) {
        if (!this.buffer) return this.yield(this._tree.nextChild(VV < 0 ? this._tree._tree.children.length - 1 : 0, VV, GV, FV, this.mode));
        let {
          buffer: kV
        } = this.buffer, iV = kV.findChild(this.index + 4, kV.buffer[this.index + 3], VV, GV - this.buffer.start, FV);
        return !(iV < 0) && (this.stack.push(this.index), this.yieldBuf(iV))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(VV) {
        return this.enterChild(1, VV, 2)
      }
      childBefore(VV) {
        return this.enterChild(-1, VV, -2)
      }
      enter(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(FV & LV.ExcludeBuffers) && this.enterChild(1, VV, GV) : this.yield(this._tree.enter(VV, GV, FV))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & LV.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let VV = this.mode & LV.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(VV)
      }
      sibling(VV) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + VV, VV, 0, 4, this.mode));
        let {
          buffer: GV
        } = this.buffer, FV = this.stack.length - 1;
        if (VV < 0) {
          let VV = FV < 0 ? 0 : this.stack[FV] + 4;
          if (this.index != VV) return this.yieldBuf(GV.findChild(VV, this.index, -1, 0, 4))
        } else {
          let VV = GV.buffer[this.index + 3];
          if (VV < (FV < 0 ? GV.buffer.length : GV.buffer[this.stack[FV] + 3])) return this.yieldBuf(VV)
        }
        return FV < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + VV, VV, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(VV) {
        let GV, FV, {
          buffer: kV
        } = this;
        if (kV) {
          if (VV > 0) {
            if (this.index < kV.buffer.buffer.length) return !1
          } else
            for (let VV = 0; VV < this.index; VV++)
              if (kV.buffer.buffer[VV + 3] < this.index) return !1;
          ({
            index: GV,
            parent: FV
          } = kV)
        } else({
          index: GV,
          _parent: FV
        } = this._tree);
        for (; FV;
          ({
            index: GV,
            _parent: FV
          } = FV))
          if (GV > -1)
            for (let kV = GV + VV, iV = VV < 0 ? -1 : FV._tree.children.length; kV != iV; kV += VV) {
              let VV = FV._tree.children[kV];
              if (this.mode & LV.IncludeAnonymous || VV instanceof eV || !VV.type.isAnonymous || aV(VV)) return !1
            }
        return !0
      }
      move(VV, GV) {
        if (GV && this.enterChild(VV, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(VV)) return !0;
          if (this.atLastNode(VV) || !this.parent()) return !1
        }
      }
      next() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, VV)
      }
      prev() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, VV)
      }
      moveTo(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (GV < 1 ? this.from >= VV : this.from > VV) || (GV > -1 ? this.to <= VV : this.to < VV)) && this.parent(););
        for (; this.enterChild(1, VV, GV););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let VV = this.bufferNode,
          GV = null,
          FV = 0;
        if (VV && VV.context == this.buffer) VV: for (let kV = this.index, iV = this.stack.length; iV >= 0;) {
          for (let lV = VV; lV; lV = lV._parent)
            if (lV.index == kV) {
              if (kV == this.index) return lV;
              GV = lV, FV = iV + 1;
              break VV
            } kV = this.stack[--iV]
        }
        for (let kV = FV; kV < this.stack.length; kV++) GV = new AV(this.buffer, GV, this.stack[kV]);
        return this.bufferNode = new AV(this.buffer, GV, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(VV, GV) {
        for (let FV = 0;;) {
          let kV = !1;
          if (this.type.isAnonymous || !1 !== VV(this)) {
            if (this.firstChild()) {
              FV++;
              continue
            }
            this.type.isAnonymous || (kV = !0)
          }
          for (;;) {
            if (kV && GV && GV(this), kV = this.type.isAnonymous, !FV) return;
            if (this.nextSibling()) break;
            this.parent(), FV--, kV = !0
          }
        }
      }
      matchContext(VV) {
        if (!this.buffer) return tV(this.node.parent, VV);
        let {
          buffer: GV
        } = this.buffer, {
          types: FV
        } = GV.set;
        for (let kV = VV.length - 1, iV = this.stack.length - 1; kV >= 0; iV--) {
          if (iV < 0) return tV(this._tree, VV, kV);
          let lV = FV[GV.buffer[this.stack[iV]]];
          if (!lV.isAnonymous) {
            if (VV[kV] && VV[kV] != lV.name) return !1;
            kV--
          }
        }
        return !0
      }
    }

    function aV(VV) {
      return VV.children.some((VV => VV instanceof eV || !VV.type.isAnonymous || aV(VV)))
    }
    const BV = new WeakMap;

    function mV(VV, GV) {
      if (!VV.isAnonymous || GV instanceof eV || GV.type != VV) return 1;
      let FV = BV.get(GV);
      if (null == FV) {
        FV = 1;
        for (let kV of GV.children) {
          if (kV.type != VV || !(kV instanceof jV)) {
            FV = 1;
            break
          }
          FV += mV(VV, kV)
        }
        BV.set(GV, FV)
      }
      return FV
    }

    function DV(VV, GV, FV, kV, iV, lV, fV, KV, yV) {
      let IV = 0;
      for (let LV = kV; LV < iV; LV++) IV += mV(VV, GV[LV]);
      let dV = Math.ceil(1.5 * IV / 8),
        XV = [],
        MV = [];
      return function GV(FV, kV, iV, fV, KV) {
        for (let IV = iV; IV < fV;) {
          let iV = IV,
            LV = kV[IV],
            jV = mV(VV, FV[IV]);
          for (IV++; IV < fV; IV++) {
            let GV = mV(VV, FV[IV]);
            if (jV + GV >= dV) break;
            jV += GV
          }
          if (IV == iV + 1) {
            if (jV > dV) {
              let VV = FV[iV];
              GV(VV.children, VV.positions, 0, VV.children.length, kV[iV] + KV);
              continue
            }
            XV.push(FV[iV])
          } else {
            let GV = kV[IV - 1] + FV[IV - 1].length - LV;
            XV.push(DV(VV, FV, kV, iV, IV, LV, GV, null, yV))
          }
          MV.push(LV + KV - lV)
        }
      }(GV, FV, kV, iV, 0), (KV || yV)(XV, MV, fV)
    }
    class CV {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(VV, GV, FV) {
        let kV = this.map.get(VV);
        kV || this.map.set(VV, kV = new Map), kV.set(GV, FV)
      }
      getBuffer(VV, GV) {
        let FV = this.map.get(VV);
        return FV && FV.get(GV)
      }
      set(VV, GV) {
        VV instanceof AV ? this.setBuffer(VV.context.buffer, VV.index, GV) : VV instanceof oV && this.map.set(VV.tree, GV)
      }
      get(VV) {
        return VV instanceof AV ? this.getBuffer(VV.context.buffer, VV.index) : VV instanceof oV ? this.map.get(VV.tree) : void 0
      }
      cursorSet(VV, GV) {
        VV.buffer ? this.setBuffer(VV.buffer.buffer, VV.index, GV) : this.map.set(VV.tree, GV)
      }
      cursorGet(VV) {
        return VV.buffer ? this.getBuffer(VV.buffer.buffer, VV.index) : this.map.get(VV.tree)
      }
    }
    class UV {
      constructor(VV, GV, FV, kV) {
        let iV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          lV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = VV, this.to = GV, this.tree = FV, this.offset = kV, this.open = (iV ? 1 : 0) | (lV ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          kV = [new UV(0, VV.length, VV, 0, !1, FV)];
        for (let iV of GV) iV.to > VV.length && kV.push(iV);
        return kV
      }
      static applyChanges(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!GV.length) return VV;
        let kV = [],
          iV = 1,
          lV = VV.length ? VV[0] : null;
        for (let fV = 0, KV = 0, yV = 0;; fV++) {
          let IV = fV < GV.length ? GV[fV] : null,
            dV = IV ? IV.fromA : 1e9;
          if (dV - KV >= FV)
            for (; lV && lV.from < dV;) {
              let GV = lV;
              if (KV >= GV.from || dV <= GV.to || yV) {
                let VV = Math.max(GV.from, KV) - yV,
                  FV = Math.min(GV.to, dV) - yV;
                GV = VV >= FV ? null : new UV(VV, FV, GV.tree, GV.offset + yV, fV > 0, !!IV)
              }
              if (GV && kV.push(GV), lV.to > dV) break;
              lV = iV < VV.length ? VV[iV++] : null
            }
          if (!IV) break;
          KV = IV.toA, yV = IV.toA - IV.toB
        }
        return kV
      }
    }
    class JV {
      startParse(VV, GV, FV) {
        return "string" == typeof VV && (VV = new EV(VV)), FV = FV ? FV.length ? FV.map((VV => new lV(VV.from, VV.to))) : [new lV(0, 0)] : [new lV(0, VV.length)], this.createParse(VV, GV || [], FV)
      }
      parse(VV, GV, FV) {
        let kV = this.startParse(VV, GV, FV);
        for (;;) {
          let VV = kV.advance();
          if (VV) return VV
        }
      }
    }
    class EV {
      constructor(VV) {
        this.string = VV
      }
      get length() {
        return this.string.length
      }
      chunk(VV) {
        return this.string.slice(VV)
      }
      get lineChunks() {
        return !1
      }
      read(VV, GV) {
        return this.string.slice(VV, GV)
      }
    }
    new fV({
      perNode: !0
    })
  },
  54490: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => MV,
      g: () => yV,
      k: () => XV,
      m: () => BV
    });
    var kV = FV(54484);
    let iV = 0;
    class lV {
      constructor(VV, GV, FV, kV) {
        this.name = VV, this.set = GV, this.base = FV, this.modified = kV, this.id = iV++
      }
      toString() {
        let {
          name: VV
        } = this;
        for (let GV of this.modified) GV.name && (VV = `${GV.name}(${VV})`);
        return VV
      }
      static define(VV, GV) {
        let FV = "string" == typeof VV ? VV : "?";
        if (VV instanceof lV && (GV = VV), null === GV || void 0 === GV ? void 0 : GV.base) throw new Error("Can not derive from a modified tag");
        let kV = new lV(FV, [], null, []);
        if (kV.set.push(kV), GV)
          for (let iV of GV.set) kV.set.push(iV);
        return kV
      }
      static defineModifier(VV) {
        let GV = new KV(VV);
        return VV => VV.modified.indexOf(GV) > -1 ? VV : KV.get(VV.base || VV, VV.modified.concat(GV).sort(((VV, GV) => VV.id - GV.id)))
      }
    }
    let fV = 0;
    class KV {
      constructor(VV) {
        this.name = VV, this.instances = [], this.id = fV++
      }
      static get(VV, GV) {
        if (!GV.length) return VV;
        let FV = GV[0].instances.find((FV => {
          return FV.base == VV && (kV = GV, iV = FV.modified, kV.length == iV.length && kV.every(((VV, GV) => VV == iV[GV])));
          var kV, iV
        }));
        if (FV) return FV;
        let kV = [],
          iV = new lV(VV.name, kV, VV, GV);
        for (let lV of GV) lV.instances.push(iV);
        let fV = function(VV) {
          let GV = [
            []
          ];
          for (let FV = 0; FV < VV.length; FV++)
            for (let kV = 0, iV = GV.length; kV < iV; kV++) GV.push(GV[kV].concat(VV[FV]));
          return GV.sort(((VV, GV) => GV.length - VV.length))
        }(GV);
        for (let lV of VV.set)
          if (!lV.modified.length)
            for (let VV of fV) kV.push(KV.get(lV, VV));
        return iV
      }
    }

    function yV(VV) {
      let GV = Object.create(null);
      for (let FV in VV) {
        let kV = VV[FV];
        Array.isArray(kV) || (kV = [kV]);
        for (let VV of FV.split(" "))
          if (VV) {
            let FV = [],
              iV = 2,
              lV = VV;
            for (let GV = 0;;) {
              if ("..." == lV && GV > 0 && GV + 3 == VV.length) {
                iV = 1;
                break
              }
              let kV = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(lV);
              if (!kV) throw new RangeError("Invalid path: " + VV);
              if (FV.push("*" == kV[0] ? "" : '"' == kV[0][0] ? JSON.parse(kV[0]) : kV[0]), GV += kV[0].length, GV == VV.length) break;
              let fV = VV[GV++];
              if (GV == VV.length && "!" == fV) {
                iV = 0;
                break
              }
              if ("/" != fV) throw new RangeError("Invalid path: " + VV);
              lV = VV.slice(GV)
            }
            let fV = FV.length - 1,
              KV = FV[fV];
            if (!KV) throw new RangeError("Invalid path: " + VV);
            let yV = new dV(kV, iV, fV > 0 ? FV.slice(0, fV) : null);
            GV[KV] = yV.sort(GV[KV])
          }
      }
      return IV.add(GV)
    }
    const IV = new kV.k({
      combine(VV, GV) {
        let FV, kV, iV;
        for (; VV || GV;) {
          if (!VV || GV && VV.depth >= GV.depth ? (iV = GV, GV = GV.next) : (iV = VV, VV = VV.next), FV && FV.mode == iV.mode && !iV.context && !FV.context) continue;
          let lV = new dV(iV.tags, iV.mode, iV.context);
          FV ? FV.next = lV : kV = lV, FV = lV
        }
        return kV
      }
    });
    class dV {
      constructor(VV, GV, FV, kV) {
        this.tags = VV, this.mode = GV, this.context = FV, this.next = kV
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(VV) {
        return !VV || VV.depth < this.depth ? (this.next = VV, this) : (VV.next = this.sort(VV.next), VV)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function XV(VV, GV) {
      let FV = Object.create(null);
      for (let lV of VV)
        if (Array.isArray(lV.tag))
          for (let VV of lV.tag) FV[VV.id] = lV.class;
        else FV[lV.tag.id] = lV.class;
      let {
        scope: kV,
        all: iV = null
      } = GV || {};
      return {
        style: VV => {
          let GV = iV;
          for (let kV of VV)
            for (let VV of kV.set) {
              let kV = FV[VV.id];
              if (kV) {
                GV = GV ? GV + " " + kV : kV;
                break
              }
            }
          return GV
        },
        scope: kV
      }
    }

    function MV(VV, GV, FV) {
      let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : VV.length,
        lV = new LV(kV, Array.isArray(GV) ? GV : [GV], FV);
      lV.highlightRange(VV.cursor(), kV, iV, "", lV.highlighters), lV.flush(iV)
    }
    dV.empty = new dV([], 2, null);
    class LV {
      constructor(VV, GV, FV) {
        this.at = VV, this.highlighters = GV, this.span = FV, this.class = ""
      }
      startSpan(VV, GV) {
        GV != this.class && (this.flush(VV), VV > this.at && (this.at = VV), this.class = GV)
      }
      flush(VV) {
        VV > this.at && this.class && this.span(this.at, VV, this.class)
      }
      highlightRange(VV, GV, FV, iV, lV) {
        let {
          type: fV,
          from: KV,
          to: yV
        } = VV;
        if (KV >= FV || yV <= GV) return;
        fV.isTop && (lV = this.highlighters.filter((VV => !VV.scope || VV.scope(fV))));
        let XV = iV,
          MV = function(VV) {
            let GV = VV.type.prop(IV);
            for (; GV && GV.context && !VV.matchContext(GV.context);) GV = GV.next;
            return GV || null
          }(VV) || dV.empty,
          LV = function(VV, GV) {
            let FV = null;
            for (let kV of VV) {
              let VV = kV.style(GV);
              VV && (FV = FV ? FV + " " + VV : VV)
            }
            return FV
          }(lV, MV.tags);
        if (LV && (XV && (XV += " "), XV += LV, 1 == MV.mode && (iV += (iV ? " " : "") + LV)), this.startSpan(Math.max(GV, KV), XV), MV.opaque) return;
        let jV = VV.tree && VV.tree.prop(kV.k.mounted);
        if (jV && jV.overlay) {
          let kV = VV.node.enter(jV.overlay[0].from + KV, 1),
            fV = this.highlighters.filter((VV => !VV.scope || VV.scope(jV.tree.type))),
            IV = VV.firstChild();
          for (let dV = 0, MV = KV;; dV++) {
            let LV = dV < jV.overlay.length ? jV.overlay[dV] : null,
              RV = LV ? LV.from + KV : yV,
              eV = Math.max(GV, MV),
              gV = Math.min(FV, RV);
            if (eV < gV && IV)
              for (; VV.from < gV && (this.highlightRange(VV, eV, gV, iV, lV), this.startSpan(Math.min(gV, VV.to), XV), !(VV.to >= RV) && VV.nextSibling()););
            if (!LV || RV > FV) break;
            MV = LV.to + KV, MV > GV && (this.highlightRange(kV.cursor(), Math.max(GV, LV.from + KV), Math.min(FV, MV), "", fV), this.startSpan(Math.min(FV, MV), XV))
          }
          IV && VV.parent()
        } else if (VV.firstChild()) {
          jV && (iV = "");
          do {
            if (!(VV.to <= GV)) {
              if (VV.from >= FV) break;
              this.highlightRange(VV, GV, FV, iV, lV), this.startSpan(Math.min(FV, VV.to), XV)
            }
          } while (VV.nextSibling());
          VV.parent()
        }
      }
    }
    const jV = lV.define,
      RV = jV(),
      eV = jV(),
      gV = jV(eV),
      YV = jV(eV),
      wV = jV(),
      oV = jV(wV),
      OV = jV(wV),
      tV = jV(),
      qV = jV(tV),
      AV = jV(),
      TV = jV(),
      cV = jV(),
      pV = jV(cV),
      aV = jV(),
      BV = {
        comment: RV,
        lineComment: jV(RV),
        blockComment: jV(RV),
        docComment: jV(RV),
        name: eV,
        variableName: jV(eV),
        typeName: gV,
        tagName: jV(gV),
        propertyName: YV,
        attributeName: jV(YV),
        className: jV(eV),
        labelName: jV(eV),
        namespace: jV(eV),
        macroName: jV(eV),
        literal: wV,
        string: oV,
        docString: jV(oV),
        character: jV(oV),
        attributeValue: jV(oV),
        number: OV,
        integer: jV(OV),
        float: jV(OV),
        bool: jV(wV),
        regexp: jV(wV),
        escape: jV(wV),
        color: jV(wV),
        url: jV(wV),
        keyword: AV,
        self: jV(AV),
        null: jV(AV),
        atom: jV(AV),
        unit: jV(AV),
        modifier: jV(AV),
        operatorKeyword: jV(AV),
        controlKeyword: jV(AV),
        definitionKeyword: jV(AV),
        moduleKeyword: jV(AV),
        operator: TV,
        derefOperator: jV(TV),
        arithmeticOperator: jV(TV),
        logicOperator: jV(TV),
        bitwiseOperator: jV(TV),
        compareOperator: jV(TV),
        updateOperator: jV(TV),
        definitionOperator: jV(TV),
        typeOperator: jV(TV),
        controlOperator: jV(TV),
        punctuation: cV,
        separator: jV(cV),
        bracket: pV,
        angleBracket: jV(pV),
        squareBracket: jV(pV),
        paren: jV(pV),
        brace: jV(pV),
        content: tV,
        heading: qV,
        heading1: jV(qV),
        heading2: jV(qV),
        heading3: jV(qV),
        heading4: jV(qV),
        heading5: jV(qV),
        heading6: jV(qV),
        contentSeparator: jV(tV),
        list: jV(tV),
        quote: jV(tV),
        emphasis: jV(tV),
        strong: jV(tV),
        link: jV(tV),
        monospace: jV(tV),
        strikethrough: jV(tV),
        inserted: jV(),
        deleted: jV(),
        changed: jV(),
        invalid: jV(),
        meta: aV,
        documentMeta: jV(aV),
        annotation: jV(aV),
        processingInstruction: jV(aV),
        definition: lV.defineModifier("definition"),
        constant: lV.defineModifier("constant"),
        function: lV.defineModifier("function"),
        standard: lV.defineModifier("standard"),
        local: lV.defineModifier("local"),
        special: lV.defineModifier("special")
      };
    for (let mV in BV) {
      let VV = BV[mV];
      VV instanceof lV && (VV.name = mV)
    }
    XV([{
      tag: BV.link,
      class: "tok-link"
    }, {
      tag: BV.heading,
      class: "tok-heading"
    }, {
      tag: BV.emphasis,
      class: "tok-emphasis"
    }, {
      tag: BV.strong,
      class: "tok-strong"
    }, {
      tag: BV.keyword,
      class: "tok-keyword"
    }, {
      tag: BV.atom,
      class: "tok-atom"
    }, {
      tag: BV.bool,
      class: "tok-bool"
    }, {
      tag: BV.url,
      class: "tok-url"
    }, {
      tag: BV.labelName,
      class: "tok-labelName"
    }, {
      tag: BV.inserted,
      class: "tok-inserted"
    }, {
      tag: BV.deleted,
      class: "tok-deleted"
    }, {
      tag: BV.literal,
      class: "tok-literal"
    }, {
      tag: BV.string,
      class: "tok-string"
    }, {
      tag: BV.number,
      class: "tok-number"
    }, {
      tag: [BV.regexp, BV.escape, BV.special(BV.string)],
      class: "tok-string2"
    }, {
      tag: BV.variableName,
      class: "tok-variableName"
    }, {
      tag: BV.local(BV.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: BV.definition(BV.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: BV.special(BV.variableName),
      class: "tok-variableName2"
    }, {
      tag: BV.definition(BV.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: BV.typeName,
      class: "tok-typeName"
    }, {
      tag: BV.namespace,
      class: "tok-namespace"
    }, {
      tag: BV.className,
      class: "tok-className"
    }, {
      tag: BV.macroName,
      class: "tok-macroName"
    }, {
      tag: BV.propertyName,
      class: "tok-propertyName"
    }, {
      tag: BV.operator,
      class: "tok-operator"
    }, {
      tag: BV.comment,
      class: "tok-comment"
    }, {
      tag: BV.meta,
      class: "tok-meta"
    }, {
      tag: BV.invalid,
      class: "tok-invalid"
    }, {
      tag: BV.punctuation,
      class: "tok-punctuation"
    }])
  },
  54498: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => KV.l,
      e: () => fV.u,
      i: () => fV.C,
      l: () => fV.F,
      m: () => KV.s,
      n: () => qF,
      q: () => KV._,
      t: () => KV.ub
    });
    var kV = FV(1887),
      iV = FV(1885),
      lV = FV(76),
      fV = FV(54460),
      KV = FV(54467),
      yV = FV(54480),
      IV = FV(54484);

    function dV(VV, GV) {
      return FV => {
        let {
          state: kV,
          dispatch: iV
        } = FV;
        if (kV.readOnly) return !1;
        let lV = VV(GV, kV);
        return !!lV && (iV(kV.update(lV)), !0)
      }
    }
    const XV = dV(gV, 0),
      MV = dV(eV, 0),
      LV = dV(((VV, GV) => eV(VV, GV, function(VV) {
        let GV = [];
        for (let FV of VV.selection.ranges) {
          let kV = VV.doc.lineAt(FV.from),
            iV = FV.to <= kV.to ? kV : VV.doc.lineAt(FV.to);
          iV.from > kV.from && iV.from == FV.to && (iV = FV.to == kV.to + 1 ? kV : VV.doc.lineAt(FV.to - 1));
          let lV = GV.length - 1;
          lV >= 0 && GV[lV].to > kV.from ? GV[lV].to = iV.to : GV.push({
            from: kV.from + /^\s*/.exec(kV.text)[0].length,
            to: iV.to
          })
        }
        return GV
      }(GV))), 0);

    function jV(VV, GV) {
      let FV = VV.languageDataAt("commentTokens", GV, 1);
      return FV.length ? FV[0] : {}
    }
    const RV = 50;

    function eV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GV.selection.ranges,
        kV = FV.map((VV => jV(GV, VV.from).block));
      if (!kV.every((VV => VV))) return null;
      let iV = FV.map(((VV, FV) => function(VV, GV, FV, kV) {
        let iV, lV, {
            open: fV,
            close: KV
          } = GV,
          yV = VV.sliceDoc(FV - RV, FV),
          IV = VV.sliceDoc(kV, kV + RV),
          dV = /\s*$/.exec(yV)[0].length,
          XV = /^\s*/.exec(IV)[0].length,
          MV = yV.length - dV;
        if (yV.slice(MV - fV.length, MV) == fV && IV.slice(XV, XV + KV.length) == KV) return {
          open: {
            pos: FV - dV,
            margin: dV && 1
          },
          close: {
            pos: kV + XV,
            margin: XV && 1
          }
        };
        kV - FV <= 2 * RV ? iV = lV = VV.sliceDoc(FV, kV) : (iV = VV.sliceDoc(FV, FV + RV), lV = VV.sliceDoc(kV - RV, kV));
        let LV = /^\s*/.exec(iV)[0].length,
          jV = /\s*$/.exec(lV)[0].length,
          eV = lV.length - jV - KV.length;
        return iV.slice(LV, LV + fV.length) == fV && lV.slice(eV, eV + KV.length) == KV ? {
          open: {
            pos: FV + LV + fV.length,
            margin: /\s/.test(iV.charAt(LV + fV.length)) ? 1 : 0
          },
          close: {
            pos: kV - jV - KV.length,
            margin: /\s/.test(lV.charAt(eV - 1)) ? 1 : 0
          }
        } : null
      }(GV, kV[FV], VV.from, VV.to)));
      if (2 != VV && !iV.every((VV => VV))) return {
        changes: GV.changes(FV.map(((VV, GV) => iV[GV] ? [] : [{
          from: VV.from,
          insert: kV[GV].open + " "
        }, {
          from: VV.to,
          insert: " " + kV[GV].close
        }])))
      };
      if (1 != VV && iV.some((VV => VV))) {
        let VV = [];
        for (let GV, FV = 0; FV < iV.length; FV++)
          if (GV = iV[FV]) {
            let iV = kV[FV],
              {
                open: lV,
                close: fV
              } = GV;
            VV.push({
              from: lV.pos - iV.open.length,
              to: lV.pos + lV.margin
            }, {
              from: fV.pos - fV.margin,
              to: fV.pos + iV.close.length
            })
          } return {
          changes: VV
        }
      }
      return null
    }

    function gV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GV.selection.ranges,
        kV = [],
        iV = -1;
      VV: for (let {
          from: lV,
          to: fV
        }
        of FV) {
        let VV, FV = kV.length,
          KV = 1e9;
        for (let yV = lV; yV <= fV;) {
          let FV = GV.doc.lineAt(yV);
          if (void 0 == VV && (VV = jV(GV, FV.from).line, !VV)) continue VV;
          if (FV.from > iV && (lV == fV || fV > FV.from)) {
            iV = FV.from;
            let GV = /^\s*/.exec(FV.text)[0].length,
              lV = GV == FV.length,
              fV = FV.text.slice(GV, GV + VV.length) == VV ? GV : -1;
            GV < FV.text.length && GV < KV && (KV = GV), kV.push({
              line: FV,
              comment: fV,
              token: VV,
              indent: GV,
              empty: lV,
              single: !1
            })
          }
          yV = FV.to + 1
        }
        if (KV < 1e9)
          for (let GV = FV; GV < kV.length; GV++) kV[GV].indent < kV[GV].line.text.length && (kV[GV].indent = KV);
        kV.length == FV + 1 && (kV[FV].single = !0)
      }
      if (2 != VV && kV.some((VV => VV.comment < 0 && (!VV.empty || VV.single)))) {
        let VV = [];
        for (let {
            line: GV,
            token: iV,
            indent: lV,
            empty: fV,
            single: KV
          }
          of kV) !KV && fV || VV.push({
          from: GV.from + lV,
          insert: iV + " "
        });
        let FV = GV.changes(VV);
        return {
          changes: FV,
          selection: GV.selection.map(FV, 1)
        }
      }
      if (1 != VV && kV.some((VV => VV.comment >= 0))) {
        let VV = [];
        for (let {
            line: GV,
            comment: FV,
            token: iV
          }
          of kV)
          if (FV >= 0) {
            let kV = GV.from + FV,
              lV = kV + iV.length;
            " " == GV.text[lV - GV.from] && lV++, VV.push({
              from: kV,
              to: lV
            })
          } return {
          changes: VV
        }
      }
      return null
    }
    const YV = fV.b.define(),
      wV = fV.b.define(),
      oV = fV.p.define(),
      OV = fV.p.define({
        combine: VV => (0, fV.U)(VV, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (VV, GV) => GV
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (VV, GV) => (FV, kV) => VV(FV, kV) || GV(FV, kV)
        })
      }),
      tV = fV.F.define({
        create: () => ZV.empty,
        update(VV, GV) {
          let FV = GV.state.facet(OV),
            kV = GV.annotation(YV);
          if (kV) {
            let iV = aV.fromTransaction(GV, kV.selection),
              lV = kV.side,
              fV = 0 == lV ? VV.undone : VV.done;
            return fV = iV ? BV(fV, fV.length, FV.minDepth, iV) : UV(fV, GV.startState.selection), new ZV(0 == lV ? kV.rest : fV, 0 == lV ? fV : kV.rest)
          }
          let iV = GV.annotation(wV);
          if ("full" != iV && "before" != iV || (VV = VV.isolate()), !1 === GV.annotation(fV.N.addToHistory)) return GV.changes.empty ? VV : VV.addMapping(GV.changes.desc);
          let lV = aV.fromTransaction(GV),
            KV = GV.annotation(fV.N.time),
            yV = GV.annotation(fV.N.userEvent);
          return lV ? VV = VV.addChanges(lV, KV, yV, FV, GV) : GV.selection && (VV = VV.addSelection(GV.startState.selection, KV, yV, FV.newGroupDelay)), "full" != iV && "after" != iV || (VV = VV.isolate()), VV
        },
        toJSON: VV => ({
          done: VV.done.map((VV => VV.toJSON())),
          undone: VV.undone.map((VV => VV.toJSON()))
        }),
        fromJSON: VV => new ZV(VV.done.map(aV.fromJSON), VV.undone.map(aV.fromJSON))
      });

    function qV(VV, GV) {
      return function(FV) {
        let {
          state: kV,
          dispatch: iV
        } = FV;
        if (!GV && kV.readOnly) return !1;
        let lV = kV.field(tV, !1);
        if (!lV) return !1;
        let fV = lV.pop(VV, kV, GV);
        return !!fV && (iV(fV), !0)
      }
    }
    const AV = qV(0, !1),
      TV = qV(1, !1),
      cV = qV(0, !0),
      pV = qV(1, !0);
    class aV {
      constructor(VV, GV, FV, kV, iV) {
        this.changes = VV, this.effects = GV, this.mapped = FV, this.startSelection = kV, this.selectionsAfter = iV
      }
      setSelAfter(VV) {
        return new aV(this.changes, this.effects, this.mapped, this.startSelection, VV)
      }
      toJSON() {
        var VV, GV, FV;
        return {
          changes: null === (VV = this.changes) || void 0 === VV ? void 0 : VV.toJSON(),
          mapped: null === (GV = this.mapped) || void 0 === GV ? void 0 : GV.toJSON(),
          startSelection: null === (FV = this.startSelection) || void 0 === FV ? void 0 : FV.toJSON(),
          selectionsAfter: this.selectionsAfter.map((VV => VV.toJSON()))
        }
      }
      static fromJSON(VV) {
        return new aV(VV.changes && fV.ChangeSet.fromJSON(VV.changes), [], VV.mapped && fV.e.fromJSON(VV.mapped), VV.startSelection && fV.k.fromJSON(VV.startSelection), VV.selectionsAfter.map(fV.k.fromJSON))
      }
      static fromTransaction(VV, GV) {
        let FV = DV;
        for (let kV of VV.startState.facet(oV)) {
          let GV = kV(VV);
          GV.length && (FV = FV.concat(GV))
        }
        return !FV.length && VV.changes.empty ? null : new aV(VV.changes.invert(VV.startState.doc), FV, void 0, GV || VV.startState.selection, DV)
      }
      static selection(VV) {
        return new aV(void 0, DV, void 0, void 0, VV)
      }
    }

    function BV(VV, GV, FV, kV) {
      let iV = GV + 1 > FV + 20 ? GV - FV - 1 : 0,
        lV = VV.slice(iV, GV);
      return lV.push(kV), lV
    }

    function mV(VV, GV) {
      return VV.length ? GV.length ? VV.concat(GV) : VV : GV
    }
    const DV = [],
      CV = 200;

    function UV(VV, GV) {
      if (VV.length) {
        let FV = VV[VV.length - 1],
          kV = FV.selectionsAfter.slice(Math.max(0, FV.selectionsAfter.length - CV));
        return kV.length && kV[kV.length - 1].eq(GV) ? VV : (kV.push(GV), BV(VV, VV.length - 1, 1e9, FV.setSelAfter(kV)))
      }
      return [aV.selection([GV])]
    }

    function JV(VV) {
      let GV = VV[VV.length - 1],
        FV = VV.slice();
      return FV[VV.length - 1] = GV.setSelAfter(GV.selectionsAfter.slice(0, GV.selectionsAfter.length - 1)), FV
    }

    function EV(VV, GV) {
      if (!VV.length) return VV;
      let FV = VV.length,
        kV = DV;
      for (; FV;) {
        let iV = uV(VV[FV - 1], GV, kV);
        if (iV.changes && !iV.changes.empty || iV.effects.length) {
          let GV = VV.slice(0, FV);
          return GV[FV - 1] = iV, GV
        }
        GV = iV.mapped, FV--, kV = iV.selectionsAfter
      }
      return kV.length ? [aV.selection(kV)] : DV
    }

    function uV(VV, GV, FV) {
      let kV = mV(VV.selectionsAfter.length ? VV.selectionsAfter.map((VV => VV.map(GV))) : DV, FV);
      if (!VV.changes) return aV.selection(kV);
      let iV = VV.changes.map(GV),
        lV = GV.mapDesc(VV.changes, !0),
        KV = VV.mapped ? VV.mapped.composeDesc(lV) : lV;
      return new aV(iV, fV.C.mapEffects(VV.effects, GV), KV, VV.startSelection.map(lV), kV)
    }
    const rV = /^(input\.type|delete)($|\.)/;
    class ZV {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = VV, this.undone = GV, this.prevTime = FV, this.prevUserEvent = kV
      }
      isolate() {
        return this.prevTime ? new ZV(this.done, this.undone) : this
      }
      addChanges(VV, GV, FV, kV, iV) {
        let lV = this.done,
          KV = lV[lV.length - 1];
        return lV = KV && KV.changes && !KV.changes.empty && VV.changes && (!FV || rV.test(FV)) && (!KV.selectionsAfter.length && GV - this.prevTime < kV.newGroupDelay && kV.joinToEvent(iV, function(VV, GV) {
          let FV = [],
            kV = !1;
          return VV.iterChangedRanges(((VV, GV) => FV.push(VV, GV))), GV.iterChangedRanges(((VV, GV, iV, lV) => {
            for (let fV = 0; fV < FV.length;) {
              let VV = FV[fV++],
                GV = FV[fV++];
              lV >= VV && iV <= GV && (kV = !0)
            }
          })), kV
        }(KV.changes, VV.changes)) || "input.type.compose" == FV) ? BV(lV, lV.length - 1, kV.minDepth, new aV(VV.changes.compose(KV.changes), mV(fV.C.mapEffects(VV.effects, KV.changes), KV.effects), KV.mapped, KV.startSelection, DV)) : BV(lV, lV.length, kV.minDepth, VV), new ZV(lV, DV, GV, FV)
      }
      addSelection(VV, GV, FV, kV) {
        let iV = this.done.length ? this.done[this.done.length - 1].selectionsAfter : DV;
        return iV.length > 0 && GV - this.prevTime < kV && FV == this.prevUserEvent && FV && /^select($|\.)/.test(FV) && (lV = iV[iV.length - 1], fV = VV, lV.ranges.length == fV.ranges.length && 0 === lV.ranges.filter(((VV, GV) => VV.empty != fV.ranges[GV].empty)).length) ? this : new ZV(UV(this.done, VV), this.undone, GV, FV);
        var lV, fV
      }
      addMapping(VV) {
        return new ZV(EV(this.done, VV), EV(this.undone, VV), this.prevTime, this.prevUserEvent)
      }
      pop(VV, GV, FV) {
        let kV = 0 == VV ? this.done : this.undone;
        if (0 == kV.length) return null;
        let iV = kV[kV.length - 1],
          lV = iV.selectionsAfter[0] || (iV.startSelection ? iV.startSelection.map(iV.changes.invertedDesc, 1) : GV.selection);
        if (FV && iV.selectionsAfter.length) return GV.update({
          selection: iV.selectionsAfter[iV.selectionsAfter.length - 1],
          annotations: YV.of({
            side: VV,
            rest: JV(kV),
            selection: lV
          }),
          userEvent: 0 == VV ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (iV.changes) {
          let FV = 1 == kV.length ? DV : kV.slice(0, kV.length - 1);
          return iV.mapped && (FV = EV(FV, iV.mapped)), GV.update({
            changes: iV.changes,
            selection: iV.startSelection,
            effects: iV.effects,
            annotations: YV.of({
              side: VV,
              rest: FV,
              selection: lV
            }),
            filter: !1,
            userEvent: 0 == VV ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    ZV.empty = new ZV(DV, DV);
    const WV = [{
      key: "Mod-z",
      run: AV,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: TV,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: TV,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: cV,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: pV,
      preventDefault: !0
    }];

    function vV(VV, GV) {
      return fV.k.create(VV.ranges.map(GV), VV.mainIndex)
    }

    function SV(VV, GV) {
      return VV.update({
        selection: GV,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function PV(VV, GV) {
      let {
        state: FV,
        dispatch: kV
      } = VV, iV = vV(FV.selection, GV);
      return !iV.eq(FV.selection, !0) && (kV(SV(FV, iV)), !0)
    }

    function HV(VV, GV) {
      return fV.k.cursor(GV ? VV.to : VV.from)
    }

    function nV(VV, GV) {
      return PV(VV, (FV => FV.empty ? VV.moveByChar(FV, GV) : HV(FV, GV)))
    }

    function xV(VV) {
      return VV.textDirectionAt(VV.state.selection.main.head) == KV.h.LTR
    }
    const sV = VV => nV(VV, !xV(VV)),
      NV = VV => nV(VV, xV(VV));

    function zV(VV, GV) {
      return PV(VV, (FV => FV.empty ? VV.moveByGroup(FV, GV) : HV(FV, GV)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function bV(VV, GV, FV) {
      if (GV.type.prop(FV)) return !0;
      let kV = GV.to - GV.from;
      return kV && (kV > 2 || /[^\s,.;:]/.test(VV.sliceDoc(GV.from, GV.to))) || GV.firstChild
    }

    function hV(VV, GV, FV) {
      let kV, iV, lV = (0, yV.ib)(VV).resolveInner(GV.head),
        KV = FV ? IV.k.closedBy : IV.k.openedBy;
      for (let fV = GV.head;;) {
        let GV = FV ? lV.childAfter(fV) : lV.childBefore(fV);
        if (!GV) break;
        bV(VV, GV, KV) ? lV = GV : fV = FV ? GV.to : GV.from
      }
      return iV = lV.type.prop(KV) && (kV = FV ? (0, yV.Y)(VV, lV.from, 1) : (0, yV.Y)(VV, lV.to, -1)) && kV.matched ? FV ? kV.end.to : kV.end.from : FV ? lV.to : lV.from, fV.k.cursor(iV, FV ? -1 : 1)
    }

    function QV(VV, GV) {
      return PV(VV, (FV => {
        if (!FV.empty) return HV(FV, GV);
        let kV = VV.moveVertically(FV, GV);
        return kV.head != FV.head ? kV : VV.moveToLineBoundary(FV, GV)
      }))
    }
    const VG = VV => QV(VV, !1),
      GG = VV => QV(VV, !0);

    function FG(VV) {
      let GV, FV = VV.scrollDOM.clientHeight < VV.scrollDOM.scrollHeight - 2,
        kV = 0,
        iV = 0;
      if (FV) {
        for (let GV of VV.state.facet(KV.l.scrollMargins)) {
          let FV = GV(VV);
          (null === FV || void 0 === FV ? void 0 : FV.top) && (kV = Math.max(null === FV || void 0 === FV ? void 0 : FV.top, kV)), (null === FV || void 0 === FV ? void 0 : FV.bottom) && (iV = Math.max(null === FV || void 0 === FV ? void 0 : FV.bottom, iV))
        }
        GV = VV.scrollDOM.clientHeight - kV - iV
      } else GV = (VV.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: kV,
        marginBottom: iV,
        selfScroll: FV,
        height: Math.max(VV.defaultLineHeight, GV - 5)
      }
    }

    function kG(VV, GV) {
      let FV, kV = FG(VV),
        {
          state: iV
        } = VV,
        lV = vV(iV.selection, (FV => FV.empty ? VV.moveVertically(FV, GV, kV.height) : HV(FV, GV)));
      if (lV.eq(iV.selection)) return !1;
      if (kV.selfScroll) {
        let GV = VV.coordsAtPos(iV.selection.main.head),
          fV = VV.scrollDOM.getBoundingClientRect(),
          yV = fV.top + kV.marginTop,
          IV = fV.bottom - kV.marginBottom;
        GV && GV.top > yV && GV.bottom < IV && (FV = KV.l.scrollIntoView(lV.main.head, {
          y: "start",
          yMargin: GV.top - yV
        }))
      }
      return VV.dispatch(SV(iV, lV), {
        effects: FV
      }), !0
    }
    const iG = VV => kG(VV, !1),
      lG = VV => kG(VV, !0);

    function fG(VV, GV, FV) {
      let kV = VV.lineBlockAt(GV.head),
        iV = VV.moveToLineBoundary(GV, FV);
      if (iV.head == GV.head && iV.head != (FV ? kV.to : kV.from) && (iV = VV.moveToLineBoundary(GV, FV, !1)), !FV && iV.head == kV.from && kV.length) {
        let FV = /^\s*/.exec(VV.state.sliceDoc(kV.from, Math.min(kV.from + 100, kV.to)))[0].length;
        FV && GV.head != kV.from + FV && (iV = fV.k.cursor(kV.from + FV))
      }
      return iV
    }

    function KG(VV, GV, FV) {
      let kV = !1,
        iV = vV(VV.selection, (GV => {
          let iV = (0, yV.Y)(VV, GV.head, -1) || (0, yV.Y)(VV, GV.head, 1) || GV.head > 0 && (0, yV.Y)(VV, GV.head - 1, 1) || GV.head < VV.doc.length && (0, yV.Y)(VV, GV.head + 1, -1);
          if (!iV || !iV.end) return GV;
          kV = !0;
          let lV = iV.start.from == GV.head ? iV.end.to : iV.end.from;
          return FV ? fV.k.range(GV.anchor, lV) : fV.k.cursor(lV)
        }));
      return !!kV && (GV(SV(VV, iV)), !0)
    }

    function yG(VV, GV) {
      let FV = vV(VV.state.selection, (VV => {
        let FV = GV(VV);
        return fV.k.range(VV.anchor, FV.head, FV.goalColumn, FV.bidiLevel || void 0, FV.assoc)
      }));
      return !FV.eq(VV.state.selection) && (VV.dispatch(SV(VV.state, FV)), !0)
    }

    function IG(VV, GV) {
      return yG(VV, (FV => VV.moveByChar(FV, GV)))
    }
    const dG = VV => IG(VV, !xV(VV)),
      XG = VV => IG(VV, xV(VV));

    function MG(VV, GV) {
      return yG(VV, (FV => VV.moveByGroup(FV, GV)))
    }

    function LG(VV, GV) {
      return yG(VV, (FV => VV.moveVertically(FV, GV)))
    }
    const jG = VV => LG(VV, !1),
      RG = VV => LG(VV, !0);

    function eG(VV, GV) {
      return yG(VV, (FV => VV.moveVertically(FV, GV, FG(VV).height)))
    }
    const gG = VV => eG(VV, !1),
      YG = VV => eG(VV, !0),
      wG = VV => {
        let {
          state: GV,
          dispatch: FV
        } = VV;
        return FV(SV(GV, {
          anchor: 0
        })), !0
      },
      oG = VV => {
        let {
          state: GV,
          dispatch: FV
        } = VV;
        return FV(SV(GV, {
          anchor: GV.doc.length
        })), !0
      },
      OG = VV => {
        let {
          state: GV,
          dispatch: FV
        } = VV;
        return FV(SV(GV, {
          anchor: GV.selection.main.anchor,
          head: 0
        })), !0
      },
      tG = VV => {
        let {
          state: GV,
          dispatch: FV
        } = VV;
        return FV(SV(GV, {
          anchor: GV.selection.main.anchor,
          head: GV.doc.length
        })), !0
      };

    function qG(VV, GV) {
      let {
        state: FV
      } = VV, kV = FV.selection, iV = FV.selection.ranges.slice();
      for (let lV of FV.selection.ranges) {
        let kV = FV.doc.lineAt(lV.head);
        if (GV ? kV.to < VV.state.doc.length : kV.from > 0)
          for (let FV = lV;;) {
            let lV = VV.moveVertically(FV, GV);
            if (lV.head < kV.from || lV.head > kV.to) {
              iV.some((VV => VV.head == lV.head)) || iV.push(lV);
              break
            }
            if (lV.head == FV.head) break;
            FV = lV
          }
      }
      return iV.length != kV.ranges.length && (VV.dispatch(SV(FV, fV.k.create(iV, iV.length - 1))), !0)
    }

    function AG(VV, GV) {
      if (VV.state.readOnly) return !1;
      let FV = "delete.selection",
        {
          state: kV
        } = VV,
        iV = kV.changeByRange((kV => {
          let {
            from: iV,
            to: lV
          } = kV;
          if (iV == lV) {
            let fV = GV(kV);
            fV < iV ? (FV = "delete.backward", fV = TG(VV, fV, !1)) : fV > iV && (FV = "delete.forward", fV = TG(VV, fV, !0)), iV = Math.min(iV, fV), lV = Math.max(lV, fV)
          } else iV = TG(VV, iV, !1), lV = TG(VV, lV, !0);
          return iV == lV ? {
            range: kV
          } : {
            changes: {
              from: iV,
              to: lV
            },
            range: fV.k.cursor(iV, iV < kV.head ? -1 : 1)
          }
        }));
      return !iV.changes.empty && (VV.dispatch(kV.update(iV, {
        scrollIntoView: !0,
        userEvent: FV,
        effects: "delete.selection" == FV ? KV.l.announce.of(kV.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function TG(VV, GV, FV) {
      if (VV instanceof KV.l)
        for (let kV of VV.state.facet(KV.l.atomicRanges).map((GV => GV(VV)))) kV.between(GV, GV, ((VV, kV) => {
          VV < GV && kV > GV && (GV = FV ? kV : VV)
        }));
      return GV
    }
    const cG = (VV, GV, FV) => AG(VV, (kV => {
        let iV, lV, KV = kV.from,
          {
            state: IV
          } = VV,
          dV = IV.doc.lineAt(KV);
        if (FV && !GV && KV > dV.from && KV < dV.from + 200 && !/[^ \t]/.test(iV = dV.text.slice(0, KV - dV.from))) {
          if ("\t" == iV[iV.length - 1]) return KV - 1;
          let VV = (0, fV.Y)(iV, IV.tabSize) % (0, yV.N)(IV) || (0, yV.N)(IV);
          for (let GV = 0; GV < VV && " " == iV[iV.length - 1 - GV]; GV++) KV--;
          lV = KV
        } else lV = (0, fV.$)(dV.text, KV - dV.from, GV, GV) + dV.from, lV == KV && dV.number != (GV ? IV.doc.lines : 1) ? lV += GV ? 1 : -1 : !GV && /[\ufe00-\ufe0f]/.test(dV.text.slice(lV - dV.from, KV - dV.from)) && (lV = (0, fV.$)(dV.text, lV - dV.from, !1, !1) + dV.from);
        return lV
      })),
      pG = VV => cG(VV, !1, !0),
      aG = VV => cG(VV, !0, !1),
      BG = (VV, GV) => AG(VV, (FV => {
        let kV = FV.head,
          {
            state: iV
          } = VV,
          lV = iV.doc.lineAt(kV),
          KV = iV.charCategorizer(kV);
        for (let VV = null;;) {
          if (kV == (GV ? lV.to : lV.from)) {
            kV == FV.head && lV.number != (GV ? iV.doc.lines : 1) && (kV += GV ? 1 : -1);
            break
          }
          let yV = (0, fV.$)(lV.text, kV - lV.from, GV) + lV.from,
            IV = lV.text.slice(Math.min(kV, yV) - lV.from, Math.max(kV, yV) - lV.from),
            dV = KV(IV);
          if (null != VV && dV != VV) break;
          " " == IV && kV == FV.head || (VV = dV), kV = yV
        }
        return kV
      })),
      mG = VV => BG(VV, !1);

    function DG(VV) {
      let GV = [],
        FV = -1;
      for (let kV of VV.selection.ranges) {
        let iV = VV.doc.lineAt(kV.from),
          lV = VV.doc.lineAt(kV.to);
        if (kV.empty || kV.to != lV.from || (lV = VV.doc.lineAt(kV.to - 1)), FV >= iV.number) {
          let VV = GV[GV.length - 1];
          VV.to = lV.to, VV.ranges.push(kV)
        } else GV.push({
          from: iV.from,
          to: lV.to,
          ranges: [kV]
        });
        FV = lV.number + 1
      }
      return GV
    }

    function CG(VV, GV, FV) {
      if (VV.readOnly) return !1;
      let kV = [],
        iV = [];
      for (let lV of DG(VV)) {
        if (FV ? lV.to == VV.doc.length : 0 == lV.from) continue;
        let GV = VV.doc.lineAt(FV ? lV.to + 1 : lV.from - 1),
          KV = GV.length + 1;
        if (FV) {
          kV.push({
            from: lV.to,
            to: GV.to
          }, {
            from: lV.from,
            insert: GV.text + VV.lineBreak
          });
          for (let GV of lV.ranges) iV.push(fV.k.range(Math.min(VV.doc.length, GV.anchor + KV), Math.min(VV.doc.length, GV.head + KV)))
        } else {
          kV.push({
            from: GV.from,
            to: lV.from
          }, {
            from: lV.to,
            insert: VV.lineBreak + GV.text
          });
          for (let VV of lV.ranges) iV.push(fV.k.range(VV.anchor - KV, VV.head - KV))
        }
      }
      return !!kV.length && (GV(VV.update({
        changes: kV,
        scrollIntoView: !0,
        selection: fV.k.create(iV, VV.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function UG(VV, GV, FV) {
      if (VV.readOnly) return !1;
      let kV = [];
      for (let lV of DG(VV)) FV ? kV.push({
        from: lV.from,
        insert: VV.doc.slice(lV.from, lV.to) + VV.lineBreak
      }) : kV.push({
        from: lV.to,
        insert: VV.lineBreak + VV.doc.slice(lV.from, lV.to)
      });
      let iV = VV.changes(kV);
      return GV(VV.update({
        changes: iV,
        selection: VV.selection.map(iV, FV ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const JG = EG(!1);

    function EG(VV) {
      return GV => {
        let {
          state: FV,
          dispatch: kV
        } = GV;
        if (FV.readOnly) return !1;
        let iV = FV.changeByRange((GV => {
          let {
            from: kV,
            to: iV
          } = GV, lV = FV.doc.lineAt(kV), KV = !VV && kV == iV && function(VV, GV) {
            if (/\(\)|\[\]|\{\}/.test(VV.sliceDoc(GV - 1, GV + 1))) return {
              from: GV,
              to: GV
            };
            let FV, kV = (0, yV.ib)(VV).resolveInner(GV),
              iV = kV.childBefore(GV),
              lV = kV.childAfter(GV);
            return iV && lV && iV.to <= GV && lV.from >= GV && (FV = iV.type.prop(IV.k.closedBy)) && FV.indexOf(lV.name) > -1 && VV.doc.lineAt(iV.to).from == VV.doc.lineAt(lV.from).from && !/\S/.test(VV.sliceDoc(iV.to, lV.from)) ? {
              from: iV.to,
              to: lV.from
            } : null
          }(FV, kV);
          VV && (kV = iV = (iV <= lV.to ? lV : FV.doc.lineAt(iV)).to);
          let dV = new yV.g(FV, {
              simulateBreak: kV,
              simulateDoubleBreak: !!KV
            }),
            XV = (0, yV.O)(dV, kV);
          for (null == XV && (XV = (0, fV.Y)(/^\s*/.exec(FV.doc.lineAt(kV).text)[0], FV.tabSize)); iV < lV.to && /\s/.test(lV.text[iV - lV.from]);) iV++;
          KV ? ({
            from: kV,
            to: iV
          } = KV) : kV > lV.from && kV < lV.from + 100 && !/\S/.test(lV.text.slice(0, kV)) && (kV = lV.from);
          let MV = ["", (0, yV.V)(FV, XV)];
          return KV && MV.push((0, yV.V)(FV, dV.lineIndent(lV.from, -1))), {
            changes: {
              from: kV,
              to: iV,
              insert: fV.J.of(MV)
            },
            range: fV.k.cursor(kV + 1 + MV[1].length)
          }
        }));
        return kV(FV.update(iV, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function uG(VV, GV) {
      let FV = -1;
      return VV.changeByRange((kV => {
        let iV = [];
        for (let fV = kV.from; fV <= kV.to;) {
          let lV = VV.doc.lineAt(fV);
          lV.number > FV && (kV.empty || kV.to > lV.from) && (GV(lV, iV, kV), FV = lV.number), fV = lV.to + 1
        }
        let lV = VV.changes(iV);
        return {
          changes: iV,
          range: fV.k.range(lV.mapPos(kV.anchor, 1), lV.mapPos(kV.head, 1))
        }
      }))
    }
    const rG = VV => {
        let {
          state: GV,
          dispatch: FV
        } = VV;
        return !GV.readOnly && (FV(GV.update(uG(GV, ((VV, FV) => {
          FV.push({
            from: VV.from,
            insert: GV.facet(yV.W)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      ZG = VV => {
        let {
          state: GV,
          dispatch: FV
        } = VV;
        return !GV.readOnly && (FV(GV.update(uG(GV, ((VV, FV) => {
          let kV = /^\s*/.exec(VV.text)[0];
          if (!kV) return;
          let iV = (0, fV.Y)(kV, GV.tabSize),
            lV = 0,
            KV = (0, yV.V)(GV, Math.max(0, iV - (0, yV.N)(GV)));
          for (; lV < kV.length && lV < KV.length && kV.charCodeAt(lV) == KV.charCodeAt(lV);) lV++;
          FV.push({
            from: VV.from + lV,
            to: VV.from + kV.length,
            insert: KV.slice(lV)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      WG = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: VV => PV(VV, (GV => hV(VV.state, GV, !xV(VV)))),
        shift: VV => yG(VV, (GV => hV(VV.state, GV, !xV(VV))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: VV => PV(VV, (GV => hV(VV.state, GV, xV(VV)))),
        shift: VV => yG(VV, (GV => hV(VV.state, GV, xV(VV))))
      }, {
        key: "Alt-ArrowUp",
        run: VV => {
          let {
            state: GV,
            dispatch: FV
          } = VV;
          return CG(GV, FV, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: VV => {
          let {
            state: GV,
            dispatch: FV
          } = VV;
          return UG(GV, FV, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: VV => {
          let {
            state: GV,
            dispatch: FV
          } = VV;
          return CG(GV, FV, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: VV => {
          let {
            state: GV,
            dispatch: FV
          } = VV;
          return UG(GV, FV, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: VV => qG(VV, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: VV => qG(VV, !0)
      }, {
        key: "Escape",
        run: VV => {
          let {
            state: GV,
            dispatch: FV
          } = VV, kV = GV.selection, iV = null;
          return kV.ranges.length > 1 ? iV = fV.k.create([kV.main]) : kV.main.empty || (iV = fV.k.create([fV.k.cursor(kV.main.head)])), !!iV && (FV(SV(GV, iV)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: EG(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: VV => {
          let {
            state: GV,
            dispatch: FV
          } = VV, kV = DG(GV).map((VV => {
            let {
              from: FV,
              to: kV
            } = VV;
            return fV.k.range(FV, Math.min(kV + 1, GV.doc.length))
          }));
          return FV(GV.update({
            selection: fV.k.create(kV),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: VV => {
          let {
            state: GV,
            dispatch: FV
          } = VV, kV = vV(GV.selection, (VV => {
            let FV = (0, yV.ib)(GV),
              kV = FV.resolveStack(VV.from, 1);
            if (VV.empty) {
              let GV = FV.resolveStack(VV.from, -1);
              GV.node.from >= kV.node.from && GV.node.to <= kV.node.to && (kV = GV)
            }
            for (let GV = kV; GV; GV = GV.next) {
              let {
                node: FV
              } = GV;
              if ((FV.from < VV.from && FV.to >= VV.to || FV.to > VV.to && FV.from <= VV.from) && GV.next) return fV.k.range(FV.to, FV.from)
            }
            return VV
          }));
          return !kV.eq(GV.selection) && (FV(SV(GV, kV)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: ZG
      }, {
        key: "Mod-]",
        run: rG
      }, {
        key: "Mod-Alt-\\",
        run: VV => {
          let {
            state: GV,
            dispatch: FV
          } = VV;
          if (GV.readOnly) return !1;
          let kV = Object.create(null),
            iV = new yV.g(GV, {
              overrideIndentation: VV => {
                let GV = kV[VV];
                return null == GV ? -1 : GV
              }
            }),
            lV = uG(GV, ((VV, FV, lV) => {
              let fV = (0, yV.O)(iV, VV.from);
              if (null == fV) return;
              /\S/.test(VV.text) || (fV = 0);
              let KV = /^\s*/.exec(VV.text)[0],
                IV = (0, yV.V)(GV, fV);
              (KV != IV || lV.from < VV.from + KV.length) && (kV[VV.from] = fV, FV.push({
                from: VV.from,
                to: VV.from + KV.length,
                insert: IV
              }))
            }));
          return lV.changes.empty || FV(GV.update(lV, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: VV => {
          if (VV.state.readOnly) return !1;
          let {
            state: GV
          } = VV, FV = GV.changes(DG(GV).map((VV => {
            let {
              from: FV,
              to: kV
            } = VV;
            return FV > 0 ? FV-- : kV < GV.doc.length && kV++, {
              from: FV,
              to: kV
            }
          }))), kV = vV(GV.selection, (GV => {
            let FV;
            if (VV.lineWrapping) {
              let kV = VV.lineBlockAt(GV.head),
                iV = VV.coordsAtPos(GV.head, GV.assoc || 1);
              iV && (FV = kV.bottom + VV.documentTop - iV.bottom + VV.defaultLineHeight / 2)
            }
            return VV.moveVertically(GV, !0, FV)
          })).map(FV);
          return VV.dispatch({
            changes: FV,
            selection: kV,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: VV => {
          let {
            state: GV,
            dispatch: FV
          } = VV;
          return KG(GV, FV, !1)
        }
      }, {
        key: "Mod-/",
        run: VV => {
          let {
            state: GV
          } = VV, FV = GV.doc.lineAt(GV.selection.main.from), kV = jV(VV.state, FV.from);
          return kV.line ? XV(VV) : !!kV.block && LV(VV)
        }
      }, {
        key: "Alt-A",
        run: MV
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: VV => (VV.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: sV,
        shift: dG,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: VV => zV(VV, !xV(VV)),
        shift: VV => MG(VV, !xV(VV)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: VV => PV(VV, (GV => fG(VV, GV, !xV(VV)))),
        shift: VV => yG(VV, (GV => fG(VV, GV, !xV(VV)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: NV,
        shift: XG,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: VV => zV(VV, xV(VV)),
        shift: VV => MG(VV, xV(VV)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: VV => PV(VV, (GV => fG(VV, GV, xV(VV)))),
        shift: VV => yG(VV, (GV => fG(VV, GV, xV(VV)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: VG,
        shift: jG,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: wG,
        shift: OG
      }, {
        mac: "Ctrl-ArrowUp",
        run: iG,
        shift: gG
      }, {
        key: "ArrowDown",
        run: GG,
        shift: RG,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: oG,
        shift: tG
      }, {
        mac: "Ctrl-ArrowDown",
        run: lG,
        shift: YG
      }, {
        key: "PageUp",
        run: iG,
        shift: gG
      }, {
        key: "PageDown",
        run: lG,
        shift: YG
      }, {
        key: "Home",
        run: VV => PV(VV, (GV => fG(VV, GV, !1))),
        shift: VV => yG(VV, (GV => fG(VV, GV, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: wG,
        shift: OG
      }, {
        key: "End",
        run: VV => PV(VV, (GV => fG(VV, GV, !0))),
        shift: VV => yG(VV, (GV => fG(VV, GV, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: oG,
        shift: tG
      }, {
        key: "Enter",
        run: JG,
        shift: JG
      }, {
        key: "Mod-a",
        run: VV => {
          let {
            state: GV,
            dispatch: FV
          } = VV;
          return FV(GV.update({
            selection: {
              anchor: 0,
              head: GV.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: pG,
        shift: pG,
        preventDefault: !0
      }, {
        key: "Delete",
        run: aG,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: mG,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: VV => BG(VV, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: VV => AG(VV, (GV => {
          let FV = VV.moveToLineBoundary(GV, !1).head;
          return GV.head > FV ? FV : Math.max(0, GV.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: VV => AG(VV, (GV => {
          let FV = VV.moveToLineBoundary(GV, !0).head;
          return GV.head < FV ? FV : Math.min(VV.state.doc.length, GV.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: sV,
        shift: dG,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: NV,
        shift: XG
      }, {
        key: "Ctrl-p",
        run: VG,
        shift: jG
      }, {
        key: "Ctrl-n",
        run: GG,
        shift: RG
      }, {
        key: "Ctrl-a",
        run: VV => PV(VV, (GV => fV.k.cursor(VV.lineBlockAt(GV.head).from, 1))),
        shift: VV => yG(VV, (GV => fV.k.cursor(VV.lineBlockAt(GV.head).from)))
      }, {
        key: "Ctrl-e",
        run: VV => PV(VV, (GV => fV.k.cursor(VV.lineBlockAt(GV.head).to, -1))),
        shift: VV => yG(VV, (GV => fV.k.cursor(VV.lineBlockAt(GV.head).to)))
      }, {
        key: "Ctrl-d",
        run: aG
      }, {
        key: "Ctrl-h",
        run: pG
      }, {
        key: "Ctrl-k",
        run: VV => AG(VV, (GV => {
          let FV = VV.lineBlockAt(GV.head).to;
          return GV.head < FV ? FV : Math.min(VV.state.doc.length, GV.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: mG
      }, {
        key: "Ctrl-o",
        run: VV => {
          let {
            state: GV,
            dispatch: FV
          } = VV;
          if (GV.readOnly) return !1;
          let kV = GV.changeByRange((VV => ({
            changes: {
              from: VV.from,
              to: VV.to,
              insert: fV.J.of(["", ""])
            },
            range: fV.k.cursor(VV.from)
          })));
          return FV(GV.update(kV, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: VV => {
          let {
            state: GV,
            dispatch: FV
          } = VV;
          if (GV.readOnly) return !1;
          let kV = GV.changeByRange((VV => {
            if (!VV.empty || 0 == VV.from || VV.from == GV.doc.length) return {
              range: VV
            };
            let FV = VV.from,
              kV = GV.doc.lineAt(FV),
              iV = FV == kV.from ? FV - 1 : (0, fV.$)(kV.text, FV - kV.from, !1) + kV.from,
              lV = FV == kV.to ? FV + 1 : (0, fV.$)(kV.text, FV - kV.from, !0) + kV.from;
            return {
              changes: {
                from: iV,
                to: lV,
                insert: GV.doc.slice(FV, lV).append(GV.doc.slice(iV, FV))
              },
              range: fV.k.cursor(lV)
            }
          }));
          return !kV.changes.empty && (FV(GV.update(kV, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: lG
      }].map((VV => ({
        mac: VV.key,
        run: VV.run,
        shift: VV.shift
      }))))),
      vG = {
        key: "Tab",
        run: rG,
        shift: ZG
      };
    var SG = FV(54504),
      PG = FV(54454),
      HG = FV(54512),
      nG = function(VV) {
        void 0 === VV && (VV = {});
        var {
          crosshairCursor: GV = !1
        } = VV, FV = [];
        !1 !== VV.closeBracketsKeymap && (FV = FV.concat(PG.f)), !1 !== VV.defaultKeymap && (FV = FV.concat(WG)), !1 !== VV.searchKeymap && (FV = FV.concat(SG.j)), !1 !== VV.historyKeymap && (FV = FV.concat(WV)), !1 !== VV.foldKeymap && (FV = FV.concat(yV.H)), !1 !== VV.completionKeymap && (FV = FV.concat(PG.n)), !1 !== VV.lintKeymap && (FV = FV.concat(HG.c));
        var kV = [];
        return !1 !== VV.lineNumbers && kV.push((0, KV.cb)()), !1 !== VV.highlightActiveLineGutter && kV.push((0, KV.Q)()), !1 !== VV.highlightSpecialChars && kV.push((0, KV.X)()), !1 !== VV.history && kV.push(function() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [tV, OV.of(VV), KV.l.domEventHandlers({
            beforeinput(VV, GV) {
              let FV = "historyUndo" == VV.inputType ? AV : "historyRedo" == VV.inputType ? TV : null;
              return !!FV && (VV.preventDefault(), FV(GV))
            }
          })]
        }()), !1 !== VV.foldGutter && kV.push((0, yV.B)()), !1 !== VV.drawSelection && kV.push((0, KV.C)()), !1 !== VV.dropCursor && kV.push((0, KV.G)()), !1 !== VV.allowMultipleSelections && kV.push(fV.n.allowMultipleSelections.of(!0)), !1 !== VV.indentOnInput && kV.push((0, yV.R)()), !1 !== VV.syntaxHighlighting && kV.push((0, yV.bb)(yV.s, {
          fallback: !0
        })), !1 !== VV.bracketMatching && kV.push((0, yV.n)()), !1 !== VV.closeBrackets && kV.push((0, PG.i)()), !1 !== VV.autocompletion && kV.push((0, PG.d)()), !1 !== VV.rectangularSelection && kV.push((0, KV.ib)()), !1 !== GV && kV.push((0, KV.y)()), !1 !== VV.highlightActiveLine && kV.push((0, KV.T)()), !1 !== VV.highlightSelectionMatches && kV.push((0, SG.h)()), VV.tabSize && "number" === typeof VV.tabSize && kV.push(yV.W.of(" ".repeat(VV.tabSize))), kV.concat([KV.bb.of(FV.flat())]).filter(Boolean)
      },
      xG = FV(54490);
    const sG = "#e5c07b",
      NG = "#e06c75",
      zG = "#56b6c2",
      bG = "#ffffff",
      hG = "#abb2bf",
      QG = "#7d8799",
      VF = "#61afef",
      GF = "#98c379",
      FF = "#d19a66",
      kF = "#c678dd",
      iF = "#21252b",
      lF = "#2c313a",
      fF = "#282c34",
      KF = "#353a42",
      yF = "#3E4451",
      IF = "#528bff",
      dF = KV.l.theme({
        "&": {
          color: hG,
          backgroundColor: fF
        },
        ".cm-content": {
          caretColor: IF
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: IF
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: yF
        },
        ".cm-panels": {
          backgroundColor: iF,
          color: hG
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
          backgroundColor: fF,
          color: QG,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: lF
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: KF
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: KF,
          borderBottomColor: KF
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: lF,
            color: hG
          }
        }
      }, {
        dark: !0
      }),
      XF = yV.d.define([{
        tag: xG.m.keyword,
        color: kF
      }, {
        tag: [xG.m.name, xG.m.deleted, xG.m.character, xG.m.propertyName, xG.m.macroName],
        color: NG
      }, {
        tag: [xG.m.function(xG.m.variableName), xG.m.labelName],
        color: VF
      }, {
        tag: [xG.m.color, xG.m.constant(xG.m.name), xG.m.standard(xG.m.name)],
        color: FF
      }, {
        tag: [xG.m.definition(xG.m.name), xG.m.separator],
        color: hG
      }, {
        tag: [xG.m.typeName, xG.m.className, xG.m.number, xG.m.changed, xG.m.annotation, xG.m.modifier, xG.m.self, xG.m.namespace],
        color: sG
      }, {
        tag: [xG.m.operator, xG.m.operatorKeyword, xG.m.url, xG.m.escape, xG.m.regexp, xG.m.link, xG.m.special(xG.m.string)],
        color: zG
      }, {
        tag: [xG.m.meta, xG.m.comment],
        color: QG
      }, {
        tag: xG.m.strong,
        fontWeight: "bold"
      }, {
        tag: xG.m.emphasis,
        fontStyle: "italic"
      }, {
        tag: xG.m.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: xG.m.link,
        color: QG,
        textDecoration: "underline"
      }, {
        tag: xG.m.heading,
        fontWeight: "bold",
        color: NG
      }, {
        tag: [xG.m.atom, xG.m.bool, xG.m.special(xG.m.variableName)],
        color: FF
      }, {
        tag: [xG.m.processingInstruction, xG.m.string, xG.m.inserted],
        color: GF
      }, {
        tag: xG.m.invalid,
        color: bG
      }]),
      MF = [dF, (0, yV.bb)(XF)];
    var LF = KV.l.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class jF {
      constructor(VV, GV) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = GV, this.timeoutMS = GV, this.callbacks.push(VV)
      }
      PX() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var VV = this.callbacks.slice();
          this.callbacks.length = 0, VV.forEach((VV => {
            try {
              VV()
            } catch (GV) {
              console.error("TimeoutLatch callback error:", GV)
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
    class RF {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(VV) {
        this.latches.add(VV), this.start()
      }
      remove(VV) {
        this.latches.delete(VV), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((VV => {
            VV.PX(), VV.isDone && this.remove(VV)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var eF = null,
      gF = fV.b.define(),
      YF = [];

    function wF(VV) {
      var {
        value: GV,
        selection: FV,
        onChange: kV,
        onStatistics: iV,
        onCreateEditor: yV,
        onUpdate: IV,
        extensions: dV = YF,
        autoFocus: XV,
        theme: MV = "light",
        height: LV = null,
        minHeight: jV = null,
        maxHeight: RV = null,
        width: eV = null,
        minWidth: gV = null,
        maxWidth: YV = null,
        placeholder: wV = "",
        editable: oV = !0,
        readOnly: OV = !1,
        indentWithTab: tV = !0,
        basicSetup: qV = !0,
        root: AV,
        initialState: TV
      } = VV, [cV, pV] = (0, lV.useState)(), [aV, BV] = (0, lV.useState)(), [mV, DV] = (0, lV.useState)(), CV = (0, lV.useState)((() => ({
        current: null
      })))[0], UV = (0, lV.useState)((() => ({
        current: null
      })))[0], JV = KV.l.theme({
        "&": {
          height: LV,
          minHeight: jV,
          maxHeight: RV,
          width: eV,
          minWidth: gV,
          maxWidth: YV
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), EV = KV.l.updateListener.of((VV => {
        if (VV.docChanged && "function" === typeof kV && !VV.transactions.some((VV => VV.annotation(gF)))) {
          CV.current ? CV.current.reset() : (CV.current = new jF((() => {
            if (UV.current) {
              var VV = UV.current;
              UV.current = null, VV()
            }
            CV.current = null
          }), 200), ("undefined" === typeof window ? new RF : (eF || (eF = new RF), eF)).add(CV.current));
          var GV = VV.state.doc.toString();
          kV(GV, VV)
        }
        iV && iV((VV => ({
          line: VV.state.doc.lineAt(VV.state.selection.main.from),
          lineCount: VV.state.doc.lines,
          lineBreak: VV.state.lineBreak,
          length: VV.state.doc.length,
          readOnly: VV.state.readOnly,
          tabSize: VV.state.tabSize,
          selection: VV.state.selection,
          selectionAsSingle: VV.state.selection.asSingle().main,
          ranges: VV.state.selection.ranges,
          selectionCode: VV.state.sliceDoc(VV.state.selection.main.from, VV.state.selection.main.to),
          selections: VV.state.selection.ranges.map((GV => VV.state.sliceDoc(GV.from, GV.to))),
          selectedText: VV.state.selection.ranges.some((VV => !VV.empty))
        }))(VV))
      })), uV = function(VV) {
        void 0 === VV && (VV = {});
        var {
          indentWithTab: GV = !0,
          editable: FV = !0,
          readOnly: kV = !1,
          theme: iV = "light",
          placeholder: lV = "",
          basicSetup: yV = !0
        } = VV, IV = [];
        switch (GV && IV.unshift(KV.bb.of([vG])), yV && ("boolean" === typeof yV ? IV.unshift(nG()) : IV.unshift(nG(yV))), lV && IV.unshift((0, KV.fb)(lV)), iV) {
          case "light":
            IV.push(LF);
            break;
          case "dark":
            IV.push(MF);
            break;
          case "none":
            break;
          default:
            IV.push(iV)
        }
        return !1 === FV && IV.push(KV.l.editable.of(!1)), kV && IV.push(fV.n.readOnly.of(!0)), [...IV]
      }({
        theme: MV,
        editable: oV,
        readOnly: OV,
        placeholder: wV,
        indentWithTab: tV,
        basicSetup: qV
      }), rV = [EV, JV, ...uV];
      return IV && "function" === typeof IV && rV.push(KV.l.updateListener.of(IV)), rV = rV.concat(dV), (0, lV.useLayoutEffect)((() => {
        if (cV && !mV) {
          var VV = {
              doc: GV,
              selection: FV,
              extensions: rV
            },
            kV = TV ? fV.n.fromJSON(TV.json, VV, TV.fields) : fV.n.create(VV);
          if (DV(kV), !aV) {
            var iV = new KV.l({
              state: kV,
              parent: cV,
              root: AV
            });
            BV(iV), yV && yV(iV, kV)
          }
        }
        return () => {
          aV && (DV(void 0), BV(void 0))
        }
      }), [cV, mV]), (0, lV.useEffect)((() => {
        VV.container && pV(VV.container)
      }), [VV.container]), (0, lV.useEffect)((() => () => {
        aV && (aV.destroy(), BV(void 0)), CV.current && (CV.current.cancel(), CV.current = null)
      }), [aV]), (0, lV.useEffect)((() => {
        XV && aV && aV.focus()
      }), [XV, aV]), (0, lV.useEffect)((() => {
        aV && aV.dispatch({
          effects: fV.C.reconfigure.of(rV)
        })
      }), [MV, dV, LV, jV, RV, eV, gV, YV, wV, oV, OV, tV, qV, kV, IV]), (0, lV.useEffect)((() => {
        if (void 0 !== GV) {
          var VV = aV ? aV.state.doc.toString() : "";
          if (aV && GV !== VV) {
            var FV = () => {
              aV && GV !== aV.state.doc.toString() && aV.dispatch({
                changes: {
                  from: 0,
                  to: aV.state.doc.toString().length,
                  insert: GV || ""
                },
                annotations: [gF.of(!0)]
              })
            };
            CV.current && !CV.current.isDone ? UV.current = FV : FV()
          }
        }
      }), [GV, aV]), {
        state: mV,
        setState: DV,
        view: aV,
        setView: BV,
        container: cV,
        setContainer: pV
      }
    }
    var oF = FV(1444),
      OF = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      tF = (0, lV.forwardRef)(((VV, GV) => {
        var {
          className: FV,
          value: fV = "",
          selection: KV,
          extensions: yV = [],
          onChange: IV,
          onStatistics: dV,
          onCreateEditor: XV,
          onUpdate: MV,
          autoFocus: LV,
          theme: jV = "light",
          height: RV,
          minHeight: eV,
          maxHeight: gV,
          width: YV,
          minWidth: wV,
          maxWidth: oV,
          basicSetup: OV,
          placeholder: tV,
          indentWithTab: qV,
          editable: AV,
          readOnly: TV,
          root: cV,
          initialState: pV
        } = VV, aV = (0, iV.e)(VV, OF), BV = (0, lV.useRef)(null), {
          state: mV,
          view: DV,
          container: CV,
          setContainer: UV
        } = wF({
          root: cV,
          value: fV,
          autoFocus: LV,
          theme: jV,
          height: RV,
          minHeight: eV,
          maxHeight: gV,
          width: YV,
          minWidth: wV,
          maxWidth: oV,
          basicSetup: OV,
          placeholder: tV,
          indentWithTab: qV,
          editable: AV,
          readOnly: TV,
          selection: KV,
          onChange: IV,
          onStatistics: dV,
          onCreateEditor: XV,
          onUpdate: MV,
          extensions: yV,
          initialState: pV
        });
        (0, lV.useImperativeHandle)(GV, (() => ({
          editor: BV.current,
          state: mV,
          view: DV
        })), [BV, CV, mV, DV]);
        var JV = (0, lV.useCallback)((VV => {
          BV.current = VV, UV(VV)
        }), [UV]);
        if ("string" !== typeof fV) throw new Error("value must be typeof string but got " + typeof fV);
        var EV = "string" === typeof jV ? "cm-theme-" + jV : "cm-theme";
        return (0, oF.jsx)("div", (0, kV.e)({
          ref: JV,
          className: EV + (FV ? " " + FV : "")
        }, aV))
      }));
    tF.displayName = "CodeMirror";
    const qF = tF
  },
  54477: (VV, GV, FV) => {
    function kV() {
      var VV = arguments[0];
      "string" == typeof VV && (VV = document.createElement(VV));
      var GV = 1,
        FV = arguments[1];
      if (FV && "object" == typeof FV && null == FV.nodeType && !Array.isArray(FV)) {
        for (var kV in FV)
          if (Object.prototype.hasOwnProperty.call(FV, kV)) {
            var lV = FV[kV];
            "string" == typeof lV ? VV.setAttribute(kV, lV) : null != lV && (VV[kV] = lV)
          } GV++
      }
      for (; GV < arguments.length; GV++) iV(VV, arguments[GV]);
      return VV
    }

    function iV(VV, GV) {
      if ("string" == typeof GV) VV.appendChild(document.createTextNode(GV));
      else if (null == GV);
      else if (null != GV.nodeType) VV.appendChild(GV);
      else {
        if (!Array.isArray(GV)) throw new RangeError("Unsupported child node: " + GV);
        for (var FV = 0; FV < GV.length; FV++) iV(VV, GV[FV])
      }
    }
    FV.d(GV, {
      e: () => kV
    })
  },
  54469: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV
    });
    const kV = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      iV = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      lV = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class fV {
      constructor(VV, GV) {
        this.rules = [];
        let {
          finish: FV
        } = GV || {};

        function kV(VV) {
          return /^@/.test(VV) ? [VV] : VV.split(/,\s*/)
        }

        function iV(VV, GV, lV, fV) {
          let KV = [],
            yV = /^@(\w+)\b/.exec(VV[0]),
            IV = yV && "keyframes" == yV[1];
          if (yV && null == GV) return lV.push(VV[0] + ";");
          for (let FV in GV) {
            let fV = GV[FV];
            if (/&/.test(FV)) iV(FV.split(/,\s*/).map((GV => VV.map((VV => GV.replace(/&/, VV))))).reduce(((VV, GV) => VV.concat(GV))), fV, lV);
            else if (fV && "object" == typeof fV) {
              if (!yV) throw new RangeError("The value of a property (" + FV + ") should be a primitive value.");
              iV(kV(FV), fV, KV, IV)
            } else null != fV && KV.push(FV.replace(/_.*/, "").replace(/[A-Z]/g, (VV => "-" + VV.toLowerCase())) + ": " + fV + ";")
          }(KV.length || IV) && lV.push((!FV || yV || fV ? VV : VV.map(FV)).join(", ") + " {" + KV.join(" ") + "}")
        }
        for (let lV in VV) iV(kV(lV), VV[lV], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let VV = lV[kV] || 1;
        return lV[kV] = VV + 1, "\u037c" + VV.toString(36)
      }
      static mount(VV, GV, FV) {
        let kV = VV[iV],
          lV = FV && FV.nonce;
        kV ? lV && kV.setNonce(lV) : kV = new yV(VV, lV), kV.mount(Array.isArray(GV) ? GV : [GV], VV)
      }
    }
    let KV = new Map;
    class yV {
      constructor(VV, GV) {
        let FV = VV.ownerDocument || VV,
          kV = FV.defaultView;
        if (!VV.head && VV.adoptedStyleSheets && kV.CSSStyleSheet) {
          let GV = KV.get(FV);
          if (GV) return VV[iV] = GV;
          this.sheet = new kV.CSSStyleSheet, KV.set(FV, this)
        } else this.styleTag = FV.createElement("style"), GV && this.styleTag.setAttribute("nonce", GV);
        this.modules = [], VV[iV] = this
      }
      mount(VV, GV) {
        let FV = this.sheet,
          kV = 0,
          iV = 0;
        for (let lV = 0; lV < VV.length; lV++) {
          let GV = VV[lV],
            fV = this.modules.indexOf(GV);
          if (fV < iV && fV > -1 && (this.modules.splice(fV, 1), iV--, fV = -1), -1 == fV) {
            if (this.modules.splice(iV++, 0, GV), FV)
              for (let VV = 0; VV < GV.rules.length; VV++) FV.insertRule(GV.rules[VV], kV++)
          } else {
            for (; iV < fV;) kV += this.modules[iV++].rules.length;
            kV += GV.rules.length, iV++
          }
        }
        if (FV) GV.adoptedStyleSheets.indexOf(this.sheet) < 0 && (GV.adoptedStyleSheets = [this.sheet, ...GV.adoptedStyleSheets]);
        else {
          let VV = "";
          for (let GV = 0; GV < this.modules.length; GV++) VV += this.modules[GV].getRules() + "\n";
          this.styleTag.textContent = VV;
          let FV = GV.head || GV;
          this.styleTag.parentNode != FV && FV.insertBefore(this.styleTag, FV.firstChild)
        }
      }
      setNonce(VV) {
        this.styleTag && this.styleTag.getAttribute("nonce") != VV && this.styleTag.setAttribute("nonce", VV)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);