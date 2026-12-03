const player = require('../models/player');

const addPlayer = async (req,res) => {
   try {
    const {
      name,
      dob,
      photoUrl,
      birthplace,
      career,
      matches,
      score,
      fifties,
      centuries,
      wickets,
      average
    } = req.body;
    console.log("Controller reached");
    const newPlayer = await player.create({
      name,
      dob,
      photoUrl,
      birthplace,
      career,
      matches,
      score,
      fifties,
      centuries,
      wickets,
      average
    });

    res.status(201).json({
      message: 'Player added successfully',
      data: newPlayer
    });
  } 
  catch (error) {
    console.error('Error adding player:', error);
    res.status(500).json({
      message: 'Failed to add player',
      error: error.message
    });
  }
}

module.exports = {
    addPlayer
}