import mongoose from 'mongoose';

export const fileRecordSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    alias: 'userID',
  },
  taskId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Task',
    required: true,
    alias: 'taskid',
  },
  botId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Bot',
    required: true,
    alias: 'botid',
  },
  originalName: {
    type: String,
    required: true,
    trim: true,
  },
  mimetype: {
    type: String,
    required: true,
    trim: true,
  },
  format: {
    type: String,
    required: true,
    trim: true,
  },
  size: {
    type: Number,
    required: true,
    min: 0,
  },
  data: {
    type: Buffer,
    required: true,
  },
}, {
  timestamps: true,
 
});

fileRecordSchema.index({ userId: 1, createdAt:-1 });

export const fileModel = mongoose.model('fileModel', fileRecordSchema);
