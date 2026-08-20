import {
    g as D
} from "./index.CH_iu5NA.js";
import {
    S as qe
} from "./ScrollTrigger.C4gmGO9R.js";
import {
    S as at
} from "./SplitText.Cpc1cBKW.js";
/*!
 * ScrollToPlugin 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
 */
var E, ft, H, K, G, ut, re, Te, pt = function() {
        return typeof window < "u"
    },
    ht = function() {
        return E || pt() && (E = window.gsap) && E.registerPlugin && E
    },
    dt = function(t) {
        return typeof t == "string"
    },
    et = function(t) {
        return typeof t == "function"
    },
    pe = function(t, r) {
        var s = r === "x" ? "Width" : "Height",
            u = "scroll" + s,
            d = "client" + s;
        return t === H || t === K || t === G ? Math.max(K[u], G[u]) - (H["inner" + s] || K[d] || G[d]) : t[u] - t["offset" + s]
    },
    he = function(t, r) {
        var s = "scroll" + (r === "x" ? "Left" : "Top");
        return t === H && (t.pageXOffset != null ? s = "page" + r.toUpperCase() + "Offset" : t = K[s] != null ? K : G),
            function() {
                return t[s]
            }
    },
    xt = function(t, r, s, u) {
        if (et(t) && (t = t(r, s, u)), typeof t != "object") return dt(t) && t !== "max" && t.charAt(1) !== "=" ? {
            x: t,
            y: t
        } : {
            y: t
        };
        if (t.nodeType) return {
            y: t,
            x: t
        };
        var d = {},
            l;
        for (l in t) d[l] = l !== "onAutoKill" && et(t[l]) ? t[l](r, s, u) : t[l];
        return d
    },
    gt = function(t, r) {
        if (t = ut(t)[0], !t || !t.getBoundingClientRect) return console.warn("scrollTo target doesn't exist. Using 0") || {
            x: 0,
            y: 0
        };
        var s = t.getBoundingClientRect(),
            u = !r || r === H || r === G,
            d = u ? {
                top: K.clientTop - (H.pageYOffset || K.scrollTop || G.scrollTop || 0),
                left: K.clientLeft - (H.pageXOffset || K.scrollLeft || G.scrollLeft || 0)
            } : r.getBoundingClientRect(),
            l = {
                x: s.left - d.left,
                y: s.top - d.top
            };
        return !u && r && (l.x += he(r, "x")(), l.y += he(r, "y")()), l
    },
    tt = function(t, r, s, u, d) {
        return !isNaN(t) && typeof t != "object" ? parseFloat(t) - d : dt(t) && t.charAt(1) === "=" ? parseFloat(t.substr(2)) * (t.charAt(0) === "-" ? -1 : 1) + u - d : t === "max" ? pe(r, s) - d : Math.min(pe(r, s), gt(t, r)[s] - d)
    },
    Me = function() {
        E = ht(), pt() && E && typeof document < "u" && document.body && (H = window, G = document.body, K = document.documentElement, ut = E.utils.toArray, E.config({
            autoKillThreshold: 7
        }), re = E.config(), ft = 1)
    },
    ne = {
        version: "3.13.0",
        name: "scrollTo",
        rawVars: 1,
        register: function(t) {
            E = t, Me()
        },
        init: function(t, r, s, u, d) {
            ft || Me();
            var l = this,
                A = E.getProperty(t, "scrollSnapType");
            l.isWin = t === H, l.target = t, l.tween = s, r = xt(r, u, t, d), l.vars = r, l.autoKill = !!("autoKill" in r ? r : re).autoKill, l.getX = he(t, "x"), l.getY = he(t, "y"), l.x = l.xPrev = l.getX(), l.y = l.yPrev = l.getY(), Te || (Te = E.core.globals().ScrollTrigger), E.getProperty(t, "scrollBehavior") === "smooth" && E.set(t, {
                scrollBehavior: "auto"
            }), A && A !== "none" && (l.snap = 1, l.snapInline = t.style.scrollSnapType, t.style.scrollSnapType = "none"), r.x != null ? (l.add(l, "x", l.x, tt(r.x, t, "x", l.x, r.offsetX || 0), u, d), l._props.push("scrollTo_x")) : l.skipX = 1, r.y != null ? (l.add(l, "y", l.y, tt(r.y, t, "y", l.y, r.offsetY || 0), u, d), l._props.push("scrollTo_y")) : l.skipY = 1
        },
        render: function(t, r) {
            for (var s = r._pt, u = r.target, d = r.tween, l = r.autoKill, A = r.xPrev, I = r.yPrev, N = r.isWin, U = r.snap, _ = r.snapInline, y, M, v, w, L; s;) s.r(t, s.d), s = s._next;
            y = N || !r.skipX ? r.getX() : A, M = N || !r.skipY ? r.getY() : I, v = M - I, w = y - A, L = re.autoKillThreshold, r.x < 0 && (r.x = 0), r.y < 0 && (r.y = 0), l && (!r.skipX && (w > L || w < -L) && y < pe(u, "x") && (r.skipX = 1), !r.skipY && (v > L || v < -L) && M < pe(u, "y") && (r.skipY = 1), r.skipX && r.skipY && (d.kill(), r.vars.onAutoKill && r.vars.onAutoKill.apply(d, r.vars.onAutoKillParams || []))), N ? H.scrollTo(r.skipX ? y : r.x, r.skipY ? M : r.y) : (r.skipY || (u.scrollTop = r.y), r.skipX || (u.scrollLeft = r.x)), U && (t === 1 || t === 0) && (M = u.scrollTop, y = u.scrollLeft, _ ? u.style.scrollSnapType = _ : u.style.removeProperty("scroll-snap-type"), u.scrollTop = M + 1, u.scrollLeft = y + 1, u.scrollTop = M, u.scrollLeft = y), r.xPrev = r.x, r.yPrev = r.y, Te && Te.update()
        },
        kill: function(t) {
            var r = t === "scrollTo",
                s = this._props.indexOf(t);
            return (r || t === "scrollTo_x") && (this.skipX = 1), (r || t === "scrollTo_y") && (this.skipY = 1), s > -1 && this._props.splice(s, 1), !this._props.length
        }
    };
ne.max = pe;
ne.getOffset = gt;
ne.buildGetter = he;
ne.config = function(i) {
    re || Me() || (re = E.config());
    for (var t in i) re[t] = i[t]
};
ht() && E.registerPlugin(ne);
const Fe = document.querySelector(".nav"),
    ke = document.querySelector(".nav__menu-btn"),
    Xe = document.querySelector(".nav__menu"),
    Et = document.querySelectorAll(".nav__menu .scroll-link a");
let rt = !1;
Et.forEach(i => {
    i.addEventListener("click", t => {
        const r = ke.classList.toggle("open");
        Xe.classList.toggle("open"), smoother.paused(r)
    })
});
ke.addEventListener("click", () => {
    const i = ke.classList.toggle("open");
    Xe.classList.toggle("open"), i ? (rt = Fe.classList.contains("white"), Fe.classList.remove("white")) : rt && Fe.classList.add("white"), smoother.paused(i)
});
document.querySelector(".nav__menu .bg").addEventListener("click", () => {
    ke.classList.toggle("open"), Xe.classList.toggle("open"), smoother.paused(!1)
});
D.registerPlugin(qe);
const Ie = document.querySelectorAll(".footer__lines .bar"),
    nt = document.querySelector(".--mark .logo"),
    kt = document.querySelectorAll(".--mark .avatar-wrap");
if (Ie.length) {
    const i = Math.floor(Ie.length / 2),
        t = D.timeline({
            scrollTrigger: {
                trigger: ".footer__lines",
                start: "bottom bottom",
                end: "bottom top",
                scrub: !0
            }
        });
    Ie.forEach((r, s) => {
        const u = Math.abs(s - i) * .1;
        t.fromTo(r, {
            scaleY: 0
        }, {
            scaleY: 1,
            ease: "power3.out"
        }, u)
    }), nt && t.fromTo(nt, {
        scale: 0
    }, {
        scale: 1,
        ease: "power3.out"
    }, "-0.05"), kt.forEach((r, s) => {
        const u = r.offsetLeft,
            d = r.offsetTop;
        D.set(r, {
            x: 0,
            y: 0
        }), t.to(r, {
            x: u - r.parentElement.offsetWidth / 2,
            y: d - r.parentElement.offsetHeight / 2,
            opacity: 1,
            ease: "power3.out",
            onComplete: () => {
                const l = r.querySelector("img");
                l && (l.style.animationPlayState = "running")
            }
        }, `-=${.8-s*.04}`)
    })
}

function Pt(i, t) {
    for (var r = 0; r < t.length; r++) {
        var s = t[r];
        s.enumerable = s.enumerable || !1, s.configurable = !0, "value" in s && (s.writable = !0), Object.defineProperty(i, s.key, s)
    }
}

function Ct(i, t, r) {
    return t && Pt(i.prototype, t), i
}
/*!
 * ScrollSmoother 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
 */
var g, xe, P, W, ue, V, J, ot, f, B, Ee, it, st, lt, ct, mt = function() {
        return typeof window < "u"
    },
    yt = function() {
        return g || mt() && (g = window.gsap) && g.registerPlugin && g
    },
    Rt = function(t) {
        return Math.round(t * 1e5) / 1e5 || 0
    },
    $ = function(t) {
        return f.maxScroll(t || P)
    },
    At = function(t, r) {
        var s = t.parentNode || ue,
            u = t.getBoundingClientRect(),
            d = s.getBoundingClientRect(),
            l = d.top - u.top,
            A = d.bottom - u.bottom,
            I = (Math.abs(l) > Math.abs(A) ? l : A) / (1 - r),
            N = -I * r,
            U, _;
        return I > 0 && (U = d.height / (P.innerHeight + d.height), _ = U === .5 ? d.height * 2 : Math.min(d.height, Math.abs(-I * U / (2 * U - 1))) * 2 * (r || 1), N += r ? -_ * r : -_ / 2, I += _), {
            change: I,
            offset: N
        }
    },
    Lt = function(t) {
        var r = W.querySelector(".ScrollSmoother-wrapper");
        return r || (r = W.createElement("div"), r.classList.add("ScrollSmoother-wrapper"), t.parentNode.insertBefore(r, t), r.appendChild(t)), r
    },
    Q = function() {
        function i(t) {
            var r = this;
            xe || i.register(g) || console.warn("Please gsap.registerPlugin(ScrollSmoother)"), t = this.vars = t || {}, B && B.kill(), B = this, lt(this);
            var s = t,
                u = s.smoothTouch,
                d = s.onUpdate,
                l = s.onStop,
                A = s.smooth,
                I = s.onFocusIn,
                N = s.normalizeScroll,
                U = s.wholePixels,
                _, y, M, v, w, L, Ne, ze, Be, O, oe, Ke, de, Pe, _t = this,
                ge = t.effectsPrefix || "",
                me = f.getScrollFunc(P),
                q = f.isTouch === 1 ? u === !0 ? .8 : parseFloat(u) || 0 : A === 0 || A === !1 ? 0 : parseFloat(A) || .8,
                X = q && +t.speed || 1,
                k = 0,
                Ce = 0,
                ie = 1,
                se = it(0),
                Ve = function() {
                    return se.update(-k)
                },
                j = {
                    y: 0
                },
                De = function() {
                    return _.style.overflow = "visible"
                },
                ye, _e = function(e) {
                    e.update();
                    var o = e.getTween();
                    o && (o.pause(), o._time = o._dur, o._tTime = o._tDur), ye = !1, e.animation.progress(e.progress, !0)
                },
                we = function(e, o) {
                    (e !== k && !O || o) && (U && (e = Math.round(e)), q && (_.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + e + ", 0, 1)", _._gsap.y = e + "px"), Ce = e - k, k = e, f.isUpdating || i.isRefreshing || f.update())
                },
                le = function(e) {
                    return arguments.length ? (e < 0 && (e = 0), j.y = -e, ye = !0, O ? k = -e : we(-e), f.isRefreshing ? v.update() : me(e / X), this) : -k
                },
                ve = typeof ResizeObserver < "u" && t.autoResize !== !1 && new ResizeObserver(function() {
                    if (!f.isRefreshing) {
                        var n = $(y) * X;
                        n < -k && le(n), ct.restart(!0)
                    }
                }),
                He, Ue = function(e) {
                    y.scrollTop = 0, !(e.target.contains && e.target.contains(y) || I && I(r, e) === !1) && (f.isInViewport(e.target) || e.target === He || r.scrollTo(e.target, !1, "center center"), He = e.target)
                },
                $e = function(e, o) {
                    if (e < o.start) return e;
                    var c = isNaN(o.ratio) ? 1 : o.ratio,
                        p = o.end - o.start,
                        h = e - o.start,
                        S = o.offset || 0,
                        Y = o.pins || [],
                        b = Y.offset || 0,
                        C = o._startClamp && o.start <= 0 || o.pins && o.pins.offset ? 0 : o._endClamp && o.end === $() ? 1 : .5;
                    return Y.forEach(function(T) {
                        p -= T.distance, T.nativeStart <= e && (h -= T.distance)
                    }), b && (h *= (p - b / c) / p), e + (h - S * C) / c - h
                },
                wt = function n(e, o, c) {
                    c || (e.pins.length = e.pins.offset = 0);
                    var p = e.pins,
                        h = e.markers,
                        S, Y, b, C, T, m, R, a;
                    for (R = 0; R < o.length; R++)
                        if (a = o[R], e.trigger && a.trigger && e !== a && (a.trigger === e.trigger || a.pinnedContainer === e.trigger || e.trigger.contains(a.trigger)) && (T = a._startNative || a._startClamp || a.start, m = a._endNative || a._endClamp || a.end, b = $e(T, e), C = a.pin && m > 0 ? b + (m - T) : $e(m, e), a.setPositions(b, C, !0, (a._startClamp ? Math.max(0, b) : b) - T), a.markerStart && h.push(g.quickSetter([a.markerStart, a.markerEnd], "y", "px")), a.pin && a.end > 0 && !c)) {
                            if (S = a.end - a.start, Y = e._startClamp && a.start < 0, Y) {
                                if (e.start > 0) {
                                    e.setPositions(0, e.end + (e._startNative - e.start), !0), n(e, o);
                                    return
                                }
                                S += a.start, p.offset = -a.start
                            }
                            p.push({
                                start: a.start,
                                nativeStart: T,
                                end: a.end,
                                distance: S,
                                trig: a
                            }), e.setPositions(e.start, e.end + (Y ? -a.start : S), !0)
                        }
                },
                We = function(e, o) {
                    w.forEach(function(c) {
                        return wt(c, e, o)
                    })
                },
                Ge = function() {
                    ue = W.documentElement, V = W.body, De(), requestAnimationFrame(De), w && (f.getAll().forEach(function(e) {
                        e._startNative = e.start, e._endNative = e.end
                    }), w.forEach(function(e) {
                        var o = e._startClamp || e.start,
                            c = e.autoSpeed ? Math.min($(), e.end) : o + Math.abs((e.end - o) / e.ratio),
                            p = c - e.end;
                        if (o -= p / 2, c -= p / 2, o > c) {
                            var h = o;
                            o = c, c = h
                        }
                        e._startClamp && o < 0 ? (c = e.ratio < 0 ? $() : e.end / e.ratio, p = c - e.end, o = 0) : (e.ratio < 0 || e._endClamp && c >= $()) && (c = $(), o = e.ratio < 0 || e.ratio > 1 ? 0 : c - (c - e.start) / e.ratio, p = (c - o) * e.ratio - (e.end - e.start)), e.offset = p || 1e-4, e.pins.length = e.pins.offset = 0, e.setPositions(o, c, !0)
                    }), We(f.sort())), se.reset()
                },
                Re = function() {
                    return f.addEventListener("refresh", Ge)
                },
                vt = function() {
                    return w && w.forEach(function(e) {
                        return e.vars.onRefresh(e)
                    })
                },
                St = function() {
                    return w && w.forEach(function(e) {
                        return e.vars.onRefreshInit(e)
                    }), vt
                },
                je = function(e, o, c, p) {
                    return function() {
                        var h = typeof o == "function" ? o(c, p) : o;
                        h || h === 0 || (h = p.getAttribute("data-" + ge + e) || (e === "speed" ? 1 : 0)), p.setAttribute("data-" + ge + e, h);
                        var S = (h + "").substr(0, 6) === "clamp(";
                        return {
                            clamp: S,
                            value: S ? h.substr(6, h.length - 7) : h
                        }
                    }
                },
                bt = function(e, o, c, p, h) {
                    h = (typeof h == "function" ? h(p, e) : h) || 0;
                    var S = je("speed", o, p, e),
                        Y = je("lag", c, p, e),
                        b = g.getProperty(e, "y"),
                        C = e._gsap,
                        T, m, R, a, Ae, Se, Z = [],
                        Qe = function() {
                            o = S(), c = parseFloat(Y().value), T = parseFloat(o.value) || 1, R = o.value === "auto", Ae = R || m && m._startClamp && m.start <= 0 || Z.offset ? 0 : m && m._endClamp && m.end === $() ? 1 : .5, a && a.kill(), a = c && g.to(e, {
                                ease: Ee,
                                overwrite: !1,
                                y: "+=0",
                                duration: c
                            }), m && (m.ratio = T, m.autoSpeed = R)
                        },
                        Le = function() {
                            C.y = b + "px", C.renderTransform(1), Qe()
                        },
                        Oe = [],
                        ee = 0,
                        Ze = function(x) {
                            if (R) {
                                Le();
                                var F = At(e, ot(0, 1, -x.start / (x.end - x.start)));
                                ee = F.change, Se = F.offset
                            } else Se = Z.offset || 0, ee = (x.end - x.start - Se) * (1 - T);
                            Z.forEach(function(ae) {
                                return ee -= ae.distance * (1 - T)
                            }), x.offset = ee || .001, x.vars.onUpdate(x), a && a.progress(1)
                        };
                    return Qe(), (T !== 1 || R || a) && (m = f.create({
                        trigger: R ? e.parentNode : e,
                        start: function() {
                            return o.clamp ? "clamp(top bottom+=" + h + ")" : "top bottom+=" + h
                        },
                        end: function() {
                            return o.value < 0 ? "max" : o.clamp ? "clamp(bottom top-=" + h + ")" : "bottom top-=" + h
                        },
                        scroller: y,
                        scrub: !0,
                        refreshPriority: -999,
                        onRefreshInit: Le,
                        onRefresh: Ze,
                        onKill: function(x) {
                            var F = w.indexOf(x);
                            F >= 0 && w.splice(F, 1), Le()
                        },
                        onUpdate: function(x) {
                            var F = b + ee * (x.progress - Ae),
                                ae = Z.length,
                                be = 0,
                                z, fe, Ye;
                            if (x.offset) {
                                if (ae) {
                                    for (fe = -k, Ye = x.end; ae--;) {
                                        if (z = Z[ae], z.trig.isActive || fe >= z.start && fe <= z.end) {
                                            a && (z.trig.progress += z.trig.direction < 0 ? .001 : -.001, z.trig.update(0, 0, 1), a.resetTo("y", parseFloat(C.y), -Ce, !0), ie && a.progress(1));
                                            return
                                        }
                                        fe > z.end && (be += z.distance), Ye -= z.distance
                                    }
                                    F = b + be + ee * ((g.utils.clamp(x.start, x.end, fe) - x.start - be) / (Ye - x.start) - Ae)
                                }
                                Oe.length && !R && Oe.forEach(function(Tt) {
                                    return Tt(F - be)
                                }), F = Rt(F + Se), a ? (a.resetTo("y", F, -Ce, !0), ie && a.progress(1)) : (C.y = F + "px", C.renderTransform(1))
                            }
                        }
                    }), Ze(m), g.core.getCache(m.trigger).stRevert = St, m.startY = b, m.pins = Z, m.markers = Oe, m.ratio = T, m.autoSpeed = R, e.style.willChange = "transform"), m
                };
            Re(), f.addEventListener("killAll", Re), g.delayedCall(.5, function() {
                return ie = 0
            }), this.scrollTop = le, this.scrollTo = function(n, e, o) {
                var c = g.utils.clamp(0, $(), isNaN(n) ? r.offset(n, o, !!e && !O) : +n);
                e ? O ? g.to(r, {
                    duration: q,
                    scrollTop: c,
                    overwrite: "auto",
                    ease: Ee
                }) : me(c) : le(c)
            }, this.offset = function(n, e, o) {
                n = J(n)[0];
                var c = n.style.cssText,
                    p = f.create({
                        trigger: n,
                        start: e || "top top"
                    }),
                    h;
                return w && (ie ? f.refresh() : We([p], !0)), h = p.start / (o ? X : 1), p.kill(!1), n.style.cssText = c, g.core.getCache(n).uncache = 1, h
            };

            function ce() {
                return M = _.clientHeight, _.style.overflow = "visible", V.style.height = P.innerHeight + (M - P.innerHeight) / X + "px", M - P.innerHeight
            }
            this.content = function(n) {
                if (arguments.length) {
                    var e = J(n || "#smooth-content")[0] || console.warn("ScrollSmoother needs a valid content element.") || V.children[0];
                    return e !== _ && (_ = e, Be = _.getAttribute("style") || "", ve && ve.observe(_), g.set(_, {
                        overflow: "visible",
                        width: "100%",
                        boxSizing: "border-box",
                        y: "+=0"
                    }), q || g.set(_, {
                        clearProps: "transform"
                    })), this
                }
                return _
            }, this.wrapper = function(n) {
                return arguments.length ? (y = J(n || "#smooth-wrapper")[0] || Lt(_), ze = y.getAttribute("style") || "", ce(), g.set(y, q ? {
                    overflow: "hidden",
                    position: "fixed",
                    height: "100%",
                    width: "100%",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0
                } : {
                    overflow: "visible",
                    position: "relative",
                    width: "100%",
                    height: "auto",
                    top: "auto",
                    bottom: "auto",
                    left: "auto",
                    right: "auto"
                }), this) : y
            }, this.effects = function(n, e) {
                var o;
                if (w || (w = []), !n) return w.slice(0);
                n = J(n), n.forEach(function(T) {
                    for (var m = w.length; m--;) w[m].trigger === T && w[m].kill()
                }), e = e || {};
                var c = e,
                    p = c.speed,
                    h = c.lag,
                    S = c.effectsPadding,
                    Y = [],
                    b, C;
                for (b = 0; b < n.length; b++) C = bt(n[b], p, h, b, S), C && Y.push(C);
                return (o = w).push.apply(o, Y), e.refresh !== !1 && f.refresh(), Y
            }, this.sections = function(n, e) {
                var o;
                if (L || (L = []), !n) return L.slice(0);
                var c = J(n).map(function(p) {
                    return f.create({
                        trigger: p,
                        start: "top 120%",
                        end: "bottom -20%",
                        onToggle: function(S) {
                            p.style.opacity = S.isActive ? "1" : "0", p.style.pointerEvents = S.isActive ? "all" : "none"
                        }
                    })
                });
                return e && e.add ? (o = L).push.apply(o, c) : L = c.slice(0), c
            }, this.content(t.content), this.wrapper(t.wrapper), this.render = function(n) {
                return we(n || n === 0 ? n : k)
            }, this.getVelocity = function() {
                return se.getVelocity(-k)
            }, f.scrollerProxy(y, {
                scrollTop: le,
                scrollHeight: function() {
                    return ce() && V.scrollHeight
                },
                fixedMarkers: t.fixedMarkers !== !1 && !!q,
                content: _,
                getBoundingClientRect: function() {
                    return {
                        top: 0,
                        left: 0,
                        width: P.innerWidth,
                        height: P.innerHeight
                    }
                }
            }), f.defaults({
                scroller: y
            });
            var Je = f.getAll().filter(function(n) {
                return n.scroller === P || n.scroller === y
            });
            Je.forEach(function(n) {
                return n.revert(!0, !0)
            }), v = f.create({
                animation: g.fromTo(j, {
                    y: function() {
                        return Pe = 0, 0
                    }
                }, {
                    y: function() {
                        return Pe = 1, -ce()
                    },
                    immediateRender: !1,
                    ease: "none",
                    data: "ScrollSmoother",
                    duration: 100,
                    onUpdate: function() {
                        if (Pe) {
                            var e = ye;
                            e && (_e(v), j.y = k), we(j.y, e), Ve(), d && !O && d(_t)
                        }
                    }
                }),
                onRefreshInit: function(e) {
                    if (!i.isRefreshing) {
                        if (i.isRefreshing = !0, w) {
                            var o = f.getAll().filter(function(p) {
                                return !!p.pin
                            });
                            w.forEach(function(p) {
                                p.vars.pinnedContainer || o.forEach(function(h) {
                                    if (h.pin.contains(p.trigger)) {
                                        var S = p.vars;
                                        S.pinnedContainer = h.pin, p.vars = null, p.init(S, p.animation)
                                    }
                                })
                            })
                        }
                        var c = e.getTween();
                        de = c && c._end > c._dp._time, Ke = k, j.y = 0, q && (f.isTouch === 1 && (y.style.position = "absolute"), y.scrollTop = 0, f.isTouch === 1 && (y.style.position = "fixed"))
                    }
                },
                onRefresh: function(e) {
                    e.animation.invalidate(), e.setPositions(e.start, ce() / X), de || _e(e), j.y = -me() * X, we(j.y), ie || (de && (ye = !1), e.animation.progress(g.utils.clamp(0, 1, Ke / X / -e.end))), de && (e.progress -= .001, e.update()), i.isRefreshing = !1
                },
                id: "ScrollSmoother",
                scroller: P,
                invalidateOnRefresh: !0,
                start: 0,
                refreshPriority: -9999,
                end: function() {
                    return ce() / X
                },
                onScrubComplete: function() {
                    se.reset(), l && l(r)
                },
                scrub: q || !0
            }), this.smooth = function(n) {
                return arguments.length && (q = n || 0, X = q && +t.speed || 1, v.scrubDuration(n)), v.getTween() ? v.getTween().duration() : 0
            }, v.getTween() && (v.getTween().vars.ease = t.ease || Ee), this.scrollTrigger = v, t.effects && this.effects(t.effects === !0 ? "[data-" + ge + "speed], [data-" + ge + "lag]" : t.effects, {
                effectsPadding: t.effectsPadding,
                refresh: !1
            }), t.sections && this.sections(t.sections === !0 ? "[data-section]" : t.sections), Je.forEach(function(n) {
                n.vars.scroller = y, n.revert(!1, !0), n.init(n.vars, n.animation)
            }), this.paused = function(n, e) {
                return arguments.length ? (!!O !== n && (n ? (v.getTween() && v.getTween().pause(), me(-k / X), se.reset(), oe = f.normalizeScroll(), oe && oe.disable(), O = f.observe({
                    preventDefault: !0,
                    type: "wheel,touch,scroll",
                    debounce: !1,
                    allowClicks: !0,
                    onChangeY: function() {
                        return le(-k)
                    }
                }), O.nested = st(ue, "wheel,touch,scroll", !0, e !== !1)) : (O.nested.kill(), O.kill(), O = 0, oe && oe.enable(), v.progress = (-k / X - v.start) / (v.end - v.start), _e(v))), this) : !!O
            }, this.kill = this.revert = function() {
                r.paused(!1), _e(v), v.kill();
                for (var n = (w || []).concat(L || []), e = n.length; e--;) n[e].kill();
                f.scrollerProxy(y), f.removeEventListener("killAll", Re), f.removeEventListener("refresh", Ge), y.style.cssText = ze, _.style.cssText = Be;
                var o = f.defaults({});
                o && o.scroller === y && f.defaults({
                    scroller: P
                }), r.normalizer && f.normalizeScroll(!1), clearInterval(Ne), B = null, ve && ve.disconnect(), V.style.removeProperty("height"), P.removeEventListener("focusin", Ue)
            }, this.refresh = function(n, e) {
                return v.refresh(n, e)
            }, N && (this.normalizer = f.normalizeScroll(N === !0 ? {
                debounce: !0,
                content: !q && _
            } : N)), f.config(t), "scrollBehavior" in P.getComputedStyle(V) && g.set([V, ue], {
                scrollBehavior: "auto"
            }), P.addEventListener("focusin", Ue), Ne = setInterval(Ve, 250), W.readyState === "loading" || requestAnimationFrame(function() {
                return f.refresh()
            })
        }
        return i.register = function(r) {
            return xe || (g = r || yt(), mt() && window.document && (P = window, W = document, ue = W.documentElement, V = W.body), g && (J = g.utils.toArray, ot = g.utils.clamp, Ee = g.parseEase("expo"), lt = g.core.context || function() {}, f = g.core.globals().ScrollTrigger, g.core.globals("ScrollSmoother", i), V && f && (ct = g.delayedCall(.2, function() {
                return f.isRefreshing || B && B.refresh()
            }).pause(), it = f.core._getVelocityProp, st = f.core._inputObserver, i.refresh = f.refresh, xe = 1))), xe
        }, Ct(i, [{
            key: "progress",
            get: function() {
                return this.scrollTrigger ? this.scrollTrigger.animation._time / 100 : 0
            }
        }]), i
    }();
Q.version = "3.13.0";
Q.create = function(i) {
    return B && i && B.content() === J(i.content)[0] ? B : new Q(i)
};
Q.get = function() {
    return B
};
yt() && g.registerPlugin(Q);
D.registerPlugin(qe, Q);
const Ot = window.innerWidth < 768;
Ot || Q.create({
    wrapper: "#smooth-wrapper",
    content: "#smooth-content",
    smooth: 1.2,
    effects: !0
});
D.registerPlugin(qe, at, ne);
document.addEventListener("DOMContentLoaded", function() {
    const i = document.querySelectorAll(".legal .--title");
    i.forEach((t, r) => {
        t.addEventListener("click", () => {
            const s = i[r + 1];
            D.to(window, {
                duration: 1,
                scrollTo: {
                    y: s,
                    offsetY: 100,
                    autoKill: !1
                },
                ease: "power2.out"
            })
        })
    })
});
const Yt = window.innerWidth < 768;
Yt || document.querySelectorAll("[data-text-effect]").forEach(t => {
    const s = new at(t, {
        type: "words"
    }).words;
    D.set(s, {
        perspective: 1e3
    }), D.set(s, {
        willChange: "opacity, transform",
        opacity: 0,
        rotationX: -90,
        yPercent: 50
    }), D.fromTo(s, {
        willChange: "opacity, transform",
        opacity: 0,
        rotationX: -90,
        yPercent: 50
    }, {
        opacity: 1,
        rotationX: 0,
        yPercent: 0,
        ease: "power1.inOut",
        stagger: {
            each: .05,
            from: 0
        },
        scrollTrigger: {
            trigger: t,
            start: "bottom bottom+=10%",
            end: "bottom center+=10%",
            scrub: .9
        }
    })
});
document.querySelectorAll(".share-btn").forEach(i => {
    i.addEventListener("click", () => {
        const t = window.location.href,
            r = document.title;
        navigator.share ? navigator.share({
            title: r,
            url: t
        }).catch(console.error) : navigator.clipboard.writeText(t).then(() => alert("Link copied to clipboard"))
    })
});
document.querySelectorAll(".copy-btn").forEach(i => {
    i.addEventListener("click", () => {
        const t = window.location.href;
        navigator.clipboard.writeText(t).then(() => alert("Link copied to clipboard"))
    })
});