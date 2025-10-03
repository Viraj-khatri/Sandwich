function getRecipeAnImage(){
   let selectedsandwich= document.getElementById("sandwich").value;
   console.log(selectedsandwich);
   let recipe='To make a delicious '+selectedsandwich+' sandwich,you will need\n2 slices of bread\nbutter for spreading\ngrated cheese\nYour main ingredients:'
   if (selectedsandwich=="chicken"){
      recipe=recipe+"\nsauted chicken"
      document.getElementById("image").src="images/OIP.jpeg"
   }

   if(selectedsandwich=="potato"){
    recipe=recipe+"\ncripy mashed potatoes"
    document.getElementById("image").src="images/sandwich_potato.jpeg"
   }

   if(selectedsandwich=="salami"){
recipe=recipe+"\nLicious Peppery Chicken Salami"
document.getElementById("image").src="images/salami_sandwich.webp"
   }
   // -butter for spreading
   // -Grated cheese
   // -Salt and pepper to taste
   // -Your main ingredient:';
   console.log(recipe)
   document.getElementById("recipe").innerText=recipe
}