const countrySelect = document.getElementById("countrySelect");
const leagueSelect = document.getElementById("leagueSelect");
const clubsBox = document.getElementById("clubs");

const database = {
    egypt: {
        first: "egypt.json",
        second: "egypt2.json"
    },

    algeria: {
        first: "algeria.json",
        second: "algeria2.json"
    },

    morooco: {
        first: "morooco.json",
        second: "morooco2.json"
    },

    tunsia: {
        first: "tunsia.json",
        second: "tunsia2.json"
    }
};


// عند تغيير الدولة
countrySelect.addEventListener("change", () => {

    leagueSelect.innerHTML = `
        <option value="">اختر الدرجة</option>
        <option value="first">الدوري الممتاز</option>
        <option value="second">الدوري الدرجة الثانية</option>
    `;

    leagueSelect.value = "";
    clubsBox.innerHTML = "";

});


// عند تغيير الدرجة
leagueSelect.addEventListener("change", () => {

    const country = countrySelect.value;
    const division = leagueSelect.value;

    if (!country || !division) {
        return;
    }

    const file = database[country][division];

    const dataRequest = window.location.protocol === "file:"
        ? Promise.resolve(
            window.clubData
                && window.clubData.clubs[country]
                && window.clubData.clubs[country][division]
        )
        : fetch(file).then(response => {
            if (!response.ok) {
                throw new Error("تعذر العثور على الملف: " + file);
            }
            return response.json();
        });

    dataRequest
        .then(data => {

            clubsBox.innerHTML = "";

            if (!data) {
                throw new Error("تعذر العثور على البيانات المحلية؛ تأكد من وجود data.js بجانب الصفحة.");
            }

            if (!data.clubs || data.clubs.length === 0) {

                clubsBox.innerHTML = `
                    <h2>لا توجد أندية داخل هذا الملف</h2>
                `;

                return;
            }

            data.clubs.forEach(club => {

                const achievements = club.achievements
                    ? club.achievements.join("<br>")
                    : "لا يوجد إنجازات";

                clubsBox.innerHTML += `
                    <div class="club-card">
                        <h2>${club.name}</h2>

                        ${club.status ? `<h4>${club.status}</h4>` : ""}

                        ${club.group ? `<h4>المجموعة: ${club.group}</h4>` : ""}

                        <p>${achievements}</p>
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