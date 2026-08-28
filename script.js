/* ========================================
   MOBILE MENU
======================================== */

const menuButton =
  document.getElementById("menuButton");

const nav =
  document.getElementById("nav");


if (menuButton && nav) {

  menuButton.addEventListener("click", () => {

    const active =
      menuButton.classList.toggle("active");

    nav.classList.toggle("active");

    menuButton.setAttribute(
      "aria-expanded",
      active
    );

  });


  nav.querySelectorAll("a")
    .forEach(link => {

      link.addEventListener("click", () => {

        menuButton.classList.remove(
          "active"
        );

        nav.classList.remove(
          "active"
        );

        menuButton.setAttribute(
          "aria-expanded",
          "false"
        );

      });

    });

}


/* ========================================
   FAQ
======================================== */

const faqItems =
  document.querySelectorAll(
    ".faq-item"
  );


faqItems.forEach(item => {

  const question =
    item.querySelector(
      ".faq-question"
    );

  const answer =
    item.querySelector(
      ".faq-answer"
    );


  question.addEventListener(
    "click",
    () => {

      const isOpen =
        item.classList.contains(
          "active"
        );


      faqItems.forEach(
        otherItem => {

          otherItem.classList.remove(
            "active"
          );

          const otherAnswer =
            otherItem.querySelector(
              ".faq-answer"
            );

          otherAnswer.style.maxHeight =
            null;

        }
      );


      if (!isOpen) {

        item.classList.add(
          "active"
        );

        answer.style.maxHeight =
          answer.scrollHeight + "px";

      }

    }
  );

});


/* ========================================
   HEADER
======================================== */

const header =
  document.querySelector(
    ".header"
  );


function updateHeader() {

  if (!header) return;

  if (window.scrollY > 50) {

    header.classList.add(
      "scrolled"
    );

  } else {

    header.classList.remove(
      "scrolled"
    );

  }

}


window.addEventListener(
  "scroll",
  updateHeader
);

updateHeader();


/* ========================================
   SMOOTH SCROLL
======================================== */

document
  .querySelectorAll(
    'a[href^="#"]'
  )
  .forEach(anchor => {

    anchor.addEventListener(
      "click",
      function(event) {

        const targetId =
          this.getAttribute(
            "href"
          );


        if (
          targetId === "#" ||
          !document.querySelector(
            targetId
          )
        ) {
          return;
        }


        event.preventDefault();


        const target =
          document.querySelector(
            targetId
          );


        const headerHeight =
          window.innerWidth <= 700
            ? 70
            : 80;


        const position =
          target.getBoundingClientRect()
            .top
          + window.pageYOffset
          - headerHeight;


        window.scrollTo({

          top: position,

          behavior: "smooth"

        });

      }
    );

  });


/* ========================================
   SCROLL ANIMATION
======================================== */

const fadeElements =
  document.querySelectorAll(
    ".fade-up"
  );


const observer =
  new IntersectionObserver(
    (entries, observer) => {

      entries.forEach(entry => {

        if (
          entry.isIntersecting
        ) {

          entry.target.classList.add(
            "show"
          );

          observer.unobserve(
            entry.target
          );

        }

      });

    },
    {
      threshold: 0.12
    }
  );


fadeElements.forEach(element => {

  observer.observe(element);

});


/* ========================================
   FORE ORBIT PARALLAX
======================================== */

const foreOrbit =
  document.querySelector(
    ".fore-orbit"
  );


window.addEventListener(
  "mousemove",
  event => {

    if (
      !foreOrbit ||
      window.innerWidth <= 700
    ) {
      return;
    }


    const x =
      (
        event.clientX /
        window.innerWidth -
        0.5
      ) * 12;


    const y =
      (
        event.clientY /
        window.innerHeight -
        0.5
      ) * 12;


    foreOrbit.style.marginLeft =
      `${x}px`;

    foreOrbit.style.marginTop =
      `${y}px`;

  }
);


/* ========================================
   ESCAPE MENU
======================================== */

document.addEventListener(
  "keydown",
  event => {

    if (
      event.key === "Escape"
    ) {

      if (
        !menuButton ||
        !nav
      ) {
        return;
      }


      menuButton.classList.remove(
        "active"
      );

      nav.classList.remove(
        "active"
      );

      menuButton.setAttribute(
        "aria-expanded",
        "false"
      );

    }

  }
);