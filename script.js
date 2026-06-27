function calculateAge() {

    const dob = document.getElementById("dob").value;
    const result = document.getElementById("result");

    if (dob === "") {
        result.innerHTML = "Please select your date of birth.";
        return;
    }

    const birthDate = new Date(dob);
    const today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {

        months--;

        const previousMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        ).getDate();

        days += previousMonth;
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    result.innerHTML =
        `You are <br><br>
        <span style="color:#4169E1;font-size:28px;">
        ${years}
        </span> Years,
        <span style="color:#7B68EE;font-size:28px;">
        ${months}
        </span> Months &
        <span style="color:#FF6347;font-size:28px;">
        ${days}
        </span> Days old.`;
}