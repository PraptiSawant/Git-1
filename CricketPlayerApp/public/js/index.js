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


let currentPlayer = null;

async function handleSearch() {
  const searchName = document.getElementById('searchInput').value.trim();

  if (!searchName) {
    alert('Please enter a player name');
    return;
  }

  try {
    const response = await axios.get(`http://localhost:3000/players/${encodeURIComponent(searchName)}`);
    const player = response.data;
    currentPlayer = player;

    document.getElementById('profilePhoto').src = player.photoUrl;
    document.getElementById('profilePhoto').alt = player.name;
    document.getElementById('profileName').textContent = player.name;
    document.getElementById('profileDob').textContent = player.dob;
    document.getElementById('profileBirthplace').textContent = player.birthplace;
    document.getElementById('profileMatches').textContent = player.matches;
    document.getElementById('profileScore').textContent = player.score;
    document.getElementById('profileFifties').textContent = player.fifties;
    document.getElementById('profileCenturies').textContent = player.centuries;
    document.getElementById('profileWickets').textContent = player.wickets;
    document.getElementById('profileAverage').textContent = player.average;
    document.getElementById('profileCareer').textContent = player.career;

    document.getElementById('playerDetails').style.display = 'block';
    document.getElementById('playerDetails').scrollIntoView({ behavior: 'smooth', block: 'start' })
  } catch (error) {
    console.error('Error searching player:', error);
    document.getElementById('playerDetails').style.display = 'none';
    alert('Player not found!');
  }
}
