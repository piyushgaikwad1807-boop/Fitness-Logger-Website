function saveWorkout() {
  let exerciseEl = document.getElementById("exercise");
  let exercise = exerciseEl.value;
  let met = parseFloat(exerciseEl.selectedOptions[0].dataset.met);

  let sets = parseInt(document.getElementById("sets").value);
  let reps = parseInt(document.getElementById("reps").value);
  let weight = parseFloat(document.getElementById("weight").value);

  if(!exercise || !sets || !reps || !weight) return alert("Enter all fields!");

  let duration = sets * reps * 0.5; // 0.5 min per rep
  let calories = Math.round(met * weight * 0.0175 * duration);

  let totalWeightLifted = sets * reps * weight;

  let workouts = JSON.parse(localStorage.getItem("workouts")) || [];
  workouts.push({
    exercise,
    sets,
    reps,
    weight,
    totalWeightLifted,
    duration,
    calories
  });

  localStorage.setItem("workouts", JSON.stringify(workouts));
  displayWorkouts();
  showCharts();
}

function displayWorkouts() {
  let workouts = JSON.parse(localStorage.getItem("workouts")) || [];
  let list = document.getElementById("workoutList");
  list.innerHTML = "";

  workouts.forEach(w => {
    let li = document.createElement("li");
    li.textContent = `${w.exercise} | Sets: ${w.sets} | Reps: ${w.reps} | Weight/Rep: ${w.weight}kg | Total Weight: ${w.totalWeightLifted}kg | Duration: ${w.duration}min | Calories: ${w.calories} kcal`;
    list.appendChild(li);
  });
}

function showCharts() {
  let workouts = JSON.parse(localStorage.getItem("workouts")) || [];
  let labels = workouts.map(w => w.exercise);
  let caloriesData = workouts.map(w => w.calories);
  let weightData = workouts.map(w => w.totalWeightLifted);

  // Calories chart
  if(window.calChart) window.calChart.destroy();
  window.calChart = new Chart(document.getElementById("calorieChart"), {
    type: "bar",
    data: {
      labels: labels,
      datasets: [{ label: "Calories Burned", data: caloriesData, backgroundColor: '#3B82F6' }]
    },
    options: { responsive:true, maintainAspectRatio:false }
  });

  // Weight chart
  if(window.weightChart) window.weightChart.destroy();
  window.weightChart = new Chart(document.getElementById("weightChart"), {
    type: "bar",
    data: {
      labels: labels,
      datasets: [{ label: "Total Weight Lifted (kg)", data: weightData, backgroundColor: '#22C55E' }]
    },
    options: { responsive:true, maintainAspectRatio:false }
  });
}

displayWorkouts();
showCharts();
