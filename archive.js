// ===============================
// archive.js
// ===============================

const countrySelect = document.getElementById("countrySelect");
const leagueSelect = document.getElementById("leagueSelect");
const clubsBox = document.getElementById("clubs");

// قاعدة البيانات

const database = {

    egypt: {
        first: "arcive egypt.json",
        second: "arcive egypt2.json"
    },

    algeria: {
        first: "arcive algeria.json",
        second: "arcive algeria2.json"
    },

    morocco: {
        first: "arcive morooco.json",
        second: "arcive morooco2.json"
    },

    tunisia: {
        first: "arcive tunsia.json",
        second: "arcive tunsia2.json"
    }

};


// اختيار الدولة

countrySelect.addEventListener("change", () => {

    leagueSelect.innerHTML = `
        <option value="">اختر الدرجة</option>
        <option value="first">الدوري الممتاز</option>
        <option value="second">الدرجة الثانية</option>
    `;

    clubsBox.innerHTML = "";

});


// اختيار الدوري

leagueSelect.addEventListener("change", () => {

    const country = countrySelect.value;
    const division = leagueSelect.value;

    if (!country || !division) return;

    const file = database[country] && database[country][division];

    if (!file) {
        clubsBox.innerHTML = "<h2>لا توجد بيانات للدولة أو الدرجة المختارة</h2>";
        return;
    }

    const dataRequest = window.location.protocol === "file:"
        ? Promise.resolve(
            window.clubData
                && window.clubData.archive[country]
                && window.clubData.archive[country][division]
        )
        : fetch(file).then(response => {
            if (!response.ok) {
                throw new Error("لم يتم العثور على الملف : " + file);
            }
            return response.json();
        });

    dataRequest.then(data => {

        clubsBox.innerHTML = "";

        if (!data) {
            throw new Error("تعذر العثور على البيانات المحلية؛ تأكد من وجود data.js بجانب الصفحة.");
        }

        let clubs = [];

        if (data.leagues) {

            data.leagues.forEach(league => {

                if (league.clubs) {

                    clubs.push(...league.clubs);

                }

            });

        }

        else if (data.clubs) {

            clubs = data.clubs;

        }

        if (clubs.length === 0) {

            clubsBox.innerHTML = `
                <h2>لا توجد بيانات داخل الملف</h2>
            `;

            return;

        }

        clubs.forEach(club => {

            clubsBox.innerHTML += `

                <div class="club-card">

                    <h2>${club.name}</h2>

                    <p>

                        ${(club.world_ranking || club.best_world_ranking) ? `🌍 <strong>التصنيف العالمي:</strong><br>${club.world_ranking || club.best_world_ranking}<br><br>` : ""}

                        ${club.biggest_win ? `🏆 <strong>أكبر فوز:</strong><br>${club.biggest_win}<br><br>` : ""}

                        ${club.biggest_loss ? `❌ <strong>أكبر خسارة:</strong><br>${club.biggest_loss}` : ""}

                    </p>

                </div>

            `;

        });

    })

    .catch(error => {

        clubsBox.innerHTML = `
            <h2>❌ خطأ في تحميل البيانات</h2>
            <p>${error.message}</p>
        `;

        console.error(error);

    });

});