// ================================
// أندية العرب
// index.js
// ================================


// ظهور البوكسات عند النزول

const hiddenElements = document.querySelectorAll(".hidden");


const observer = new IntersectionObserver((entries)=>{


    entries.forEach(entry=>{


        if(entry.isIntersecting){


            entry.target.classList.add("show");


        }


    });



},{
    threshold:0.2
});



hiddenElements.forEach(el=>{


    observer.observe(el);


});







// تمرير ناعم بين الأقسام


document.querySelectorAll('a[href^="#"]').forEach(anchor=>{


    anchor.addEventListener("click",function(e){


        const target =
        document.querySelector(this.getAttribute("href"));



        if(target){


            e.preventDefault();



            target.scrollIntoView({

                behavior:"smooth"

            });


        }


    });


});








// تأثير ضوء على كروت الأندية


const cards =
document.querySelectorAll(".card");



cards.forEach(card=>{


    card.addEventListener("mousemove",(e)=>{


        const rect =
        card.getBoundingClientRect();



        const x =
        e.clientX - rect.left;


        const y =
        e.clientY - rect.top;



        card.style.background = `

        radial-gradient(circle at ${x}px ${y}px,

        rgba(0,255,136,.35),

        rgba(255,255,255,.08))

        `;



    });





    card.addEventListener("mouseleave",()=>{


        card.style.background =
        "rgba(255,255,255,.10)";


    });



});









// حركة الأزرار


const buttons =
document.querySelectorAll("a");



buttons.forEach(btn=>{


    btn.addEventListener("mouseenter",()=>{


        btn.style.transform =
        "scale(1.08)";


    });



    btn.addEventListener("mouseleave",()=>{


        btn.style.transform =
        "scale(1)";


    });



});









// تغيير عنوان الصفحة عند الخروج


const originalTitle =
document.title;



document.addEventListener("visibilitychange",()=>{


    if(document.hidden){


        document.title =
        "⚽ ارجع اكتشف أندية العرب";


    }


    else{


        document.title =
        originalTitle;


    }


});









// رسالة تشغيل


window.addEventListener("load",()=>{


    console.log(
    "⚽ مرحباً بك في بوابة أندية العرب"
    );


});