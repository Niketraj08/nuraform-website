import {
    g as r
} from "./index.CH_iu5NA.js";
import {
    S as x
} from "./ScrollTrigger.C4gmGO9R.js";
import {
    S as w
} from "./SplitText.Cpc1cBKW.js";
r.registerPlugin(w, x);
const y = document.querySelectorAll(".masked-img"),
    g = document.getElementById("prompt-text"),
    L = ["Create a form to take custom cake orders", "Need a waitlist for our new app", "I need a RSVP form for a casual get-together", "Need a client brief form for a design project"],
    T = 2.5,
    S = .03;
let b = r.timeline({
        repeat: -1
    }),
    f = null;
L.forEach((t, n) => {
    const e = y[n % y.length],
        o = t.split("");
    b.to(e, {
        clipPath: "circle(100% at 50% 50%)",
        opacity: 1,
        duration: 1.6,
        ease: "power4.out"
    }), f && b.to(f, {
        clipPath: "circle(0% at 50% 50%)",
        opacity: 0,
        duration: .3
    }, "<+0.4"), b.add(() => {
        g.textContent = ""
    }).to({}, {
        duration: o.length * S,
        onUpdate: function() {
            let s = Math.floor(this.progress() * o.length);
            g.textContent = o.slice(0, s).join("")
        }
    }).to({}, {
        duration: T
    }).to({}, {
        duration: o.length * S,
        onUpdate: function() {
            let s = Math.floor(this.progress() * o.length);
            g.textContent = o.slice(0, o.length - s).join("")
        }
    }), f = e
});
const h = document.querySelector(".banner"),
    E = document.querySelector(".banner__motifs .--top img"),
    d = document.querySelectorAll(".banner__motifs .--bottom img");
if (h) {
    const t = r.timeline({
        scrollTrigger: {
            trigger: h,
            start: "top top",
            end: "bottom top-=500",
            scrub: !0
        }
    });
    t.to(E, {
        x: 150,
        ease: "power2.out"
    }, 0), t.to(d[0], {
        x: -120,
        ease: "power2.out"
    }, 0), t.to(d[1], {
        x: 60,
        ease: "power2.out"
    }, 0), t.to(d[2], {
        x: -240,
        ease: "power2.out"
    }, 0), t.to(d[3], {
        x: 60,
        ease: "power2.out"
    }, 0)
}
const m = document.querySelector(".nav");
x.create({
    trigger: h,
    start: "top top+=100",
    end: "bottom top+=60",
    onEnter: () => m ? .classList.add("white"),
    onEnterBack: () => m ? .classList.add("white"),
    onLeave: () => m ? .classList.remove("white"),
    onLeaveBack: () => m ? .classList.remove("white")
});
const A = () => {
    const t = r.timeline({
        scrollTrigger: {
            trigger: ".--intro",
            start: "top top",
            end: "bottom bottom",
            scrub: !0,
            pin: ".--intro .container"
        }
    });
    return document.querySelectorAll(".--intro .container div").forEach((e, o) => {
        const s = new w(e, {
            type: "words"
        });
        t.from(s.words, {
            opacity: 0,
            y: 20,
            stagger: .1,
            duration: 1,
            ease: "power2.out"
        }).to(e, {
            opacity: 0,
            duration: .5,
            ease: "power1.in"
        }, "+=0.3")
    }), r.fromTo(".about .--bg img", {
        scale: 0,
        opacity: 1,
        filter: "drop-shadow(0px 0px 60px rgba(255, 255, 255, 0))"
    }, {
        scale: 2,
        opacity: 0,
        filter: "drop-shadow(2px 2px 50px #FF633E)",
        ease: "none",
        scrollTrigger: {
            trigger: ".--intro",
            start: "top top",
            end: "+=200%",
            scrub: !0
        }
    }), t
};
window.addEventListener("DOMContentLoaded", () => {
    A()
});
window.addEventListener("DOMContentLoaded", () => {
    r.set(".--users .container", {
        autoAlpha: 0
    }), r.to(".--users .container", {
        autoAlpha: 1,
        ease: "none",
        scrollTrigger: {
            trigger: ".--users",
            start: "top top",
            end: "top top",
            scrub: !0
        }
    });
    const t = 20,
        n = -180,
        e = 180,
        o = document.querySelector(".about .parent-circle-left"),
        s = o.querySelectorAll(".circle"),
        c = document.querySelector(".about .parent-circle-right"),
        q = c.querySelectorAll(".circle"),
        l = document.querySelector(".about .--users"),
        v = document.querySelector(".--users .container");
    s.forEach((i, a) => {
        r.set(i, {
            rotation: n + a * t
        }), r.set(i.querySelector(".image"), {
            rotation: -(n + a * t)
        })
    }), q.forEach((i, a) => {
        r.set(i, {
            rotation: e + a * t
        }), r.set(i.querySelector(".text"), {
            rotation: -(e + a * t)
        })
    });
    const u = 180 + t * s.length;
    r.to(o, {
        rotation: -u,
        ease: "none",
        scrollTrigger: {
            trigger: l,
            pin: v,
            start: "top top",
            end: "bottom bottom",
            scrub: !0
        }
    }), r.to(o.querySelectorAll(".image"), {
        rotation: "+=" + u,
        ease: "none",
        scrollTrigger: {
            trigger: l,
            start: "top top",
            end: "bottom bottom",
            scrub: !0
        }
    }), r.to(c, {
        rotation: -u,
        ease: "none",
        scrollTrigger: {
            trigger: l,
            start: "top top",
            end: "bottom bottom",
            scrub: !0
        }
    }), r.to(c.querySelectorAll(".text"), {
        rotation: "+=" + u,
        ease: "none",
        scrollTrigger: {
            trigger: l,
            start: "top top",
            end: "bottom bottom",
            scrub: !0
        }
    })
});
window.innerWidth > 768 && document.querySelectorAll(".how__blocks .--block").forEach(t => {
    const n = t.querySelector(".--img"),
        e = t.classList.contains("--right") ? "-20%" : "20%";
    r.fromTo(n, {
        x: e
    }, {
        x: "0%",
        ease: "none",
        scrollTrigger: {
            trigger: t,
            start: "top bottom",
            end: "bottom top",
            scrub: !0
        }
    })
});
const p = document.querySelector("section.testimonials");
if (p && window.innerWidth > 768) {
    const t = p.querySelectorAll(".--motif .--left img"),
        n = p.querySelectorAll(".--motif .--right img"),
        e = r.timeline({
            scrollTrigger: {
                trigger: p,
                start: "top bottom",
                end: "bottom top",
                scrub: !0
            }
        });
    t.forEach((o, s) => {
        e.to(o, {
            x: -100 - s * 80,
            ease: "none"
        }, 0)
    }), n.forEach((o, s) => {
        e.to(o, {
            x: -100 + s * 80,
            opacity: 0,
            ease: "none"
        }, 0)
    })
}
document.addEventListener("DOMContentLoaded", () => {
    const t = window.innerWidth < 768;
    document.querySelectorAll(".video-wrapper").forEach(n => {
        const e = n.querySelector("video"),
            o = n.querySelector(".video-wrapper__button");
        n.classList.contains("--m") && !t && (e.pause(), e.removeAttribute("autoplay"), n.addEventListener("mouseenter", () => {
            e.currentTime = 0, e.play()
        }), n.addEventListener("mouseleave", () => {
            e.currentTime = 0, e.pause(), e.load()
        })), o.addEventListener("click", () => {
            n.querySelector("video").paused ? (e.play(), o.classList.add("play")) : (e.pause(), o.classList.remove("play"))
        })
    })
});