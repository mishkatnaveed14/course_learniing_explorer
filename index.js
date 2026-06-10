const products = [
  {
    id: 1,
    title: "JavaScript Mastery",
    instructor: "John Smith",
    category: "Frontend",
    duration: "8 Weeks",
    students: 1250,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
  },
  {
    id: 2,
    title: "React Development",
    instructor: "Sarah Wilson",
    category: "Frontend",
    duration: "10 Weeks",
    students: 980,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
  },
  {
    id: 3,
    title: "Node.js Backend",
    instructor: "David Miller",
    category: "Backend",
    duration: "12 Weeks",
    students: 850,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
  },
  {
    id: 4,
    title: "Python for AI",
    instructor: "Emma Johnson",
    category: "Artificial Intelligence",
    duration: "14 Weeks",
    students: 1500,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935",
  },
  {
    id: 5,
    title: "UI/UX Design Fundamentals",
    instructor: "Michael Brown",
    category: "Design",
    duration: "6 Weeks",
    students: 720,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5",
  },
  {
    id: 6,
    title: "Data Structures & Algorithms",
    instructor: "Robert Taylor",
    category: "Programming",
    duration: "16 Weeks",
    students: 1100,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
  },
];
let input = document.getElementById("input");

let cards = document.getElementById("cards");

function cards_generator(items) {
  cards.innerHTML = items
    .map((item) => {
      return `
<div class="col">
   <div class="card border-0 shadow-sm h-100 course-card">

 <img src="${item.image}"
             class="card-img-top"
             style="height:220px; object-fit:cover;">
        <div class="card-body">

            <span class="badge bg-primary mb-2">
                ${item.category}
            </span>

            <h5 class="card-title">
                ${item.title}
            </h5>

            <p class="text-muted">
                Instructor: ${item.instructor}
            </p>

            <p>
                ⏳ ${item.duration}
            </p>

            <p>
                👨‍🎓 ${item.students} Students
            </p>

            <p class="badge000000000000000000000000000000000000
            l text-dark">
                ⭐ ${item.rating}
            </p>

         <button class="btn btn-primary w-100 rounded-pill">
    View Course →
</button>

        </div>

    </div>
</div>
  
            `;
    })
    .join("");
}
cards_generator(products);
input.addEventListener("input", (e) => {
  let searchinput = input.value.toLowerCase();

  let filter_products = products.filter((item) => {
    return (
      item.title.toLowerCase().includes(searchinput) ||
      item.instructor.toLowerCase().includes(searchinput) ||
      item.category.toLowerCase().includes(searchinput)
    );
  });
  cards_generator(filter_products);
});
