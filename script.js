
const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const car = document.getElementById("car").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    if (!name || !phone || !car || !service) {
        formMessage.textContent = "Iltimos, barcha kerakli maydonlarni to‘ldiring.";
        formMessage.style.color = "red";
        return;
    }

    const order = {
        name,
        phone,
        car,
        service,
        message,
        date: new Date().toLocaleString("uz-UZ")
    };

    const orders = JSON.parse(localStorage.getItem("avtoOrders") || "[]");
    orders.push(order);
    localStorage.setItem("avtoOrders", JSON.stringify(orders));

    formMessage.textContent =
        "Buyurtmangiz ushbu brauzerda saqlandi! Rahmat, " + name + ".";
    formMessage.style.color = "green";

    bookingForm.reset();
});

document.querySelectorAll(".service-link").forEach(function(link) {
    link.addEventListener("click", function() {
        const selectedService = this.dataset.service;
        document.getElementById("service").value = selectedService;
    });
});
