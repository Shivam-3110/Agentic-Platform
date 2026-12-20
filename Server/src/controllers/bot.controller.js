import { BotModel } from '../models/bot.model.js';
import { ChatSessionModel } from '../models/ChatSession.model.js';


export async function listBots(req, res) {
  try {
    const userId = req.user?._id ?? req.user?.id;

    if (!userId) {
      return res.status(401).json({ error: 'Authentication required.' });
    }

    const bots = await BotModel.find({ userId }).sort({ createdAt: -1 }).lean();

    return res.status(200).json({ bots });
  } catch (error) {
    console.error('Failed to list bots:', error);
    return res.status(500).json({ error: 'Failed to list bots.' });
  }
}

export async function getBot(req, res) {
  try {
    const userId = req.user?._id ?? req.user?.id;

    if (!userId) {
      return res.status(401).json({ error: 'Authentication required.' });
    }

    const botId = req.params?.botId ?? req.params?.id;
    if (!botId) {
      return res.status(400).json({ error: 'Bot ID is required.' });
    }

    const bot = await BotModel.findOne({ _id: botId, userId }).lean();

    if (!bot) {
      return res.status(404).json({ error: 'Bot not found.' });
    }

    return res.status(200).json({ bot });
  } catch (error) {
    if (error?.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid bot ID.' });
    }

    console.error('Failed to get bot:', error);
    return res.status(500).json({ error: 'Failed to get bot.' });
  }
}


export async function createBot(req, res) {
  try {
    const { userId: _ignored, ...fields } = req.body;
    const bot = await BotModel.create({ userId: req.user._id, ...fields });
    return res.status(201).json({ bot });
  } catch (error) {
    console.error('Failed to create bot:', error);
    return res.status(500).json({ error: 'Failed to create bot.' });
  }
}

export async function deleteBot(req, res) {
  try {
    const userId = req.user?._id ?? req.user?.id;
    const { id: botId } = req.params;

    const deleted = await BotModel.findOneAndDelete({ _id: botId, userId });
    if (!deleted) return res.status(404).json({ error: 'Bot not found.' });

    await ChatSessionModel.deleteMany({ botId, userId });

    return res.json({ ok: true });
  } catch (error) {
    if (error?.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid bot ID.' });
    }
    console.error('Failed to delete bot:', error);
    return res.status(500).json({ error: 'Failed to delete bot.' });
  }
}