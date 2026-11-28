
const API_URL = "https://ca7a84765cb6fe7494e2.free.beeceptor.com/api/feedback";

document.addEventListener('DOMContentLoaded', () => {
    displayAllFeedback();
    updateRatingCounts();
});

function updateRatingCounts() {
    axios.get(API_URL)
        .then(response => {
            const feedbacks = response.data;
            const ratingCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
            feedbacks.forEach(feedback => {
                ratingCounts[feedback.rating]++;
            });
            document.getElementById('one').textContent = ratingCounts[1];
            document.getElementById('two').textContent = ratingCounts[2];
            document.getElementById('three').textContent = ratingCounts[3];
            document.getElementById('four').textContent = ratingCounts[4];
            document.getElementById('five').textContent = ratingCounts[5];
        })
        .catch(error => {
            console.error('Error fetching feedback:', error);
        });
    }

function handleFormSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    const rating = document.getElementById('rating').value;

    if(sessionStorage.getItem('editingFeedbackId')) {
        updateFeedback(sessionStorage.getItem('editingFeedbackId'), { name, rating });
    }
    else{
    axios.post(API_URL, { name, rating })
        .then(response => {
            console.log('Feedback submitted successfully:', response.data);
            displayFeedback(response.data);
        })
        .catch(error => {
            console.error('Error submitting feedback:', error);
        });
    }

    updateRatingCounts();

    event.target.reset();
}


function displayAllFeedback() {
    axios.get(API_URL)
        .then(response => {
            const feedbacks = response.data;
            feedbacks.forEach(feedback => {
                displayFeedback(feedback);
            });
        })
        .catch(error => {
            console.error('Error fetching feedback:', error);
        });
}

function displayFeedback(feedback) {
    const feedbackList = document.querySelector('ul');
    const li = document.createElement('li');
    li.id = feedback.id;
    li.innerHTML = `${feedback.name} - ${feedback.rating} Stars <button class="delete-btn">Delete</button> <button class="edit-btn">Edit</button>`;

    const deleteBtn = li.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => {
        deleteFeedback(feedback.id);
    });

    const editBtn = li.querySelector('.edit-btn');
    editBtn.addEventListener('click', () => {
        editFeedback(feedback.id);
    });
    feedbackList.appendChild(li);
}

function deleteFeedback(id) {
    axios.delete(`${API_URL}/${id}`)
        .then(response => {
            console.log('Feedback deleted successfully:', response.data);
            document.getElementById(id).remove();
            updateRatingCounts();
        })
        .catch(error => {
            console.error('Error deleting feedback:', error);
        });
    }


function editFeedback(id) {
    axios.get(`${API_URL}/${id}`)
    .then((response) => {
        const feedback = response.data;
        document.getElementById('name').value = feedback.name;
        document.getElementById('rating').value = feedback.rating;
    });

    
    document.getElementById('submit-btn').textContent = 'Edit Feedback';

    sessionStorage.setItem('editingFeedbackId', id);
}

function updateFeedback(id, updatedFeedback) {
    axios.put(`${API_URL}/${id}`, updatedFeedback)
        .then(response => {
            console.log('Feedback updated successfully:', response.data);
            const li = document.getElementById(id);
            li.firstChild.textContent = `${updatedFeedback.name} - ${updatedFeedback.rating} Stars`;
            sessionStorage.removeItem('editingFeedbackId');
        })
        .catch(error => {
            console.error('Error updating feedback:', error);
        });
}