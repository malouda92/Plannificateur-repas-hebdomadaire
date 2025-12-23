document.addEventListener('DOMContentLoaded', function () {
  // Initialize meal plan data structure
  let mealPlan = {
    monday: { breakfast: null, lunch: null, dinner: null },
    tuesday: { breakfast: null, lunch: null, dinner: null },
    wednesday: { breakfast: null, lunch: null, dinner: null },
    thursday: { breakfast: null, lunch: null, dinner: null },
    friday: { breakfast: null, lunch: null, dinner: null },
    saturday: { breakfast: null, lunch: null, dinner: null },
    sunday: { breakfast: null, lunch: null, dinner: null },
  }

  // Load data from localStorage if available
  loadMealPlan()

  // Render the meal plan table
  renderMealPlan()
  updateGroceryList()

  // Form submission for adding a new meal
  document.getElementById('mealForm').addEventListener('submit', function (e) {
    e.preventDefault()
    addMeal()
  })

  // Add ingredient button
  document
    .getElementById('addIngredientBtn')
    .addEventListener('click', addIngredientField)

  // Reset week button
  document.getElementById('resetBtn').addEventListener('click', resetWeek)

  // Print button
  document
    .getElementById('printBtn')
    .addEventListener('click', printGroceryList)

  // Clear grocery list button
  document
    .getElementById('clearListBtn')
    .addEventListener('click', clearGroceryList)

  // Close modal button
  document
    .getElementById('closeModalBtn')
    .addEventListener('click', closeMealModal)

  // Function to add a new meal
  function addMeal() {
    const day = document.getElementById('daySelect').value
    const mealType = document.getElementById('mealTypeSelect').value
    const mealName = document.getElementById('mealNameInput').value.trim()

    // Collect ingredients
    const ingredients = []
    const ingredientInputs = document.querySelectorAll(
      '#ingredientsContainer [name="ingredient"]'
    )

    ingredientInputs.forEach((ingredientInput, index) => {
      const ingredient = ingredientInput.value.trim()
      const quantity =
        document.querySelectorAll('[name="quantity"]')[index].value
      const unit = document.querySelectorAll('[name="unit"]')[index].value

      if (ingredient && quantity) {
        ingredients.push({
          name: ingredient,
          quantity: parseFloat(quantity),
          unit: unit,
        })
      }
    })

    if (!mealName || ingredients.length === 0) {
      alert('Veuillez entrer un nom de repas et au moins un ingrédient')
      return
    }

    // Add meal to plan
    mealPlan[day][mealType] = {
      name: mealName,
      ingredients: ingredients,
    }

    // Save to localStorage
    saveMealPlan()

    // Reset form
    document.getElementById('mealForm').reset()
    document.getElementById('ingredientsContainer').innerHTML = `
            <div class="flex gap-2">
                <input type="text" placeholder="Ingredient" name="ingredient" class="flex-1 rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary">
                <input type="number" placeholder="Qty" name="quantity" class="w-20 rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary">
                <select name="unit" class="w-24 rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary">
                    <option value="g">g</option>
                    <option value="kg">kg</option>
                    <option value="ml">ml</option>
                    <option value="l">l</option>
                    <option value="tsp">tsp</option>
                    <option value="tbsp">tbsp</option>
                    <option value="cup">cup</option>
                    <option value="piece">piece</option>
                </select>
                <button type="button" class="removeIngredientBtn text-red-500 hover:text-red-700">
                    <i data-feather="x" class="w-4 h-4"></i>
                </button>
            </div>
        `

    // Reattach event listeners
    document.querySelectorAll('.removeIngredientBtn').forEach((btn) => {
      btn.addEventListener('click', function () {
        this.parentElement.remove()
      })
    })

    feather.replace()

    // Update UI
    renderMealPlan()
    updateGroceryList()
  }

  // Function to add a new ingredient field
  function addIngredientField() {
    const container = document.getElementById('ingredientsContainer')
    const newIngredient = document.createElement('div')
    newIngredient.className = 'flex gap-2'
    newIngredient.innerHTML = `
            <input type="text" placeholder="Ingredient" name="ingredient" class="p-2 flex-1 rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary">
            <input type="number" placeholder="Qté" name="quantity" class="p-2 w-20 rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary">
            <select name="unit" class="p-2 w-24 rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary">
                <option value="g">g</option>
                <option value="kg">kg</option>
                <option value="ml">ml</option>
                <option value="l">l</option>
                <option value="tsp">tsp</option>
                <option value="tbsp">tbsp</option>
                <option value="cup">cup</option>
                <option value="piece">piece</option>
            </select>
            <button type="button" class="removeIngredientBtn text-red-500 hover:text-red-700">
                <i data-feather="x" class="w-4 h-4"></i>
            </button>
        `
    container.appendChild(newIngredient)

    // Add event listener to remove button
    newIngredient
      .querySelector('.removeIngredientBtn')
      .addEventListener('click', function () {
        newIngredient.remove()
      })

    feather.replace()
  }

  // Function to render the meal plan table
  function renderMealPlan() {
    const tableBody = document.getElementById('mealPlanTable')
    tableBody.innerHTML = ''

    const days = [
      'monday',
      'tuesday',
      'wednesday',
      'thursday',
      'friday',
      'saturday',
      'sunday',
    ]

    days.forEach((day) => {
      const row = document.createElement('tr')
      row.className = 'border-b border-gray-200 hover:bg-gray-50'

      // Day cell
      const dayCell = document.createElement('td')
      dayCell.className = 'py-3 px-2 font-medium capitalize'
      dayCell.textContent = day
      row.appendChild(dayCell)

      // Meal type cells
      ;['breakfast', 'lunch', 'dinner'].forEach((mealType) => {
        const cell = document.createElement('td')
        cell.className = 'py-3 px-2'

        const meal = mealPlan[day][mealType]

        if (meal) {
          const mealCard = document.createElement('div')
          mealCard.className =
            'meal-card bg-white border border-gray-200 rounded-lg p-3 cursor-pointer hover:shadow-md'
          mealCard.innerHTML = `
                        <div class="flex items-start justify-between gap-2">
                            <div>
                                <h4 class="font-medium text-gray-800">${meal.name}</h4>
                                <p class="text-sm text-gray-500">${meal.ingredients.length} ingrédients</p>
</div>
                                    <span class="min-w-[70px] inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-${mealType === 'breakfast' ? 'blue' : mealType === 'lunch' ? 'green' : 'purple'}-100 text-${mealType === 'breakfast' ? 'blue' : mealType === 'lunch' ? 'green' : 'purple'}-800">
                                ${mealType === 'breakfast' ? 'Petit-déj' : mealType === 'lunch' ? 'Déjeuner' : 'Dîner'}
</span>
                        </div>
                    `

          mealCard.addEventListener('click', () => openMealModal(day, mealType))
          cell.appendChild(mealCard)
        } else {
          const addButton = document.createElement('button')
          addButton.className =
            'w-full py-2 px-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-400 hover:border-primary hover:text-primary transition duration-200 flex items-center justify-center gap-1'
          addButton.innerHTML = `
                                <i data-feather="plus" class="w-4 h-4"></i>
                                Ajouter ${mealType === 'breakfast' ? 'petit-déj' : mealType === 'lunch' ? 'déj' : 'dîner'}
`
          addButton.addEventListener('click', () => {
            document.getElementById('daySelect').value = day
            document.getElementById('mealTypeSelect').value = mealType
            document.getElementById('mealNameInput').focus()
          })
          cell.appendChild(addButton)
          feather.replace()
        }

        row.appendChild(cell)
      })

      tableBody.appendChild(row)
    })
  }

  // Function to update the grocery list
  function updateGroceryList() {
    const groceryList = document.getElementById('groceryList')
    const aggregatedIngredients = aggregateIngredients()

    if (Object.keys(aggregatedIngredients).length === 0) {
      groceryList.innerHTML = `
                <div class="text-center py-4 text-gray-400 italic">
                    Add meals to generate your grocery list
                </div>
            `
      return
    }

    groceryList.innerHTML = ''

    Object.entries(aggregatedIngredients).forEach(([category, items]) => {
      const categorySection = document.createElement('div')
      categorySection.className = 'mb-4'

      const categoryTitle = document.createElement('h4')
      categoryTitle.className = 'font-medium text-gray-700 mb-2 border-b pb-1'
      categoryTitle.textContent = category
      categorySection.appendChild(categoryTitle)

      const itemsList = document.createElement('ul')
      itemsList.className = 'space-y-2'

      items.forEach((item) => {
        const listItem = document.createElement('li')
        listItem.className = 'flex items-start gap-2'

        const checkbox = document.createElement('input')
        checkbox.type = 'checkbox'
        checkbox.id = `item-${item.name.replace(/\s+/g, '-')}`
        checkbox.className =
          'mt-1 rounded border-gray-300 text-primary focus:ring-primary'

        const label = document.createElement('label')
        label.htmlFor = `item-${item.name.replace(/\s+/g, '-')}`
        label.className = 'flex-1'
        label.innerHTML = `
                    <span class="text-gray-800">${item.name}</span>
                        <span class="text-gray-500 text-sm ml-2">${item.totalQuantity.toFixed(2)} ${item.unit}</span>
`

        listItem.appendChild(checkbox)
        listItem.appendChild(label)
        itemsList.appendChild(listItem)
      })

      categorySection.appendChild(itemsList)
      groceryList.appendChild(categorySection)
    })
  }

  // Function to aggregate ingredients from all meals
  function aggregateIngredients() {
    const aggregated = {}

    const days = [
      'monday',
      'tuesday',
      'wednesday',
      'thursday',
      'friday',
      'saturday',
      'sunday',
    ]
    const mealTypes = ['breakfast', 'lunch', 'dinner']

    days.forEach((day) => {
      mealTypes.forEach((mealType) => {
        const meal = mealPlan[day][mealType]
        if (meal) {
          meal.ingredients.forEach((ingredient) => {
            // Categorize ingredients (simplified for this example)
            let category = 'Other'
            const ingredientLower = ingredient.name.toLowerCase()

            if (
              ingredientLower.includes('vegetable') ||
              ingredientLower.includes('salad') ||
              ingredientLower.includes('spinach') ||
              ingredientLower.includes('lettuce') ||
              ingredientLower.includes('broccoli') ||
              ingredientLower.includes('carrot')
            ) {
              category = 'Vegetables'
            } else if (
              ingredientLower.includes('fruit') ||
              ingredientLower.includes('apple') ||
              ingredientLower.includes('banana') ||
              ingredientLower.includes('orange') ||
              ingredientLower.includes('berry')
            ) {
              category = 'Fruits'
            } else if (
              ingredientLower.includes('meat') ||
              ingredientLower.includes('chicken') ||
              ingredientLower.includes('beef') ||
              ingredientLower.includes('pork') ||
              ingredientLower.includes('fish')
            ) {
              category = 'Meat & Fish'
            } else if (
              ingredientLower.includes('dairy') ||
              ingredientLower.includes('milk') ||
              ingredientLower.includes('cheese') ||
              ingredientLower.includes('yogurt') ||
              ingredientLower.includes('butter')
            ) {
              category = 'Dairy'
            } else if (
              ingredientLower.includes('pasta') ||
              ingredientLower.includes('rice') ||
              ingredientLower.includes('bread') ||
              ingredientLower.includes('flour') ||
              ingredientLower.includes('cereal')
            ) {
              category = 'Grains & Bread'
            }

            if (!aggregated[category]) {
              aggregated[category] = []
            }

            const existingItem = aggregated[category].find(
              (item) =>
                item.name.toLowerCase() === ingredient.name.toLowerCase() &&
                item.unit === ingredient.unit
            )

            if (existingItem) {
              existingItem.totalQuantity += ingredient.quantity
            } else {
              aggregated[category].push({
                name: ingredient.name,
                totalQuantity: ingredient.quantity,
                unit: ingredient.unit,
              })
            }
          })
        }
      })
    })

    return aggregated
  }

  // Function to open meal modal
  function openMealModal(day, mealType) {
    const meal = mealPlan[day][mealType]
    const modal = document.getElementById('mealModal')

    document.getElementById('modalMealTitle').textContent =
      `${meal.name} (${day.charAt(0).toUpperCase() + day.slice(1)} ${mealType})`

    const ingredientsList = document.getElementById('modalIngredientsList')
    ingredientsList.innerHTML = ''

    meal.ingredients.forEach((ingredient) => {
      const li = document.createElement('li')
      li.className =
        'flex justify-between items-center py-1 px-2 rounded hover:bg-gray-50'
      li.innerHTML = `
                <span>${ingredient.name}</span>
                <span class="text-gray-500">${ingredient.quantity.toFixed(2)} ${ingredient.unit}</span>
`
      ingredientsList.appendChild(li)
    })

    // Set up edit and delete buttons
    document.getElementById('editMealBtn').onclick = function () {
      const meal = mealPlan[day][mealType]
      document.getElementById('daySelect').value = day
      document.getElementById('mealTypeSelect').value = mealType
      document.getElementById('mealNameInput').value = meal.name

      // Clear existing ingredients
      const container = document.getElementById('ingredientsContainer')
      container.innerHTML = ''

      // Add ingredients fields
      meal.ingredients.forEach((ing) => {
        const div = document.createElement('div')
        div.className = 'flex gap-2'
        div.innerHTML = `
                    <input type="text" placeholder="Ingredient" name="ingredient" value="${ing.name}" class="p-2 flex-1 rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary">
                    <input type="number" placeholder="Qty" name="quantity" value="${ing.quantity}" class="p-2 w-20 rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary">
                    <select name="unit" class="p-2 w-24 rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary">
                        <option value="g" ${ing.unit === 'g' ? 'selected' : ''}>g</option>
                        <option value="kg" ${ing.unit === 'kg' ? 'selected' : ''}>kg</option>
                        <option value="ml" ${ing.unit === 'ml' ? 'selected' : ''}>ml</option>
                        <option value="l" ${ing.unit === 'l' ? 'selected' : ''}>l</option>
                        <option value="tsp" ${ing.unit === 'tsp' ? 'selected' : ''}>tsp</option>
                        <option value="tbsp" ${ing.unit === 'tbsp' ? 'selected' : ''}>tbsp</option>
                        <option value="cup" ${ing.unit === 'cup' ? 'selected' : ''}>cup</option>
                        <option value="piece" ${ing.unit === 'piece' ? 'selected' : ''}>piece</option>
                    </select>
                    <button type="button" class="removeIngredientBtn text-red-500 hover:text-red-700">
                        <i data-feather="x" class="w-4 h-4"></i>
                    </button>
                `
        container.appendChild(div)

        // Add event listener to remove button
        div
          .querySelector('.removeIngredientBtn')
          .addEventListener('click', function () {
            div.remove()
          })
      })

      feather.replace()
      closeMealModal()

      // Scroll to form
      document.getElementById('mealForm').scrollIntoView({ behavior: 'smooth' })

      // Delete the old meal
      mealPlan[day][mealType] = null
      saveMealPlan()
      renderMealPlan()
      updateGroceryList()
    }
    document.getElementById('deleteMealBtn').onclick = function () {
      if (confirm('Êtes-vous sûr de vouloir supprimer ce repas ?')) {
        mealPlan[day][mealType] = null
        saveMealPlan()
        renderMealPlan()
        updateGroceryList()
        closeMealModal()
      }
    }

    modal.classList.remove('hidden')
  }

  // Function to close meal modal
  function closeMealModal() {
    document.getElementById('mealModal').classList.add('hidden')
  }

  // Function to reset the week
  function resetWeek() {
    if (
      confirm(
        'Êtes-vous sûr de vouloir réinitialiser tout votre plan de repas pour cette semaine ?'
      )
    ) {
      mealPlan = {
        monday: { breakfast: null, lunch: null, dinner: null },
        tuesday: { breakfast: null, lunch: null, dinner: null },
        wednesday: { breakfast: null, lunch: null, dinner: null },
        thursday: { breakfast: null, lunch: null, dinner: null },
        friday: { breakfast: null, lunch: null, dinner: null },
        saturday: { breakfast: null, lunch: null, dinner: null },
        sunday: { breakfast: null, lunch: null, dinner: null },
      }

      saveMealPlan()
      renderMealPlan()
      updateGroceryList()
    }
  }
  // Function to clear the grocery list (remove checked items)
  function clearGroceryList() {
    const checkboxes = document.querySelectorAll(
      '#groceryList input[type="checkbox"]:checked'
    )
    if (checkboxes.length === 0) {
      alert("Aucun élément n'est sélectionné pour suppression")
      return
    }
    if (
      confirm(`Supprimer ${checkboxes.length} éléments cochés de la liste ?`)
    ) {
      checkboxes.forEach((checkbox) => {
        const listItem = checkbox.closest('li')
        const itemName = listItem.querySelector('span:first-child').textContent
        const itemUnit = listItem
          .querySelector('span:last-child')
          .textContent.split(' ')[1]

        // Remove this item from all meals in the plan
        const days = [
          'monday',
          'tuesday',
          'wednesday',
          'thursday',
          'friday',
          'saturday',
          'sunday',
        ]
        const mealTypes = ['breakfast', 'lunch', 'dinner']

        days.forEach((day) => {
          mealTypes.forEach((mealType) => {
            const meal = mealPlan[day][mealType]
            if (meal) {
              meal.ingredients = meal.ingredients.filter(
                (ingredient) =>
                  !(
                    ingredient.name === itemName && ingredient.unit === itemUnit
                  )
              )

              // If meal has no ingredients left, remove it
              if (meal.ingredients.length === 0) {
                mealPlan[day][mealType] = null
              }
            }
          })
        })

        listItem.remove()
      })

      // Save updated meal plan
      saveMealPlan()

      // If all items are removed, show empty state
      if (document.querySelectorAll('#groceryList li').length === 0) {
        updateGroceryList()
      }
    }
  }
  // Function to print the grocery list
  function printGroceryList() {
    // First update the grocery list from localStorage to ensure it's current
    updateGroceryList()
    const aggregatedIngredients = aggregateIngredients()
    const printWindow = window.open('', '', 'width=800,height=600')

    printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Liste de Courses</title>
<style>
                    body { font-family: Arial, sans-serif; margin: 20px; }
                    h1 { color: #4F46E5; text-align: center; margin-bottom: 30px; }
                    .category { margin-bottom: 20px; break-inside: avoid; }
                    .category-title { font-weight: bold; border-bottom: 2px solid #4F46E5; padding-bottom: 5px; margin-bottom: 10px; }
                    .item { display: flex; margin-bottom: 5px; padding: 5px; }
                    .item-name { flex: 1; }
                    .item-qty { width: 100px; text-align: right; }
                    .header { display: flex; justify-content: space-between; margin-bottom: 20px; }
                    .date { color: #666; }
                    .logo { display: flex; align-items: center; gap: 10px; font-weight: bold; color: #4F46E5; }
                    @page { size: auto; margin: 10mm; }
                </style>
            </head>
            <body>
                <div class="header">
                    <div class="date">${new Date().toLocaleDateString()}</div>
                </div>
                <h1>Liste de Courses</h1>
<div style="column-count: 2; column-gap: 30px;">
        `)

    Object.entries(aggregatedIngredients).forEach(([category, items]) => {
      printWindow.document.write(`
                <div class="category">
                    <div class="category-title">${category}</div>
            `)

      items.forEach((item) => {
        printWindow.document.write(`
                    <div class="item">
                        <div class="item-name">${item.name}</div>
                        <div class="item-qty">${item.totalQuantity} ${item.unit}</div>
                    </div>
                `)
      })

      printWindow.document.write(`</div>`)
    })

    printWindow.document.write(`
                </div>
            </body>
            </html>
        `)

    printWindow.document.close()
    setTimeout(() => {
      printWindow.print()
    }, 500)
  }
  // Function to save meal plan to localStorage
  function saveMealPlan() {
    localStorage.setItem('mealPlan', JSON.stringify(mealPlan))
  }

  // Function to load meal plan from localStorage
  function loadMealPlan() {
    const savedMealPlan = localStorage.getItem('mealPlan')
    if (savedMealPlan) {
      mealPlan = JSON.parse(savedMealPlan)
    }
  }

  // Initialize ingredient remove buttons
  document.querySelectorAll('.removeIngredientBtn').forEach((btn) => {
    btn.addEventListener('click', function () {
      this.parentElement.remove()
    })
  })
})
