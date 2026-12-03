async function handleFormSubmit(event) {
      event.preventDefault();

      const form = event.target;
      const playerData = {
        name: form.name.value,
        dob: form.dob.value,
        photoUrl: form.photoUrl.value,
        birthplace: form.birthplace.value,
        career: form.career.value,
        matches: Number(form.matches.value),
        score: Number(form.score.value),
        fifties: Number(form.fifties.value),
        centuries: Number(form.centuries.value),
        wickets: Number(form.wickets.value),
        average: Number(form.average.value)
      };

      try {
        const response = await axios.post('http://localhost:3000/players', playerData);
        console.log('Player saved:', response.data);
        alert('Player added successfully!');
      } 
      catch (error) {
        console.error('Error adding player:', error);
        alert('Failed to add player.');
      }
}