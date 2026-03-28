const mongoose = require('mongoose');
const { userLogin } = require('../controllers/auth.controller');

const ticketSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please provide a title for the ticket'],
    },
    description: {
        type: String,
        required: [true, 'Please provide a description for the ticket'],
    },
    status: {
        type: String,
        enum: ['open', 'in progress','resolved', 'closed'],
        default: 'open'
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high', 'urgent'],
        default: 'medium'
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
    comments: [
        {
            user : {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'User',
            required: true
            },
            text: {
                type: String,
                required: [true, 'Please provide a comment text'],
            },
            createdAt: {    
                type: Date,
                default: Date.now
            }
        }
    ]
},
 { timestamps: true });

const ticketModel = mongoose.model('Ticket', ticketSchema);

module.exports = ticketModel;