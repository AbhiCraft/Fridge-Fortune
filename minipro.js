//for recipes
const recipes = [
{
name: "Comforting Cheesy Omelette",
moods: ["sad", "hungry", "tired"],
ingredients: ["eggs", "cheese", "milk", "butter"],
instructions: `1. Whisk 2-3 eggs with a splash of milk, salt, and pepper.
2. Melt butter in a non-stick pan over medium heat.
3. Pour in the eggs. As they cook, gently pull the edges towards the center.
4. Sprinkle grated cheese on one half. Fold and serve hot.`,

},
{
name: "Spicy Chicken Stir-fry",
moods: ["energetic", "hungry", "happy"],
ingredients: ["chicken", "soy sauce", "bell pepper", "onion", "broccoli", "ginger", "garlic"],
instructions: `1. Chop chicken and vegetables into bite-sized pieces.
2. Heat oil in a wok or large pan. Stir-fry garlic and ginger until fragrant.
3. Add chicken and cook until browned.
4. Add vegetables and stir-fry for 3-5 minutes until tender-crisp.
5. Add a splash of soy sauce, a pinch of chili flakes, and serve immediately with rice or noodles.`,

},
{
name: "Quick Tomato & Basil Pasta",
moods: ["tired", "hungry", "happy"],
ingredients: ["pasta", "tomato", "garlic", "basil", "olive oil"],
instructions: `1. Cook pasta according to package directions.
2. While pasta cooks, heat olive oil in a pan. Sauté chopped garlic.
3. Add chopped tomatoes and cook for 5 minutes until soft.
4. Drain pasta, add to the pan with the sauce. Toss with fresh basil leaves.
5. Top with parmesan cheese if you have it!`,

},
{
name: "Decadent Chocolate Mug Cake",
moods: ["sad", "romantic"],
ingredients: ["flour", "sugar", "cocoa powder", "milk", "oil"],
instructions: `1. In a microwave-safe mug, mix 4 tbsp flour, 4 tbsp sugar, and 2 tbsp cocoa powder.
2. Stir in 3 tbsp milk and 3 tbsp oil until smooth.
3. Add a few chocolate chips if you have them.
4. Microwave on high for 90 seconds. Let it cool for a minute. Enjoy your instant dessert!`,

},
{
name: "Elegant Caprese Salad",
moods: ["romantic", "happy", "tired"],
ingredients: ["tomato", "mozzarella", "basil", "olive oil"],
instructions: `1. Slice fresh tomatoes and mozzarella cheese.
2. Arrange them on a plate, alternating slices.
3. Tuck fresh basil leaves in between.
4. Drizzle with high-quality olive oil and sprinkle with salt and pepper. Simple and beautiful.`,

},
{
name: "Zesty Avocado Toast",
moods: ["happy", "energetic"],
ingredients: ["bread", "avocado", "lemon", "chili flakes"],
instructions: `1. Toast your favorite bread to perfection.
2. Mash half an avocado in a bowl. Squeeze in some lemon juice, add salt, pepper, and a pinch of chili flakes.
3. Spread the avocado mash on the toast.
4. Top with a fried egg for extra protein if you like!`,

}
];


// --- Get HTML Elements ---
const findBtn = document.getElementById('find-fortune-btn');
const ingredientsInput = document.getElementById('ingredients-input');
const resultSection = document.getElementById('result-section');
const recipeCard = document.getElementById('recipe-card');
const noResultCard = document.getElementById('no-result-card');

// --- Event Listener ---
findBtn.addEventListener('click', findMyFortune);

// --- Core Function ---
function findMyFortune() {
// 1. Get user inputs
const selectedMood = document.querySelector('input[name="mood"]:checked').value;
const userIngredients = ingredientsInput.value
.toLowerCase()
.split(',')
.map(item => item.trim());

// 2. Filter recipes based on mood
const moodMatches = recipes.filter(recipe => recipe.moods.includes(selectedMood));

// 3. From mood matches, find recipes that match at least one ingredient
const finalMatches = moodMatches.filter(recipe => 
recipe.ingredients.some(ing => userIngredients.includes(ing))
);

// 4. Display the result
displayResult(finalMatches);
}

function displayResult(matches) {
resultSection.classList.remove('hidden'); // Show the whole result section

if (matches.length > 0) {
// Pick a random recipe from the matches
const fortune = matches[Math.floor(Math.random() * matches.length)];

// Show the recipe card and hide the 'no result' card
recipeCard.classList.remove('hidden');
noResultCard.classList.add('hidden');

// Populate the card with the recipe data
document.getElementById('recipe-image').src = fortune.image;
document.getElementById('recipe-name').textContent = fortune.name;
document.getElementById('recipe-ingredients').textContent = fortune.ingredients.join(', ');
document.getElementById('recipe-instructions').textContent = fortune.instructions;

} else {
// Show the 'no result' card and hide the recipe card
recipeCard.classList.add('hidden');
noResultCard.classList.remove('hidden');
}

// Scroll to the result
resultSection.scrollIntoView({ behavior:'smooth'});
}