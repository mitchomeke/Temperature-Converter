const finalSay = document.getElementById("final-answer");
function selectFromUnit () {
    const dropDownFrom = document.getElementById("drop-down-From");
    dropDownFrom.classList.toggle("show");

    const selectFrom = document.getElementById('from-unit');
    selectFrom.addEventListener('blur', () => {
        dropDownFrom.classList.remove("show");
    })};
function selectToUnit () {
    const dropDownTo = document.getElementById("drop-down-To");
    dropDownTo.classList.toggle("show");

    const selectTo = document.getElementById("to-unit");
    selectTo.addEventListener('blur', () => {
        dropDownTo.classList.remove("show");
    })};
const fromPick = document.querySelectorAll(".drop-down-from span");
const toPick = document.querySelectorAll(".drop-down-to span");

fromPick.forEach(pick => {
    pick.addEventListener('click', () => {
        const selectButton = document.getElementById("from-unit");
        selectButton.innerText = pick.innerText;
    })});
toPick.forEach(pick => {
    pick.addEventListener('click', () => {
        const toButton = document.getElementById("to-unit");
        toButton.innerText = pick.innerText;
    })});

const insertTemp = document.getElementById("put-temp");
insertTemp.addEventListener('click', () => {
    const inputTemp = document.createElement("input");
    inputTemp.type = "text";
    inputTemp.value = insertTemp.innerText;
    inputTemp.className = insertTemp.className;
    inputTemp.style.width = insertTemp.offsetWidth+"px";
    inputTemp.style.height = insertTemp.offsetHeight+"px";

    insertTemp.replaceWith(inputTemp);
    inputTemp.focus();

    inputTemp.addEventListener('blur', ()=> {
        insertTemp.innerText = inputTemp.value;
        inputTemp.replaceWith(insertTemp);
    });
});

function convertTemp () {
    const selectTo = document.getElementById("to-unit");
    const selectFrom = document.getElementById("from-unit");

    if (selectTo.innerText !== "From Unit" && !selectFrom.innerText !== "To Unit"){
        const answer = document.createElement("span");
        const temp = document.getElementById("put-temp").innerText;
        finalSay.innerHTML = "";
        if (selectTo.innerText === selectFrom.innerText){
            answer.innerText = `${temp} ${selectFrom.innerText} is ${temp} ${selectTo.innerText}`
        }
        if (selectFrom.innerText === "Celcius" && selectTo.innerText === "Fahrenheit"){
            const finalAnswer = (parseInt(temp) * 9/5) + 32;
            answer.innerText = `${temp} ${selectFrom.innerText} is ${finalAnswer} ${selectTo.innerText}`
        }
        if (selectFrom.innerText === "Fahrenheit" && selectTo.innerText === "Celcius"){
            const finalAnswer = (parseInt(temp) - 32) * (5/9);
            answer.innerText = `${temp} ${selectFrom.innerText} is ${finalAnswer} ${selectTo.innerText}`
        }
        if (selectFrom.innerText === "Celcius" && selectTo.innerText === "Kelvin"){
            const finalAnswer = (parseInt(temp)) + 273;
            answer.innerText = `${temp} ${selectFrom.innerText} is ${finalAnswer} ${selectTo.innerText}`
        }
        if (selectFrom.innerText === "Kelvin" && selectTo.innerText === "Celcius"){
            const finalAnswer = (parseInt(temp)) - 273;
            answer.innerText = `${temp} ${selectFrom.innerText} is ${finalAnswer} ${selectTo.innerText}`
        }
        if (selectFrom.innerText === "Fahrenheit" && selectTo.innerText === "Kelvin"){
            const finalAnswer = ((parseInt(temp)) - 32) * (5/9) + 273;
            answer.innerText = `${temp} ${selectFrom.innerText} is ${finalAnswer} ${selectTo.innerText}`
        }
        if (selectFrom.innerText === "Kelvin" && selectTo.innerText === "Fahrenheit"){
            const finalAnswer = ((parseInt(temp)) - 273) * (9/5) + 32;
            answer.innerText = `${temp} ${selectFrom.innerText} is ${finalAnswer} ${selectTo.innerText}`
        }
        finalSay.appendChild(answer);
    }
}





