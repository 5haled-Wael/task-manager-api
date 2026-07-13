import mongoose from 'mongoose';

const TaskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'must provide name'],
    trim: true,
    maxlength: [20, 'name can not be more then 20 characters'],
  },
  details: {
    type: String,
    trim: true,
  },
  isCompleted: { type: Boolean, default: false },
});

export default mongoose.model('Task', TaskSchema);
