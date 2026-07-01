const form = document.getElementById("bmiForm");



form.addEventListener("submit", function(event){

    event.preventDefault();


    const requiredFields = [
        "name",
        "age",
        "sex",
        "weight",
        "height"
    ];


    // LOOP: checks all required fields
    for(let field of requiredFields){

        if(document.getElementById(field).value === ""){

            alert("Please complete all required fields.");
            return;

        }

    }



    const name =
    document.getElementById("name").value.trim();


    const age =
    Number(document.getElementById("age").value);


    const sex =
    document.getElementById("sex").value;


    const weight =
    Number(document.getElementById("weight").value);


    const heightCm =
    Number(document.getElementById("height").value);



    // IF-ELSE: validation
    if(
        age <= 0 ||
        weight <= 0 ||
        heightCm <= 0
    ){

        alert("Please enter valid values.");
        return;

    }



    const heightM = heightCm / 100;


    const bmi =
    Number(
        (weight /
        (heightM * heightM))
        .toFixed(1)
    );


    let category;
    let message;



    // SWITCH CASE: BMI classification

    switch(true){


        case bmi < 18.5:

            category="Underweight";
            message=
            "Consider improving your nutrition with a balanced diet.";

            break;



        case bmi < 25:

            category="Normal";
            message=
            "Your BMI is within the normal range. Continue healthy habits.";

            break;



        case bmi < 30:

            category="Overweight";
            message=
            "Consider regular exercise and mindful eating.";

            break;



        default:

            category="Obese";
            message=
            "Consider consulting a healthcare professional.";

    }



    showResult(
        name,
        bmi,
        category,
        message
    );



    recordSubmission({

        name,
        age,
        sex,
        weight,
        heightCm,
        bmi,
        category

    });



});




function showResult(
    name,
    bmi,
    category,
    message
){


    const result =
    document.getElementById("resultCard");


    result.classList.remove("hidden");


    result.innerHTML = `

    <h2>${category}</h2>

    <p>
    Name: ${name}
    </p>

    <p>
    BMI: ${bmi}
    </p>

    <p>
    ${message}
    </p>

    `;


}




function recordSubmission(record){


fetch(
"https://script.google.com/macros/s/AKfycbzgB835BlsZ_MVWiXBZQFgX5e2eOyDOdOv_RndPavV4ZJP7qdk0KHRuPFHYTaJQtgdw0A/exec",
{

method:"POST",

body:JSON.stringify(record)

}

)
.catch(error =>
console.log(
"Submission failed",
error
));

}