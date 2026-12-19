import mongoose from 'mongoose';

export const botSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    alias: 'userID',
  },
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100,
  },
  description: {
    type: String,
    trim: true,
    maxlength: 1000,
    default: '',
  },
  avatar: {
    type: String,
    trim: true,
    default: '',//image adress insert
  },
  instructions: {
    type: String,
    trim: true,
    default: '',
    alias: 'instruction',
  },
  enabledTools: {
    type: new mongoose.Schema({
      webSearch: { type: Boolean, default: false },
      browserAutomation: { type: Boolean, default: false },
      apiRequests: { type: Boolean, default: false },
      reportGeneration: { type: Boolean, default: false },
      imageGeneration:{type: Boolean, default: false}
    }, { _id: false }),
    default: () => ({}),
    alias: 'enabledtools',
  },
}, {
  timestamps: true

});

botSchema.index({ userId: 1 , createdAt:-1});

export const BotModel = mongoose.model('Bot', botSchema);