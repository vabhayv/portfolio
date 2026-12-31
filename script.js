var tablinks = document.getElementsByClassName("tab-links");
var tabcontents = document.getElementsByClassName("tab-contents");
    
    function opentab(tabname){
        for(tablink of tablinks){
            tablink.classList.remove("active-link");
        }
        for(tabcontent of tabcontents){
            tabcontent.classList.remove("active-tab");
        }
        event.currentTarget.classList.add("active-link");
        document.getElementById(tabname).classList.add("active-tab");
    }

(function initTypewriter(){
    var el = document.getElementById("typewriter");
    if(!el){
        return;
    }
    var phrases = [
        "Enthusiastic Fresher",
        "QA & Manual Testing Enthusiast",
        "Python & Backend Developer",
        "Youtuber {Blaze Gunner Gamer}",
        "Mentor",
        "Data Science & Analytics Intern",
        "B.Tech CSE Graduate"
    ];
    var phraseIndex = 0;
    var charIndex = 0;
    var isDeleting = false;

    function tick(){
        var current = phrases[phraseIndex];
        if(!isDeleting){
            charIndex++;
            el.textContent = current.slice(0, charIndex);
            if(charIndex >= current.length){
                isDeleting = true;
                setTimeout(tick, 1800);
                return;
            }
            setTimeout(tick, 90);
        }else{
            charIndex--;
            el.textContent = current.slice(0, charIndex);
            if(charIndex <= 0){
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                setTimeout(tick, 400);
                return;
            }
            setTimeout(tick, 50);
        }
    }

    el.textContent = "";
    setTimeout(tick, 300);
})();

(function init3DCards(){
    var cards = document.querySelectorAll(".projects-list > div, .certificates-list > .certificate");
    cards.forEach(function(card){
        card.addEventListener("mousemove", function(e){
            var rect = card.getBoundingClientRect();
            var x = (e.clientX - rect.left) / rect.width - 0.5;
            var y = (e.clientY - rect.top) / rect.height - 0.5;
            var rotateY = x * 18;
            var rotateX = -y * 18;
            card.style.transform = "perspective(1000px) rotateX(" + rotateX.toFixed(2) + "deg) rotateY(" + rotateY.toFixed(2) + "deg) translateY(-10px) scale(1.03)";
        });

        card.addEventListener("mouseleave", function(){
            card.style.transform = "";
        });
    });
})();
