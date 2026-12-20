import mongoose from 'mongoose';

const toolCallActivitySchema = new mongoose.Schema({
  toolName:{type:String, required:true},
  summary:{type:String, default:"",maxlength:1000},

},{_id:false})

const chatMessageSchema = new mongoose.Schema({
  role:{type:String,required:true},
  content:{type:String,required:true},
  toolCalls:{type:[],default:[]},
  generatedFiles:{
    type:[{
      fileId:{type:mongoose.Schema.Types.ObjectId,ref:"fileModel"},
      name:String,
      size:Number,
    }],
    default:[]
  }, timestamps:{type:Date,default:Date.now}
},{_id:true})


export const chatSessionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref:
     'User',
    required: true,
    alias: 'userid',
  },
  botId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Bot',
    required: true,
    alias: 'botid',
  },
  messages:{
    type:[],
    default:[]
  }
}, {
  timestamps: true,
  
});

chatSessionSchema.index({ userId: 1 });
chatSessionSchema.index({ botId: 1 });
chatSessionSchema.index({ userId: 1, botId: 1 });

export const ChatSessionModel = mongoose.model('ChatSession', chatSessionSchema);