document.addEventListener("DOMContentLoaded", function () {

    const value1 = document.getElementById("value1");
    const value2 = document.getElementById("value2");
    const button = document.getElementById("checkBtn");
    const result = document.querySelector("#result");

    button.addEventListener("click", function () {

        let input1 = value1.value;
        let input2 = value2.value;

        result.classList.remove("success", "error");

        if (input1 == input2) {
            result.textContent = "Loose Equality (==): TRUE";

            if (input1 === input2) {
                result.textContent += " | Strict Equality (===): TRUE";
            } else {
                result.textContent += " | Strict Equality (===): FALSE";
            }

            result.classList.add("success");

        } else {
            result.textContent = "Loose Equality (==): FALSE | Strict Equality (===): FALSE";
            result.classList.add("error");
        }

    });

});