const Booking = require('../models/bookings')
const User = require('../models/user')
const Bus = require('../models/buses')


const addBooking = async (req,res) => {
    try{
        const { userId, busId, seatNumber } = req.body;

        const user = await User.findByPk(userId);
        const bus = await Bus.findByPk(busId);
        
        const booking = await user.createBooking({
            seatNumber: seatNumber,
            BusId: bus.id 
        });

        res.status(200).json(booking);

    }
    catch(err)
    {
        console.log(err.message);
    }
    
}

module.exports = {
    addBooking
}
