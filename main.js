 // Global variable to track course count for unique IDs
    let courseCounter = 0;

    // Initialize on page load
    document.addEventListener('DOMContentLoaded', () => {
      document.getElementById("add-btn").addEventListener("click", addCourse);
      document.getElementById("calc-btn").addEventListener("click", calculateCGPA);
      
      // Add first course automatically
      addCourse();
    });

    function addCourse() {
      const container = document.getElementById('courses');
      
      // Create unique ID for this course
      courseCounter++;
      const courseId = courseCounter;

      const row = document.createElement('div');
      row.className = "course-row";
      row.dataset.courseId = courseId; // Store ID for later reference

      row.innerHTML = `
        <label for="unit-${courseId}" class="sr-only">Units for course ${courseId}</label>
        <input 
          type="number" 
          id="unit-${courseId}"
          min="1" 
          placeholder="Units" 
          class="unit"
        >
        
        <label for="grade-${courseId}" class="sr-only">Grade for course ${courseId}</label>
        <select id="grade-${courseId}" class="grade">
          <option value="A">A — 5</option>
          <option value="B">B — 4</option>
          <option value="C">C — 3</option>
          <option value="D">D — 2</option>
          <option value="E">E — 1</option>
          <option value="F">F — 0</option>
        </select>
        
        <button 
          class="delete-btn" 
          aria-label="Delete course ${courseId}"
        >&times;</button>
      `;

      // Add delete functionality
      const deleteBtn = row.querySelector(".delete-btn");
      deleteBtn.addEventListener("click", () => deleteCourse(row));

      // Clear any previous results when adding a course
      hideResult();

      container.appendChild(row);
    }

    function deleteCourse(rowElement) {
      const container = document.getElementById('courses');
      const totalCourses = container.querySelectorAll('.course-row').length;

      // VALIDATION: Don't allow deleting the last course
      if (totalCourses === 1) {
        showError("You must have at least one course");
        return;
      }

      rowElement.remove();
      hideResult();
    }

    function calculateCGPA() {
      const units = document.querySelectorAll('.unit');
      const grades = document.querySelectorAll('.grade');

      // VALIDATION STEP 1: Check if we have any courses
      if (units.length === 0) {
        showError("Please add at least one course");
        return;
      }

      let totalUnits = 0;
      let totalGradePoints = 0;
      const gradeValue = { A: 5, B: 4, C: 3, D: 2, E: 1, F: 0 };

      // VALIDATION STEP 2: Check each course has valid units
      for (let i = 0; i < units.length; i++) {
        const unitValue = units[i].value.trim();
        
        // Check if unit is empty or not a valid number
        if (unitValue === '' || isNaN(unitValue)) {
          showError("Please enter units for all courses");
          return;
        }

        const unit = Number(unitValue);
        
        // Check if unit is less than or equal to 0
        if (unit <= 0) {
          showError("Units must be greater than 0");
          return;
        }

        const grade = grades[i].value;

        totalUnits += unit;
        totalGradePoints += unit * gradeValue[grade];
      }

      // Calculate and display result
      const cgpa = (totalGradePoints / totalUnits).toFixed(2);
      showSuccess(cgpa);
    }

    // Helper function to show success result
    function showSuccess(cgpa) {
      const resultContainer = document.getElementById('result-container');
      
      resultContainer.className = 'result-container success-result';
      resultContainer.innerHTML = `
        <div class="result-label">Your CGPA is</div>
        <div class="result-value">${cgpa}</div>
      `;
    }

    // Helper function to show error message
    function showError(message) {
      const resultContainer = document.getElementById('result-container');
      
      resultContainer.className = 'result-container error-result';
      resultContainer.innerHTML = `
        <div class="result-message">${message}</div>
      `;
    }

    // Helper function to hide result
    function hideResult() {
      const resultContainer = document.getElementById('result-container');
      resultContainer.className = 'result-container hidden';
    }