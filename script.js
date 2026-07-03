window.dataLayer = window.dataLayer || [];
const step1Btn = document.getElementById("step1Btn");

step1Btn.addEventListener("click", function () {

    const clinic = document.getElementById("clinic").value;
    const specialty = document.getElementById("specialty").value;

    dataLayer.push({
        event: "booking_step_complete",
        step_number: 1,
        step_name: "location_specialty_selected",
        clinic_location: clinic,
        specialty: specialty
    });

    console.log(dataLayer);

    document.getElementById("step1").style.display = "none";
    document.getElementById("step2").style.display = "block";

});
const step2Btn = document.getElementById("step2Btn");

step2Btn.addEventListener("click", function () {

    const clinic = document.getElementById("clinic").value;
    const date = document.getElementById("date").value;

    dataLayer.push({
        event: "booking_step_complete",
        step_number: 2,
        step_name: "patient_details_entered",
        clinic_location: clinic,
        preferred_date: date,
        phone_entered: true
    });

    console.log(dataLayer);

    document.getElementById("step2").style.display = "none";
    document.getElementById("step3").style.display = "block";

});
const confirmBtn = document.getElementById("confirmBtn");

confirmBtn.addEventListener("click", function () {

    const clinic = document.getElementById("clinic").value;
    const specialty = document.getElementById("specialty").value;

    dataLayer.push({
        event: "booking_completed",
        booking_id: "BK" + Date.now(),
        clinic_location: clinic,
        specialty: specialty
    });

    console.log(dataLayer);

    alert("Appointment Booked Successfully");

});
const callBtn = document.getElementById("callBtn");

callBtn.addEventListener("click", function () {

    dataLayer.push({

        event: "call_now_click",

        phone_number: "+919999999999",

        page_location: window.location.pathname,

        clinic_location: "Homepage"

    });

    console.log(dataLayer);

});
const whatsappBtn = document.getElementById("whatsappBtn");

whatsappBtn.addEventListener("click", function () {

    dataLayer.push({

        event: "whatsapp_click",

        page_location: window.location.pathname,

        clinic_location: "Homepage",

        destination: "WhatsApp"

    });

    console.log(dataLayer);

});
const downloadBtn = document.getElementById("downloadBtn");

downloadBtn.addEventListener("click", function () {

    dataLayer.push({

        event: "patient_guide_download",

        guide_name: "Orthopaedic Patient Guide",

        user_name: document.getElementById("guideName").value,

        phone_number: document.getElementById("guidePhone").value

    });

    console.log(dataLayer);

    alert("Guide Download Started");

});
let scroll50Tracked = false;
let scroll90Tracked = false;

window.addEventListener("scroll", function () {

    const scrollTop = window.scrollY;
    const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / documentHeight) * 100;

    if (scrollPercent >= 50 && !scroll50Tracked) {

        scroll50Tracked = true;

        dataLayer.push({
            event: "blog_scroll",
            article_title: "Orthopaedic Health Tips",
            scroll_depth: 50,
            article_category: "Health"
        });

        console.log(dataLayer);
    }

    if (scrollPercent >= 90 && !scroll90Tracked) {

        scroll90Tracked = true;

        dataLayer.push({
            event: "blog_scroll",
            article_title: "Orthopaedic Health Tips",
            scroll_depth: 90,
            article_category: "Health"
        });

        console.log(dataLayer);
    }

});
dataLayer.push({
    event: "clinic_page_view",
    clinic_location: "Bengaluru",
    city: "Bengaluru",
    specialty: "Orthopaedics"
});








