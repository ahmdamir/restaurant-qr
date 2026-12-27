
/* =================================
   1. Restaurant Data
================================= */

const restaurant = {

    // Basic Information
    name: "طاسة جملي",

    description: "اول مطعم كبدة جملي وطواجن شرقي في بني سويف ❤️",

    coverImage: "assets/images/cover.jpg",

    logo: "assets/images/profile.jpg",


    // Brand Identity
    theme: {
        primary: "#332116",
        secondary: "#d9a900",
        background: "#f8f5ed"
    },


    // Social Media
    social: [
        {
            name: "Facebook",
            icon: "fa-brands fa-facebook-f",
            url: "https://www.facebook.com/profile.php?id=61584280112823"
        },

        {
            name: "Instagram",
            icon: "fa-brands fa-instagram",
            url: "https://instagram.com/"
        },

        {
            name: "TikTok",
            icon: "fa-brands fa-tiktok",
            url: "https://tiktok.com/"
        }
    ],


    // Contact Information
    
    contacts: {

        phone: {
            name: "رقم التواصل",
            value: "01012345678",
            icon: "fa-solid fa-phone",
            url: "tel:01012345678"
        },

        whatsapp: {
            name: "ابعتلنا على واتساب",
            value: "01015964743",
            icon: "fa-brands fa-whatsapp",
            url: "https://wa.me/201015964743"
        },

        address: {
            name: "عنوان المطعم",
            value: "عبد السلام عارف امام الشرطة العسكرية بجوار العالمية للسيارات بني سويف",
            icon: "fa-solid fa-location-dot"
        },

        maps: {
            name: "Google Maps",
            value: "افتح موقع المطعم و قيمنا",
            icon: "fa-solid fa-map-location-dot",
            url: "https://www.bing.com/maps/search?v=2&pc=FACEBK&mid=8100&mkt=en-US&fbclid=IwY2xjawWcbpNleHRuA2FlbQIxMABwZG9mAWJyaWQRMTJmMGNtMW9mZVVKVGhtam9zcnRjBmFwcF9pZBAyMjIwMzkxNzg4MjAwODkyAAEfllMsL9v6WSoNOlWtvyi3NrY6_uI7h9z6YVR89fwKNvrow-6slQqqdTSHR5M_aem_aSAbSBwF5eZ1KF-nNTy3Nw&FORM=FBKPL1&q=%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85+%D8%B9%D8%A7%D8%B1%D9%81+%D8%A7%D9%85%D8%A7%D9%85+%D8%A7%D9%84%D8%B4%D8%B1%D8%B7%D9%87++%D8%A7%D9%84%D8%B9%D8%B3%D9%83%D8%B1%D9%8A%D8%A9+%D8%A8%D8%AC%D9%88%D8%A7%D8%B1+%D8%A7%D9%84%D8%B9%D8%A7%D9%84%D9%85%D9%8A%D9%87+%D9%84%D9%84%D8%B3%D9%8A%D8%A7%D8%B1%D8%A7%D8%AA+%2C+Beni+Suef%2C+Egypt&cp=29.075301%7E31.098250&lvl=14.8&style=r"
        }

    },



    // Payment Information
    
    payments: [

        {
            name: "Vodafone Cash",
            value: "010XXXXXXXX",
            image: "assets/payments/vodafone-cash.png"
        },

        {
            name: "InstaPay",
            value: "restaurant@instapay",
            image: "assets/payments/instapay.png"
        }

    ]


};


/* =================================
   2. Apply Restaurant Information
================================= */

function loadRestaurantInfo() {

    document.title = restaurant.name;

    document.getElementById("restaurant-name").textContent =
        restaurant.name;

    document.getElementById("restaurant-description").textContent =
        restaurant.description;

    document.getElementById("restaurant-cover").src =
        restaurant.coverImage;

    document.getElementById("restaurant-logo").src =
        restaurant.logo;


    // Apply Theme
    const root = document.documentElement;

    root.style.setProperty(
        "--primary-color",
        restaurant.theme.primary
    );

    root.style.setProperty(
        "--secondary-color",
        restaurant.theme.secondary
    );

    root.style.setProperty(
        "--background-color",
        restaurant.theme.background
    );

}


/* =================================
   3. Create Card Element
================================= */

function createCard(item, options = {}) {

    const {
        isLink = false,
        isPayment = false
    } = options;

    const element = document.createElement(
        isLink ? "a" : "div"
    );

    element.className = "link-card";

    if (isPayment) {
        element.classList.add("payment-card");
        element.setAttribute("role", "button");
        element.tabIndex = 0;
    }

    // Icon
    const iconContainer = document.createElement("div");

    iconContainer.className = "link-icon";

    const icon = document.createElement("i");

    icon.className = item.icon;
    icon.setAttribute("aria-hidden", "true");

    iconContainer.appendChild(icon);


    // Information
    const info = document.createElement("div");

    info.className = "link-info";

    const title = document.createElement("strong");

    title.textContent = item.name;

    const description = document.createElement("span");

    description.textContent =
        item.value || item.description || item.name;

    info.append(title, description);


    // Action Icon
    const action = document.createElement("div");

    action.className = "card-action";

    const actionIcon = document.createElement("i");

    actionIcon.className = isPayment
        ? "fa-regular fa-copy"
        : "fa-solid fa-arrow-up-right-from-square";

    action.appendChild(actionIcon);


    element.append(
        iconContainer,
        info,
        action
    );


    // Link Behavior
    if (isLink) {

        element.href = item.url;

        element.target = "_blank";

        element.rel = "noopener noreferrer";

        element.setAttribute(
            "aria-label",
            `${item.name}: ${item.value || item.name}`
        );

    }


    // Payment Copy Behavior
    if (isPayment) {

        const copyValue = async () => {

            try {

                await navigator.clipboard.writeText(item.value);

                alert(`${item.name} copied successfully!`);

            } catch (error) {

                alert(
                    `Could not copy. Please copy manually: ${item.value}`
                );

            }

        };

        element.addEventListener("click", copyValue);

        element.addEventListener("keydown", event => {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();

                copyValue();

            }

        });

    }

    return element;

}


/* =================================
   4. Render Social Media
================================= */

function renderSocialLinks() {

    const container =
        document.getElementById("social-links");

    container.replaceChildren();

    restaurant.social.forEach(item => {

        if (!item.url) return;

        const link = document.createElement("a");

        link.className = "social-link";

        link.href = item.url;

        link.target = "_blank";

        link.rel = "noopener noreferrer";

        link.setAttribute("aria-label", item.name);

        const icon = document.createElement("i");

        icon.className = item.icon;

        icon.setAttribute("aria-hidden", "true");

        link.appendChild(icon);

        container.appendChild(link);

    });

}


/* =================================
   5. Render Contact Information
================================= */


function renderContacts() {

    const container =
        document.getElementById("contact-links");

    container.replaceChildren();

    const contactItems = [
        restaurant.contacts.phone,
        restaurant.contacts.whatsapp,
        restaurant.contacts.address,
        restaurant.contacts.maps
    ];

    contactItems.forEach(item => {

        if (!item || !item.value) return;

        const isLink = Boolean(item.url);

        const card = document.createElement(
            isLink ? "a" : "div"
        );

        card.className = "contact-card";

        if (isLink) {
            card.href = item.url;
        }

        if (item.url && item.url.startsWith("http")) {
            card.target = "_blank";
            card.rel = "noopener noreferrer";
        }

        // Icon
        const iconContainer = document.createElement("div");
        iconContainer.className = "link-icon";

        const icon = document.createElement("i");
        icon.className = item.icon;

        iconContainer.appendChild(icon);

        // Information
        const info = document.createElement("div");
        info.className = "link-info";

        const title = document.createElement("strong");
        title.textContent = item.name;

        const value = document.createElement("span");
        value.textContent = item.value;

        info.append(title, value);

        // Action Icon
        const action = document.createElement("div");
        action.className = "card-action";

        const actionIcon = document.createElement("i");

        actionIcon.className = isLink
            ? "fa-solid fa-arrow-up-right-from-square"
            : "fa-solid fa-info-circle";

        action.appendChild(actionIcon);

        card.append(
            iconContainer,
            info,
            action
        );

        container.appendChild(card);

    });

}



/* =================================
   6. Render Payment Methods
================================= */


function renderPayments() {

    const container =
        document.getElementById("payment-methods");

    container.replaceChildren();

    restaurant.payments.forEach(item => {

        if (!item.value || item.value.startsWith("PUT_")) {
            return;
        }

        // Create Card
        const card = document.createElement("div");

        card.className = "link-card payment-card";

        card.setAttribute("role", "button");
        card.tabIndex = 0;

        // Payment Image
        const iconContainer = document.createElement("div");

        iconContainer.className = "payment-brand-icon";

        const image = document.createElement("img");

        image.src = item.image;
        image.alt = item.name;

        iconContainer.appendChild(image);

        // Payment Information
        const info = document.createElement("div");

        info.className = "link-info";

        const title = document.createElement("strong");

        title.textContent = item.name;

        const value = document.createElement("span");

        value.textContent = item.value;

        info.append(title, value);

        // Copy Icon
        const action = document.createElement("div");

        action.className = "card-action";

        const copyIcon = document.createElement("i");

        copyIcon.className = "fa-regular fa-copy";

        action.appendChild(copyIcon);

        card.append(
            iconContainer,
            info,
            action
        );

        // Copy Function
        const copyValue = async () => {

            try {

                await navigator.clipboard.writeText(item.value);

                alert(`${item.name} copied successfully!`);

            } catch (error) {

                alert("Unable to copy. Please copy manually.");

            }

        };

        card.addEventListener("click", copyValue);

        card.addEventListener("keydown", event => {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();

                copyValue();

            }

        });

        container.appendChild(card);

    });

}



/* =================================
   7. Initialize Application
================================= */

function init() {

    loadRestaurantInfo();

    renderSocialLinks();

    renderContacts();

    renderPayments();

}


// Start Application
init();
