import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, Type, Sparkles, Wand2, Image } from 'lucide-react';

const ProcessForm = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    text: '',
    image_b64: '',
    name: 'mesh_output',
    market_research: true
  });
  const [inputType, setInputType] = useState('text');
  const [dragActive, setDragActive] = useState(false);

  const handleImageUpload = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target.result.split(',')[1];
      setFormData(prev => ({ ...prev, image_b64: base64 }));
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      handleImageUpload(files[0]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden"
    >
      <div className="p-8 md:p-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-10"
        >
          <div className="flex justify-center mb-4">
            <motion.div
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.3 }}
              className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/25"
            >
              <Wand2 className="w-8 h-8 text-white" />
            </motion.div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Bring Your Vision to Life
          </h2>
          <p className="text-gray-600 text-lg">
            Start your creative journey with just a description or image
          </p>
        </motion.div>

        {/* Input Type Selector */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="flex bg-gray-50/80 backdrop-blur-sm rounded-2xl p-2 mb-8 border border-gray-200/50"
        >
          <button
            type="button"
            onClick={() => setInputType('text')}
            className={`flex-1 flex items-center justify-center space-x-3 py-4 px-6 rounded-xl transition-all duration-300 ${
              inputType === 'text'
                ? 'bg-white text-indigo-600 shadow-lg shadow-indigo-500/10 border border-indigo-100'
                : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
            }`}
          >
            <Type size={22} />
            <span className="font-semibold">Text Description</span>
          </button>
          <button
            type="button"
            onClick={() => setInputType('image')}
            className={`flex-1 flex items-center justify-center space-x-3 py-4 px-6 rounded-xl transition-all duration-300 ${
              inputType === 'image'
                ? 'bg-white text-indigo-600 shadow-lg shadow-indigo-500/10 border border-indigo-100'
                : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
            }`}
          >
            <Upload size={22} />
            <span className="font-semibold">Upload Image</span>
          </button>
        </motion.div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {inputType === 'text' ? (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                ✨ Describe your dream 3D model
              </label>
              <textarea
                value={formData.text}
                onChange={(e) => setFormData(prev => ({ ...prev, text: e.target.value }))}
                placeholder="A futuristic coffee mug with holographic patterns and LED lighting..."
                className="w-full h-40 px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 resize-none text-lg transition-all duration-300 bg-white/80 backdrop-blur-sm"
                required
              />
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                📸 Upload your reference image
              </label>
              <div
                className={`relative border-3 border-dashed rounded-2xl p-12 text-center transition-all duration-300 ${
                  dragActive
                    ? 'border-indigo-500 bg-indigo-50/80 scale-105'
                    : formData.image_b64
                    ? 'border-green-500 bg-green-50/80'
                    : 'border-gray-300 hover:border-gray-400 bg-gray-50/50'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => e.target.files[0] && handleImageUpload(e.target.files[0])}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="mb-4"
                >
                  {formData.image_b64 ? (
                    <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto">
                      <Image className="w-8 h-8 text-green-600" />
                    </div>
                  ) : (
                    <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto">
                      <Upload className="w-8 h-8 text-gray-400" />
                    </div>
                  )}
                </motion.div>
                <p className="text-xl font-semibold text-gray-900 mb-2">
                  {formData.image_b64 ? '✅ Image uploaded successfully!' : '🎨 Drop your image here'}
                </p>
                <p className="text-sm text-gray-500">
                  PNG, JPG, WEBP up to 10MB
                </p>
              </div>
            </motion.div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                🏷️ Model name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300 bg-white/80 backdrop-blur-sm"
                placeholder="my-awesome-model"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex items-center space-x-4 pt-8"
            >
              <input
                type="checkbox"
                id="market_research"
                checked={formData.market_research}
                onChange={(e) => setFormData(prev => ({ ...prev, market_research: e.target.checked }))}
                className="w-6 h-6 text-indigo-600 border-2 border-gray-300 rounded-lg focus:ring-4 focus:ring-indigo-500/20 transition-all duration-300"
              />
              <label htmlFor="market_research" className="text-sm font-semibold text-gray-700">
                📊 Generate market research report
              </label>
            </motion.div>
          </div>

          <motion.button
            type="submit"
            disabled={isLoading || (!formData.text && !formData.image_b64)}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className={`w-full flex items-center justify-center space-x-3 py-5 px-8 rounded-2xl font-bold text-lg text-white transition-all duration-300 ${
              isLoading || (!formData.text && !formData.image_b64)
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-700 hover:via-purple-700 hover:to-pink-700 shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/40'
            }`}
          >
            <Sparkles size={24} />
            <span>{isLoading ? 'Creating Magic...' : '🚀 Generate 3D Model'}</span>
          </motion.button>
        </form>
      </div>
    </motion.div>
  );
};

export default ProcessForm;