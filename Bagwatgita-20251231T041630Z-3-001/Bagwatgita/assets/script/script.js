let chaptersData = [];

fetch("https://vedicscriptures.github.io/chapters")
    .then(res => res.json())
    .then(result => {
        chaptersData = result;
        rederChapter(chaptersData);
    })
    .catch(error => console.error("Error fetch data:", error));

function rederChapter(chapters) {
    const container = document.getElementById("chapters");
    container.innerHTML = "";

    chapters.forEach(chapter => {

        let summaryText = "Summary not available";
        if (chapter.summary && chapter.summary.hi) {
            summaryText = chapter.summary.hi.substring(0, 200) + "...";
        }

        container.innerHTML += `
            <div class="col-md-6 mb-4">
                <div class="card h-100">
                    <div class="card-body">
                        <h6 class="card-subtitle mb-2">
                            Chapter ${chapter.chapter_number}
                        </h6>

                        <h5 class="card-title mt-4">
                            ${chapter.name}
                        </h5>

                        <p class="card-text mt-4">
                            ${summaryText}
                        </p>

                        <p class="card-text mt-4">
                            <i class="bi bi-list-ul me-2"></i>
                            ${chapter.verses_count} Verses
                        </p>

                    </div>
                </div>
            </div>
        `;
    });
}
function showChapters(data) {
    let cards = "";

    data.forEach(chapter => {
        cards += `
        <div class="col-md-6 col-lg-4 mb-4">
            <div class="card chapter-card"
                 style="cursor:pointer"
                 onclick="openChapter(${chap.id}, ${chap.chapter_number})">

                <!-- TOP CHAPTER BAR -->
                <div class="chapter-top">
                    Chapter ${chap.chapter_number}
                </div>

                <div class="card-body">
                    <h5 class="card-title">
                        ${chap.name || "Chapter Name"}
                    </h5>

                    <p class="card-text mt-3">
                        ${chap.summary?.hi
                ? chap.summary.hi.slice(0, 150) + "..."
                : "Summary not available"}
                    </p>

                    <p class="mt-3 text-muted">
                        <i class="bi bi-list-ul"></i>
                        ${chap.verses_count} Verses
                    </p>
                </div>
            </div>
        </div>
        `;
    });

    document.getElementById("chapters").innerHTML = cards;
}

