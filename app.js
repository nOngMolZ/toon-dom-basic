function calculateBMI() {
    let weight = document.getElementById("weight").value
    let height = document.getElementById("height").value

    if (weight > 0 && height > 0){
        let bmi = weight / ((height / 100) * (height / 100));
        document.getElementById("result").innerHTML = "BMI มึงคือ = " + bmi.toFixed(2);
    } else {
        document.getElementById("result").innerHTML = "มึงใส่เลขหน่อยไอ้ควาย";
    }
}