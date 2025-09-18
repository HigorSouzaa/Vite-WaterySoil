import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

/**
 * Schema do modelo User para MongoDB
 *
 * Define a estrutura dos dados do usuário incluindo validações,
 * índices e métodos para autenticação e manipulação de dados.
 */
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters long'],
    maxlength: [50, 'Name cannot exceed 50 characters'],
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      'Please enter a valid email address',
    ],
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters long'],
    select: false, // Don't include password in queries by default
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user',
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  lastLogin: {
    type: Date,
  },
  farmInfo: {
    farmName: {
      type: String,
      trim: true,
    },
    location: {
      type: String,
      trim: true,
    },
    size: {
      type: Number,
      min: 0,
    },
    cropTypes: [{
      type: String,
      trim: true,
    }],
  },
}, {
  timestamps: true,
});

// Índices para melhor performance nas consultas
userSchema.index({ email: 1 });
userSchema.index({ createdAt: -1 });

/**
 * Middleware pre-save para hash da senha
 * Executa antes de salvar o documento no banco de dados
 */
userSchema.pre('save', async function(next) {
  // Só faz hash da senha se ela foi modificada (ou é nova)
  if (!this.isModified('password')) return next();

  try {
    // Hash da senha com custo 12 (alta segurança)
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Instance method to check password
userSchema.methods.comparePassword = async function(candidatePassword) {
  try {
    return await bcrypt.compare(candidatePassword, this.password);
  } catch (error) {
    throw error;
  }
};

// Instance method to get public profile
userSchema.methods.getPublicProfile = function() {
  const userObject = this.toObject();
  delete userObject.password;
  return userObject;
};

// Static method to find user by email
userSchema.statics.findByEmail = function(email) {
  return this.findOne({ email: email.toLowerCase() });
};

const User = mongoose.model('User', userSchema);

export default User;
