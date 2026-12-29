/*! For license information please see vzkonn.168.0b70d24a.chunk.js.LICENSE.txt */
export const id = 168;
export const ids = [168];
export const modules = {
  10054: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      Graph: () => ch,
      debug: () => IB,
      default: () => SB,
      graphlib: () => kh,
      layout: () => TB,
      util: () => JB,
      version: () => kb
    });
    var xh = Object.defineProperty,
      Vh = (hh, bh, Bh) => ((hh, bh, Bh) => bh in hh ? xh(hh, bh, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Bh
      }) : hh[bh] = Bh)(hh, "symbol" != typeof bh ? bh + "" : bh, Bh),
      kh = {};
    ((hh, bh) => {
      for (var Bh in bh) xh(hh, Bh, {
        get: bh[Bh],
        enumerable: !0
      })
    })(kh, {
      Graph: () => ch,
      alg: () => Xh
    });
    var Oh = Object.defineProperty,
      vh = (hh, bh) => {
        for (var Bh in bh) Oh(hh, Bh, {
          get: bh[Bh],
          enumerable: !0
        })
      },
      Zh = class {
        constructor(hh) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, hh && (this._isDirected = !("directed" in hh) || hh.directed, this._isMultigraph = "multigraph" in hh && hh.multigraph, this._isCompound = "compound" in hh && hh.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
        }
        isDirected() {
          return this._isDirected
        }
        isMultigraph() {
          return this._isMultigraph
        }
        isCompound() {
          return this._isCompound
        }
        setGraph(hh) {
          return this._label = hh, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(hh) {
          return this._defaultNodeLabelFn = "function" != typeof hh ? () => hh : hh, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((hh => 0 === Object.keys(this._in[hh]).length))
        }
        sinks() {
          return this.nodes().filter((hh => 0 === Object.keys(this._out[hh]).length))
        }
        setNodes(hh, bh) {
          return hh.forEach((hh => {
            void 0 !== bh ? this.setNode(hh, bh) : this.setNode(hh)
          })), this
        }
        setNode(hh, bh) {
          return hh in this._nodes ? (arguments.length > 1 && (this._nodes[hh] = bh), this) : (this._nodes[hh] = arguments.length > 1 ? bh : this._defaultNodeLabelFn(hh), this._isCompound && (this._parent[hh] = "\0", this._children[hh] = {}, this._children["\0"][hh] = !0), this._in[hh] = {}, this._preds[hh] = {}, this._out[hh] = {}, this._sucs[hh] = {}, ++this._nodeCount, this)
        }
        node(hh) {
          return this._nodes[hh]
        }
        hasNode(hh) {
          return hh in this._nodes
        }
        removeNode(hh) {
          if (hh in this._nodes) {
            let bh = hh => this.removeEdge(this._edgeObjs[hh]);
            delete this._nodes[hh], this._isCompound && (this._removeFromParentsChildList(hh), delete this._parent[hh], this.children(hh).forEach((hh => {
              this.setParent(hh)
            })), delete this._children[hh]), Object.keys(this._in[hh]).forEach(bh), delete this._in[hh], delete this._preds[hh], Object.keys(this._out[hh]).forEach(bh), delete this._out[hh], delete this._sucs[hh], --this._nodeCount
          }
          return this
        }
        setParent(hh, bh) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === bh) bh = "\0";
          else {
            for (let Bh = bh += ""; void 0 !== Bh; Bh = this.parent(Bh))
              if (Bh === hh) throw new Error("Setting " + bh + " as parent of " + hh + " would create a cycle");
            this.setNode(bh)
          }
          return this.setNode(hh), this._removeFromParentsChildList(hh), this._parent[hh] = bh, this._children[bh][hh] = !0, this
        }
        parent(hh) {
          if (this._isCompound) {
            let bh = this._parent[hh];
            if ("\0" !== bh) return bh
          }
        }
        children() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let bh = this._children[hh];
            if (bh) return Object.keys(bh)
          } else {
            if ("\0" === hh) return this.nodes();
            if (this.hasNode(hh)) return []
          }
          return []
        }
        predecessors(hh) {
          let bh = this._preds[hh];
          if (bh) return Object.keys(bh)
        }
        successors(hh) {
          let bh = this._sucs[hh];
          if (bh) return Object.keys(bh)
        }
        neighbors(hh) {
          let bh = this.predecessors(hh);
          if (bh) {
            let Bh = new Set(bh),
              xh = this.successors(hh);
            if (xh)
              for (let hh of xh) Bh.add(hh);
            return Array.from(Bh.values())
          }
        }
        isLeaf(hh) {
          var bh;
          let Bh;
          return Bh = this.isDirected() ? this.successors(hh) : this.neighbors(hh), 0 === (null != (bh = null == Bh ? void 0 : Bh.length) ? bh : 0)
        }
        filterNodes(hh) {
          let bh = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          bh.setGraph(this.graph()), Object.entries(this._nodes).forEach((Bh => {
            let [xh, Vh] = Bh;
            hh(xh) && bh.setNode(xh, Vh)
          })), Object.values(this._edgeObjs).forEach((hh => {
            bh.hasNode(hh.v) && bh.hasNode(hh.w) && bh.setEdge(hh, this.edge(hh))
          }));
          let Bh = {},
            xh = hh => {
              let Vh = this.parent(hh);
              return !Vh || bh.hasNode(Vh) ? (Bh[hh] = Vh, Vh) : Vh in Bh ? Bh[Vh] : xh(Vh)
            };
          return this._isCompound && bh.nodes().forEach((hh => bh.setParent(hh, xh(hh)))), bh
        }
        setDefaultEdgeLabel(hh) {
          return this._defaultEdgeLabelFn = "function" != typeof hh ? () => hh : hh, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(hh, bh) {
          return hh.reduce(((hh, Bh) => (void 0 !== bh ? this.setEdge(hh, Bh, bh) : this.setEdge(hh, Bh), Bh))), this
        }
        setEdge(hh, bh, Bh, xh) {
          let Vh, kh, Oh, vh, Zh = !1;
          "object" == typeof hh && null !== hh && "v" in hh ? (Vh = hh.v, kh = hh.w, Oh = hh.name, 2 === arguments.length && (vh = bh, Zh = !0)) : (Vh = hh, kh = bh, Oh = xh, arguments.length > 2 && (vh = Bh, Zh = !0)), Vh = "" + Vh, kh = "" + kh, void 0 !== Oh && (Oh = "" + Oh);
          let nh = oh(this._isDirected, Vh, kh, Oh);
          if (nh in this._edgeLabels) return Zh && (this._edgeLabels[nh] = vh), this;
          if (void 0 !== Oh && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(Vh), this.setNode(kh), this._edgeLabels[nh] = Zh ? vh : this._defaultEdgeLabelFn(Vh, kh, Oh);
          let Wh = function(hh, bh, Bh, xh) {
            let Vh = "" + bh,
              kh = "" + Bh;
            if (!hh && Vh > kh) {
              let hh = Vh;
              Vh = kh, kh = hh
            }
            let Oh = {
              v: Vh,
              w: kh
            };
            return xh && (Oh.name = xh), Oh
          }(this._isDirected, Vh, kh, Oh);
          return Vh = Wh.v, kh = Wh.w, Object.freeze(Wh), this._edgeObjs[nh] = Wh, Rh(this._preds[kh], Vh), Rh(this._sucs[Vh], kh), this._in[kh][nh] = Wh, this._out[Vh][nh] = Wh, this._edgeCount++, this
        }
        edge(hh, bh, Bh) {
          let xh = 1 === arguments.length ? Wh(this._isDirected, hh) : oh(this._isDirected, hh, bh, Bh);
          return this._edgeLabels[xh]
        }
        edgeAsObj(hh, bh, Bh) {
          let xh = 1 === arguments.length ? this.edge(hh) : this.edge(hh, bh, Bh);
          return "object" != typeof xh || null === xh ? {
            label: xh
          } : xh
        }
        hasEdge(hh, bh, Bh) {
          return (1 === arguments.length ? Wh(this._isDirected, hh) : oh(this._isDirected, hh, bh, Bh)) in this._edgeLabels
        }
        removeEdge(hh, bh, Bh) {
          let xh = 1 === arguments.length ? Wh(this._isDirected, hh) : oh(this._isDirected, hh, bh, Bh),
            Vh = this._edgeObjs[xh];
          if (Vh) {
            let hh = Vh.v,
              bh = Vh.w;
            delete this._edgeLabels[xh], delete this._edgeObjs[xh], nh(this._preds[bh], hh), nh(this._sucs[hh], bh), delete this._in[bh][xh], delete this._out[hh][xh], this._edgeCount--
          }
          return this
        }
        inEdges(hh, bh) {
          return this.isDirected() ? this.filterEdges(this._in[hh], hh, bh) : this.nodeEdges(hh, bh)
        }
        outEdges(hh, bh) {
          return this.isDirected() ? this.filterEdges(this._out[hh], hh, bh) : this.nodeEdges(hh, bh)
        }
        nodeEdges(hh, bh) {
          if (hh in this._nodes) return this.filterEdges({
            ...this._in[hh],
            ...this._out[hh]
          }, hh, bh)
        }
        _removeFromParentsChildList(hh) {
          delete this._children[this._parent[hh]][hh]
        }
        filterEdges(hh, bh, Bh) {
          if (!hh) return;
          let xh = Object.values(hh);
          return Bh ? xh.filter((hh => hh.v === bh && hh.w === Bh || hh.v === Bh && hh.w === bh)) : xh
        }
      };

    function Rh(hh, bh) {
      hh[bh] ? hh[bh]++ : hh[bh] = 1
    }

    function nh(hh, bh) {
      void 0 !== hh[bh] && !--hh[bh] && delete hh[bh]
    }

    function oh(hh, bh, Bh, xh) {
      let Vh = "" + bh,
        kh = "" + Bh;
      if (!hh && Vh > kh) {
        let hh = Vh;
        Vh = kh, kh = hh
      }
      return Vh + "\x01" + kh + "\x01" + (void 0 === xh ? "\0" : xh)
    }

    function Wh(hh, bh) {
      return oh(hh, bh.v, bh.w, bh.name)
    }

    function Th(hh) {
      let bh = {
          options: {
            directed: hh.isDirected(),
            multigraph: hh.isMultigraph(),
            compound: hh.isCompound()
          },
          nodes: Hh(hh),
          edges: th(hh)
        },
        Bh = hh.graph();
      return void 0 !== Bh && (bh.value = structuredClone(Bh)), bh
    }

    function Hh(hh) {
      return hh.nodes().map((bh => {
        let Bh = hh.node(bh),
          xh = hh.parent(bh),
          Vh = {
            v: bh
          };
        return void 0 !== Bh && (Vh.value = Bh), void 0 !== xh && (Vh.parent = xh), Vh
      }))
    }

    function th(hh) {
      return hh.edges().map((bh => {
        let Bh = hh.edge(bh),
          xh = {
            v: bh.v,
            w: bh.w
          };
        return void 0 !== bh.name && (xh.name = bh.name), void 0 !== Bh && (xh.value = Bh), xh
      }))
    }

    function fh(hh) {
      let bh = new Zh(hh.options);
      return void 0 !== hh.value && bh.setGraph(hh.value), hh.nodes.forEach((hh => {
        bh.setNode(hh.v, hh.value), hh.parent && bh.setParent(hh.v, hh.parent)
      })), hh.edges.forEach((hh => {
        bh.setEdge({
          v: hh.v,
          w: hh.w,
          name: hh.name
        }, hh.value)
      })), bh
    }
    vh({}, {
      read: () => fh,
      write: () => Th
    });
    var Xh = {};
    vh(Xh, {
      CycleException: () => Ih,
      bellmanFord: () => mh,
      components: () => wh,
      dijkstra: () => ih,
      dijkstraAll: () => Yh,
      findCycles: () => Lh,
      floydWarshall: () => dh,
      isAcyclic: () => Sh,
      postorder: () => Fh,
      preorder: () => sh,
      prim: () => qh,
      shortestPaths: () => zh,
      tarjan: () => Qh,
      topsort: () => Jh
    });
    var Kh = () => 1;

    function mh(hh, bh, Bh, xh) {
      return function(hh, bh, Bh, xh) {
        let Vh, kh = {},
          Oh = 0,
          vh = hh.nodes(),
          Zh = function(hh) {
            let bh = kh[hh.v],
              xh = kh[hh.w];
            if (!bh || !xh) return;
            let Oh = Bh(hh);
            bh.distance + Oh < xh.distance && (kh[hh.w] = {
              distance: bh.distance + Oh,
              predecessor: hh.v
            }, Vh = !0)
          },
          Rh = function() {
            vh.forEach((function(hh) {
              xh(hh).forEach((function(bh) {
                let Bh = bh.v === hh ? bh.v : bh.w,
                  xh = Bh === bh.v ? bh.w : bh.v;
                Zh({
                  v: Bh,
                  w: xh
                })
              }))
            }))
          };
        vh.forEach((function(hh) {
          let Bh = hh === bh ? 0 : Number.POSITIVE_INFINITY;
          kh[hh] = {
            distance: Bh,
            predecessor: ""
          }
        }));
        let nh = vh.length;
        for (let oh = 1; oh < nh && (Vh = !1, Oh++, Rh(), Vh); oh++);
        if (Oh === nh - 1 && (Vh = !1, Rh(), Vh)) throw new Error("The graph contains a negative weight cycle");
        return kh
      }(hh, String(bh), Bh || Kh, xh || function(bh) {
        var Bh;
        return null != (Bh = hh.outEdges(bh)) ? Bh : []
      })
    }

    function wh(hh) {
      let bh, Bh = {},
        xh = [];

      function Vh(xh) {
        var kh, Oh;
        xh in Bh || (Bh[xh] = !0, bh.push(xh), null == (kh = hh.successors(xh)) || kh.forEach(Vh), null == (Oh = hh.predecessors(xh)) || Oh.forEach(Vh))
      }
      return hh.nodes().forEach((function(hh) {
        bh = [], Vh(hh), bh.length && xh.push(bh)
      })), xh
    }
    var lh = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((hh => hh.key))
        }
        has(hh) {
          return hh in this._keyIndices
        }
        priority(hh) {
          let bh = this._keyIndices[hh];
          if (void 0 !== bh) return this._arr[bh].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(hh, bh) {
          let Bh = this._keyIndices,
            xh = String(hh);
          if (!(xh in Bh)) {
            let hh = this._arr,
              Vh = hh.length;
            return Bh[xh] = Vh, hh.push({
              key: xh,
              priority: bh
            }), this._decrease(Vh), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let hh = this._arr.pop();
          return delete this._keyIndices[hh.key], this._heapify(0), hh.key
        }
        decrease(hh, bh) {
          let Bh = this._keyIndices[hh];
          if (void 0 === Bh) throw new Error(`Key not found: ${hh}`);
          let xh = this._arr[Bh].priority;
          if (bh > xh) throw new Error(`New priority is greater than current priority. Key: ${hh} Old: ${xh} New: ${bh}`);
          this._arr[Bh].priority = bh, this._decrease(Bh)
        }
        _heapify(hh) {
          let bh = this._arr,
            Bh = 2 * hh,
            xh = Bh + 1,
            Vh = hh;
          Bh < bh.length && (Vh = bh[Bh].priority < bh[Vh].priority ? Bh : Vh, xh < bh.length && (Vh = bh[xh].priority < bh[Vh].priority ? xh : Vh), Vh !== hh && (this._swap(hh, Vh), this._heapify(Vh)))
        }
        _decrease(hh) {
          let bh, Bh = this._arr,
            xh = Bh[hh].priority;
          for (; 0 !== hh && (bh = hh >> 1, !(Bh[bh].priority < xh));) this._swap(hh, bh), hh = bh
        }
        _swap(hh, bh) {
          let Bh = this._arr,
            xh = this._keyIndices,
            Vh = Bh[hh],
            kh = Bh[bh];
          Bh[hh] = kh, Bh[bh] = Vh, xh[kh.key] = hh, xh[Vh.key] = bh
        }
      },
      Ch = () => 1;

    function ih(hh, bh, Bh, xh) {
      return function(hh, bh, Bh, xh) {
        let Vh, kh, Oh = {},
          vh = new lh,
          Zh = function(hh) {
            let bh = hh.v !== Vh ? hh.v : hh.w,
              xh = Oh[bh];
            if (!xh) return;
            let Zh = Bh(hh),
              Rh = kh.distance + Zh;
            if (Zh < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + hh + " Weight: " + Zh);
            Rh < xh.distance && (xh.distance = Rh, xh.predecessor = Vh, vh.decrease(bh, Rh))
          };
        for (hh.nodes().forEach((function(hh) {
            let Bh = hh === bh ? 0 : Number.POSITIVE_INFINITY;
            Oh[hh] = {
              distance: Bh,
              predecessor: ""
            }, vh.add(hh, Bh)
          })); vh.size() > 0;) {
          Vh = vh.removeMin();
          let hh = Oh[Vh];
          if (!hh || hh.distance === Number.POSITIVE_INFINITY) break;
          kh = hh, xh(Vh).forEach(Zh)
        }
        return Oh
      }(hh, String(bh), Bh || Ch, xh || function(bh) {
        var Bh;
        return null != (Bh = hh.outEdges(bh)) ? Bh : []
      })
    }

    function Yh(hh, bh, Bh) {
      return hh.nodes().reduce((function(xh, Vh) {
        return xh[Vh] = ih(hh, Vh, bh, Bh), xh
      }), {})
    }

    function Qh(hh) {
      let bh = 0,
        Bh = [],
        xh = {},
        Vh = [];

      function kh(Oh) {
        var vh;
        let Zh = xh[Oh] = {
          onStack: !0,
          lowlink: bh,
          index: bh++
        };
        if (Bh.push(Oh), null == (vh = hh.successors(Oh)) || vh.forEach((function(hh) {
            if (hh in xh) {
              let bh = xh[hh];
              null != bh && bh.onStack && (Zh.lowlink = Math.min(Zh.lowlink, bh.index))
            } else {
              kh(hh);
              let bh = xh[hh];
              bh && (Zh.lowlink = Math.min(Zh.lowlink, bh.lowlink))
            }
          })), Zh.lowlink === Zh.index) {
          let hh, bh = [];
          do {
            hh = Bh.pop();
            let Vh = xh[hh];
            Vh && (Vh.onStack = !1), bh.push(hh)
          } while (Oh !== hh);
          Vh.push(bh)
        }
      }
      return hh.nodes().forEach((function(hh) {
        hh in xh || kh(hh)
      })), Vh
    }

    function Lh(hh) {
      return Qh(hh).filter((function(bh) {
        var Bh;
        let xh = bh[0];
        return !!xh && (bh.length > 1 || 1 === bh.length && (null != (Bh = hh.outEdges(xh, xh)) ? Bh : []).length > 0)
      }))
    }
    var ph = () => 1;

    function dh(hh, bh, Bh) {
      return function(hh, bh, Bh) {
        let xh = {},
          Vh = hh.nodes();
        return Vh.forEach((function(hh) {
          let kh = {};
          xh[hh] = kh, kh[hh] = {
            distance: 0,
            predecessor: ""
          }, Vh.forEach((function(bh) {
            hh !== bh && (kh[bh] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), Bh(hh).forEach((function(Bh) {
            let xh = Bh.v === hh ? Bh.w : Bh.v,
              Vh = bh(Bh);
            kh[xh] = {
              distance: Vh,
              predecessor: hh
            }
          }))
        })), Vh.forEach((function(hh) {
          let bh = xh[hh];
          bh && Vh.forEach((function(Bh) {
            let kh = xh[Bh];
            kh && Vh.forEach((function(Bh) {
              let xh = kh[hh],
                Vh = bh[Bh],
                Oh = kh[Bh];
              if (xh && Vh && Oh) {
                let hh = xh.distance + Vh.distance;
                hh < Oh.distance && (Oh.distance = hh, Oh.predecessor = Vh.predecessor)
              }
            }))
          }))
        })), xh
      }(hh, bh || ph, Bh || function(bh) {
        var Bh;
        return null != (Bh = hh.outEdges(bh)) ? Bh : []
      })
    }
    var Ih = class extends Error {
      constructor(hh) {
        super(hh), this.name = "CycleException"
      }
    };

    function Jh(hh) {
      let bh = {},
        Bh = {},
        xh = [];
      if (hh.sinks().forEach((function Vh(kh) {
          var Oh;
          if (kh in Bh) throw new Ih;
          kh in bh || (Bh[kh] = !0, bh[kh] = !0, null == (Oh = hh.predecessors(kh)) || Oh.forEach(Vh), delete Bh[kh], xh.push(kh))
        })), Object.keys(bh).length !== hh.nodeCount()) throw new Ih;
      return xh
    }

    function Sh(hh) {
      try {
        Jh(hh)
      } catch (bh) {
        if (bh instanceof Ih) return !1;
        throw bh
      }
      return !0
    }

    function ah(hh, bh, Bh, xh, Vh) {
      Array.isArray(bh) || (bh = [bh]);
      let kh = bh => {
          var Bh;
          return null != (Bh = hh.isDirected() ? hh.successors(bh) : hh.neighbors(bh)) ? Bh : []
        },
        Oh = {};
      return bh.forEach((function(bh) {
        if (!hh.hasNode(bh)) throw new Error("Graph does not have node: " + bh);
        Vh = Nh(hh, bh, "post" === Bh, Oh, kh, xh, Vh)
      })), Vh
    }

    function Nh(hh, bh, Bh, xh, Vh, kh, Oh) {
      return bh in xh || (xh[bh] = !0, Bh || (Oh = kh(Oh, bh)), Vh(bh).forEach((function(bh) {
        Oh = Nh(hh, bh, Bh, xh, Vh, kh, Oh)
      })), Bh && (Oh = kh(Oh, bh))), Oh
    }

    function gh(hh, bh, Bh) {
      return ah(hh, bh, Bh, (function(hh, bh) {
        return hh.push(bh), hh
      }), [])
    }

    function Fh(hh, bh) {
      return gh(hh, bh, "post")
    }

    function sh(hh, bh) {
      return gh(hh, bh, "pre")
    }

    function qh(hh, bh) {
      var Bh;
      let xh, Vh = new Zh,
        kh = {},
        Oh = new lh;

      function vh(hh) {
        let Bh = hh.v === xh ? hh.w : hh.v,
          Vh = Oh.priority(Bh);
        if (void 0 !== Vh) {
          let vh = bh(hh);
          vh < Vh && (kh[Bh] = xh, Oh.decrease(Bh, vh))
        }
      }
      if (0 === hh.nodeCount()) return Vh;
      hh.nodes().forEach((function(hh) {
        Oh.add(hh, Number.POSITIVE_INFINITY), Vh.setNode(hh)
      }));
      let Rh = hh.nodes()[0];
      void 0 !== Rh && Oh.decrease(Rh, 0);
      let nh = !1;
      for (; Oh.size() > 0;) {
        if (xh = Oh.removeMin(), xh in kh) Vh.setEdge(xh, kh[xh]);
        else {
          if (nh) throw new Error("Input graph is not connected: " + hh);
          nh = !0
        }
        null == (Bh = hh.nodeEdges(xh)) || Bh.forEach(vh)
      }
      return Vh
    }

    function zh(hh, bh, Bh, xh) {
      return function(hh, bh, Bh, xh) {
        if (void 0 === Bh) return ih(hh, bh, Bh, xh);
        let Vh = !1,
          kh = hh.nodes();
        for (let Oh = 0; Oh < kh.length; Oh++) {
          let vh = kh[Oh];
          if (void 0 === vh) continue;
          let Zh = xh(vh);
          for (let hh = 0; hh < Zh.length; hh++) {
            let bh = Zh[hh];
            if (!bh) continue;
            let xh = bh.v === vh ? bh.v : bh.w;
            Bh({
              v: xh,
              w: xh === bh.v ? bh.w : bh.v
            }) < 0 && (Vh = !0)
          }
          if (Vh) return mh(hh, bh, Bh, xh)
        }
        return ih(hh, bh, Bh, xh)
      }(hh, bh, Bh, null != xh ? xh : bh => {
        var Bh;
        return null != (Bh = hh.outEdges(bh)) ? Bh : []
      })
    }
    var ch = Zh;

    function Dh(hh, bh, Bh, xh) {
      let Vh = xh;
      for (; hh.hasNode(Vh);) Vh = uh(xh);
      return Bh.dummy = bh, hh.setNode(Vh, Bh), Vh
    }

    function jh(hh) {
      let bh = new ch({
        multigraph: hh.isMultigraph()
      }).setGraph(hh.graph());
      return hh.nodes().forEach((Bh => {
        hh.children(Bh).length || bh.setNode(Bh, hh.node(Bh))
      })), hh.edges().forEach((Bh => {
        bh.setEdge(Bh, hh.edge(Bh))
      })), bh
    }

    function eh(hh, bh) {
      let Bh, xh, Vh = hh.x,
        kh = hh.y,
        Oh = bh.x - Vh,
        vh = bh.y - kh,
        Zh = hh.width / 2,
        Rh = hh.height / 2;
      if (!Oh && !vh) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(vh) * Zh > Math.abs(Oh) * Rh ? (vh < 0 && (Rh = -Rh), Bh = Rh * Oh / vh, xh = Rh) : (Oh < 0 && (Zh = -Zh), Bh = Zh, xh = Zh * vh / Oh), {
        x: Vh + Bh,
        y: kh + xh
      }
    }

    function Gh(hh) {
      let bh = hb(Uh(hh) + 1).map((() => []));
      return hh.nodes().forEach((Bh => {
        let xh = hh.node(Bh),
          Vh = xh.rank;
        void 0 !== Vh && (bh[Vh] || (bh[Vh] = []), bh[Vh][xh.order] = Bh)
      })), bh
    }

    function yh(hh, bh, Bh, xh) {
      let Vh = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (Vh.rank = Bh, Vh.order = xh), Dh(hh, "border", Vh, bh)
    }
    var Ph = 65535;

    function rh(hh, bh) {
      if (bh.length > Ph) {
        let Bh = function(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ph,
            Bh = [];
          for (let xh = 0; xh < hh.length; xh += bh) {
            let Vh = hh.slice(xh, xh + bh);
            Bh.push(Vh)
          }
          return Bh
        }(bh);
        return hh(...Bh.map((bh => hh(...bh))))
      }
      return hh(...bh)
    }

    function Uh(hh) {
      let bh = hh.nodes().map((bh => {
        let Bh = hh.node(bh).rank;
        return void 0 === Bh ? Number.MIN_VALUE : Bh
      }));
      return rh(Math.max, bh)
    }

    function Ah(hh, bh) {
      let Bh = Date.now();
      try {
        return bh()
      } finally {
        console.log(hh + " time: " + (Date.now() - Bh) + "ms")
      }
    }

    function Mh(hh, bh) {
      return bh()
    }
    var Eh = 0;

    function uh(hh) {
      return hh + "" + ++Eh
    }

    function hb(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == bh && (bh = hh, hh = 0);
      let xh = hh => hh < bh;
      Bh < 0 && (xh = hh => bh < hh);
      let Vh = [];
      for (let kh = hh; xh(kh); kh += Bh) Vh.push(kh);
      return Vh
    }

    function bb(hh, bh) {
      let Bh = {};
      for (let xh of bh) void 0 !== hh[xh] && (Bh[xh] = hh[xh]);
      return Bh
    }

    function Bb(hh, bh) {
      let Bh;
      return Bh = "string" == typeof bh ? hh => hh[bh] : bh, Object.entries(hh).reduce(((hh, bh) => {
        let [xh, Vh] = bh;
        return hh[xh] = Bh(Vh, xh), hh
      }), {})
    }
    var xb = "\0";

    function Vb(hh, bh, Bh) {
      var xh, Vh, kh, Oh, vh, Zh;
      if (!(hh && bh && Bh && "edge" === bh.dummy && "edge" === Bh.dummy && bh.edgeObj && Bh.edgeObj && hh[bh.edgeObj.v] && hh[Bh.edgeObj.v] && hh[bh.edgeObj.w] && hh[Bh.edgeObj.w])) return 0;
      let Rh = !0;
      bh.edgeObj.w === Bh.edgeObj.w && (Rh = !1);
      let nh = Rh ? null != (Vh = null == (xh = hh[bh.edgeObj.v]) ? void 0 : xh.rank) ? Vh : NaN : null != (Oh = null == (kh = hh[bh.edgeObj.w]) ? void 0 : kh.rank) ? Oh : NaN,
        oh = Object.entries(hh).find((hh => {
          var Bh, xh;
          return (null == (Bh = hh[1].edgeObj) ? void 0 : Bh.v) === bh.edgeObj.v && (null == (xh = hh[1].edgeObj) ? void 0 : xh.w) === bh.edgeObj.w && hh[1].rank === nh
        })),
        Wh = Object.entries(hh).find((hh => {
          var bh, xh;
          return (null == (bh = hh[1].edgeObj) ? void 0 : bh.v) === Bh.edgeObj.v && (null == (xh = hh[1].edgeObj) ? void 0 : xh.w) === Bh.edgeObj.w && hh[1].rank === nh
        }));
      if (!oh || !Wh) return 0;
      let Th = null != (vh = oh[1].order) ? vh : NaN,
        Hh = null != (Zh = Wh[1].order) ? Zh : NaN;
      return isNaN(Th - Hh) ? 0 : Th - Hh
    }
    var kb = "3.1.1";

    function Ob(hh) {
      hh._prev._next = hh._next, hh._next._prev = hh._prev, delete hh._next, delete hh._prev
    }

    function vb(hh, bh) {
      if ("_next" !== hh && "_prev" !== hh) return bh
    }
    var Zb = class {
        constructor() {
          Vh(this, "_sentinel");
          let hh = {};
          hh._next = hh._prev = hh, this._sentinel = hh
        }
        dequeue() {
          let hh = this._sentinel,
            bh = hh._prev;
          if (bh !== hh) return Ob(bh), bh
        }
        enqueue(hh) {
          let bh = this._sentinel;
          hh._prev && hh._next && Ob(hh), hh._next = bh._next, bh._next._prev = hh, bh._next = hh, hh._prev = bh
        }
        toString() {
          let hh = [],
            bh = this._sentinel,
            Bh = bh._prev;
          for (; Bh !== bh;) hh.push(JSON.stringify(Bh, vb)), Bh = Bh._prev;
          return "[" + hh.join(", ") + "]"
        }
      },
      Rb = () => 1;

    function nb(hh, bh) {
      if (hh.nodeCount() <= 1) return [];
      let Bh = function(hh, bh) {
        let Bh = new ch,
          xh = 0,
          Vh = 0;
        hh.nodes().forEach((hh => {
          Bh.setNode(hh, {
            v: hh,
            in: 0,
            out: 0
          })
        })), hh.edges().forEach((hh => {
          let kh = Bh.edge(hh.v, hh.w) || 0,
            Oh = bh(hh),
            vh = kh + Oh;
          Bh.setEdge(hh.v, hh.w, vh);
          let Zh = Bh.node(hh.v),
            Rh = Bh.node(hh.w);
          Vh = Math.max(Vh, Zh.out += Oh), xh = Math.max(xh, Rh.in += Oh)
        }));
        let kh = function(hh) {
            let bh = [];
            for (let Bh = 0; Bh < hh; Bh++) bh.push(Bh);
            return bh
          }(Vh + xh + 3).map((() => new Zb)),
          Oh = xh + 1;
        return Bh.nodes().forEach((hh => {
          Wb(kh, Oh, Bh.node(hh))
        })), {
          graph: Bh,
          buckets: kh,
          zeroIdx: Oh
        }
      }(hh, bh || Rb);
      return function(hh, bh, Bh) {
        var xh;
        let Vh, kh = [],
          Oh = bh[bh.length - 1],
          vh = bh[0];
        for (; hh.nodeCount();) {
          for (; Vh = vh.dequeue();) ob(hh, bh, Bh, Vh);
          for (; Vh = Oh.dequeue();) ob(hh, bh, Bh, Vh);
          if (hh.nodeCount())
            for (let Oh = bh.length - 2; Oh > 0; --Oh)
              if (Vh = null == (xh = bh[Oh]) ? void 0 : xh.dequeue(), Vh) {
                kh = kh.concat(ob(hh, bh, Bh, Vh, !0) || []);
                break
              }
        }
        return kh
      }(Bh.graph, Bh.buckets, Bh.zeroIdx).flatMap((bh => hh.outEdges(bh.v, bh.w) || []))
    }

    function ob(hh, bh, Bh, xh, Vh) {
      let kh = [],
        Oh = Vh ? kh : void 0;
      return (hh.inEdges(xh.v) || []).forEach((xh => {
        let Oh = hh.edge(xh),
          vh = hh.node(xh.v);
        Vh && kh.push({
          v: xh.v,
          w: xh.w
        }), vh.out -= Oh, Wb(bh, Bh, vh)
      })), (hh.outEdges(xh.v) || []).forEach((xh => {
        let Vh = hh.edge(xh),
          kh = xh.w,
          Oh = hh.node(kh);
        Oh.in -= Vh, Wb(bh, Bh, Oh)
      })), hh.removeNode(xh.v), Oh
    }

    function Wb(hh, bh, Bh) {
      var xh, Vh, kh;
      Bh.out ? Bh.in ? null == (kh = hh[Bh.out - Bh.in + bh]) || kh.enqueue(Bh) : null == (Vh = hh[hh.length - 1]) || Vh.enqueue(Bh) : null == (xh = hh[0]) || xh.enqueue(Bh)
    }

    function Tb(hh, bh) {
      var Bh;
      ("greedy" === hh.graph().acyclicer ? nb(hh, (Bh = hh, hh => Bh.edge(hh).weight)) : function(hh, bh) {
        let Bh = [],
          xh = {},
          Vh = {};

        function kh(bh) {
          Object.hasOwn(Vh, bh) || (Vh[bh] = !0, xh[bh] = !0, hh.outEdges(bh).forEach((hh => {
            Object.hasOwn(xh, hh.w) ? Bh.push(hh) : kh(hh.w)
          })), delete xh[bh])
        }

        function Oh(kh) {
          var vh;
          Object.hasOwn(Vh, kh) || (Vh[kh] = !0, xh[kh] = !0, null == (vh = hh.outEdges(kh)) || vh.forEach((Vh => {
            var vh, Zh;
            Object.hasOwn(xh, Vh.w) || (null == (vh = bh.node(kh)) ? void 0 : vh.rank) > (null == (Zh = bh.node(Vh.w)) ? void 0 : Zh.rank) && function(hh, bh, Bh) {
              let xh = new Set;

              function Vh(bh) {
                var kh;
                if (hh.sources().includes(bh)) return !0;
                xh.add(bh);
                for (let Oh of null != (kh = hh.inEdges(bh)) ? kh : [])
                  if ((Oh.v !== Bh.v || Oh.w !== Bh.w) && !xh.has(Oh.v) && Vh(Oh.v)) return !0;
                return !1
              }
              return Vh(bh)
            }(hh, Vh.w, Vh) ? Bh.push(Vh) : Oh(Vh.w)
          })), delete xh[kh])
        }
        let vh = kh;
        return bh && "function" == typeof bh.node && (vh = Oh), hh.sources().forEach(vh), hh.nodes().forEach(vh), Bh
      }(hh, null != bh ? bh : null)).forEach((bh => {
        let Bh = hh.edge(bh);
        hh.removeEdge(bh), Bh.forwardName = bh.name, Bh.reversed = !0, hh.setEdge(bh.w, bh.v, Bh, uh("rev"))
      }))
    }

    function Hb(hh) {
      hh.graph().dummyChains = [], hh.edges().forEach((bh => function(hh, bh) {
        let Bh, xh, Vh, kh = bh.v,
          Oh = hh.node(kh).rank,
          vh = bh.w,
          Zh = hh.node(vh).rank,
          Rh = bh.name,
          nh = hh.edge(bh),
          oh = nh.labelRank;
        if (Zh === Oh + 1) return;
        for (hh.removeEdge(bh), Vh = 0, ++Oh; Oh < Zh; ++Vh, ++Oh) nh.points = [], xh = {
          width: 0,
          height: 0,
          edgeLabel: nh,
          edgeObj: bh,
          rank: Oh
        }, Bh = Dh(hh, "edge", xh, "_d"), Oh === oh && (xh.width = nh.width, xh.height = nh.height, xh.dummy = "edge-label", xh.labelpos = nh.labelpos), hh.setEdge(kh, Bh, {
          weight: nh.weight
        }, Rh), 0 === Vh && hh.graph().dummyChains.push(Bh), kh = Bh;
        hh.setEdge(kh, vh, {
          weight: nh.weight
        }, Rh)
      }(hh, bh)))
    }

    function tb(hh) {
      let bh = {};
      hh.sources().forEach((function Bh(xh) {
        let Vh = hh.node(xh);
        if (Object.hasOwn(bh, xh)) return Vh.rank;
        bh[xh] = !0;
        let kh = hh.outEdges(xh),
          Oh = kh ? kh.map((bh => null == bh ? Number.POSITIVE_INFINITY : Bh(bh.w) - hh.edge(bh).minlen)) : [],
          vh = rh(Math.min, Oh);
        return vh === Number.POSITIVE_INFINITY && (vh = 0), Vh.rank = vh
      }))
    }

    function fb(hh, bh) {
      return hh.node(bh.w).rank - hh.node(bh.v).rank - hh.edge(bh).minlen
    }
    var Xb = function(hh) {
      let bh = new ch({
          directed: !1
        }),
        Bh = hh.nodes();
      if (0 === Bh.length) throw new Error("Graph must have at least one node");
      let xh, Vh, kh = Bh[0],
        Oh = hh.nodeCount();
      for (bh.setNode(kh, {}); Kb(bh, hh) < Oh && (xh = mb(bh, hh), xh);) Vh = bh.hasNode(xh.v) ? fb(hh, xh) : -fb(hh, xh), wb(bh, hh, Vh);
      return bh
    };

    function Kb(hh, bh) {
      return hh.nodes().forEach((function Bh(xh) {
        let Vh = bh.nodeEdges(xh);
        Vh && Vh.forEach((Vh => {
          let kh = Vh.v,
            Oh = xh === kh ? Vh.w : kh;
          !hh.hasNode(Oh) && !fb(bh, Vh) && (hh.setNode(Oh, {}), hh.setEdge(xh, Oh, {}), Bh(Oh))
        }))
      })), hh.nodeCount()
    }

    function mb(hh, bh) {
      return bh.edges().reduce(((Bh, xh) => {
        let Vh = Number.POSITIVE_INFINITY;
        return hh.hasNode(xh.v) !== hh.hasNode(xh.w) && (Vh = fb(bh, xh)), Vh < Bh[0] ? [Vh, xh] : Bh
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function wb(hh, bh, Bh) {
      hh.nodes().forEach((hh => bh.node(hh).rank += Bh))
    }
    var {
      preorder: lb,
      postorder: Cb
    } = Xh, ib = Yb;

    function Yb(hh) {
      hh = function(hh) {
        let bh = (new ch).setGraph(hh.graph());
        return hh.nodes().forEach((Bh => bh.setNode(Bh, hh.node(Bh)))), hh.edges().forEach((Bh => {
          let xh = bh.edge(Bh.v, Bh.w) || {
              weight: 0,
              minlen: 1
            },
            Vh = hh.edge(Bh);
          bh.setEdge(Bh.v, Bh.w, {
            weight: xh.weight + Vh.weight,
            minlen: Math.max(xh.minlen, Vh.minlen)
          })
        })), bh
      }(hh), tb(hh);
      let bh, Bh, xh = Xb(hh);
      for (pb(xh), Qb(xh, hh); bh = Ib(xh);) Bh = Jb(xh, hh, bh), Sb(xh, hh, bh, Bh)
    }

    function Qb(hh, bh) {
      let Bh = Cb(hh, hh.nodes());
      Bh = Bh.slice(0, Bh.length - 1), Bh.forEach((Bh => function(hh, bh, Bh) {
        let xh = hh.node(Bh).parent,
          Vh = hh.edge(Bh, xh);
        Vh.cutvalue = Lb(hh, bh, Bh)
      }(hh, bh, Bh)))
    }

    function Lb(hh, bh, Bh) {
      let xh = hh.node(Bh).parent,
        Vh = !0,
        kh = bh.edge(Bh, xh),
        Oh = 0;
      kh || (Vh = !1, kh = bh.edge(xh, Bh)), Oh = kh.weight;
      let vh = bh.nodeEdges(Bh);
      return vh && vh.forEach((kh => {
        let vh = kh.v === Bh,
          Zh = vh ? kh.w : kh.v;
        if (Zh !== xh) {
          let xh = vh === Vh,
            Rh = bh.edge(kh).weight;
          if (Oh += xh ? Rh : -Rh, function(hh, bh, Bh) {
              return hh.hasEdge(bh, Bh)
            }(hh, Bh, Zh)) {
            let bh = hh.edge(Bh, Zh).cutvalue;
            Oh += xh ? -bh : bh
          }
        }
      })), Oh
    }

    function pb(hh, bh) {
      arguments.length < 2 && (bh = hh.nodes()[0]), db(hh, {}, 1, bh)
    }

    function db(hh, bh, Bh, xh, Vh) {
      let kh = Bh,
        Oh = hh.node(xh);
      bh[xh] = !0;
      let vh = hh.neighbors(xh);
      return vh && vh.forEach((Vh => {
        Object.hasOwn(bh, Vh) || (Bh = db(hh, bh, Bh, Vh, xh))
      })), Oh.low = kh, Oh.lim = Bh++, Vh ? Oh.parent = Vh : delete Oh.parent, Bh
    }

    function Ib(hh) {
      return hh.edges().find((bh => hh.edge(bh).cutvalue < 0))
    }

    function Jb(hh, bh, Bh) {
      let xh = Bh.v,
        Vh = Bh.w;
      bh.hasEdge(xh, Vh) || (xh = Bh.w, Vh = Bh.v);
      let kh = hh.node(xh),
        Oh = hh.node(Vh),
        vh = kh,
        Zh = !1;
      return kh.lim > Oh.lim && (vh = Oh, Zh = !0), bh.edges().filter((bh => Zh === ab(hh, hh.node(bh.v), vh) && Zh !== ab(hh, hh.node(bh.w), vh))).reduce(((hh, Bh) => fb(bh, Bh) < fb(bh, hh) ? Bh : hh))
    }

    function Sb(hh, bh, Bh, xh) {
      let Vh = Bh.v,
        kh = Bh.w;
      hh.removeEdge(Vh, kh), hh.setEdge(xh.v, xh.w, {}), pb(hh), Qb(hh, bh),
        function(hh, bh) {
          let Bh = hh.nodes().find((bh => !hh.node(bh).parent));
          if (!Bh) return;
          let xh = lb(hh, [Bh]);
          xh = xh.slice(1), xh.forEach((Bh => {
            let xh = hh.node(Bh).parent,
              Vh = bh.edge(Bh, xh),
              kh = !1;
            Vh || (Vh = bh.edge(xh, Bh), kh = !0), bh.node(Bh).rank = bh.node(xh).rank + (kh ? Vh.minlen : -Vh.minlen)
          }))
        }(hh, bh)
    }

    function ab(hh, bh, Bh) {
      return Bh.low <= bh.lim && bh.lim <= Bh.lim
    }
    Yb.initLowLimValues = pb, Yb.initCutValues = Qb, Yb.calcCutValue = Lb, Yb.leaveEdge = Ib, Yb.enterEdge = Jb, Yb.exchangeEdges = Sb;
    var Nb = function(hh) {
      let bh = hh.graph().ranker;
      if ("function" == typeof bh) return bh(hh);
      switch (bh) {
        case "network-simplex":
        default:
          Fb(hh);
          break;
        case "tight-tree":
          ! function(hh) {
            tb(hh), Xb(hh)
          }(hh);
          break;
        case "longest-path":
          gb(hh);
        case "none":
      }
    };
    var gb = tb;

    function Fb(hh) {
      ib(hh)
    }
    var sb = function(hh) {
      let bh = function(hh) {
          let bh = {},
            Bh = 0;

          function xh(Vh) {
            let kh = Bh;
            hh.children(Vh).forEach(xh), bh[Vh] = {
              low: kh,
              lim: Bh++
            }
          }
          return hh.children(xb).forEach(xh), bh
        }(hh),
        Bh = hh.graph();
      if (!Array.isArray(Bh.dummyChains)) return;
      Bh.dummyChains.forEach((Bh => {
        let xh = hh.node(Bh),
          Vh = xh.edgeObj,
          kh = function(hh, bh, Bh, xh) {
            let Vh, kh = [],
              Oh = [],
              vh = Math.min(bh[Bh].low, bh[xh].low),
              Zh = Math.max(bh[Bh].lim, bh[xh].lim);
            Vh = Bh;
            do {
              Vh = hh.parent(Vh), kh.push(Vh)
            } while (Vh && (bh[Vh].low > vh || Zh > bh[Vh].lim));
            let Rh = Vh,
              nh = xh;
            for (;
              (nh = hh.parent(nh)) !== Rh;) Oh.push(nh);
            return {
              path: kh.concat(Oh.reverse()),
              lca: Rh
            }
          }(hh, bh, Vh.v, Vh.w),
          Oh = kh.path,
          vh = kh.lca,
          Zh = 0,
          Rh = Oh[Zh],
          nh = !0;
        for (; Bh !== Vh.w;) {
          if (xh = hh.node(Bh), nh) {
            for (;
              (Rh = Oh[Zh]) !== vh && hh.node(Rh).maxRank < xh.rank;) Zh++;
            Rh === vh && (nh = !1)
          }
          if (!nh) {
            for (; Zh < Oh.length - 1 && hh.node(Oh[Zh + 1]).minRank <= xh.rank;) Zh++;
            Rh = Oh[Zh]
          }
          void 0 !== Rh && hh.setParent(Bh, Rh), Bh = hh.successors(Bh)[0]
        }
      }))
    };

    function qb(hh) {
      let bh = Dh(hh, "root", {}, "_root"),
        Bh = function(hh) {
          let bh = {};

          function Bh(xh, Vh) {
            let kh = hh.children(xh);
            kh && kh.length && kh.forEach((hh => Bh(hh, Vh + 1))), bh[xh] = Vh
          }
          return hh.children(xb).forEach((hh => Bh(hh, 1))), bh
        }(hh),
        xh = Object.values(Bh),
        Vh = rh(Math.max, xh) - 1,
        kh = 2 * Vh + 1;
      hh.graph().nestingRoot = bh, hh.edges().forEach((bh => hh.edge(bh).minlen *= kh));
      let Oh = function(hh) {
        return hh.edges().reduce(((bh, Bh) => bh + hh.edge(Bh).weight), 0)
      }(hh) + 1;
      hh.children(xb).forEach((xh => {
        zb(hh, bh, kh, Oh, Vh, Bh, xh)
      })), hh.graph().nodeRankFactor = kh
    }

    function zb(hh, bh, Bh, xh, Vh, kh, Oh) {
      var vh;
      let Zh = hh.children(Oh);
      if (!Zh.length) return void(Oh !== bh && hh.setEdge(bh, Oh, {
        weight: 0,
        minlen: Bh
      }));
      let Rh = yh(hh, "_bt"),
        nh = yh(hh, "_bb"),
        oh = hh.node(Oh);
      hh.setParent(Rh, Oh), oh.borderTop = Rh, hh.setParent(nh, Oh), oh.borderBottom = nh, Zh.forEach((vh => {
        var Zh;
        zb(hh, bh, Bh, xh, Vh, kh, vh);
        let oh = hh.node(vh),
          Wh = oh.borderTop ? oh.borderTop : vh,
          Th = oh.borderBottom ? oh.borderBottom : vh,
          Hh = oh.borderTop ? xh : 2 * xh,
          th = Wh !== Th ? 1 : Vh - (null != (Zh = kh[Oh]) ? Zh : 0) + 1;
        hh.setEdge(Rh, Wh, {
          weight: Hh,
          minlen: th,
          nestingEdge: !0
        }), hh.setEdge(Th, nh, {
          weight: Hh,
          minlen: th,
          nestingEdge: !0
        })
      })), hh.parent(Oh) || hh.setEdge(bh, Rh, {
        weight: 0,
        minlen: Vh + (null != (vh = kh[Oh]) ? vh : 0)
      })
    }
    var cb = function(hh) {
      hh.children(xb).forEach((function bh(Bh) {
        let xh = hh.children(Bh),
          Vh = hh.node(Bh);
        if (xh.length && xh.forEach(bh), Vh && Object.hasOwn(Vh, "minRank")) {
          Vh.borderLeft = [], Vh.borderRight = [];
          for (let bh = Vh.minRank, xh = Vh.maxRank + 1; bh < xh; ++bh) Db(hh, "borderLeft", "_bl", Bh, Vh, bh), Db(hh, "borderRight", "_br", Bh, Vh, bh)
        }
      }))
    };

    function Db(hh, bh, Bh, xh, Vh, kh) {
      let Oh = {
          width: 0,
          height: 0,
          rank: kh,
          borderType: bh
        },
        vh = Vh[bh][kh - 1],
        Zh = Dh(hh, "border", Oh, Bh);
      Vh[bh][kh] = Zh, hh.setParent(Zh, xh), vh && hh.setEdge(vh, Zh, {
        weight: 1
      })
    }

    function jb(hh) {
      var bh;
      let Bh = null == (bh = hh.graph().rankdir) ? void 0 : bh.toLowerCase();
      ("bt" === Bh || "rl" === Bh) && function(hh) {
        hh.nodes().forEach((bh => yb(hh.node(bh)))), hh.edges().forEach((bh => {
          var Bh;
          let xh = hh.edge(bh);
          null == (Bh = xh.points) || Bh.forEach(yb), Object.hasOwn(xh, "y") && yb(xh)
        }))
      }(hh), ("lr" === Bh || "rl" === Bh) && (function(hh) {
        hh.nodes().forEach((bh => Pb(hh.node(bh)))), hh.edges().forEach((bh => {
          var Bh;
          let xh = hh.edge(bh);
          null == (Bh = xh.points) || Bh.forEach(Pb), Object.hasOwn(xh, "x") && Pb(xh)
        }))
      }(hh), eb(hh))
    }

    function eb(hh) {
      hh.nodes().forEach((bh => Gb(hh.node(bh)))), hh.edges().forEach((bh => Gb(hh.edge(bh))))
    }

    function Gb(hh) {
      let bh = hh.width;
      hh.width = hh.height, hh.height = bh
    }

    function yb(hh) {
      hh.y = -hh.y
    }

    function Pb(hh) {
      let bh = hh.x;
      hh.x = hh.y, hh.y = bh
    }

    function rb(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Bh = {},
        xh = hh.nodes().filter((bh => !hh.children(bh).length)),
        Vh = xh.map((bh => hh.node(bh).rank)),
        kh = hb(rh(Math.max, Vh) + 1).map((() => []));
      return xh.sort(((bh, Bh) => hh.node(bh).rank - hh.node(Bh).rank)).forEach((function xh(Vh) {
        if (Bh[Vh]) return;
        Bh[Vh] = !0;
        let Oh = hh.node(Vh);
        kh[Oh.rank].push(Vh);
        let vh = hh.successors(Vh);
        vh && [...vh].sort(((Bh, xh) => function(Bh, xh) {
          let Vh = hh.node(Bh),
            kh = hh.node(xh);
          return Vb(bh, Vh, kh)
        }(Bh, xh))).forEach(xh)
      })), kh
    }

    function Ub(hh, bh) {
      let Bh = 0;
      for (let xh = 1; xh < bh.length; ++xh) Bh += Ab(hh, bh[xh - 1], bh[xh]);
      return Bh
    }

    function Ab(hh, bh, Bh) {
      let xh = function(hh, bh) {
          return hh.reduce(((hh, Bh, xh) => (hh[Bh] = bh[xh], hh)), {})
        }(Bh, Bh.map(((hh, bh) => bh))),
        Vh = bh.flatMap((bh => {
          let Bh = hh.outEdges(bh);
          return Bh ? Bh.map((bh => ({
            pos: xh[bh.w],
            weight: hh.edge(bh).weight
          }))).sort(((hh, bh) => hh.pos - bh.pos)) : []
        })),
        kh = 1;
      for (; kh < Bh.length;) kh <<= 1;
      let Oh = 2 * kh - 1;
      kh -= 1;
      let vh = new Array(Oh).fill(0),
        Zh = 0;
      return Vh.forEach((hh => {
        let bh = hh.pos + kh;
        vh[bh] += hh.weight;
        let Bh = 0;
        for (; bh > 0;) bh % 2 && (Bh += vh[bh + 1]), bh = bh - 1 >> 1, vh[bh] += hh.weight;
        Zh += hh.weight * Bh
      })), Zh
    }

    function Mb(hh, bh) {
      let Bh = {};
      return hh.forEach(((hh, bh) => {
          let xh = {
            indegree: 0,
            in: [],
            out: [],
            vs: [hh.v],
            i: bh
          };
          void 0 !== hh.barycenter && (xh.barycenter = hh.barycenter, xh.weight = hh.weight), Bh[hh.v] = xh
        })), bh.edges().forEach((hh => {
          let bh = Bh[hh.v],
            xh = Bh[hh.w];
          void 0 !== bh && void 0 !== xh && (xh.indegree++, bh.out.push(xh))
        })),
        function(hh) {
          let bh = [];

          function Bh(hh) {
            return bh => {
              bh.merged || (void 0 === bh.barycenter || void 0 === hh.barycenter || bh.barycenter >= hh.barycenter) && function(hh, bh) {
                let Bh = 0,
                  xh = 0;
                hh.weight && (Bh += hh.barycenter * hh.weight, xh += hh.weight), bh.weight && (Bh += bh.barycenter * bh.weight, xh += bh.weight), hh.vs = bh.vs.concat(hh.vs), hh.barycenter = Bh / xh, hh.weight = xh, hh.i = Math.min(bh.i, hh.i), bh.merged = !0
              }(hh, bh)
            }
          }

          function xh(bh) {
            return Bh => {
              Bh.in.push(bh), 0 === --Bh.indegree && hh.push(Bh)
            }
          }
          for (; hh.length;) {
            let Vh = hh.pop();
            bh.push(Vh), Vh.in.reverse().forEach(Bh(Vh)), Vh.out.forEach(xh(Vh))
          }
          return bh.filter((hh => !hh.merged)).map((hh => bb(hh, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(Bh).filter((hh => !hh.indegree)))
    }

    function Eb(hh, bh, Bh, xh, Vh) {
      let kh = {},
        Oh = null,
        vh = null,
        Zh = Vh;
      "boolean" == typeof bh ? (Zh = bh, kh = {}) : bh && (kh = bh, Oh = null != Bh ? Bh : null, vh = null != xh ? xh : null);
      let Rh = function(hh, bh) {
          let Bh = {
            lhs: [],
            rhs: []
          };
          return hh.forEach((hh => {
            bh(hh) ? Bh.lhs.push(hh) : Bh.rhs.push(hh)
          })), Bh
        }(hh, (hh => Object.hasOwn(hh, "barycenter"))),
        nh = Rh.lhs,
        oh = Rh.rhs.sort(((hh, bh) => bh.i - hh.i)),
        Wh = [],
        Th = 0,
        Hh = 0,
        th = 0;
      nh.sort(function(hh, bh, Bh) {
        return (xh, Vh) => {
          if (xh.barycenter < Vh.barycenter) return -1;
          if (xh.barycenter > Vh.barycenter) return 1;
          if (hh && ("string" == typeof xh.vs[0] || "string" == typeof Vh.vs[0])) {
            let Bh = hh.node(xh.vs[0]),
              kh = hh.node(Vh.vs[0]),
              Oh = Vb(bh, Bh, kh);
            if (0 !== Oh) return Oh
          }
          return Bh ? Vh.i - xh.i : xh.i - Vh.i
        }
      }(vh, Oh, !!Zh));
      for (let [Xh, Kh] of Object.entries(kh)) {
        let hh = nh.findIndex((hh => hh.vs[0] === Xh));
        nh.splice(hh + 1, 0, Kh)
      }
      th = ub(Wh, oh, th), nh.forEach((hh => {
        th += hh.vs.length, Wh.push(hh.vs), Th += hh.barycenter * hh.weight, Hh += hh.weight, th = ub(Wh, oh, th)
      }));
      let fh = {
        vs: Wh.flat(1)
      };
      return Hh && (fh.barycenter = Th / Hh, fh.weight = Hh), fh
    }

    function ub(hh, bh, Bh) {
      let xh;
      for (; bh.length && (xh = bh[bh.length - 1]).i <= Bh;) bh.pop(), hh.push(xh.vs), Bh++;
      return Bh
    }

    function hB(hh, bh, Bh, xh, Vh) {
      var kh, Oh, vh, Zh, Rh, nh, oh, Wh, Th, Hh, th;
      let fh = null,
        Xh = Vh;
      "boolean" == typeof xh ? (Xh = xh, fh = null) : void 0 !== xh && (fh = xh);
      let Kh = hh.children(bh),
        mh = hh.node(bh),
        wh = mh ? mh.borderLeft : void 0,
        lh = mh ? mh.borderRight : void 0,
        Ch = {};
      wh && (Kh = Kh.filter((hh => hh !== wh && hh !== lh)));
      let ih = function(hh) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((bh => {
          let Bh = hh.inEdges(bh);
          if (!Bh || !Bh.length) return {
            v: bh
          };
          {
            let xh = Bh.reduce(((bh, Bh) => {
              let xh = hh.edge(Bh),
                Vh = hh.node(Bh.v);
              return {
                sum: bh.sum + xh.weight * Vh.order,
                weight: bh.weight + xh.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: bh,
              barycenter: xh.sum / xh.weight,
              weight: xh.weight
            }
          }
        }))
      }(hh, Kh);
      ih.forEach((bh => {
        if (hh.children(bh.v).length) {
          let {
            result: xh
          } = hB(hh, bh.v, Bh, fh, Xh);
          Ch[bh.v] = xh, Object.hasOwn(xh, "barycenter") && function(hh, bh) {
            void 0 !== hh.barycenter ? (hh.barycenter = (hh.barycenter * hh.weight + bh.barycenter * bh.weight) / (hh.weight + bh.weight), hh.weight += bh.weight) : (hh.barycenter = bh.barycenter, hh.weight = bh.weight)
          }(bh, xh)
        }
      }));
      let Yh = Mb(ih, Bh);
      ! function(hh, bh) {
        hh.forEach((hh => {
          hh.vs = hh.vs.flatMap((hh => bh[hh] ? bh[hh].vs : hh))
        }))
      }(Yh, Ch);
      let Qh = {},
        Lh = !1;
      for (let dh = 0; dh < Yh.length; dh++)
        for (let bh = dh + 1; bh < Yh.length; bh++)
          if (Yh[dh] && Yh[bh] && null != (kh = Yh[dh]) && kh.barycenter && null != (Oh = Yh[bh]) && Oh.barycenter && (null == (vh = Yh[dh]) ? void 0 : vh.barycenter) === Yh[bh].barycenter) {
            let Bh = null != (Rh = null == (Zh = Yh[dh]) ? void 0 : Zh.vs[0]) ? Rh : "",
              xh = null != (oh = null == (nh = Yh[bh]) ? void 0 : nh.vs[0]) ? oh : "",
              Vh = hh.node(Bh),
              kh = hh.node(xh);
            if ("edge" === Vh.dummy && "edge" === kh.dummy && (null == (Wh = Vh.edgeObj) ? void 0 : Wh.v) === (null == (Th = kh.edgeObj) ? void 0 : Th.v) && (null == (Hh = Vh.edgeObj) ? void 0 : Hh.w) === (null == (th = kh.edgeObj) ? void 0 : th.w)) {
              if (Vh.edgeLabel.reversed) {
                Qh[xh] = Yh[dh], Yh.splice(dh, 1), dh--;
                break
              }
              Qh[Bh] = Yh[bh], Yh.splice(bh, 1), bh--
            } else Lh = !0
          } let ph = Eb(Yh, Qh, fh, hh, Xh);
      if (wh && lh) {
        ph.vs = [wh, ph.vs, lh].flat(1);
        let bh = hh.predecessors(wh);
        if (bh && bh.length) {
          let Bh = hh.node(bh[0]),
            xh = hh.predecessors(lh),
            Vh = hh.node(xh[0]);
          Object.hasOwn(ph, "barycenter") || (ph.barycenter = 0, ph.weight = 0), ph.barycenter = (ph.barycenter * ph.weight + Bh.order + Vh.order) / (ph.weight + 2), ph.weight += 2
        }
      }
      return Object.defineProperty(ph, "result", {
        value: ph,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(ph, "usedBias", {
        value: Lh,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), ph
    }

    function bB(hh, bh, Bh, xh) {
      xh || (xh = hh.nodes());
      let Vh = function(hh) {
          let bh;
          for (; hh.hasNode(bh = uh("_root")););
          return bh
        }(hh),
        kh = new ch({
          compound: !0
        }).setGraph({
          root: Vh
        }).setDefaultNodeLabel((bh => hh.node(bh)));
      return xh.forEach((xh => {
        let Oh = hh.node(xh),
          vh = hh.parent(xh);
        if (Oh.rank === bh || Oh.minRank <= bh && bh <= Oh.maxRank) {
          kh.setNode(xh), kh.setParent(xh, vh || Vh);
          let Zh = hh[Bh](xh);
          Zh && Zh.forEach((bh => {
            let Bh = bh.v === xh ? bh.w : bh.v,
              Vh = kh.edge(Bh, xh),
              Oh = void 0 !== Vh ? Vh.weight : 0;
            kh.setEdge(Bh, xh, {
              weight: hh.edge(bh).weight + Oh
            })
          })), Object.hasOwn(Oh, "minRank") && kh.setNode(xh, {
            borderLeft: Oh.borderLeft[bh],
            borderRight: Oh.borderRight[bh]
          })
        }
      })), kh
    }

    function BB(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof bh.customOrder) return void bh.customOrder(hh, BB);
      let xh = Uh(hh),
        Vh = xB(hh, hb(1, xh + 1), "inEdges"),
        kh = xB(hh, hb(xh - 1, -1, -1), "outEdges"),
        Oh = rb(hh, Bh);
      if (kB(hh, Oh), bh.disableOptimalOrderHeuristic) return;
      let vh, Zh = Number.POSITIVE_INFINITY,
        Rh = bh.constraints || [];
      for (let nh = 0, oh = 0; oh < 4; ++nh, ++oh) {
        VB(nh % 2 ? Vh : kh, nh % 4 >= 2, Rh, Bh), Oh = Gh(hh);
        let bh = Ub(hh, Oh);
        bh < Zh ? (oh = 0, vh = Object.assign({}, Oh), Zh = bh) : bh === Zh && (vh = structuredClone(Oh))
      }
      kB(hh, vh)
    }

    function xB(hh, bh, Bh) {
      let xh = new Map,
        Vh = (hh, bh) => {
          xh.has(hh) || xh.set(hh, []), xh.get(hh).push(bh)
        };
      for (let kh of hh.nodes()) {
        let bh = hh.node(kh);
        if ("number" == typeof bh.rank && Vh(bh.rank, kh), "number" == typeof bh.minRank && "number" == typeof bh.maxRank)
          for (let hh = bh.minRank; hh <= bh.maxRank; hh++) hh !== bh.rank && Vh(hh, kh)
      }
      return bh.map((function(bh) {
        return bB(hh, bh, Bh, xh.get(bh) || [])
      }))
    }

    function VB(hh, bh, Bh, xh) {
      let Vh = !0,
        kh = new ch;
      hh.forEach((function(hh) {
        Bh.forEach((hh => kh.setEdge(hh.left, hh.right)));
        let Oh = hh.graph().root,
          {
            result: vh,
            usedBias: Zh
          } = hB(hh, Oh, kh, xh, Vh);
        bh && Zh && (Vh = !Vh), vh.vs.forEach(((bh, Bh) => hh.node(bh).order = Bh)),
          function(hh, bh, Bh) {
            let xh, Vh = {};
            Bh.forEach((Bh => {
              let kh, Oh, vh = hh.parent(Bh);
              for (; vh;) {
                if (kh = hh.parent(vh), kh ? (Oh = Vh[kh], Vh[kh] = vh) : (Oh = xh, xh = vh), Oh && Oh !== vh) return void bh.setEdge(Oh, vh);
                vh = kh
              }
            }))
          }(hh, kh, vh.vs)
      }))
    }

    function kB(hh, bh) {
      Object.values(bh).forEach((bh => bh.forEach(((bh, Bh) => hh.node(bh).order = Bh))))
    }

    function OB(hh, bh, Bh) {
      if (bh > Bh) {
        let hh = bh;
        bh = Bh, Bh = hh
      }
      let xh = hh[bh];
      xh || (hh[bh] = xh = {}), xh[Bh] = !0
    }

    function vB(hh, bh, Bh) {
      if (bh > Bh) {
        let hh = bh;
        bh = Bh, Bh = hh
      }
      let xh = hh[bh];
      return void 0 !== xh && Object.hasOwn(xh, Bh)
    }

    function ZB(hh, bh, Bh, xh) {
      let Vh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        kh = {},
        Oh = function(hh, bh, Bh, xh) {
          let Vh = new ch,
            kh = hh.graph(),
            Oh = function(hh, bh, Bh) {
              return (xh, Vh, kh) => {
                let Oh, vh = xh.node(Vh),
                  Zh = xh.node(kh),
                  Rh = 0;
                if (Rh += vh.width / 2, Object.hasOwn(vh, "labelpos")) switch (vh.labelpos.toLowerCase()) {
                  case "l":
                    Oh = -vh.width / 2;
                    break;
                  case "r":
                    Oh = vh.width / 2
                }
                if (Oh && (Rh += Bh ? Oh : -Oh), Oh = void 0, Rh += (vh.dummy ? bh : hh) / 2, Rh += (Zh.dummy ? bh : hh) / 2, Rh += Zh.width / 2, Object.hasOwn(Zh, "labelpos")) switch (Zh.labelpos.toLowerCase()) {
                  case "l":
                    Oh = Zh.width / 2;
                    break;
                  case "r":
                    Oh = -Zh.width / 2
                }
                return Oh && (Rh += Bh ? Oh : -Oh), Rh
              }
            }(kh.nodesep, kh.edgesep, xh);
          return bh.forEach((bh => {
            let xh;
            bh.forEach((bh => {
              let kh = Bh[bh];
              if (void 0 !== kh) {
                if (Vh.setNode(kh), void 0 !== xh) {
                  let vh = Bh[xh];
                  if (void 0 !== vh) {
                    let Bh = Vh.edge(vh, kh);
                    Vh.setEdge(vh, kh, Math.max(Oh(hh, bh, xh), Bh || 0))
                  }
                }
                xh = bh
              }
            }))
          })), Vh
        }(hh, bh, Bh, Vh),
        vh = Vh ? "borderLeft" : "borderRight";

      function Zh(hh, bh) {
        let Bh = Oh.nodes().slice(),
          xh = {},
          Vh = Bh.pop();
        for (; Vh;) {
          if (xh[Vh]) hh(Vh);
          else {
            xh[Vh] = !0, Bh.push(Vh);
            for (let hh of bh(Vh)) Bh.push(hh)
          }
          Vh = Bh.pop()
        }
      }
      return Zh((function(hh) {
        let bh = Oh.inEdges(hh);
        kh[hh] = bh ? bh.reduce(((hh, bh) => {
          var Bh;
          let xh = null != (Bh = kh[bh.v]) ? Bh : 0,
            Vh = Oh.edge(bh);
          return Math.max(hh, xh + (void 0 !== Vh ? Vh : 0))
        }), 0) : 0
      }), (function(hh) {
        return Oh.predecessors(hh) || []
      })), Zh((function(bh) {
        let Bh = Oh.outEdges(bh),
          xh = Number.POSITIVE_INFINITY;
        Bh && (xh = Bh.reduce(((hh, bh) => {
          let Bh = kh[bh.w],
            xh = Oh.edge(bh);
          return Math.min(hh, (void 0 !== Bh ? Bh : 0) - (void 0 !== xh ? xh : 0))
        }), Number.POSITIVE_INFINITY));
        let Vh = hh.node(bh);
        xh !== Number.POSITIVE_INFINITY && Vh.borderType !== vh && (kh[bh] = Math.max(void 0 !== kh[bh] ? kh[bh] : 0, xh))
      }), (function(hh) {
        return Oh.successors(hh) || []
      })), Object.keys(xh).forEach((hh => {
        var bh;
        let xh = Bh[hh];
        void 0 !== xh && (kh[hh] = null != (bh = kh[xh]) ? bh : 0)
      })), kh
    }

    function RB(hh, bh) {
      let Bh, xh = Gh(hh),
        Vh = Object.assign(function(hh, bh) {
          let Bh = {};
          return bh.length && bh.reduce((function(bh, xh) {
            let Vh = 0,
              kh = 0,
              Oh = bh.length,
              vh = xh[xh.length - 1];
            return xh.forEach(((bh, Zh) => {
              let Rh = function(hh, bh) {
                  if (hh.node(bh).dummy) {
                    let Bh = hh.predecessors(bh);
                    if (Bh) return Bh.find((bh => hh.node(bh).dummy))
                  }
                }(hh, bh),
                nh = Rh ? hh.node(Rh).order : Oh;
              (Rh || bh === vh) && (xh.slice(kh, Zh + 1).forEach((bh => {
                let xh = hh.predecessors(bh);
                xh && xh.forEach((xh => {
                  let kh = hh.node(xh),
                    Oh = kh.order;
                  (Oh < Vh || nh < Oh) && (!kh.dummy || !hh.node(bh).dummy) && OB(Bh, xh, bh)
                }))
              })), kh = Zh + 1, Vh = nh)
            })), xh
          })), Bh
        }(hh, xh), function(hh, bh) {
          let Bh = {};

          function xh(bh, xh, Vh, kh, Oh) {
            hb(xh, Vh).forEach((xh => {
              let Vh = bh[xh];
              if (void 0 !== Vh && hh.node(Vh).dummy) {
                let bh = hh.predecessors(Vh);
                bh && bh.forEach((bh => {
                  if (void 0 === bh) return;
                  let xh = hh.node(bh);
                  xh.dummy && (xh.order < kh || xh.order > Oh) && OB(Bh, bh, Vh)
                }))
              }
            }))
          }
          return bh.length && bh.reduce((function(bh, Bh) {
            let Vh = -1,
              kh = -1,
              Oh = 0;
            return Bh.forEach(((vh, Zh) => {
              if ("border" === hh.node(vh).dummy) {
                let bh = hh.predecessors(vh);
                if (bh && bh.length) {
                  let vh = bh[0];
                  if (void 0 === vh) return;
                  kh = hh.node(vh).order, xh(Bh, Oh, Zh, Vh, kh), Oh = Zh, Vh = kh
                }
              }
              xh(Bh, Oh, Bh.length, kh, bh.length)
            })), Bh
          })), Bh
        }(hh, xh)),
        kh = {};
      ["u", "d"].forEach((Oh => {
        Bh = "u" === Oh ? xh : Object.values(xh).reverse(), ["l", "r"].forEach((xh => {
          "r" === xh && (Bh = Bh.map((hh => Object.values(hh).reverse())));
          let vh = function(hh, bh, Bh, xh, Vh) {
              let kh = {},
                Oh = {},
                vh = {};
              return bh.forEach((hh => {
                hh.forEach(((hh, bh) => {
                  kh[hh] = hh, Oh[hh] = hh, vh[hh] = bh
                }))
              })), bh.forEach((bh => {
                let Zh = -1,
                  Rh = -1,
                  nh = !1,
                  oh = bh,
                  Wh = bh.findIndex((bh => (null == Vh ? void 0 : Vh.includes(bh)) || nB(bh, hh, Vh)));
                Wh > 0 && (oh = [bh[Wh], ...bh.slice(0, Wh), ...bh.slice(Wh + 1)], nh = !0), oh.forEach((bh => {
                  var oh;
                  let Wh = xh(bh);
                  if (Wh && Wh.length) {
                    null != Vh && Vh.includes(bh) && (Wh = Wh.filter((bh => nB(bh, hh, Vh))));
                    let xh = Wh.sort(((hh, bh) => {
                        let Bh = vh[hh],
                          xh = vh[bh];
                        return (void 0 !== Bh ? Bh : 0) - (void 0 !== xh ? xh : 0)
                      })),
                      Th = (xh.length - 1) / 2;
                    for (let hh = Math.floor(Th), Vh = Math.ceil(Th); hh <= Vh; ++hh) {
                      let Vh = xh[hh];
                      if (void 0 === Vh) continue;
                      let Wh = vh[Vh];
                      if (void 0 !== Wh && Oh[bh] === bh && Zh < Wh && vh[Vh] !== Rh && !vB(Bh, bh, Vh)) {
                        let hh = kh[Vh];
                        void 0 !== hh && (Oh[Vh] = bh, Oh[bh] = kh[bh] = hh, Zh = Wh, nh && (Zh = -1, Rh = null != (oh = vh[Vh]) ? oh : -1, nh = !1))
                      }
                    }
                  }
                }))
              })), {
                root: kh,
                align: Oh
              }
            }(hh, Bh, Vh, (bh => ("u" === Oh ? hh.predecessors(bh) : hh.successors(bh)) || []), bh),
            Zh = ZB(hh, Bh, vh.root, vh.align, "r" === xh);
          "r" === xh && (Zh = Bb(Zh, (hh => -hh))), kh[Oh + xh] = Zh
        }))
      }));
      let Oh = function(hh, bh) {
        return Object.values(bh).reduce(((bh, Bh) => {
          let xh = Number.NEGATIVE_INFINITY,
            Vh = Number.POSITIVE_INFINITY;
          Object.entries(Bh).forEach((bh => {
            let [Bh, kh] = bh, Oh = function(hh, bh) {
              return hh.node(bh).width
            }(hh, Bh) / 2;
            xh = Math.max(kh + Oh, xh), Vh = Math.min(kh - Oh, Vh)
          }));
          let kh = xh - Vh;
          return kh < bh[0] && (bh = [kh, Bh]), bh
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(hh, kh);
      return function(hh, bh) {
          let Bh = Object.values(bh),
            xh = rh(Math.min, Bh),
            Vh = rh(Math.max, Bh);
          ["u", "d"].forEach((Bh => {
            ["l", "r"].forEach((kh => {
              let Oh = Bh + kh,
                vh = hh[Oh];
              if (!vh || vh === bh) return;
              let Zh = Object.values(vh),
                Rh = xh - rh(Math.min, Zh);
              "l" !== kh && (Rh = Vh - rh(Math.max, Zh)), Rh && (hh[Oh] = Bb(vh, (hh => hh + Rh)))
            }))
          }))
        }(kh, Oh),
        function(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            Bh = hh.ul;
          return Bh ? Bb(Bh, ((Bh, xh) => {
            var Vh, kh;
            if (bh) {
              let Bh = bh.toLowerCase(),
                Vh = hh[Bh];
              if (Vh && void 0 !== Vh[xh]) return Vh[xh]
            }
            let Oh = Object.values(hh).map((hh => {
              let bh = hh[xh];
              return void 0 !== bh ? bh : 0
            })).sort(((hh, bh) => hh - bh));
            return ((null != (Vh = Oh[1]) ? Vh : 0) + (null != (kh = Oh[2]) ? kh : 0)) / 2
          })) : {}
        }(kh, hh.graph().align)
    }

    function nB(hh, bh, Bh) {
      var xh;
      if (!Bh) return !1;
      let Vh = null == (xh = bh.node(hh)) ? void 0 : xh.edgeObj;
      if (!Vh || bh.node(hh).edgeLabel.reversed) return !1;
      let kh = Bh.indexOf(null == Vh ? void 0 : Vh.v),
        Oh = Bh.indexOf(null == Vh ? void 0 : Vh.w);
      return -1 !== kh && -1 !== Oh && kh === (Oh + 1) % Bh.length || kh === (Oh - 1) % Bh.length
    }

    function oB(hh, bh) {
      (function(hh) {
        let bh = Gh(hh),
          Bh = hh.graph(),
          xh = Bh.ranksep,
          Vh = Bh.rankalign,
          kh = 0;
        bh.forEach((bh => {
          let Bh = bh.reduce(((bh, Bh) => {
            var xh;
            let Vh = null != (xh = hh.node(Bh).height) ? xh : 0;
            return bh > Vh ? bh : Vh
          }), 0);
          bh.forEach((bh => {
            let xh = hh.node(bh);
            xh.y = "top" === Vh ? kh + xh.height / 2 : "bottom" === Vh ? kh + Bh - xh.height / 2 : kh + Bh / 2
          })), kh += Bh + xh
        }))
      })(hh = jh(hh)), Object.entries(RB(hh, bh)).forEach((bh => {
        let [Bh, xh] = bh;
        return hh.node(Bh).x = xh
      }))
    }
    var WB = new WeakMap;

    function TB(hh) {
      return tB(hh, Mh, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), hh
    }

    function HB(hh, bh, Bh) {
      let xh = bh;
      for (; void 0 !== xh;) {
        let bh = hh.parent(xh);
        if (bh === Bh) return xh;
        xh = bh
      }
    }

    function tB(hh, bh, Bh) {
      var xh;
      let Vh = hh.nodes().filter((bh => hh.children(bh).length)),
        kh = {};
      Vh.forEach((xh => {
        let Vh = hh.node(xh);
        if (Vh && Vh.rankdir) {
          let Oh = new ch({
            multigraph: !0,
            compound: !0
          });
          Oh.setGraph({
            rankdir: Vh.rankdir
          });
          let vh = hh.children(xh);
          vh.forEach((bh => {
            let Bh = {
              ...hh.node(bh)
            };
            Oh.setNode(bh, Bh);
            let Vh = hh.parent(bh);
            Vh && Vh !== xh && vh.includes(Vh) && Oh.setParent(bh, Vh)
          }));
          let Zh = new Set;
          hh.edges().forEach((bh => {
            let Bh = HB(hh, bh.v, xh),
              Vh = HB(hh, bh.w, xh);
            if (Bh && Vh && Bh !== Vh) {
              let xh = `${Bh}\0${Vh}`;
              Zh.has(xh) || (Zh.add(xh), Oh.setEdge(Bh, Vh, {
                ...hh.edge(bh)
              }))
            }
          })), tB(Oh, bh, Bh);
          let Rh = LB(Oh);
          fB(Rh, bh, Bh, null), XB(Oh, Rh);
          let nh = 1 / 0,
            oh = 1 / 0,
            Wh = -1 / 0,
            Th = -1 / 0;
          Oh.nodes().forEach((hh => {
            if (hh === xh) return;
            let bh = Oh.node(hh);
            bh && "number" == typeof bh.x && "number" == typeof bh.y && "number" == typeof bh.width && "number" == typeof bh.height && (nh = Math.min(nh, bh.x - bh.width / 2), Wh = Math.max(Wh, bh.x + bh.width / 2), oh = Math.min(oh, bh.y - bh.height / 2), Th = Math.max(Th, bh.y + bh.height / 2))
          })), (!isFinite(nh) || !isFinite(oh) || !isFinite(Wh) || !isFinite(Th)) && (nh = oh = 0, Wh = Th = 0);
          let Hh = Wh - nh,
            th = Th - oh;
          kh[xh] = {
            minX: nh,
            tb: oh,
            maxX: Wh,
            fb: Th,
            width: Hh,
            height: th,
            offsetX: nh,
            offsetY: oh
          }, Vh._dagreClusterSubgraph = Oh
        }
      }));
      let Oh = [],
        vh = new Map;
      Vh.forEach((bh => {
        let Bh = hh.node(bh);
        Bh && Bh.rankdir && kh[bh] && vh.set(bh, (hh.children(bh) || []).filter((hh => hh !== bh)))
      }));
      let Zh = new Set([...vh.values()].flat()),
        Rh = new Map;
      vh.forEach(((bh, Bh) => {
        Zh.has(Bh) || Rh.set(Bh, (bh => {
          let Bh = [],
            xh = (hh.children(bh) || []).filter((hh => hh !== bh));
          for (; xh.length > 0;) {
            let bh = xh.shift();
            Bh.push(bh), (hh.children(bh) || []).filter((hh => hh !== bh)).forEach((hh => xh.push(hh)))
          }
          return Bh
        })(Bh))
      }));
      let nh = new Set([...Rh.values()].flat()),
        oh = hh => {
          for (let [bh, Bh] of Rh)
            if (Bh.includes(hh)) return bh;
          return hh
        },
        Wh = [];
      hh.edges().forEach((bh => {
        (nh.has(bh.v) || nh.has(bh.w)) && Wh.push({
          edge: bh,
          label: hh.edge(bh)
        })
      }));
      let Th = new Map;
      nh.forEach((bh => {
        let Bh = hh.parent(bh);
        Th.set(bh, "string" == typeof Bh ? Bh : void 0)
      })), Rh.forEach(((bh, Bh) => {
        let xh = hh.node(Bh),
          Vh = [];
        bh.forEach((bh => {
          let Bh = hh.node(bh);
          Bh && (Vh.push({
            id: bh,
            node: Bh,
            parent: Th.get(bh)
          }), hh.removeNode(bh))
        }));
        let vh = Wh.filter((hh => {
            let {
              edge: Bh
            } = hh;
            return bh.includes(Bh.v) || bh.includes(Bh.w)
          })),
          Zh = kh[Bh];
        xh && (Oh.push({
          clusterId: Bh,
          subgraph: xh._dagreClusterSubgraph,
          bounds: Zh,
          children: bh,
          removedNodes: Vh,
          removedEdges: vh
        }), xh.width = Zh.width, xh.height = Zh.height)
      }));
      let Hh = new Set;
      Wh.forEach((bh => {
        let {
          edge: Bh,
          label: xh
        } = bh, Vh = oh(Bh.v), kh = oh(Bh.w);
        if (Vh !== kh && hh.hasNode(Vh) && hh.hasNode(kh)) {
          let bh = `${Vh}\0${kh}`;
          Hh.has(bh) || (Hh.add(bh), hh.setEdge(Vh, kh, {
            ...xh,
            width: 0,
            height: 0
          }))
        }
      }));
      let th = LB(hh),
        fh = fB(th, bh, Bh, null != (xh = WB.get(hh)) ? xh : null);
      WB.set(hh, fh), XB(hh, th), Hh.forEach((bh => {
        let Bh = bh.indexOf("\0"),
          xh = bh.slice(0, Bh),
          Vh = bh.slice(Bh + 1);
        hh.hasEdge(xh, Vh) && hh.removeEdge(xh, Vh)
      })), Oh.forEach((bh => {
        let {
          clusterId: Bh,
          subgraph: xh,
          bounds: Vh,
          removedNodes: kh,
          removedEdges: Oh
        } = bh;
        var vh, Zh;
        let Rh = hh.node(Bh),
          nh = null != (vh = null == Rh ? void 0 : Rh.x) ? vh : 0,
          oh = null != (Zh = null == Rh ? void 0 : Rh.y) ? Zh : 0,
          Wh = (Vh.minX + Vh.maxX) / 2,
          Th = (Vh.tb + Vh.fb) / 2;
        kh.forEach((bh => {
          let {
            id: Bh,
            node: xh,
            parent: Vh
          } = bh;
          hh.setNode(Bh, xh), void 0 !== Vh && hh.setParent(Bh, Vh)
        })), Oh.forEach((bh => {
          let {
            edge: Bh,
            label: xh
          } = bh;
          hh.setEdge(Bh, xh)
        })), xh.nodes().forEach((bh => {
          if (bh === Bh) return;
          let Vh = xh.node(bh),
            kh = hh.node(bh);
          kh && Vh && "number" == typeof Vh.x && "number" == typeof Vh.y && (kh.x = nh + (Vh.x - Wh), kh.y = oh + (Vh.y - Th))
        })), delete Rh._dagreClusterSubgraph
      })), Vh.forEach((bh => {
        var Bh, xh;
        let Vh = hh.node(bh),
          Oh = kh[bh];
        if (Vh && Vh.rankdir && Vh._dagreClusterSubgraph && Oh) {
          let kh = Vh._dagreClusterSubgraph,
            vh = null != (Bh = Vh.x) ? Bh : 0,
            Zh = null != (xh = Vh.y) ? xh : 0,
            Rh = (Oh.minX + Oh.maxX) / 2,
            nh = (Oh.tb + Oh.fb) / 2;
          kh.nodes().forEach((Bh => {
            if (Bh === bh) return;
            let xh = kh.node(Bh),
              Vh = hh.node(Bh);
            if (Vh && xh && "number" == typeof xh.x && "number" == typeof xh.y) {
              let hh = xh.x - Rh,
                bh = xh.y - nh;
              Vh.x = vh + hh, Vh.y = Zh + bh
            }
          })), delete Vh._dagreClusterSubgraph
        }
      }))
    }

    function fB(hh, bh, Bh) {
      let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var Vh, kh;
      let Oh = !1 !== (null == Bh ? void 0 : Bh.useDynamic),
        vh = Oh && null != (Vh = null == xh ? void 0 : xh.graph) ? Vh : null,
        Zh = Oh && null != (kh = null == xh ? void 0 : xh.rawNodes) ? kh : null;
      bh("    makeSpaceForEdgeLabels", (() => function(hh) {
        let bh = hh.graph();
        bh.ranksep /= 2, hh.edges().forEach((Bh => {
          var xh;
          let Vh = hh.edge(Bh);
          Vh.minlen *= 2, "c" !== (null != (xh = Vh.labelpos) ? xh : "r").toLowerCase() && ("TB" === bh.rankdir || "BT" === bh.rankdir ? Vh.width += Vh.labeloffset : Vh.height += Vh.labeloffset)
        }))
      }(hh))), bh("    removeSelfEdges", (() => function(hh) {
        hh.edges().forEach((bh => {
          if (bh.v === bh.w) {
            let Bh = hh.node(bh.v);
            Bh.selfEdges || (Bh.selfEdges = []), Bh.selfEdges.push({
              e: bh,
              label: hh.edge(bh)
            }), hh.removeEdge(bh)
          }
        }))
      }(hh))), bh("    acyclic", (() => Tb(hh, vh))), bh("    nestingGraph.run", (() => qb(hh))), bh("    rank", (() => Nb(jh(hh)))), bh("    injectEdgeLabelProxies", (() => function(hh) {
        hh.edges().forEach((bh => {
          let Bh = hh.edge(bh);
          if (Bh.width && Bh.height) {
            let Bh = hh.node(bh.v),
              xh = {
                rank: (hh.node(bh.w).rank - Bh.rank) / 2 + Bh.rank,
                e: bh
              };
            Dh(hh, "edge-proxy", xh, "_ep")
          }
        }))
      }(hh))), bh("    removeEmptyRanks", (() => function(hh) {
        let bh = hh.nodes().map((bh => hh.node(bh).rank)).filter((hh => void 0 !== hh)),
          Bh = rh(Math.min, bh),
          xh = [];
        hh.nodes().forEach((bh => {
          let Vh = hh.node(bh).rank - Bh;
          xh[Vh] || (xh[Vh] = []), xh[Vh].push(bh)
        }));
        let Vh = 0,
          kh = hh.graph().nodeRankFactor;
        Array.from(xh).forEach(((bh, Bh) => {
          void 0 === bh && Bh % kh !== 0 ? --Vh : void 0 !== bh && Vh && bh.forEach((bh => hh.node(bh).rank += Vh))
        }))
      }(hh))), bh("    nestingGraph.cleanup", (() => function(hh) {
        let bh = hh.graph();
        hh.removeNode(bh.nestingRoot), delete bh.nestingRoot, hh.edges().forEach((bh => {
          hh.edge(bh).nestingEdge && hh.removeEdge(bh)
        }))
      }(hh))), bh("    normalizeRanks", (() => function(hh) {
        let bh = hh.nodes().map((bh => {
            let Bh = hh.node(bh).rank;
            return void 0 === Bh ? Number.MAX_VALUE : Bh
          })),
          Bh = rh(Math.min, bh);
        hh.nodes().forEach((bh => {
          let xh = hh.node(bh);
          Object.hasOwn(xh, "rank") && (xh.rank -= Bh)
        }))
      }(hh))), bh("    assignRankMinMax", (() => function(hh) {
        let bh = 0;
        hh.nodes().forEach((Bh => {
          let xh = hh.node(Bh);
          xh.borderTop && (xh.minRank = hh.node(xh.borderTop).rank, xh.maxRank = hh.node(xh.borderBottom).rank, bh = Math.max(bh, xh.maxRank))
        })), hh.graph().maxRank = bh
      }(hh))), bh("    removeEdgeLabelProxies", (() => function(hh) {
        hh.nodes().forEach((bh => {
          let Bh = hh.node(bh);
          if ("edge-proxy" === Bh.dummy) {
            let xh = Bh;
            hh.edge(xh.e).labelRank = Bh.rank, hh.removeNode(bh)
          }
        }))
      }(hh))), bh("    normalize.run", (() => Hb(hh))), bh("    parentDummyChains", (() => sb(hh))), bh("    addBorderSegments", (() => cb(hh))), bh("    order", (() => BB(hh, Bh, Zh))), bh("    insertSelfEdges", (() => function(hh) {
        Gh(hh).forEach((bh => {
          let Bh = 0;
          bh.forEach(((bh, xh) => {
            let Vh = hh.node(bh);
            "number" != typeof Vh.rank && (Vh.rank = 0), Vh.order = xh + Bh, (Vh.selfEdges || []).forEach((bh => {
              Dh(hh, "selfedge", {
                width: bh.label.width,
                height: bh.label.height,
                rank: Vh.rank,
                order: xh + ++Bh,
                e: bh.e,
                edgeLabel: bh.label
              }, "_se"), (!Array.isArray(bh.label.points) || 7 !== bh.label.points.length) && (bh.label.points = [{
                x: 0,
                y: -10
              }, {
                x: 0,
                y: -10
              }, {
                x: 0,
                y: 0
              }, {
                x: 0,
                y: 10
              }, {
                x: 0,
                y: 10
              }, {
                x: 0,
                y: 0
              }, {
                x: 0,
                y: 0
              }])
            })), delete Vh.selfEdges
          }))
        }))
      }(hh))), bh("    adjustCoordinateSystem", (() => function(hh) {
        var bh;
        let Bh = null == (bh = hh.graph().rankdir) ? void 0 : bh.toLowerCase();
        ("lr" === Bh || "rl" === Bh) && eb(hh)
      }(hh))), bh("    position", (() => oB(hh, Bh.corePath))), bh("    positionSelfEdges", (() => function(hh) {
        hh.nodes().forEach((bh => {
          let Bh = hh.node(bh),
            xh = hh => "number" == typeof hh && isFinite(hh);
          if ("selfedge" === Bh.dummy) {
            let Vh = Bh,
              kh = hh.node(Vh.e.v),
              Oh = xh(null == kh ? void 0 : kh.x) ? kh.x : 0,
              vh = xh(null == kh ? void 0 : kh.y) ? kh.y : 0,
              Zh = xh(null == kh ? void 0 : kh.width) ? kh.width : 0,
              Rh = xh(null == kh ? void 0 : kh.height) ? kh.height : 0,
              nh = xh(Bh.x) ? Bh.x : Oh,
              oh = xh(Bh.y) ? Bh.y : vh,
              Wh = Zh / 2,
              Th = Rh / 2;
            Vh.edgeLabel.points = [{
              x: nh + Wh,
              y: oh - Th
            }, {
              x: nh + Wh,
              y: oh - Th
            }, {
              x: nh,
              y: oh
            }, {
              x: nh - Wh,
              y: oh + Th
            }, {
              x: nh - Wh,
              y: oh + Th
            }, {
              x: nh,
              y: oh
            }, {
              x: nh,
              y: oh
            }], Vh.edgeLabel.x = nh, Vh.edgeLabel.y = oh, hh.setEdge(Vh.e, Vh.edgeLabel), hh.removeNode(bh)
          } else Bh && Array.isArray(Bh.selfEdges) && Bh.selfEdges.forEach((hh => {
            if (!Array.isArray(hh.label.points) || 7 !== hh.label.points.length) {
              let bh = xh(Bh.x) ? Bh.x : 0,
                Vh = xh(Bh.y) ? Bh.y : 0,
                kh = (xh(Bh.width) ? Bh.width : 0) / 2,
                Oh = (xh(Bh.height) ? Bh.height : 0) / 2;
              hh.label.points = [{
                x: bh + kh,
                y: Vh - Oh
              }, {
                x: bh + kh,
                y: Vh - Oh
              }, {
                x: bh,
                y: Vh
              }, {
                x: bh - kh,
                y: Vh + Oh
              }, {
                x: bh - kh,
                y: Vh + Oh
              }, {
                x: bh,
                y: Vh
              }, {
                x: bh,
                y: Vh
              }]
            }
          }))
        }))
      }(hh)));
      let Rh = JSON.parse(JSON.stringify(hh._nodes));
      return bh("    removeBorderNodes", (() => function(hh) {
        hh.nodes().forEach((bh => {
          if (hh.children(bh).length) {
            let Bh = hh.node(bh),
              xh = hh.node(Bh.borderTop),
              Vh = hh.node(Bh.borderBottom),
              kh = hh.node(Bh.borderLeft[Bh.borderLeft.length - 1]),
              Oh = hh.node(Bh.borderRight[Bh.borderRight.length - 1]);
            Bh.width = Math.abs(Oh.x - kh.x), Bh.height = Math.abs(Vh.y - xh.y), Bh.x = kh.x + Bh.width / 2, Bh.y = xh.y + Bh.height / 2
          }
        })), hh.nodes().forEach((bh => {
          "border" === hh.node(bh).dummy && hh.removeNode(bh)
        }))
      }(hh))), bh("    normalize.undo", (() => function(hh) {
        hh.graph().dummyChains.forEach((bh => {
          let Bh, xh = hh.node(bh),
            Vh = xh.edgeLabel;
          for (hh.setEdge(xh.edgeObj, Vh); xh.dummy;) Bh = hh.successors(bh)[0], hh.removeNode(bh), Vh.points.push({
            x: xh.x,
            y: xh.y
          }), "edge-label" === xh.dummy && (Vh.x = xh.x, Vh.y = xh.y, Vh.width = xh.width, Vh.height = xh.height), bh = Bh, xh = hh.node(bh)
        }))
      }(hh))), bh("    fixupEdgeLabelCoords", (() => function(hh) {
        hh.edges().forEach((bh => {
          let Bh = hh.edge(bh);
          if (Object.hasOwn(Bh, "x")) switch (("l" === Bh.labelpos || "r" === Bh.labelpos) && (Bh.width -= Bh.labeloffset), Bh.labelpos) {
            case "l":
              Bh.x -= Bh.width / 2 + Bh.labeloffset;
              break;
            case "r":
              Bh.x += Bh.width / 2 + Bh.labeloffset
          }
        }))
      }(hh))), bh("    undoCoordinateSystem", (() => jb(hh))), bh("    translateGraph", (() => function(hh) {
        let bh = Number.POSITIVE_INFINITY,
          Bh = 0,
          xh = Number.POSITIVE_INFINITY,
          Vh = 0,
          kh = hh.graph(),
          Oh = kh.marginx || 0,
          vh = kh.marginy || 0;

        function Zh(hh) {
          let kh = hh.x,
            Oh = hh.y,
            vh = hh.width,
            Zh = hh.height;
          bh = Math.min(bh, kh - vh / 2), Bh = Math.max(Bh, kh + vh / 2), xh = Math.min(xh, Oh - Zh / 2), Vh = Math.max(Vh, Oh + Zh / 2)
        }
        hh.nodes().forEach((bh => Zh(hh.node(bh)))), hh.edges().forEach((bh => {
          let Bh = hh.edge(bh);
          Object.hasOwn(Bh, "x") && Zh(Bh)
        })), bh -= Oh, xh -= vh, hh.nodes().forEach((Bh => {
          let Vh = hh.node(Bh);
          Vh.x -= bh, Vh.y -= xh
        })), hh.edges().forEach((Bh => {
          let Vh = hh.edge(Bh);
          Vh.points.forEach((hh => {
            hh.x -= bh, hh.y -= xh
          })), Object.hasOwn(Vh, "x") && (Vh.x -= bh), Object.hasOwn(Vh, "y") && (Vh.y -= xh)
        })), kh.width = Bh - bh + Oh, kh.height = Vh - xh + vh
      }(hh))), bh("    assignNodeIntersects", (() => function(hh) {
        hh.edges().forEach((bh => {
          if (bh.v === bh.w) return;
          let Bh, xh, Vh = hh.edge(bh),
            kh = hh.node(bh.v),
            Oh = hh.node(bh.w);
          Vh.points ? (Bh = Vh.points[0], xh = Vh.points[Vh.points.length - 1]) : (Vh.points = [], Bh = Oh, xh = kh), Vh.points.unshift(eh(kh, Bh)), Vh.points.push(eh(Oh, xh))
        }))
      }(hh))), bh("    reversePoints", (() => function(hh) {
        hh.edges().forEach((bh => {
          let Bh = hh.edge(bh);
          Bh.reversed && Bh.points.reverse()
        }))
      }(hh))), bh("    acyclic.undo", (() => function(hh) {
        hh.edges().forEach((bh => {
          let Bh = hh.edge(bh);
          if (Bh.reversed) {
            hh.removeEdge(bh);
            let xh = Bh.forwardName;
            delete Bh.reversed, delete Bh.forwardName, hh.setEdge(bh.w, bh.v, Bh, xh)
          }
        }))
      }(hh))), {
        graph: hh,
        rawNodes: Rh
      }
    }

    function XB(hh, bh) {
      hh.nodes().forEach((Bh => {
        let xh = hh.node(Bh),
          Vh = bh.node(Bh);
        xh && (xh.x = Vh.x, xh.y = Vh.y, xh.order = Vh.order, xh.rank = Vh.rank, bh.children(Bh).length && (xh.width = Vh.width, xh.height = Vh.height))
      })), hh.edges().forEach((Bh => {
        let xh = hh.edge(Bh),
          Vh = bh.edge(Bh);
        xh.points = Vh.points, Object.hasOwn(Vh, "x") && (xh.x = Vh.x, xh.y = Vh.y)
      })), hh.graph().width = bh.graph().width, hh.graph().height = bh.graph().height
    }
    var KB = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      mB = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      wB = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      lB = ["width", "height", "rank"],
      CB = {
        width: 0,
        height: 0
      },
      iB = ["minlen", "weight", "width", "height", "labeloffset"],
      YB = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      QB = ["labelpos"];

    function LB(hh) {
      let bh = new ch({
          multigraph: !0,
          compound: !0
        }),
        Bh = dB(hh.graph());
      return bh.setGraph(Object.assign({}, mB, pB(Bh, KB), bb(Bh, wB))), hh.nodes().forEach((Bh => {
        let xh = pB(dB(hh.node(Bh)), lB);
        Object.keys(CB).forEach((hh => {
          void 0 === xh[hh] && (xh[hh] = CB[hh])
        })), bh.setNode(Bh, xh);
        let Vh = hh.parent(Bh);
        void 0 !== Vh && bh.setParent(Bh, Vh)
      })), hh.edges().forEach((Bh => {
        let xh = dB(hh.edge(Bh));
        bh.setEdge(Bh, Object.assign({}, YB, pB(xh, iB), bb(xh, QB)))
      })), bh
    }

    function pB(hh, bh) {
      return Bb(bb(hh, bh), Number)
    }

    function dB(hh) {
      let bh = {};
      return hh && Object.entries(hh).forEach((hh => {
        let [Bh, xh] = hh;
        "string" == typeof Bh && (Bh = Bh.toLowerCase()), bh[Bh] = xh
      })), bh
    }

    function IB(hh) {
      let bh = Gh(hh),
        Bh = new ch({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return hh.nodes().forEach((bh => {
        Bh.setNode(bh, {
          label: bh
        }), Bh.setParent(bh, "layer" + hh.node(bh).rank)
      })), hh.edges().forEach((hh => Bh.setEdge(hh.v, hh.w, {}, hh.name))), bh.forEach(((hh, bh) => {
        let xh = "layer" + bh;
        Bh.setNode(xh, {
          rank: "same"
        }), hh.reduce(((hh, bh) => (Bh.setEdge(hh, bh, {
          style: "invis"
        }), bh)))
      })), Bh
    }
    var JB = {
        time: Ah,
        notime: Mh
      },
      SB = {
        graphlib: kh,
        version: kb,
        layout: TB,
        debug: IB,
        util: {
          time: Ah,
          notime: Mh
        }
      }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);