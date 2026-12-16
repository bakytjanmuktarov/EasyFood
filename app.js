const mealsDiv = document.getElementById('meals');
const ingredientsDiv = document.getElementById('ingredients');
const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');
const container = document.getElementById('photos-container');
const modal = document.getElementById('modal');
const titleEl = document.getElementById('meal-title');
const ingredientsEl = document.getElementById('ingredients-list');
const instructionsEl = document.getElementById('meal-instructions');
const closeBtn = document.getElementById('close-btn');
const modalBody = document.getElementById('modal-body');
const imageEl = document.getElementById('meal-image');

function createCard(meal, cardClass, nameTag, nameClass) {
    let card = document.createElement('div');
    card.className = cardClass;
    let img = document.createElement('img');
    img.src = meal.strMealThumb;
    let name = document.createElement(nameTag);
    name.className = nameClass;
    name.textContent = meal.strMeal;
    card.appendChild(img);
    card.appendChild(name);
    card.onclick = function () {
        showMealInfo(meal);
    };
    return card;
}

function showMealInfo(meal) {
    titleEl.textContent = meal.strMeal;
    instructionsEl.textContent = meal.strInstructions;
    imageEl.src = meal.strMealThumb;
    imageEl.alt = meal.strMeal;
    ingredientsEl.textContent = '';
    for (let i = 1; i <= 20; i++) {
        let ingredient = meal['strIngredient' + i];
        let measure = meal['strMeasure' + i];
        if (ingredient) {
            let li = document.createElement('li');

            let img = document.createElement('img');
            img.src = 'https://www.themealdb.com/images/ingredients/' + ingredient + '-Small.png';

            let span = document.createElement('span');
            span.textContent = measure && measure.trim() ? ingredient + ' - ' + measure.trim() : ingredient;

            li.appendChild(img);
            li.appendChild(span);
            ingredientsEl.appendChild(li);
        }
    }
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // страница под окном не прокручивается
    modalBody.scrollTop = 0; // новый рецепт всегда открывается сверху
}

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = '';
}
closeBtn.onclick = closeModal;

modal.onclick = function (event) {
    if (event.target === modal) {
        closeModal();
    }
};


async function loadMeals(query) {
    let response = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=' + query);
    let data = await response.json();

    mealsDiv.textContent = '';

    if (data.meals === null) {
        let p = document.createElement('p');
        p.textContent = 'No meals found.';
        mealsDiv.appendChild(p);
        return;
    }

    for (let i = 0; i < data.meals.length; i++) {
        if (i < 8) {
            mealsDiv.appendChild(createCard(data.meals[i], 'meal', 'p', ''));
        }
    }
}

function handleSearch() {
    let query = searchInput.value.trim();
    if (query !== '') {
        loadMeals(query);
    }
}

searchBtn.onclick = handleSearch;

searchInput.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        handleSearch();
    }
});


loadMeals('b');
async function loadIngredients() {
    let response = await fetch('https://www.themealdb.com/api/json/v1/1/list.php?i=list');
    let data = await response.json();

    for (let i = 0; i < 4; i++) {
        let name = data.meals[i].strIngredient;

        let div = document.createElement('div');
        div.className = 'ingredient';

        let img = document.createElement('img');
        img.src = 'https://www.themealdb.com/images/ingredients/' + name + '.png';

        let p = document.createElement('p');
        p.textContent = name;

        div.appendChild(img);
        div.appendChild(p);

        div.onclick = function () {
            loadMeals(name);
        };

        ingredientsDiv.appendChild(div);
    }
}
loadIngredients();
async function loadRandomMeal() {
    let response = await fetch('https://www.themealdb.com/api/json/v1/1/random.php');
    let data = await response.json();
    container.appendChild(createCard(data.meals[0], 'card', 'div', 'card-name'));
}
for (let i = 0; i < 8; i++) {
    loadRandomMeal();
}