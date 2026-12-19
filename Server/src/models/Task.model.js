import mongoose from "mongoose";

const executionLogSchema = new mongoose.Schema({
  timestamp: { type: Date, default: Date.now },
  level: { type: String, trim: true },
  message: { type: String, trim: true },
  data: { type: mongoose.Schema.Types.Mixed },
}, { _id: false });

const browserActivitySchema = new mongoose.Schema({
  timestamp: { type: Date, default: Date.now },
  action: { type: String, trim: true },
  url: { type: String, trim: true },
  details: { type: mongoose.Schema.Types.Mixed },
}, { _id: false });

export const taskSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  botId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Bot",
    required: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200,
  },
  description: {
    type: String,
    required: true,
    trim: true,
  },
  status: {
    type: String,
    enum: ["pending", "running", "completed", "failed", "cancelled"],
    default: "pending",
  },
  executionLogs: {
    type: [executionLogSchema],
    default: [],
  },
  browserActivity: {
    type: [browserActivitySchema],
    default: [],
  },
  finalResult: {
    type: mongoose.Schema.Types.Mixed,
    default: null,
  },
  generatedFiles: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "FileRecord",
  }],
  error:{ 
    type:String,
    default:""
  },
  startedAt:{
    type:Date,
    default:null
  },
  completedAt:{
    type:Date,
    default:null
  },
  durationMs:{
    type:Number,
    default:0
  }
}, {
  timestamps: true,
  
});

taskSchema.index({ userId: 1,status:1,createdAt:-1 });
taskSchema.index({ botId: 1 ,createdAt:-1});
taskSchema.index({ userId: 1 ,updatedAt:-1});
taskSchema.index({ userId: 1 ,botId:1});

export const TaskModel = mongoose.model("Task", taskSchema);