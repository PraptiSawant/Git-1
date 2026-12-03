const player = require('../models/player');
const { Op } = require('sequelize');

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

const searchPlayer = async (req,res) => {
    try{

        const name = req.params.name;

        const foundPlayer = await player.findOne({
        where: {
            name: {
            [Op.like]: `%${name}%` 
            }
        }
        });

        if (!foundPlayer) {
        return res.status(200).json({ message: 'Player not found' });
        }

        res.status(200).json(foundPlayer);

    }
    catch (error) {
    console.error('Error searching player:', error);
    res.status(500).json({
      message: 'Failed to search player',
      error: error.message
    });
  }
}

const updatePlayer = async (req, res) => {
  try {
    const id  = req.params.id;

    const updatedRows = await player.update(req.body, {
      where: { id }
    });

    if (updatedRows === 0) {
      return res.status(404).json({ message: 'Player not found' });
    }

    res.status(200).json({ message: 'Player updated successfully' });
  } catch (error) {
    console.error('Error updating player:', error);
    res.status(500).json({
      message: 'Failed to update player',
      error: error.message
    });
  }
};


module.exports = {
    addPlayer,
    searchPlayer,
    updatePlayer
}