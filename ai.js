function generateAIWorkout() {
  let workouts = JSON.parse(localStorage.getItem("workouts")) || [];
  let suggestion = "";

  if(workouts.length < 3) suggestion = "Beginner Full Body Workout";
  else if(workouts.length < 6) suggestion = "Intermediate Push-Pull-Legs Split";
  else suggestion = "Advanced Strength + Cardio Mix";

  document.getElementById("aiSuggestion").innerText = suggestion;
}
