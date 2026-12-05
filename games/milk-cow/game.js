/* 挤牛奶 / Milk the Cow —— 从独立网页版移植。音效用 Web Audio 合成；录像用共享 rec.js；音频在第一次触摸/点击/按键时解锁；打开即玩。 */
(function() {
    "use strict";
    var tr = window.PK_I18N.t;
    var STORE = "milk-cow-save";
    var Plat = {
        showShare: false,
        load: function(cb) {
            var t = null;
            try { t = JSON.parse(localStorage.getItem(STORE) || "null"); } catch (e) {}
            cb(t);
        },
        save: function(obj) {
            try { localStorage.setItem(STORE, JSON.stringify(obj)); } catch (e) {}
        },
        vibrate: function(t) { try { navigator.vibrate && navigator.vibrate(t); } catch (e) {} },
        keepScreenOn: function() {},
        canPost: function() { return false; },
        postNote: function() { return Promise.reject({ errMsg: "unsupported" }); }
    };
    var master = null;
    function el(id) { return document.getElementById(id); }

    var d = function(t) {
            return document.getElementById(t)
        },
        x = d("c"),
        e = x.getContext("2d"),
        ce = d("stage"),
        m = {
            total: 0,
            best: 0,
            snd: 1,
            vib: 1
        },
        i = {
            phase: "menu",
            bucketNo: 1,
            fill: 0,
            t0: 0,
            elapsed: 0,
            expr: "idle",
            exprT: 0,
            blinkT: 1.2 + Math.random(),
            lid: 0,
            tail: 0,
            breath: 0,
            mouth: 0,
            mooT: 0,
            hop: 0,
            annoyT: 0,
            milkTime: 0,
            fastT: 0,
            lastMoo: -10,
            hintT: 0
        },
        y = [0, 1, 2, 3].map(function(t) {
            return {
                i: t,
                press: 0,
                stretch: 0,
                flow: 0,
                ux: 0,
                uy: 0
            }
        }),
        I = [],
        B = [],
        D = [],
        f = {},
        X = {},
        W = !1,
        K = 0,
        k = !0,
        Y = !0,
        ue = window.AudioContext || window.webkitAudioContext,
        v = null,
        q = null,
        $ = null;

    function E(t) {
        t = Math.max(0, Math.round(t));
        var a = Math.floor(t / 60),
            l = t % 60;
        return (a < 10 ? "0" : "") + a + ":" + (l < 10 ? "0" : "") + l
    }

    function S(t, a, l) {
        return t < a ? a : t > l ? l : t
    }

    function V(t, a, l) {
        return t + (a - t) * l
    }

    function T(t, a) {
        return t + Math.random() * (a - t)
    }

    function A(t, a, l, o, r, n) {
        n > o / 2 && (n = o / 2), n > r / 2 && (n = r / 2), t.beginPath(), t.moveTo(a + n, l), t.lineTo(a + o - n, l), t.quadraticCurveTo(a + o, l, a + o, l + n), t.lineTo(a + o, l + r - n), t.quadraticCurveTo(a + o, l + r, a + o - n, l + r), t.lineTo(a + n, l + r), t.quadraticCurveTo(a, l + r, a, l + r - n), t.lineTo(a, l + n), t.quadraticCurveTo(a, l, a + n, l), t.closePath()
    }

    function R() {
        if (!ue) return;
        if (!v) try {
            v = new ue;
            master = v.createGain();
            master.gain.value = k ? 1 : 0;
            master.connect(v.destination);
        } catch (t) {
            return
        }
        if (v.state === "suspended") try {
            v.resume()
        } catch (t) {}
    }

    function G() {
        return v ? v.currentTime : 0
    }

    function Z(t, a, l, o, r, n, s) {
        t.gain.cancelScheduledValues(a), t.gain.setValueAtTime(1e-4, a), t.gain.exponentialRampToValueAtTime(s, a + l), r > 0 && t.gain.setValueAtTime(s * o, a + l + r), t.gain.exponentialRampToValueAtTime(1e-4, a + l + r + n)
    }

    function N(t) {
        if (!k || !v) return;
        var a = G(),
            l = t === "impatient",
            o = t === "happy",
            r = l ? .45 : o ? .7 : 1.05,
            n = l ? 280 : o ? 220 : 195,
            s = l ? 160 : o ? 140 : 98,
            c = v.createGain();
        c.connect(master), Z(c, a, .04, .75, r * .55, r * .4, l ? .28 : .22);

        function h(u, p, b) {
            var g = v.createOscillator();
            g.type = u, g.frequency.setValueAtTime(n * p, a), g.frequency.exponentialRampToValueAtTime(s * p, a + r * .75);
            var P = v.createOscillator();
            P.frequency.value = l ? 7 : 5.5;
            var M = v.createGain();
            M.gain.value = l ? 10 : 12, P.connect(M), M.connect(g.frequency);
            var w = v.createGain();
            w.gain.value = b;
            var C = v.createBiquadFilter();
            C.type = "bandpass", C.frequency.setValueAtTime(420, a), C.frequency.linearRampToValueAtTime(280, a + r), C.Q.value = 2.2, g.connect(C), C.connect(w), w.connect(c), g.start(a), g.stop(a + r + .15), P.start(a), P.stop(a + r + .15)
        }
        h("sine", 1, .9), h("sawtooth", 1.01, .18), h("triangle", .5, .35), i.mouth = 1, i.mooT = r, t !== "happy" && (i.expr = l ? "annoy" : "moo"), i.exprT = r + .15, i.lastMoo = i.elapsed || 0
    }

    function Me() {
        if (!(!k || !v || q)) {
            for (var t = G(), a = 2 * v.sampleRate, l = v.createBuffer(1, a, v.sampleRate), o = l.getChannelData(0), r = 0; r < a; r++) o[r] = Math.random() * 2 - 1;
            var n = v.createBufferSource();
            n.buffer = l, n.loop = !0;
            var s = v.createBiquadFilter();
            s.type = "bandpass", s.frequency.value = 1400, s.Q.value = 1.4;
            var c = v.createBiquadFilter();
            c.type = "highpass", c.frequency.value = 600;
            var h = v.createGain();
            h.gain.value = 1e-4;
            var u = v.createOscillator();
            u.type = "sine", u.frequency.value = 18;
            var p = v.createGain();
            p.gain.value = .03, u.connect(p), p.connect(h.gain), n.connect(c), c.connect(s), s.connect(h), h.connect(master), n.start(t), u.start(t), q = {
                src: n,
                lfo: u,
                g: h,
                bp: s
            }, $ = h
        }
    }

    function z() {
        if (q) {
            var t = G();
            try {
                q.g.gain.cancelScheduledValues(t), q.g.gain.setValueAtTime(Math.max(1e-4, q.g.gain.value), t), q.g.gain.exponentialRampToValueAtTime(1e-4, t + .08);
                var a = q;
                setTimeout(function() {
                    try {
                        a.src.stop(), a.lfo.stop()
                    } catch (l) {}
                }, 120)
            } catch (l) {}
            q = null, $ = null
        }
    }

    function he(t) {
        if (!(!$ || !v)) {
            var a = G(),
                l = t <= 0 ? 1e-4 : .02 + t * .06;
            try {
                $.gain.setTargetAtTime(l, a, .04)
            } catch (o) {}
        }
    }

    function ke() {
        if (!(!k || !v)) {
            var t = G(),
                a = v.createOscillator();
            a.type = "sine", a.frequency.setValueAtTime(720, t), a.frequency.exponentialRampToValueAtTime(180, t + .12);
            var l = v.createGain();
            Z(l, t, .005, .4, .02, .1, .07), a.connect(l), l.connect(master), a.start(t), a.stop(t + .16)
        }
    }

    function we() {
        if (!(!k || !v))
            for (var t = G(), a = [523.25, 659.25, 783.99, 1046.5], l = 0; l < a.length; l++) {
                var o = v.createOscillator();
                o.type = "triangle", o.frequency.value = a[l];
                var r = v.createGain(),
                    n = t + l * .09;
                Z(r, n, .01, .6, .12, .25, .16);
                var s = v.createBiquadFilter();
                s.type = "lowpass", s.frequency.value = 2400, o.connect(s), s.connect(r), r.connect(master), o.start(n), o.stop(n + .45)
            }
    }

    function Ce() {
        if (!(!k || !v)) {
            var t = G(),
                a = v.createOscillator();
            a.type = "sine", a.frequency.value = 880;
            var l = v.createGain();
            Z(l, t, .01, .5, .08, .3, .18), a.connect(l), l.connect(master), a.start(t), a.stop(t + .45)
        }
    }

    function re() {
        Plat.save({
            total: m.total,
            best: m.best,
            snd: k ? 1 : 0,
            vib: Y ? 1 : 0
        })
    }

    function O(t) {
        Y && Plat.vibrate(t)
    }

    function j(t, a) {
        var l = d("hint");
        l.textContent = t, t ? l.classList.add("show") : l.classList.remove("show"), i.hintT = t ? a || 2 : 0, ve()
    }

    function ve() {
        var t = d("hint");
        if (!(!t || !f.bucket) && t.classList.contains("show")) {
            var a = U(y[3] || y[1] || y[0]),
                l = (a.y + f.bucket.y) * .5;
            t.classList.remove("above", "side", "side-left");
            var o = a.x + 28 * f.s,
                bw = t.offsetWidth || 170,
                r = o + bw < f.w - 8;
            if (r) t.classList.add("side"), t.style.left = o + "px", t.style.top = l + "px", t.style.webkitTransform = t.style.transform = "translate(0, -50%)";
            else {
                var n = U(y[0]);
                if (n.x - 28 * f.s - bw >= 8) t.classList.add("side-left"), t.style.left = n.x - 28 * f.s + "px", t.style.top = l + "px", t.style.webkitTransform = t.style.transform = "translate(-100%, -50%)";
                else t.style.left = Math.min(Math.max(f.w / 2, bw / 2 + 8), f.w - bw / 2 - 8) + "px", t.style.top = l + "px", t.style.webkitTransform = t.style.transform = "translate(-50%, -50%)"   /* 两侧都放不下（窄屏）：居中放在奶牛与桶之间，不再被屏幕边缘裁掉 */
            }
        }
    }

    function L() {
        var t = i.phase === "play" ? i.elapsed : i._lastTime || i.elapsed;
        var a = Math.round(S(i.fill, 0, 1) * 100);
        el("lvl") && (el("lvl").textContent = tr("lvl", { n: i.bucketNo }));
        el("totalN") && (el("totalN").textContent = String(m.total));
        el("timeN") && (el("timeN").textContent = E(t));
        el("score") && (el("score").textContent = tr("score", { s: m.total }) + " · " + E(t));
        el("fillMilk") && (el("fillMilk").style.width = a + "%");
        el("fillWord") && (el("fillWord").textContent = i.fill >= 1 ? tr("fill.full") : a === 0 ? tr("fill.empty") : tr("fill.pct", { n: a }));
        if (el("btnSnd")) { el("btnSnd").textContent = k ? "🔊" : "🔇"; el("btnSnd").className = "mini" + (k ? "" : " off"); }
        if (el("btnVib")) { el("btnVib").textContent = Y ? "📳" : "📴"; el("btnVib").className = "mini" + (Y ? "" : " off"); }
        if (master) master.gain.value = k ? 1 : 0;
    }

    function pe() {
        var t = [];
        m.total && t.push(tr("best.total", { n: m.total })), m.best && t.push(tr("best.fast", { time: E(m.best) })), el("best") && (el("best").textContent = t.join(" · "))
    }

    function le() {
        var t = ce.clientWidth || window.innerWidth,
            a = ce.clientHeight || window.innerHeight,
            l = Math.min(window.devicePixelRatio || 1, 2);
        (x.width !== Math.floor(t * l) || x.height !== Math.floor(a * l)) && (x.width = Math.floor(t * l), x.height = Math.floor(a * l), x.style.width = t + "px", x.style.height = a + "px"), e.setTransform(l, 0, 0, l, 0, 0);
        var o = t > a * 1.1,
            r = o ? Math.min(t / 980, a / 720) : Math.min(t / 420, a / 860);
        r = Math.max(.55, r);
        var n = t * .5,
            s = o ? a * .42 : a * .4,
            c = o ? a * .9 : a * .86;
        f = {
            w: t,
            h: a,
            land: o,
            s: r,
            cowX: n,
            cowY: s,
            groundY: c
        }, de()
    }

    function de() {
        for (var t = f.s, a = f.cowX, l = f.cowY, o = l + 118 * t + Math.sin(i.breath) * 2 * t, r = [-36, -12, 12, 36], n = 0; n < 4; n++) y[n].ux = a + r[n] * t, y[n].uy = o;
        var s = 150 * t,
            c = 110 * t;
        f.bucket = {
            x: a - s / 2,
            y: f.groundY - c - 8 * t,
            w: s,
            h: c,
            mouthY: f.groundY - c - 8 * t + 8 * t
        }, f.head = {
            x: a,
            y: l - 118 * t,
            r: 78 * t
        }
    }

    function U(t) {
        return {
            x: t.ux,
            y: t.uy + (22 + t.stretch) * f.s
        }
    }

    function ee() {
        i.phase = "play", i.fill = 0, i.t0 = performance.now(), i.elapsed = 0, i._lastTime = 0, i.expr = "idle", i.exprT = 0, i.hop = 0, i._cel = 0, i.milkTime = 0, i.fastT = 0, i.annoyT = 0, I.length = 0, B.length = 0, D.length = 0;
        for (var t = 0; t < 4; t++) y[t].press = 0, y[t].stretch = 0, y[t].flow = 0;
        W = !1;
        el("start") && el("start").classList.remove("show");
        el("result") && el("result").classList.remove("show");
        el("shareMsg") && (el("shareMsg").textContent = "");
        Plat.keepScreenOn && Plat.keepScreenOn(!0), L(), j(tr("hint.pull"), 2.2)
    }

    function ye() {
        i.phase === "play" && (i.fill = 1, i.phase = "celebrate", i._lastTime = i.elapsed, i.expr = "happy", i.exprT = 3, i.hop = 1, i._cel = 0, m.total += 1, (!m.best || i.elapsed < m.best) && (m.best = i.elapsed), re(), L(), pe(), Ce(), we(), N("happy"), O([40, 40, 80]), We(), z())
    }

    function Ie() {
        i.phase = "result", Plat.keepScreenOn && Plat.keepScreenOn(!1), el("resT") && (el("resT").textContent = tr("res.title", { n: i.bucketNo }));
        el("resTxt") && (el("resTxt").innerHTML = tr("res.txt", { time: E(i._lastTime), s: m.total, best: m.best ? E(m.best) : "" }));
        el("result") && el("result").classList.add("show"), L()
    }

    function ie() {
        i.bucketNo += 1, ee()
    }

    function qe(t, a) {
        for (var l = U(t), o = a > .7 ? 2 : 1, r = 0; r < o; r++) I.push({
            x: l.x + T(-3, 3) * f.s,
            y: l.y + T(0, 4) * f.s,
            vx: T(-18, 18) * f.s,
            vy: (40 + a * 80 + T(0, 30)) * f.s,
            r: (3.2 + a * 2.4 + T(0, 1.4)) * f.s,
            vol: .0038 + a * .0022,
            life: 1
        })
    }

    function Le(t, a, l) {
        for (var o = 0; o < l; o++) {
            var r = T(-Math.PI, 0);
            B.push({
                x: t,
                y: a,
                vx: Math.cos(r) * T(20, 90) * f.s,
                vy: Math.sin(r) * T(30, 110) * f.s,
                r: T(1.6, 3.4) * f.s,
                life: T(.25, .5)
            })
        }
    }

    function We() {
        for (var t = f.w, a = f.h, l = 0; l < 80; l++) D.push({
            x: T(0, t),
            y: T(-a * .2, a * .3),
            vx: T(-40, 40),
            vy: T(40, 140),
            r: T(3, 7),
            rot: T(0, 6.28),
            vr: T(-4, 4),
            col: ["#ff6b8a", "#ffd36b", "#7bd389", "#7ec8ff", "#fff", "#f4a261"][l % 6],
            life: T(1.6, 2.8)
        })
    }

    function Ye(t) {
        var a = f.bucket,
            l = a.y + 16 * f.s + (1 - S(i.fill, 0, 1)) * (a.h - 28 * f.s),
            o, r;
        for (o = I.length - 1; o >= 0; o--) {
            r = I[o], r.vy += 980 * f.s * .55 * t, r.vx += Math.sin((r.y + r.x) * .05) * 12 * f.s * t, r.x += r.vx * t, r.y += r.vy * t;
            var n = r.x > a.x + 8 && r.x < a.x + a.w - 8 && r.y >= l && r.y < a.y + a.h;
            if (n && i.phase === "play") {
                i.fill = S(i.fill + r.vol, 0, 1), Le(r.x, l, 4), Math.random() < .18 && ke(), I.splice(o, 1), i.fill >= 1 && ye();
                continue
            }
            r.y > f.h + 40 && I.splice(o, 1)
        }
        for (o = B.length - 1; o >= 0; o--) r = B[o], r.vy += 700 * f.s * t, r.x += r.vx * t, r.y += r.vy * t, r.life -= t, r.r *= .99, r.life <= 0 && B.splice(o, 1);
        for (o = D.length - 1; o >= 0; o--) r = D[o], r.vy += 80 * t, r.x += r.vx * t, r.y += r.vy * t, r.rot += r.vr * t, r.life -= t, (r.life <= 0 || r.y > f.h + 20) && D.splice(o, 1)
    }

    function Ae(t, a) {
        for (var l = -1, o = 1e9, r = 0; r < 4; r++) {
            var n = U(y[r]),
                s = t - n.x,
                c = a - (y[r].uy + 10 * f.s),
                h = Math.sqrt(s * s + c * c),
                u = 28 * f.s + y[r].stretch * .15;
            h < u && h < o && (o = h, l = r)
        }
        if (l < 0) {
            var p = {
                    x: f.cowX,
                    y: y[0].uy - 18 * f.s
                },
                s = t - p.x,
                c = a - p.y;
            if (Math.abs(s) < 70 * f.s && c > -20 * f.s && c < 50 * f.s) {
                for (var b = 0, g = 1e9, P = 0; P < 4; P++) {
                    var M = Math.abs(t - y[P].ux);
                    M < g && (g = M, b = P)
                }
                return b
            }
        }
        return l
    }

    function be(t, a) {
        var l = f.head,
            o = t - l.x,
            r = a - l.y;
        return o * o + r * r <= l.r * l.r * 1.05
    }

    function ge(t) {
        var a = x.getBoundingClientRect();
        return {
            x: t.clientX - a.left,
            y: t.clientY - a.top
        }
    }

    function Re(t) {
        if (R(), !(t.button && t.button !== 0)) {
            var a = ge(t),
                l = t.pointerId;
            if (i.phase === "play") {
                var o = Ae(a.x, a.y);
                if (o >= 0) {
                    X[l] = {
                        kind: "teat",
                        i: o,
                        x: a.x,
                        y: a.y,
                        y0: a.y
                    }, y[o].press = 1, O(10), t.preventDefault && t.preventDefault();
                    return
                }
                if (be(a.x, a.y)) {
                    X[l] = {
                        kind: "head"
                    }, i.mooT <= 0 && N(i.annoyT > 0 ? "impatient" : "normal"), O(18), t.preventDefault && t.preventDefault();
                    return
                }
            } else(i.phase === "menu" || i.phase === "result" || i.phase === "celebrate") && be(a.x, a.y) && i.mooT <= 0 && N("normal")
        }
    }

    function Be(t) {
        var a = X[t.pointerId];
        if (!(!a || a.kind !== "teat")) {
            var l = ge(t);
            a.x = l.x, a.y = l.y;
            var o = Math.max(0, l.y - a.y0);
            y[a.i].stretch = S(o / (f.s || 1), 0, 55), t.preventDefault && t.preventDefault()
        }
    }

    function me(t) {
        var a = X[t.pointerId];
        a && (a.kind === "teat" && (y[a.i].press = 0), delete X[t.pointerId])
    }

    function Te() {
        if (W) return !0;
        for (var t = 0; t < 4; t++)
            if (y[t].press) return !0;
        return !1
    }

    function De(t) {
        if (i.breath += t * 2.2, i.tail += t * (Te() ? 7 : 3.4), i.blinkT -= t, i.lid > 0 ? (i.lid -= t * 6, i.lid < 0 && (i.lid = 0)) : i.blinkT <= 0 && (i.lid = 1, i.blinkT = 2.2 + Math.random() * 3.5), i.mooT > 0 ? (i.mooT -= t, i.mouth = V(i.mouth, i.mooT > .08 ? 1 : 0, S(t * 10, 0, 1)), i.mooT <= 0 && (i.mouth = 0)) : i.mouth = V(i.mouth, 0, S(t * 8, 0, 1)), i.exprT > 0 && (i.exprT -= t, i.exprT <= 0 && i.phase === "play" && (i.expr = Te() ? "milk" : "idle")), i.hop > 0 && (i.hop = Math.max(0, i.hop - t * .55)), i.hintT > 0 && (i.hintT -= t, i.hintT <= 0 && j("", 0)), i.annoyT > 0 && (i.annoyT -= t), W && i.phase === "play")
            for (var a = 0; a < 4; a++) y[a].stretch = V(y[a].stretch, 32, S(t * 8, 0, 1));
        for (var l = 0, o = 0; o < 4; o++) {
            var r = y[o],
                n = (r.press || W) && i.phase === "play";
            if (n) {
                var s = .35 + r.stretch / 70;
                r.flow = V(r.flow, s, S(t * 8, 0, 1))
            } else r.flow = V(r.flow, 0, S(t * 6, 0, 1)), !r.press && !W && (r.stretch = V(r.stretch, 0, S(t * 7, 0, 1)));
            if (r.flow > .05 && i.phase === "play") {
                for (r._acc = (r._acc || 0) + r.flow * t * 18; r._acc >= 1;) r._acc -= 1, qe(r, r.flow);
                l += r.flow
            }
        }
        i.phase === "play" ? (i.elapsed += t, l > .15 ? (i.milkTime += t, l > 1.6 ? i.fastT += t : i.fastT = Math.max(0, i.fastT - t), i.fastT > 1.3 && i.annoyT <= 0 ? (N("impatient"), i.annoyT = 2.4, i.expr = "annoy", i.exprT = 1.6, O(30), j(tr("hint.fast"), 1.8)) : i.exprT <= 0 && (i.expr = "milk"), i.milkTime > 3 && i.elapsed - i.lastMoo > 4.5 && Math.random() < t * .25 && i.mooT <= 0 && i.annoyT <= 0 && N("normal")) : i.exprT <= 0 && i.expr !== "idle" && (i.expr = "idle"), l > .1 ? (Me(), he(Math.min(1, l / 2))) : (he(0), l < .04 && z()), Math.floor(i.elapsed * 2) !== Math.floor((i.elapsed - t) * 2) && L()) : z(), i.phase === "celebrate" && (i._cel = (i._cel || 0) + t, i._cel >= 2.15 && (i._cel = 0, Ie())), de(), ve(), Ye(t)
    }

    function Ee(t, a) {
        var l = e.createLinearGradient(0, 0, 0, a);
        l.addColorStop(0, "#9ad8ff"), l.addColorStop(.45, "#c8ecff"), l.addColorStop(.72, "#ffe9b8"), l.addColorStop(1, "#b7e08a"), e.fillStyle = l, e.fillRect(0, 0, t, a);
        var o = f.land ? t * .12 : t * .16,
            r = a * .14,
            n = e.createRadialGradient(o, r, 6, o, r, 70 * f.s);
        n.addColorStop(0, "rgba(255,236,140,1)"), n.addColorStop(.4, "rgba(255,210,80,.85)"), n.addColorStop(1, "rgba(255,210,80,0)"), e.fillStyle = n, e.beginPath(), e.arc(o, r, 70 * f.s, 0, Math.PI * 2), e.fill(), e.fillStyle = "#ffe566", e.beginPath(), e.arc(o, r, 22 * f.s, 0, Math.PI * 2), e.fill(), ne(t * .55, a * .1, 1), ne(t * .82, a * .16, .7), f.land && ne(t * .3, a * .12, .8), e.fillStyle = "#8ed16a", e.beginPath(), e.moveTo(0, f.groundY - 70 * f.s), e.quadraticCurveTo(t * .25, f.groundY - 160 * f.s, t * .5, f.groundY - 80 * f.s), e.quadraticCurveTo(t * .75, f.groundY - 20 * f.s, t, f.groundY - 110 * f.s), e.lineTo(t, a), e.lineTo(0, a), e.fill(), e.fillStyle = "#6fbe58", e.beginPath(), e.moveTo(0, f.groundY - 10), e.quadraticCurveTo(t * .4, f.groundY - 50 * f.s, t, f.groundY - 8), e.lineTo(t, a), e.lineTo(0, a), e.fill(), e.fillStyle = "#7bc45a", e.fillRect(0, f.groundY, t, a - f.groundY), e.strokeStyle = "#5aaa40", e.lineWidth = 1.4, e.lineCap = "round";
        for (var s = f.groundY, c = 0; c < t; c += 14) {
            var h = Math.sin(i.tail * .3 + c * .2) * 3;
            e.beginPath(), e.moveTo(c, s + 4), e.quadraticCurveTo(c + 2 + h, s - 8, c + h, s - 16), e.stroke()
        }
        te(t * .12, s - 2, "#ff7aa2"), te(t * .22, s - 1, "#fff27a"), te(t * .78, s - 2, "#ff9e6b"), te(t * .88, s - 1, "#c9a2ff")
    }

    function ne(t, a, l) {
        e.save(), e.translate(t, a), e.scale(l * f.s, l * f.s), e.fillStyle = "rgba(255,255,255,.92)", e.beginPath(), e.arc(0, 8, 18, 0, Math.PI * 2), e.arc(20, 4, 24, 0, Math.PI * 2), e.arc(42, 10, 16, 0, Math.PI * 2), e.arc(22, 16, 16, 0, Math.PI * 2), e.fill(), e.restore()
    }

    function te(t, a, l) {
        e.save(), e.translate(t, a);
        var o = f.s;
        e.strokeStyle = "#4e9a38", e.lineWidth = 2 * o, e.beginPath(), e.moveTo(0, 0), e.lineTo(0, 10 * o), e.stroke(), e.fillStyle = l;
        for (var r = 0; r < 5; r++) {
            e.beginPath();
            var n = r * Math.PI * 2 / 5;
            e.ellipse(Math.cos(n) * 5 * o, -8 * o + Math.sin(n) * 5 * o, 4 * o, 3 * o, n, 0, Math.PI * 2), e.fill()
        }
        e.fillStyle = "#ffe566", e.beginPath(), e.arc(0, -8 * o, 2.4 * o, 0, Math.PI * 2), e.fill(), e.restore()
    }

    function Ge() {
        var t = f.bucket,
            a = f.s,
            l = t.x,
            o = t.y,
            r = t.w,
            n = t.h;
        e.fillStyle = "rgba(50,80,30,.25)", e.beginPath(), e.ellipse(l + r / 2, f.groundY + 6, r * .55, 8 * a, 0, 0, Math.PI * 2), e.fill(), e.save(), A(e, l, o, r, n, 14 * a);
        var s = e.createLinearGradient(l, o, l + r, o);
        s.addColorStop(0, "#d9c4a4"), s.addColorStop(.5, "#ecd9b8"), s.addColorStop(1, "#c9b08a"), e.fillStyle = s, e.fill(), e.lineWidth = 3 * a, e.strokeStyle = "#a88860", e.stroke();
        var c = S(i.fill, 0, 1);
        e.save(), A(e, l + 5 * a, o + 7 * a, r - 10 * a, n - 12 * a, 10 * a), e.clip();
        var h = e.createLinearGradient(l, o, l + r, o);
        h.addColorStop(0, "#5a5048"), h.addColorStop(.5, "#6e645c"), h.addColorStop(1, "#534940"), e.fillStyle = h, e.fillRect(l, o, r, n);
        var u = o + 16 * a + (1 - c) * (n - 28 * a),
            p = Math.sin(i.breath * 2.4) * 2.5 * a;
        if (c > .001) {
            e.fillStyle = "#fffdf7", e.beginPath(), e.moveTo(l, u + p);
            for (var b = 0; b <= 8; b++) {
                var g = l + r * b / 8,
                    P = u + Math.sin(i.breath * 3 + b) * 3 * a;
                e.lineTo(g, P)
            }
            e.lineTo(l + r, o + n), e.lineTo(l, o + n), e.closePath(), e.fill(), e.strokeStyle = "#9aa7b2", e.lineWidth = 1.4 * a, e.lineJoin = "round", e.beginPath();
            for (var M = 0; M <= 8; M++) {
                var w = l + r * M / 8,
                    C = u + Math.sin(i.breath * 3 + M) * 3 * a;
                M === 0 ? e.moveTo(w, C) : e.lineTo(w, C)
            }
            e.stroke(), e.strokeStyle = "rgba(255,255,255,.9)", e.lineWidth = 2 * a, e.beginPath();
            for (var _ = 0; _ <= 8; _++) {
                var H = l + r * _ / 8,
                    F = u + Math.sin(i.breath * 3 + _) * 3 * a - 3.2 * a;
                _ === 0 ? e.moveTo(H, F) : e.lineTo(H, F)
            }
            e.stroke()
        }
        e.restore(), e.strokeStyle = "#b89668", e.lineWidth = 4 * a, e.beginPath(), e.moveTo(l + 4, o + n * .38), e.lineTo(l + r - 4, o + n * .38), e.stroke(), e.beginPath(), e.moveTo(l + 6, o + n * .72), e.lineTo(l + r - 6, o + n * .72), e.stroke(), e.beginPath(), e.ellipse(l + r / 2, o + 8 * a, r * .46, 8 * a, 0, 0, Math.PI * 2), e.fillStyle = "rgba(236,217,184,.7)", e.fill(), e.strokeStyle = "#a88860", e.lineWidth = 3 * a, e.stroke(), e.beginPath(), e.ellipse(l + r / 2, o + 8 * a, r * .36, 5 * a, 0, 0, Math.PI * 2), e.fillStyle = c > .92 || c > .04 ? "#fffdf7" : "#5a5048", e.fill(), e.strokeStyle = "#8b9aa6", e.lineWidth = 1.2 * a, e.stroke(), e.strokeStyle = "#b89668", e.lineWidth = 4 * a, e.lineCap = "round", e.beginPath(), e.arc(l + r / 2, o + 8 * a, r * .58, Math.PI * 1.05, Math.PI * 1.95, !0), e.stroke(), e.fillStyle = "#ef7a9a";
        var H = l + r * .5,
            Q = o + n * .55;
        e.save(), e.translate(H, Q), e.scale(a, a), e.beginPath(), e.moveTo(0, 6), e.bezierCurveTo(-10, -2, -8, -12, 0, -6), e.bezierCurveTo(8, -12, 10, -2, 0, 6), e.fill(), e.restore(), e.restore()
    }

    function _e() {
        var t = f.s,
            a = f.cowX,
            l = f.cowY,
            o = i.hop > 0 ? Math.sin((1 - i.hop) * Math.PI * 3) * 18 * t * i.hop : 0,
            r = Math.sin(i.breath) * 2.2;
        e.save(), e.translate(a, l - o), e.scale(t, t), e.fillStyle = "rgba(50,80,30,.28)", e.beginPath(), e.ellipse(0, 210 - o / t, 90, 16, 0, 0, Math.PI * 2), e.fill(), e.save(), e.translate(86, 20);
        var n = Math.sin(i.tail) * .55;
        e.strokeStyle = "#f4efe6", e.lineWidth = 8, e.lineCap = "round", e.beginPath(), e.moveTo(0, 0), e.bezierCurveTo(30, 20 + n * 10, 50, 70 + n * 20, 28 + n * 18, 118), e.stroke(), e.fillStyle = "#2d2a32", e.save(), e.translate(28 + n * 18, 118), e.rotate(n * .4), e.beginPath(), e.moveTo(0, 0), e.quadraticCurveTo(14, 8, 4, 22), e.quadraticCurveTo(-2, 10, -10, 20), e.quadraticCurveTo(-4, 6, 0, 0), e.fill(), e.restore(), e.restore();

        function s(u, p, b) {
            e.fillStyle = b ? "#efe8dc" : "#fff9f0", A(e, u - 13, p, 26, 78, 11), e.fill(), e.strokeStyle = "#e0d4c4", e.lineWidth = 2, e.stroke(), e.fillStyle = "#2c2a32", A(e, u - 15, p + 64, 30, 18, 7), e.fill()
        }
        s(-78, 70, !0), s(78, 70, !0), e.save(), e.translate(0, r), e.fillStyle = "#fff9f0", e.beginPath(), e.ellipse(0, 18, 112, 86, 0, 0, Math.PI * 2), e.fill(), e.strokeStyle = "#eadcc8", e.lineWidth = 3, e.stroke(), e.fillStyle = "#2c2a32";

        function c(u, p, b, g, P) {
            e.save(), e.translate(u, p), e.rotate(P || 0), e.beginPath(), e.ellipse(0, 0, b, g, 0, 0, Math.PI * 2), e.fill(), e.restore()
        }
        c(-46, -10, 28, 22, -.3), c(40, 8, 24, 18, .4), c(10, -40, 16, 12, .2), c(-20, 40, 14, 10, -.2), e.fillStyle = "#f7a8b8", e.beginPath(), e.ellipse(0, 96, 62, 36, 0, 0, Math.PI * 2), e.fill(), e.fillStyle = "rgba(255,255,255,.35)", e.beginPath(), e.ellipse(-12, 84, 22, 12, -.3, 0, Math.PI * 2), e.fill(), e.strokeStyle = "#e8899c", e.lineWidth = 2, e.beginPath(), e.ellipse(0, 96, 62, 36, 0, 0, Math.PI * 2), e.stroke(), e.restore();
        for (var h = 0; h < 4; h++) Ve(y[h]);
        s(-86, 78, !1), s(86, 78, !1), e.strokeStyle = "#d94b4b", e.lineWidth = 8, e.lineCap = "round", e.beginPath(), e.arc(0, -40, 70, .15, Math.PI - .15), e.stroke(), e.fillStyle = "#f4c15d", e.beginPath(), e.arc(0, 28, 12, 0, Math.PI * 2), e.fill(), e.strokeStyle = "#d49a2a", e.lineWidth = 2, e.stroke(), e.beginPath(), e.arc(0, 32, 3, 0, Math.PI * 2), e.fillStyle = "#c45c26", e.fill(), Ne(), e.restore()
    }

    function Ve(t) {
        var a = [-36, -12, 12, 36],
            l = a[t.i],
            o = t.stretch,
            r = 22 + o,
            n = 9 + (t.press ? 3 : 0) - o * .06,
            s = 118 + Math.sin(i.breath) * 2;
        e.save(), e.translate(l, s);
        var c = e.createLinearGradient(-n, 0, n, 0);
        c.addColorStop(0, "#e8899c"), c.addColorStop(.45, "#ffc1cd"), c.addColorStop(1, "#e07088"), e.fillStyle = c, e.beginPath(), e.moveTo(-n, 0), e.quadraticCurveTo(-n - 1, r * .5, -n * .75, r), e.quadraticCurveTo(0, r + 6, n * .75, r), e.quadraticCurveTo(n + 1, r * .5, n, 0), e.closePath(), e.fill(), e.strokeStyle = "rgba(180,70,90,.35)", e.lineWidth = 1.2, e.stroke(), e.fillStyle = "rgba(255,255,255,.35)", e.beginPath(), e.ellipse(-n * .3, r * .35, n * .25, r * .18, 0, 0, Math.PI * 2), e.fill(), e.restore()
    }

    function Ne() {
        var t = i.expr;

        function a(u) {
            e.save(), e.translate(u * 72, -150);
            var p = Math.sin(i.tail * .8 + u) * .08,
                b = t === "annoy" ? -.35 * u : 0;
            e.rotate(u * (.55 + p) + b), e.fillStyle = "#fff9f0", e.beginPath(), e.ellipse(0, 0, 22, 32, 0, 0, Math.PI * 2), e.fill(), e.strokeStyle = "#eadcc8", e.lineWidth = 2, e.stroke(), e.fillStyle = "#ffb3c4", e.beginPath(), e.ellipse(0, 4, 12, 20, 0, 0, Math.PI * 2), e.fill(), e.restore()
        }
        a(-1), a(1), e.fillStyle = "#f0d9a8";

        function l(u) {
            e.beginPath(), e.moveTo(u * 28, -188), e.quadraticCurveTo(u * 38, -214, u * 18, -220), e.quadraticCurveTo(u * 22, -200, u * 14, -188), e.closePath(), e.fill(), e.strokeStyle = "#e0c48a", e.lineWidth = 1.5, e.stroke()
        }
        l(-1), l(1), e.fillStyle = "#fff9f0", e.beginPath(), e.ellipse(0, -118, 78, 76, 0, 0, Math.PI * 2), e.fill(), e.strokeStyle = "#eadcc8", e.lineWidth = 3, e.stroke(), e.fillStyle = "#2c2a32", e.beginPath(), e.ellipse(-8, -150, 22, 18, -.3, 0, Math.PI * 2), e.fill();
        var o = t === "milk" || t === "happy" ? .55 : 0,
            r = t === "annoy",
            n = 28,
            s = -130;

        function c(u) {
            e.save(), e.translate(u * n, s), r && e.rotate(u * -.25);
            var p = (1 - i.lid) * (1 - o * .7);
            t === "happy" && (p = .15), e.fillStyle = "#fff", e.beginPath(), e.ellipse(0, 0, 16, 16 * Math.max(.12, p + .15), 0, 0, Math.PI * 2), e.fill(), e.strokeStyle = "#2c2a32", e.lineWidth = 3, e.beginPath(), e.ellipse(0, 0, 16, 16 * Math.max(.12, p + .15), 0, 0, Math.PI * 2), e.stroke(), p > .2 && (e.fillStyle = "#2c2a32", e.beginPath(), e.arc(u * 2, 2, 7, 0, Math.PI * 2), e.fill(), e.fillStyle = "#fff", e.beginPath(), e.arc(-3, -3, 3, 0, Math.PI * 2), e.fill(), e.beginPath(), e.arc(3, 2, 1.4, 0, Math.PI * 2), e.fill()), e.strokeStyle = "#2c2a32", e.lineWidth = 3.2, e.lineCap = "round", e.beginPath(), r ? (e.moveTo(-12, -16), e.lineTo(12, -8)) : t === "happy" || t === "milk" ? (e.moveTo(-12, -10), e.quadraticCurveTo(0, -16, 12, -10)) : (e.moveTo(-12, -18), e.quadraticCurveTo(0, -20, 12, -18)), e.stroke(), e.restore()
        }
        c(-1), c(1), e.fillStyle = t === "milk" || t === "happy" ? "rgba(255,120,140,.45)" : "rgba(255,150,160,.28)", e.beginPath(), e.ellipse(-48, -100, 14, 8, 0, 0, Math.PI * 2), e.fill(), e.beginPath(), e.ellipse(48, -100, 14, 8, 0, 0, Math.PI * 2), e.fill(), e.fillStyle = "#ffe4ea", e.beginPath(), e.ellipse(0, -84, 46, 32, 0, 0, Math.PI * 2), e.fill(), e.strokeStyle = "#f3c2cc", e.lineWidth = 2, e.stroke(), e.fillStyle = "#ff8fab", e.beginPath(), e.ellipse(0, -94, 28, 16, 0, 0, Math.PI * 2), e.fill(), e.fillStyle = "#d96a86", e.beginPath(), e.ellipse(-9, -94, 6, 5, 0, 0, Math.PI * 2), e.fill(), e.beginPath(), e.ellipse(9, -94, 6, 5, 0, 0, Math.PI * 2), e.fill(), e.fillStyle = "rgba(255,255,255,.4)", e.beginPath(), e.ellipse(-12, -98, 5, 3, -.4, 0, Math.PI * 2), e.fill(), e.strokeStyle = "#c45c6a", e.lineWidth = 3, e.lineCap = "round";
        var h = i.mouth;
        t === "happy" && h < .3 ? (e.beginPath(), e.arc(0, -74, 12, .15, Math.PI - .15), e.stroke()) : t === "annoy" && h < .3 ? (e.beginPath(), e.moveTo(-12, -70), e.quadraticCurveTo(0, -78, 12, -70), e.stroke()) : h > .1 ? (e.fillStyle = "#c45c6a", e.beginPath(), e.ellipse(0, -70, 10 + 8 * h, 6 + 14 * h, 0, 0, Math.PI * 2), e.fill(), e.fillStyle = "#5a2030", e.beginPath(), e.ellipse(0, -66, 7 + 4 * h, 4 + 8 * h, 0, 0, Math.PI * 2), e.fill()) : (e.beginPath(), e.moveTo(-10, -72), e.quadraticCurveTo(0, -66, 10, -72), e.stroke())
    }

    function Oe() {
        var t, a;
        for (t = 0; t < I.length; t++) {
            a = I[t], e.beginPath(), e.moveTo(a.x, a.y - a.r * 1.3), e.bezierCurveTo(a.x + a.r, a.y - a.r * .4, a.x + a.r, a.y + a.r * .6, a.x, a.y + a.r), e.bezierCurveTo(a.x - a.r, a.y + a.r * .6, a.x - a.r, a.y - a.r * .4, a.x, a.y - a.r * 1.3), e.closePath();
            var l = e.createRadialGradient(a.x - a.r * .3, a.y - a.r * .35, .4, a.x, a.y, a.r * 1.05);
            l.addColorStop(0, "#ffffff"), l.addColorStop(.45, "#fffdf7"), l.addColorStop(1, "#e8eef2"), e.fillStyle = l, e.fill(), e.strokeStyle = "#8b9aa6", e.lineWidth = Math.max(.8, a.r * .22), e.stroke(), e.fillStyle = "rgba(255,255,255,.9)", e.beginPath(), e.ellipse(a.x - a.r * .22, a.y - a.r * .35, a.r * .28, a.r * .18, -.5, 0, Math.PI * 2), e.fill()
        }
        for (t = 0; t < B.length; t++) a = B[t], e.fillStyle = "rgba(255,253,247," + S(a.life * 2, 0, .95) + ")", e.beginPath(), e.arc(a.x, a.y, a.r, 0, Math.PI * 2), e.fill(), e.strokeStyle = "rgba(139,154,166," + S(a.life * 2, 0, .7) + ")", e.lineWidth = .8, e.stroke();
        for (t = 0; t < D.length; t++) a = D[t], e.save(), e.translate(a.x, a.y), e.rotate(a.rot), e.globalAlpha = S(a.life, 0, 1), e.fillStyle = a.col, e.fillRect(-a.r, -a.r * .5, a.r * 2, a.r), e.restore();
        e.globalAlpha = 1
    }

    function Fe() {
        if (!(i.skipBubble || i.mooT <= 0)) {
            var t = f.head;
            if (t) {
                var a = i.hop > 0 ? Math.sin((1 - i.hop) * Math.PI * 3) * 18 * f.s * i.hop : 0,
                    l = t.x,
                    o = t.y - a,
                    r = Math.max(.85, f.s),
                    n = 64 * r,
                    s = 34 * r,
                    c = 10 * r,
                    h = l + t.r + c + n < f.w - 6,
                    u = h ? l + t.r + c : l - t.r - c - n,
                    p = o - t.r * .35 - s * .5;
                p < 52 && (p = 52), e.save(), A(e, u, p, n, s, 14 * r), e.fillStyle = "rgba(255,255,255,.95)", e.fill(), e.strokeStyle = "#c5cdd4", e.lineWidth = 2, e.stroke();
                var b = h ? u : u + n,
                    g = p + s * .62;
                e.beginPath(), e.moveTo(b, g - 7 * r), e.lineTo(h ? b - 11 * r : b + 11 * r, g + 2 * r), e.lineTo(b, g + 7 * r), e.closePath(), e.fillStyle = "rgba(255,255,255,.95)", e.fill(), e.strokeStyle = "#c5cdd4", e.stroke(), e.fillStyle = "#5a3a22", e.font = "800 " + Math.round(17 * r) + 'px "PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif', e.textAlign = "center", e.textBaseline = "middle", e.fillText(i.expr === "annoy" ? tr("moo.annoy") : tr("moo"), u + n / 2, p + s / 2 + 1), e.restore()
            }
        }
    }

    function He() {
        var t = f.w,
            a = f.h;
        t && (Ee(t, a), Ge(), _e(), Oe(), Fe())
    }
    var J = '"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans CJK SC",sans-serif';

    function xe() {
        var t = i.phase === "play" ? i.elapsed : i._lastTime || i.elapsed;
        return {
            n: m.total,
            t,
            b: i.bucketNo,
            best: m.best
        }
    }

    function oe(t, a) {
        var l = 1080,
            o = 1440,
            r = document.createElement("canvas");
        r.width = l, r.height = o;
        var n = r.getContext("2d"),
            s = n.createLinearGradient(0, 0, 0, o);
        s.addColorStop(0, "#9ad8ff"), s.addColorStop(.5, "#ffe9b8"), s.addColorStop(1, "#b7e08a"), n.fillStyle = s, n.fillRect(0, 0, l, o), n.textAlign = "center", n.textBaseline = "alphabetic", n.font = "900 150px " + J, n.lineWidth = 16, n.strokeStyle = "#ffffff", n.lineJoin = "round", n.strokeText("挤牛奶", l / 2, 210), n.fillStyle = "#c45c26", n.fillText("挤牛奶", l / 2, 210), n.font = "700 40px " + J, n.fillStyle = "#5a3a22", n.fillText("按住乳头，听奶牛哞哞叫", l / 2, 285);
        var c = 60,
            h = 330,
            u = 960,
            p = 700;
        if (n.save(), A(n, c, h, u, p, 48), n.clip(), a) {
            var b = x.width,
                g = Math.min(x.height, b * p / u),
                P = Math.max(0, Math.min(x.height - g, (x.height - g) * .2));
            n.drawImage(x, 0, P, b, g, c, h, u, p)
        } else n.fillStyle = "#c8ecff", n.fillRect(c, h, u, p);
        n.restore(), n.lineWidth = 10, n.strokeStyle = "#ffffff", A(n, c, h, u, p, 48), n.stroke();
        var M = [
                ["已挤", t.n + " 桶"],
                ["用时", E(t.t)],
                ["最快", t.best ? E(t.best) : "--"]
            ],
            w = 300,
            C = 30,
            _ = (l - (w * 3 + C * 2)) / 2,
            F = 1075,
            H = 210;
        return M.forEach(function(Q, ze) {
            var se = _ + ze * (w + C);
            n.fillStyle = "rgba(255,255,255,0.92)", A(n, se, F, w, H, 36), n.fill(), n.fillStyle = "#5a3a22", n.font = "700 36px " + J, n.fillText(Q[0], se + w / 2, F + 66), n.fillStyle = "#c45c26", n.font = "900 " + (Q[1].length > 6 ? 56 : 72) + "px " + J, n.fillText(Q[1], se + w / 2, F + 158)
        }), n.fillStyle = "#5a3a22", n.font = "700 38px " + J, n.fillText("小红书小工具「挤牛奶」· 一起来挤奶", l / 2, 1370), r
    }
    var fe = !1;

    function ae(t) {
        el("shareMsg") && (el("shareMsg").textContent = t), i.phase !== "result" && j(t, 3)
    }

    function Se() {
        if (R(), !Plat.canPost()) {
            ae("请在小红书 App 中使用");
            return
        }
        if (!fe) {
            fe = !0;
            var t = d("btnShare"),
                a = d("btnShareTop");
            t && (t.disabled = !0), a && (a.disabled = !0);
            var l = xe(),
                o;
            try {
                o = oe(l, !0).toDataURL("image/jpeg", .9)
            } catch (s) {
                o = oe(l, !1).toDataURL("image/jpeg", .9)
            }
            window.__lastShare = {
                url: o,
                st: l
            };
            var r = "我在挤牛奶挤满了" + l.n + "桶";
            r.length > 20 && (r = "我挤满了" + l.n + "桶鲜奶");
            var n = "在「挤牛奶」里挤满了 " + l.n + " 桶鲜奶，用时 " + E(l.t) + "，奶牛还会哞哞叫，太解压了！你也来试试～\n#挤牛奶 #解压小游戏 #小红书小工具";
            ae("正在打开发布页…"), Plat.postNote(o, r, n).then(function() {
                ae("")
            }).catch(function(s) {
                console.warn("发笔记失败", s && (s.errMsg || s.message)), ae("没能打开发布页，请稍后再试")
            }).then(function() {
                fe = !1, t && (t.disabled = !1), a && (a.disabled = !1)
            })
        }
    }

    function Pe(t) {
        var a = (t - K) / 1e3;
        K = t, a > .05 && (a = .05), a < 0 && (a = 0), De(a), He(), requestAnimationFrame(Pe)
    }

    function Xe() {
        Plat.showShare || document.body.classList.add("web"), le();
        el("btnStart") && el("btnStart").addEventListener("click", function() { R(), ee() });
        el("btnNext") && el("btnNext").addEventListener("click", function() { R(), ie() });
        el("btnSnd") && el("btnSnd").addEventListener("click", function() {
            R(), k = !k, k || z();
            if (master) master.gain.value = k ? 1 : 0;
            re(), L()
        });
        el("btnVib") && el("btnVib").addEventListener("click", function() {
            Y = !Y, re(), L(), Y && O(20)
        });
        x.addEventListener("pointerdown", Re), window.addEventListener("pointermove", Be, {
            passive: !1
        }), window.addEventListener("pointerup", me), window.addEventListener("pointercancel", me), x.addEventListener("contextmenu", function(t) {
            t.preventDefault()
        }), window.addEventListener("keydown", function(t) {
            if (!(t.code !== "Space" && t.key !== " ")) {
                if (t.repeat) {
                    t.preventDefault();
                    return
                }
                if (R(), i.phase === "menu") {
                    ee(), t.preventDefault();
                    return
                }
                if (i.phase === "result") {
                    ie(), t.preventDefault();
                    return
                }
                i.phase === "play" && (W = !0, O(10), t.preventDefault())
            }
        }), window.addEventListener("keyup", function(t) {
            (t.code === "Space" || t.key === " ") && (W = !1, t.preventDefault())
        }), window.addEventListener("resize", le), window.addEventListener("orientationchange", function() {
            setTimeout(le, 80)
        }), document.addEventListener("visibilitychange", function() {
            K = performance.now(), document.hidden && z()
        }), ["gesturestart", "dblclick"].forEach(function(t) {
            document.addEventListener(t, function(a) {
                a.preventDefault()
            })
        }), Plat.load(function(t) {
            t && (m.total = +t.total || 0, m.best = +t.best || 0, t.snd === 0 && (k = !1), t.vib === 0 && (Y = !1)), pe(), L()
        }), L();
        // 打开就直接开玩，没有介绍页
        ee();
        K = performance.now(), requestAnimationFrame(Pe)
    }

    var rec = window.TOBRec ? TOBRec.create({
        stage: ce,
        canvas: x,
        t: tr,
        lang: function() { return window.PK_I18N.lang(); },
        onLang: function(fn) { window.PK_I18N.onChange(fn); },
        audio: function() { R(); return { ctx: v, node: master }; },
        file: "milk-cow",
        overlay: function(ctx, W, H, txt) {
            var lvl = el("lvl"), sc = el("score");
            txt(lvl ? lvl.textContent : "", 12, 12, 15, "#4a3424");
            txt(sc ? sc.textContent : "", 12, 34, 20, "#c45c26");
        }
    }) : { ok: false, start: function() {}, stop: function() {}, get: function() { return {}; } };
    ["pointerdown", "touchend", "click", "keydown"].forEach(function(ev) {
        document.addEventListener(ev, R, { capture: true, passive: true });
    });
    window.PK_I18N.onChange(function() {
        L();
        var h = el("hint");
        if (h && h.classList.contains("show") && i.hintT > 0) {
            /* keep current hint; text already translated at show time */
        }
    });
    window.__game = { audio: function() { return v ? v.state : "none"; }, get rec() { return rec; } };

    window.__milk = {
        start: ee,
        next: ie,
        complete: ye,
        setFill: function(t) {
            i.fill = S(t, 0, 1), L()
        },
        state: function() {
            return {
                phase: i.phase,
                fill: i.fill,
                total: m.total,
                time: i.elapsed,
                bucketNo: i.bucketNo,
                expr: i.expr,
                mouth: i.mouth,
                drops: I.length,
                teats: y.map(function(t) {
                    var a = U(t);
                    return {
                        i: t.i,
                        x: a.x,
                        y: a.y,
                        ux: t.ux,
                        uy: t.uy,
                        press: t.press,
                        stretch: t.stretch,
                        flow: t.flow
                    }
                }),
                head: f.head,
                bucket: f.bucket,
                layout: {
                    w: f.w,
                    h: f.h,
                    s: f.s,
                    cowX: f.cowX,
                    cowY: f.cowY
                }
            }
        },
        moo: function(t) {
            R(), N(t || "normal")
        },
        squeezeAll: function(t) {
            if (W = !!t, !t)
                for (var a = 0; a < 4; a++) y[a].press = 0
        },
        skipBubble: function(t) {
            i.skipBubble = !!t
        },
        drawShareCard: function(t) {
            return oe(xe(), !!t).toDataURL("image/jpeg", .9)
        },
        initAudio: R
    }, Xe()
})();