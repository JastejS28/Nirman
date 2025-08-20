import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ProcessForm from '../components/ProcessForm';
import ProcessResults from '../components/ProcessResults';
import { processInput } from '../services/api';
import { AlertCircle, Zap, Cpu, Palette } from 'lucide-react';

const Process = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (formData) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await processInput(formData);
      setResult(response);
    } catch (err) {
      setError(err.detail || err.message || 'An error occurred while processing your request');
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setResult(null);
    setError(null);
  };

  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Generate 3D models in seconds"
    },
    {
      icon: Cpu,
      title: "AI-Powered",
      description: "Advanced neural networks"
    },
    {
      icon: Palette,
      title: "Creative Freedom",
      description: "Unlimited design possibilities"
    }
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center relative"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-6"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <motion.span 
              className="inline-block bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
              animate={{ 
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{ backgroundSize: "200% 200%" }}
            >
              Nirman
            </motion.span>
          </h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 mx-auto rounded-full"
            style={{ maxWidth: "200px" }}
          />
        </motion.div>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto mb-8 leading-relaxed"
        >
          Transform your <span className="font-semibold text-purple-600">wildest ideas</span> into stunning 
          <span className="font-semibold text-indigo-600"> 3D models</span> with the power of artificial intelligence
        </motion.p>

        {/* Feature Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -2 }}
              className="flex items-center space-x-2 bg-white/80 backdrop-blur-lg px-4 py-2 rounded-full border border-white/50 shadow-lg shadow-purple-500/10"
            >
              <feature.icon className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-medium text-gray-700">{feature.title}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-red-50/80 backdrop-blur-lg border border-red-200/50 rounded-2xl p-6 flex items-center space-x-4 shadow-lg shadow-red-500/10"
        >
          <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
            <AlertCircle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <h3 className="font-semibold text-red-900">Oops! Something went wrong</h3>
            <p className="text-sm text-red-700">{error}</p>
          </div>
        </motion.div>
      )}

      {/* Loading State */}
      {isLoading && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-12 text-center"
        >
          <div className="flex flex-col items-center space-y-6">
            <div className="relative">
              <div className="w-20 h-20 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
              <motion.div
                className="absolute inset-0 w-20 h-20 border-4 border-transparent border-t-pink-400 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-gray-900">Creating Magic ✨</h3>
              <p className="text-gray-600">Our AI is crafting your 3D masterpiece...</p>
              <motion.div
                className="flex justify-center space-x-1 mt-4"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Main Content */}
      {!isLoading && !result && (
        <ProcessForm onSubmit={handleSubmit} isLoading={isLoading} />
      )}

      {result && (
        <div className="space-y-8">
          <ProcessResults result={result} />
          <div className="text-center">
            <motion.button
              onClick={resetForm}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-2xl font-semibold shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300"
            >
              🚀 Create Another Masterpiece
            </motion.button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Process;