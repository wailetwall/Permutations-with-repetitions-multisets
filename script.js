
function showAnswer() {

    const answer = document.getElementById("answer");

    answer.innerHTML = `
        <p>
        Формула:
        </p>

        <p>
        10! / (3! × 2! × 2!)
        </p>

        <p>
        Ответ: 151200
        </p>
    `;
}

function check(text) {

    const result = document.getElementById("result");

    if(text === "Повторения") {
        result.innerHTML = "Правильно! ✔️";
        result.style.color = "green";
    } else {
        result.innerHTML = "Неправильно ❌";
        result.style.color = "red";
    }
}