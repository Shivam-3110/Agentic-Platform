import mongoose from 'mongoose';

export const chatSessionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    alias: 'userid',
  },
  botId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Bot',
    required: true,
    alias: 'botid',
  },
}, {
  timestamps: true,
  toJSON: {
    transform(_document, result) {
      delete result.__v;
      return result;
    },
  },
});

chatSessionSchema.index({ userId: 1 });
chatSessionSchema.index({ botId: 1 });
chatSessionSchema.index({ userId: 1, botId: 1 });

export const ChatSessionModel = mongoose.model('ChatSession', chatSessionSchema);