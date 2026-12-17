const questionBox = document.getElementById("question");
const answersBox = document.getElementById("answers");
const scoreBox = document.getElementById("score");
const nextBtn = document.getElementById("nextBtn");


let questions = [];
let currentQuestion = 0;
let score = 0;


// تحميل JSON

const quizDataRequest = window.location.protocol === "file:"
    ? Promise.resolve(window.clubData && window.clubData.quiz)
    : fetch("quiz.json").then(res => {
        if (!res.ok) {
            throw new Error("تعذر العثور على ملف الأسئلة quiz.json");
        }
        return res.json();
    });

quizDataRequest

.then(data => {

    if (!data || !Array.isArray(data.clubs) || data.clubs.length === 0) {
        throw new Error("بيانات اللعبة غير موجودة أو غير صالحة؛ تأكد من وجود data.js بجانب الصفحة.");
    }

    questions = createQuestions(data.clubs);


    questions = getDailyQuestions(questions,10);


    showQuestion();


})

.catch(err=>{

    questionBox.innerHTML = "خطأ في تحميل البيانات: " + err.message;

    console.log(err);

});






// إنشاء الأسئلة

function createQuestions(clubs){


    let result=[];


    clubs.forEach(club=>{


        result.push({

            text:`كم عدد بطولات الدوري التي حققها ${club.name} ؟`,

            answer:String(club.leagueTitles)

        });



        result.push({

            text:`كم عدد بطولات الكأس التي حققها ${club.name} ؟`,

            answer:String(club.cupTitles)

        });



        result.push({

            text:`كم عدد البطولات الأفريقية التي حققها ${club.name} ؟`,

            answer:String(club.africaTitles)

        });



    });


    return shuffle(result);

}








// عرض السؤال

function showQuestion(){


    let q = questions[currentQuestion];


    questionBox.innerHTML=`

    <h2>
    السؤال ${currentQuestion+1} من 10
    </h2>

    <h3>
    ${q.text}
    </h3>

    `;



    answersBox.innerHTML="";



    let options=createOptions(q.answer);



    options.forEach(option=>{


        let btn=document.createElement("button");


        btn.innerHTML=option;


        btn.onclick=()=>checkAnswer(btn,option,q.answer);



        answersBox.appendChild(btn);


    });


}







// إنشاء الاختيارات

function createOptions(correct){


    let numbers=new Set();


    numbers.add(Number(correct));



    while(numbers.size<4){


        let random =
        Math.floor(Math.random()*50);


        numbers.add(random);

    }



    return shuffle(
        [...numbers].map(String)
    );

}









// فحص الإجابة

function checkAnswer(button,selected,correct){


    let buttons =
    document.querySelectorAll("#answers button");



    buttons.forEach(btn=>{


        btn.disabled=true;


        if(btn.innerHTML===correct){

            btn.style.background="#2ecc71";

        }


    });



    if(selected===correct){


        button.style.background="#2ecc71";

        score++;


        scoreBox.innerHTML=
        `النتيجة: ${score}`;


    }

    else{


        button.style.background="#e74c3c";


    }




}









// السؤال التالي

nextBtn.onclick=function(){


    currentQuestion++;


    if(currentQuestion<10){


        showQuestion();


    }

    else{


        questionBox.innerHTML=`

        <h1>
        انتهت اللعبة 🎉
        </h1>

        <h2>
        نتيجتك ${score}/10
        </h2>

        `;


        answersBox.innerHTML="";

        nextBtn.style.display="none";

    }


};








// أسئلة اليوم

function getDailyQuestions(arr,count){


    let today =
    new Date().getDate();


    let copy=[...arr];

    let result=[];


    while(result.length<count){


        let index =
        today % copy.length;


        result.push(copy[index]);


        copy.splice(index,1);


        today+=3;


    }


    return result;


}






// خلط

function shuffle(arr){


    return arr.sort(()=>Math.random()-0.5);


}