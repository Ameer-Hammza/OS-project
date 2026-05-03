function homePageAnimation() {
  var clutter = "";
  document
    .querySelector(".textpara")
    .textContent.split("")
    .forEach(function (e) {
      // if(e === " ") clutter += `<span>$nbsp;</span>`
      clutter += `<span>${e}</span>`;
    });
  document.querySelector(".textpara").innerHTML = clutter;
  gsap.set(".textpara span", { opacity: 0 });
  gsap.to(".textpara span", {
    scrollTrigger: {
      trigger: ".home",
      // markers: true,
      start: "top -30%",
      end: "bottom bottom",
      scrub: 2,
    },
    opacity: 1,
    stagger: 0.03,
    ease: Power4,
  });

  gsap.set(".slidem", {
    scale: 15,
  });

  var tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".home",
      // markers: true,
      start: "top top",
      end: "bottom bottom",
      scrub: 2,
    },
  });

  tl.to(
    ".video-div",
    {
      "--clip": "0%",
      ease: Power2,
    },
    "a"
  )
    .to(
      ".slidem",
      {
        scale: 1,
        ease: Power2,
      },
      "a"
    )
    .to(
      ".lft",
      {
        xPercent: -10,
        ease: Power4,
        stagger: 0.03,
      },
      "b"
    )
    .to(
      ".rgt",
      {
        xPercent: 10,
        ease: Power4,
        stagger: 0.03,
      },
      "b"
    );
}

function realPageAnimation() {
  gsap.to(".slide", {
    scrollTrigger: {
      trigger: ".real",
      start: "top top",
      end: "bottom bottom",
      // markers: true,
      scrub: 1,
    },
    xPercent: -300,
    ease: Power4,
  });
}

function teamPageAnimation() {
  document.querySelectorAll(".list-elem").forEach(function (el) {
    el.addEventListener("mousemove", function (dets) {
      gsap.to(this.querySelector(".picture"), {
        opacity: 1,
        x: gsap.utils.mapRange(0, window.innerWidth, -200, 200, dets.clientX),
        ease: Power4,
        // duration: 0.5,
      });
    });

    el.addEventListener("mouseleave", function (dets) {
      gsap.to(this.querySelector(".picture"), {
        opacity: 0,
        ease: Power4,
        // duration: 0.5,
      });
    });
  });
}

function capsulesAnimation() {
  gsap.to(".capsule:nth-child(2)", {
    scrollTrigger: {
      trigger: ".capsules",
      // markers: true,
      start: "top 70%",
      end: "bottom bottom",
      scrub: 2,
    },
    y: 0,
    ease: Power4,
  });
}

function bodyColorChange() {
  document.querySelectorAll(".section").forEach(function (e) {
    ScrollTrigger.create({
      trigger: e,
      start: "top 50%",
      end: "bottom 50%",
      // markers: true,
      onEnter: function () {
        document.body.setAttribute("theme", e.dataset.color);
      },
      onEnterBack: function () {
        document.body.setAttribute("theme", e.dataset.color);
      },
    });
  });
}

function locoMotiveJS() {
  (function () {
    const locomotiveScroll = new LocomotiveScroll();
  })();
}

homePageAnimation();
realPageAnimation();
teamPageAnimation();
capsulesAnimation();
bodyColorChange();
locoMotiveJS();
