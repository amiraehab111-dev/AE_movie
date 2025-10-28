document.addEventListener("DOMContentLoaded", function() {
    const contactForm = document.getElementById("contactForm");
    const formInputs = contactForm.querySelectorAll("input, textarea");
    
    
    initializeFormValidation();
    
   
    contactForm.addEventListener("submit", handleFormSubmit);
    
   
    formInputs.forEach(input => {
        input.addEventListener("input", () => validateInput(input));
    });
});

function initializeFormValidation() {
   
    document.querySelectorAll("#contactForm input, #contactForm textarea").forEach(element => {
        element.addEventListener("blur", function() {
            validateInput(this);
        });
    });
}

function handleFormSubmit(event) {
    event.preventDefault();
    event.stopPropagation();
    
    const form = event.target;
    let isFormValid = true;
    
    
    form.querySelectorAll("input, textarea").forEach(input => {
        if (!validateInput(input)) {
            isFormValid = false;
        }
    });
    
    if (isFormValid) {
        
        simulateFormSubmission(form);
    } else {
        form.classList.add("was-validated");
    }
}

function validateInput(input) {
    const errorElement = document.getElementById(`${input.id}Error`);
    
    
    input.classList.remove("is-invalid");
    errorElement.textContent = "";
    
    
    if (!input.required && input.value.trim() === "") {
        return true;
    }
    
    
    let isValid = true;
    let errorMessage = "";
    
    switch(input.id) {
        case "name":
            if (input.value.trim() === "") {
                errorMessage = "Name is required";
                isValid = false;
            } else if (input.value.trim().length < 3) {
                errorMessage = "Name must be at least 3 characters";
                isValid = false;
            }
            break;
            
        case "email":
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (input.value.trim() === "") {
                errorMessage = "Email is required";
                isValid = false;
            } else if (!emailRegex.test(input.value.trim())) {
                errorMessage = "Please enter a valid email address";
                isValid = false;
            }
            break;
            
        case "phone":
            const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
            if (input.value.trim() !== "" && !phoneRegex.test(input.value.trim())) {
                errorMessage = "Please enter a valid phone number";
                isValid = false;
            }
            break;
            
        case "message":
            if (input.value.trim() === "") {
                errorMessage = "Message is required";
                isValid = false;
            } else if (input.value.trim().length < 10) {
                errorMessage = "Message must be at least 10 characters";
                isValid = false;
            }
            break;
    }
    
    // Update  based on validation
    if (!isValid) {
        input.classList.add("is-invalid");
        errorElement.textContent = errorMessage;
    }
    
    return isValid;
}

function simulateFormSubmission(form) {
    
    const submitButton = form.querySelector("button[type='submit']");
    const originalButtonText = submitButton.innerHTML;
    submitButton.innerHTML = `<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Sending...`;
    submitButton.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Show success message
        const alertDiv = document.createElement("div");
        alertDiv.className = "alert alert-success alert-dismissible fade show mt-3";
        alertDiv.innerHTML = `
            <strong>Success!</strong> Your message has been sent. We'll contact you soon.
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        `;
        form.parentNode.insertBefore(alertDiv, form.nextSibling);
        
        // Reset form
        form.reset();
        form.classList.remove("was-validated");
        submitButton.innerHTML = originalButtonText;
        submitButton.disabled = false;
        
        // Remove alert after 5 seconds
        setTimeout(() => {
            const alert = bootstrap.Alert.getOrCreateInstance(alertDiv);
            alert.close();
        }, 5000);
    }, 1500);
}