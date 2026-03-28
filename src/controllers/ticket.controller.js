const ticketModel = require('../models/ticket.model');


async function createTicket(req, res) {
    try {
        const { title, description, priority } = req.body;

        const ticket = await ticketModel.create({
            title,
            description,
            priority,
            createdBy: req.user._id
        });

        res.status(201).json({
            status: 'success',
            data: ticket
        });
    } catch (err) {
        next(err);
    }
}

async function getTickets(req, res) {

    try{
        const query = {}

        if (req.user.role === 'customer') {
            query.createdBy = req.user._id;
        } else if (req.user.role === 'agent') {
            query.assignedTo = req.user._id;
        }

        if (req.query.status) query.status = req.query.status;
        if (req.query.priority) query.priority = req.query.priority;

        if (req.query.search){
            query.title = { $regex: req.query.search, $options: 'i' };
        }

        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const tickets = await ticketModel.find(query).populate('createdBy', 'name email')
        .populate('assignedTo', 'name email')
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 });

        const total = await ticketModel.countDocuments(query);

        res.status(200).json({
            status: 'success',
            results: tickets.length,
            pagination: {
                totalRecords: total,
                currentPage: page,
                totalPages: Math.ceil(total / limit),
            },
            data: tickets,
        });
    } catch (err) {
        next(err);
    }
}


async function updateTicket(req, res) {
    try {
       const {status} = req.body;
       const ticketId = req.params.id;

         const ticket = await ticketModel.findById(ticketId);

         if (!ticket) {
            return res.status(404).json({
                status: 'error',
                message: 'Ticket not found',
            });
         }

         ticket.status = status;
         await ticket.save();

         res.status(200).json({
            status: 'success',
            data: ticket,
         });
    } catch (err) {
        next(err);
    }
}

async function addComment(req, res) {
    try {
        const ticketId = req.params.id;
        const { text } = req.body;

        const ticket = await ticketModel.findById(ticketId);

        if (!ticket) {
            return res.status(404).json({
                status: 'error',
                message: 'Ticket not found',
            });
        }   
        if (req.user.role === 'customer' && ticket.createdBy.toString() !== req.user._id) {
            return res.status(403).json({
                status: 'error',
                message: 'You do not have permission to comment on this ticket',
            });
        }

        const newComment = {
            user: req.user._id,
            text,
        };
        
        ticket.comments.push(newComment);
        await ticket.save();

        res.status(201).json({
            status: 'success',
            data: ticket,
        });
    } catch (err) {
        next(err);
    }
}

async function assignTicket(req, res) {
    try {
        const ticketId = req.params.id;
        const { agentId } = req.body;

        const ticket = await ticketModel.findById(ticketId);

        if (!ticket) {
            return res.status(404).json({
                status: 'error',
                message: 'Ticket not found',
            });
        }

        ticket.assignedTo = agentId;
        ticket.status = 'in progress';
        await ticket.save();

        res.status(200).json({
            status: 'success',
            data: ticket,
        });
    } catch (err) {
        next(err);
    }
}


module.exports = {
  createTicket,
  getTickets,
  updateTicket,
  addComment,
  assignTicket
};
