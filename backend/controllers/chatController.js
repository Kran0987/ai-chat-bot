import Chat from '../models/Chat.js';

export const sendMessage = async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ message: 'Messages array is required.' });
    }
    const userId = req.user._id;

    const updatedChat = await Chat.findOneAndUpdate(
      { userId },
      { $push: { messages: { $each: messages } } },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    res.json({ messages: updatedChat.messages });
  } catch (error) {
    console.error('Error in sendMessage:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

export const getHistory = async (req, res) => {
  try {
    const chat = await Chat.findOne({ userId: req.user._id });
    res.json(chat ? chat.messages : []);
  } catch (error) {
    console.error('Error in getHistory:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

export const clearHistory = async (req, res) => {
  try {
    await Chat.findOneAndDelete({ userId: req.user._id });
    res.json({ message: 'Chat history cleared' });
  } catch (error) {
    console.error('Error in clearHistory:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};
