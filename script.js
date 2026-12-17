
const activities = [
    {
        title: "Activity 1",
        image: "images/pic1.jpg",
        description: "View my first school activity.",
        category: "School Activity",
        link: "../Activity1/index.html"
    },
    {
        title: "Activity 2",
        image: "images/pic2.jpg",
        description: "View my second school activity.",
        category: "School Activity",
        link: "../Activity2/index.html"
    },
    {
        title: "Activity 3",
        image: "images/pic3.jpg",
        description: "View my third school activity.",
        category: "School Activity",
        link: "../Activity3/index.html"
    },
    {
        title: "Activity 4",
        image: "images/pic4.jpg",
        description: "View my fourth school activity.",
        category: "School Activity",
        link: "../Activity4/index.html"
    },
    {
        title: "Activity 5",
        image: "images/pic5.jpg",
        description: "View my fifth school activity.",
        category: "School Activity",
        link: "../Activity5/index.html"
    },
    {
        title: "Activity 6",
        image: "images/pic6.jpg",
        description: "View my sixth school activity.",
        category: "School Activity",
        link: "../Activity6/index.html"
    },
    {
        title: "Activity 7",
        image: "images/pic7.jpg",
        description: "View my seventh school activity.",
        category: "School Activity",
        link: "../Activity7/index.html"
    },
    {
        title: "Activity 8",
        image: "images/pic8.jpg",
        description: "View my eighth school activity.",
        category: "School Activity",
        link: "../Activity8/index.html"
    },
    {
        title: "Activity 9",
        image: "images/pic9.jpg",
        description: "View my ninth school activity.",
        category: "School Activity",
        link: "../Activity9/index.html"
    },
    {
        title: "Activity 10",
        image: "images/pic10.jpg",
        description: "View my tenth school activity.",
        category: "School Activity",
        link: "../Activity10/index.html"
    },
    {
        title: "Activity 11",
        image: "images/pic11.jpg",
        description: "View my eleventh school activity.",
        category: "Web Development",
        link: "../Activity11/index.html"
    },
    {
        title: "Activity 12",
        image: "images/pic12.jpg",
        description: "View my twelfth school activity.",
        category: "School Activity",
        link: "../Activity12/index.html"
    },
    {
        title: "Activity 13",
        image: "images/pic13.jpg",
        description: "View my thirteenth school activity.",
        category: "School Activity",
        link: "../Activity13/index.html"
    },
     {
        title: "ActivityProject",
        image: "images/pic14.jpg",
        description: "View my project activity.",
        category: "Web Development",
        link: "../ActivityProject/index.html"
    },

];


const activityContainer = document.getElementById(
    "activities-container"
);


activities.forEach((activity) => {

    const card = document.createElement("div");
    card.classList.add("activity-card");


    const image = document.createElement("img");
    image.className = "activity-image";
    image.src = activity.image;
    image.alt = activity.title;
    image.onerror = function () {
        this.alt = "Image not found: " + activity.title;
    };


    const title = document.createElement("h2");
    title.textContent = activity.title;


    const description = document.createElement("p");
    description.textContent = activity.description;


    const category = document.createElement("span");
    category.textContent = activity.category;


    const button = document.createElement("a");
    button.className = "view-btn";
    button.href = activity.link;
    button.textContent = "View Activity";

    card.append(image, title, description, category, button);

    activityContainer.appendChild(card);

});


const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});

console.log("All 12 activity cards with pictures have been created!");
