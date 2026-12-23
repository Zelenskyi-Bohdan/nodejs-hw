import { Schema, model } from 'mongoose';

const noteSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    content: {
      type: String,
      trim: true,
      default: '',
    },
    tag: {
      type: String,
      required: true,
      enum: ['Work', 'Personal', 'Meeting', 'Shopping', 'Ideas', 'Travel', 'Finance',
        'Health', 'Important', 'Todo'],
      default: 'ToDo'
    }
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export const Note = model('Student', noteSchema);
