const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a full name'],
      trim: true,
      maxlength: [50, 'Name cannot exceed 50 characters'],
    },
    email: {
      type: String,
      required: [true, 'Please provide an email'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email address',
      ],
    },
    password: {
      type: String,
      required: [true, 'Please provide a password'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false,
    },
    targetRole: {
      type: String,
      default: 'Full Stack Developer',
      trim: true,
    },
    experienceLevel: {
      type: String,
      enum: ['Fresher', '1-3 years', '3-5 years', '5+ years'],
      default: '1-3 years',
    },
    preferredInterviewType: {
      type: String,
      enum: ['Technical', 'HR/Behavioral', 'Mixed', 'System Design', 'DSA'],
      default: 'Mixed',
    },
    bio: {
      type: String,
      default: '',
      maxlength: 250,
    },
    avatar: {
      type: String,
      default: '',
    },
    customGeminiKey: {
      type: String,
      default: '',
      select: false,
    },
  },
  {
    timestamps: true,
  }
);

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Transform to JSON
userSchema.methods.toJSON = function () {
  const user = this.toObject();
  delete user.password;
  delete user.customGeminiKey;
  return user;
};

module.exports = mongoose.model('User', userSchema);
