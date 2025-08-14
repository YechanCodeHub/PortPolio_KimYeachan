const resumeTabs = document.querySelector(".resume-tabs");
const resumePortfolioTabBtns = resumeTabs.querySelectorAll(".tab-btn");
const resumeTabContents = document.querySelectorAll(".resume-tab-content");

var resumeTabNav = function(resumeTabClick) {
    resumeTabContents.forEach((resumeTabContent) => {
        resumeTabContent.style.display = "none";
        resumeTabContent.classList.remove("active");
    });

    resumePortfolioTabBtns.forEach((resumePortfolioTabBtn) => {
        resumePortfolioTabBtn.classList.remove("active");
    });

    resumeTabContents[resumeTabClick].style.display = "flex";
    resumeTabContents[resumeTabClick].classList.add("active");
    resumePortfolioTabBtns[resumeTabClick].classList.add("active");
}

resumePortfolioTabBtns.forEach((resumePortfolioTabBtn, i) => {
    resumePortfolioTabBtn.addEventListener("click", () => {
        resumeTabNav(i);
    });
});

// 포트폴리오 구간
document.addEventListener("DOMContentLoaded", () => {
    const portfolioTabs = document.querySelector(".portfolio-tabs"); 
    const portfolioTabBtns = portfolioTabs.querySelectorAll(".tab-btn");
    const cardsWithModals = document.querySelectorAll(".portfolio-container .card-with-modal"); // 소문자
     
    portfolioTabBtns.forEach((tabBtn) => {
        tabBtn.addEventListener("click", () => {
            
            portfolioTabBtns.forEach((btn) => btn.classList.remove("active"));
            tabBtn.classList.add("active");
            
            const filter = tabBtn.getAttribute("data-filter");
            
            cardsWithModals.forEach((cardWithModal) => {
                if (filter === "all" || cardWithModal.classList.contains(filter)) {
                    cardWithModal.style.opacity = "1";
                    cardWithModal.classList.remove("hidden");
                } else {
                    cardWithModal.style.opacity = "0";
                    cardWithModal.classList.add("hidden");
                }
            });
            portfolioTabBtns.forEach((tabBtn) => tabBtn.classList.remove("active"));
            tabBtn.classList.add("active");
        });
    });
});
// 팝업창 열고 닫기
const portfolioCardsWithModals = document.querySelectorAll(".portfolio-container .card-with-modal");

portfolioCardsWithModals.forEach((portfolioCardWithModal) => {
  const portfolioCard = portfolioCardWithModal.querySelector(".portfolio-card");
  const portfolioBackdrop = portfolioCardWithModal.querySelector(".portfolio-modal-backdrop");
  const portfolioModal = portfolioCardWithModal.querySelector(".portfolio-modal");
  const modalCloseBtn = portfolioCardWithModal.querySelector(".modal-close-btn");

  portfolioCard.addEventListener("click", () => {
    portfolioBackdrop.style.display = "flex";

    setTimeout(() => {
      portfolioBackdrop.classList.add("active");
    }, 300);

    setTimeout(() => {
      portfolioModal.classList.add("active");
    }, 300);
  });

  modalCloseBtn.addEventListener('click', () => {
    setTimeout(() => {
        portfolioBackdrop.style.display = "none";
    }, 300);

    setTimeout(() => {
        portfolioBackdrop.classList.remove("active");
        portfolioModal.classList.remove("active");
    }, 100);
  });
});


//서비스 팝업
const serviceCardWithModals = document.querySelectorAll(".service-container .card-with-modal");

serviceCardWithModals.forEach((serviceCardWithModal) => {
    const serviceCard = serviceCardWithModal.querySelector(".service-card");
    const serviceBackDrop = serviceCardWithModal.querySelector(".service-modal-backdrop");
    const serviceModal = serviceCardWithModal.querySelector(".service-modal");
    const modalCloseBtn = serviceCardWithModal.querySelector(".modal-close-btn");

    if (!serviceBackDrop || !serviceModal || !modalCloseBtn) {
        return;
    }

    serviceCard.addEventListener("click", () => {
        serviceBackDrop.style.display = "flex";

        setTimeout(() => {
            serviceBackDrop.classList.add("active");
        }, 100);

        setTimeout(() => {
            serviceModal.classList.add("active");
        }, 300);
    });

    modalCloseBtn.addEventListener("click", () => {
        serviceBackDrop.style.display = "none";
        serviceBackDrop.classList.remove("active");
        serviceModal.classList.remove("active");
    });
});



// 공부한 책
const progressCircle = document.querySelector(".autoplay-progress svg");
const progressContent = document.querySelector(".autoplay-progress span");

const swiper = new Swiper(".mySwiper", {
  slidesPerView: 1,
  spaceBetween: 30,
  loop: true,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
    autoplay: {
    delay: 7000,
    disableOnInteraction: false,
  },
  on: {
    autoplayTimeLeft(s, time, progress) {
      progressCircle.style.setProperty("--progress", 1 - progress);
      progressContent.textContent = `${Math.ceil(time / 1000)}초`;
    },
  },
});

// 클릭
const bottomNav = document.querySelector(".bottom-nav");
const menuHideBtn = document.querySelector(".menu-hide-btn");
const menuShowBtn = document.querySelector(".menu-show-btn");
const menuLinks = document.querySelectorAll(".menu-item > a");
var navTimeout;

window.addEventListener("scroll", () => {
    bottomNav.classList.add("active");
    menuShowBtn.classList.remove("active");

    if(window.scrollY < 10){
        menuHideBtn.classList.remove("active");

        function scrollStopped(){
            bottomNav.classList.add("active");
        }
        
        clearTimeout(navTimeout);
        navTimeout = setTimeout(scrollStopped, 2500);
    }

    if(window.scrollY < 10){
        menuHideBtn.classList.remove("active");

        function scrollStopped(){
            bottomNav.classList.add("active");
            menuShowBtn.classList.add("active");
        }
        
        clearTimeout(navTimeout);
        navTimeout = setTimeout(scrollStopped, 2500);
    }
});

menuHideBtn.addEventListener("click", () => {
    bottomNav.classList.toggle("active");
    menuHideBtn.classList.toggle("active");
    menuShowBtn.classList.toggle("active");
});

function setCurrentFromHash() {
  const hash = window.location.hash || "#home";
  menuLinks.forEach(link => {
    if (link.getAttribute("href") === hash) {
      link.classList.add("current");
    } else {
      link.classList.remove("current");
    }
  });
}

menuLinks.forEach(link => {
  link.addEventListener("click", () => {

    setTimeout(setCurrentFromHash, 100);
  });
});

window.addEventListener("load", setCurrentFromHash);
window.addEventListener("hashchange", setCurrentFromHash);