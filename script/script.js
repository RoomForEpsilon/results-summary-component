
async function getData() {
    const url = "./data.json";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error(error.message);
        return null;
    }
}

async function populateList() {

    const data = await getData();


    if (data === null) {
        const errorMessage = document.querySelector(".error-message");
        errorMessage.textContent = "We couldn't load your summary.  Please reload the page to try again.";
    } else {

        data.forEach(element => {
            const li = document.createElement("li");
            li.classList.add("summary-item");
            li.classList.add(element.category.toLowerCase() + "-item");

            const summaryLabel = document.createElement("span");
            summaryLabel.classList.add("summary-label");

            const iconImg = document.createElement("img");
            iconImg.src = element.icon;
            iconImg.alt = "";

            const summaryItemLabel = document.createElement("span");
            summaryItemLabel.classList.add("summary-item-label");
            summaryItemLabel.classList.add("text-preset-5-medium");
            summaryItemLabel.textContent = element.category;

            const summaryItemScore = document.createElement("span");
            summaryItemScore.classList.add("summary-item-score");
            summaryItemScore.classList.add("text-preset-5-bold");
            summaryItemScore.classList.add("text-preset-responsive");
            summaryItemScore.textContent = " / 100";

            const summaryItemNumerator = document.createElement("span");
            summaryItemNumerator.classList.add("summary-item-score-numerator");
            summaryItemNumerator.textContent = element.score;

            summaryItemScore.prepend(summaryItemNumerator);

            summaryLabel.appendChild(iconImg);
            summaryLabel.appendChild(summaryItemLabel);

            li.appendChild(summaryLabel);
            li.appendChild(summaryItemScore);

            const summaryContent = document.querySelector(".summary-content");
            summaryContent.appendChild(li);
        });
    }
}

populateList();