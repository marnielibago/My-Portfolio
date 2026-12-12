
// MY ACTIVITIES
const activities = [
    {
        title: "Activity 1",
        image: "../images/pic1.jpg",
        link: "../../Activity1/index.html"
    },
    {
        title: "Activity 2",
        image: "../images/pic2.jpg",
        link: "../../Activity2/index.html"
    },
    {
        title: "Activity 3",
        image: "../images/pic3.jpg",
        link: "../../Activity3/index.html"
    },
    {
        title: "Activity 4",
        image: "../images/pic4.jpg",
        link: "../../Activity4/index.html"
    },
    {
        title: "Activity 5",
        image: "../images/pic5.jpg",
        link: "../../Activity5/index.html"
    },
    {
        title: "Activity 6",
        image: "../images/pic6.jpg",
        link: "../../Activity6/index.html"
    },
    {
        title: "Activity 7",
        image: "../images/pic7.jpg",
        link: "../../Activity7/index.html"
    },
    {
        title: "Activity 8",
        image: "../images/pic8.jpg",
        link: "../../Activity8/index.html"
    },
    {
        title: "Activity 9",
        image: "../images/pic9.jpg",
        link: "../../Activity9/index.html"
    },
    {
        title: "Activity 10",
        image: "../images/pic10.jpg",
        link: "../../Activity10/index.html"
    },
    {
        title: "Activity 11",
        image: "../images/pic11.jpg",
        link: "../../Activity11/index.html"
    },
    {
        title: "Activity 12",
        image: "../images/pic12.jpg",
        link: "../../Activity12/index.html"
    },
      {
        title: "Activity 13",
        image: "../images/pic13.jpg",
        link: "../../Activity13/index.html"
    },
    {
        title: "ActivityProject",
        image: "../images/pic14.jpg",
        link: "../../ActivityProject/index.html"
    }
];

// DISPLAY ACTIVITY CARDS
const activitiesContainer = document.getElementById("activities-container");

if (activitiesContainer) {

    activitiesContainer.innerHTML = "";

    activities.forEach((activity) => {

        const card = document.createElement("div");
        card.classList.add("activity-card");

        card.innerHTML = `
            <img
                src="${activity.image}"
                alt="${activity.title}"
                onerror="this.onerror=null; this.alt='Image not found';"
            >

            <h2>${activity.title}</h2>

            <p>
                Explore my ${activity.title.toLowerCase()}
                and learning experience.
            </p>

            <a href="${activity.link}" class="activity-btn">
                View Activity
            </a>
        `;

        activitiesContainer.appendChild(card);

    });

} else {
    console.error("Activities container not found!");
}
