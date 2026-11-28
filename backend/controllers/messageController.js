
const { prisma } = require('../lib/prisma')

const getMessage = async (req, res) => {
    try {
        const currentUserId = Number(req.params.id)
        const otherUserId = Number(req.params.contactId)
        if (!Number.isInteger(currentUserId) || !Number.isInteger(otherUserId)) {
            return res.status(400).json({ success: false, message: 'Valid user IDs are required' })
        }

        const messages = await prisma.message.findMany({
            where: {
                OR: [
                    {
                        senderId: currentUserId,
                        receiverId: otherUserId
                    },
                    {
                        senderId: otherUserId,
                        receiverId: currentUserId
                    }
                ]
            },
            orderBy: {
                createdAt: 'asc'
            }
        })

        return res.status(200).json({
            success: true,
            data: messages
        })

    } catch (error) {
        console.error("MESSAGE ERROR:", error)

        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

module.exports = { getMessage }
