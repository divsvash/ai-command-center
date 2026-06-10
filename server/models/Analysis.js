const mongoose = require('mongoose');

const AnalysisSchema = new mongoose.Schema(
  {
    inputText: { type: String, required: true },
    result: { type: mongoose.Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Analysis', AnalysisSchema);
