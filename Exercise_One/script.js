const input_1 = document.getElementById("input_1");
const input_2 = document.getElementById("input_2");
const btn = document.getElementById("btn");
const result = document.getElementById("result");

btn.addEventListener("click", function () {
    let value_1 = input_1.value;
    let value_2 = input_2.value;

    let result_2 = value_1 === value_2;

    // noinspection JSValidateTypes
    result.textContent = result_2;

    console.log("input_1 = " + value_1 + " type=" + typeof value_1);
    console.log("input_2 = " + value_2 + " type=" + typeof value_2);
    console.log("Result2 = " + result_2 + " type=" + typeof result_2);
});