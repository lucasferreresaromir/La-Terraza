// CARTA DEL RESTAURANTE

const menu = {
    entrantes: [
        {
            name: "Burrata italiana",
            description: "Tomate de temporada, albahaca y aceite de oliva.",
            price: "14 €"
        },
        {
            name: "Croquetas caseras",
            description: "Selección de croquetas elaboradas en casa.",
            price: "12 €"
        },
        {
            name: "Pulpo a la brasa",
            description: "Patata cremosa y pimentón.",
            price: "19 €"
        },
        {
            name: "Pan con tomate",
            description: "Pan artesanal, tomate y aceite de oliva.",
            price: "6 €"
        }
    ],

    principales: [
        {
            name: "Paella mediterránea",
            description: "Arroz, marisco y productos frescos.",
            price: "22 €"
        },
        {
            name: "Risotto de setas",
            description: "Arroz cremoso, setas y parmesano.",
            price: "18 €"
        },
        {
            name: "Salmón a la plancha",
            description: "Verduras de temporada y salsa cítrica.",
            price: "21 €"
        },
        {
            name: "Solomillo de ternera",
            description: "Patatas asadas y salsa de la casa.",
            price: "25 €"
        }
    ],

    postres: [
        {
            name: "Tarta de queso",
            description: "Tarta cremosa elaborada en casa.",
            price: "8 €"
        },
        {
            name: "Crema catalana",
            description: "Receta tradicional con azúcar caramelizado.",
            price: "7 €"
        },
        {
            name: "Brownie de chocolate",
            description: "Chocolate intenso y helado de vainilla.",
            price: "8 €"
        },
        {
            name: "Fruta de temporada",
            description: "Selección de fruta fresca.",
            price: "6 €"
        }
    ]
};


// MOSTRAR LOS PLATOS

const menuItems = document.getElementById("menuItems");

function showMenu(category) {

    menuItems.innerHTML = "";

    menu[category].forEach(item => {

        const element = document.createElement("article");

        element.className = "menu-item";

        const info = document.createElement("div");
        const title = document.createElement("h3");
        const description = document.createElement("p");
        const price = document.createElement("strong");

        title.textContent = item.name;
        description.textContent = item.description;
        price.textContent = item.price;

        info.appendChild(title);
        info.appendChild(description);

        element.appendChild(info);
        element.appendChild(price);

        menuItems.appendChild(element);

    });

}


// CAMBIAR CATEGORÍAS

const tabs = document.querySelectorAll(".tab");

tabs.forEach(tab => {

    tab.addEventListener("click", () => {

        tabs.forEach(button => button.classList.remove("active"));

        tab.classList.add("active");

        showMenu(tab.dataset.category);

    });

});

showMenu("entrantes");


// MENÚ MÓVIL

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";

});

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// FECHA MÍNIMA DE RESERVA

const dateInput = document.getElementById("date");

const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localToday;


// SOLICITUD DE RESERVA POR WHATSAPP (DEMO RESTAURANTE - NÚMERO FICTICIO)

const reservationForm = document.getElementById("reservationForm");

reservationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const people = document.getElementById("people").value;

    if (!name || !date || !time || !people) {
        alert("Completa todos los campos.");
        return;
    }

    const demoPhone = "34600000000";

    const message =
        "Hola, quiero solicitar una reserva en La Terraza.\n\n" +
        "Nombre: " + name + "\n" +
        "Fecha: " + date + "\n" +
        "Hora: " + time + "\n" +
        "Personas: " + people;

    const url =
        "https://wa.me/" + demoPhone +
        "?text=" + encodeURIComponent(message);

    window.open(url, "_blank", "noopener,noreferrer");

});


// CONTACTO COMERCIAL POR WHATSAPP (TU NÚMERO REAL)

const hireWebBtn = document.getElementById("hireWebBtn");

if (hireWebBtn) {
    hireWebBtn.addEventListener("click", function() {

        // SUSTITUYE 34TUNUMERO POR TU TELÉFONO REAL (EJEMPLO: "34612345678")
        const myPhone = "34653979276";

        const message =
            "Hola Lucas, he visto tu web de demostración (La Terraza) y me gustaría pedir información para hacer una página web para mi negocio.";

        const url =
            "https://wa.me/" + myPhone +
            "?text=" + encodeURIComponent(message);

        window.open(url, "_blank", "noopener,noreferrer");

    });
}