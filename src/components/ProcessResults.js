import React from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, Box, Image, CheckCircle } from 'lucide-react';
import { getDownloadUrl } from '../services/api';

const ProcessResults = ({ result }) => {
  if (!result) return null;

  const downloadItems = [
    {
      title: '3D Model',
      description: 'GLB format for 3D viewing',
      url: getDownloadUrl(result.session_id, result.mesh_url?.split('/').pop()),
      icon: Box,
      color: 'text-blue-600 bg-blue-100'
    },
    {
      title: 'Generated Image',
      description: 'Preview of your 3D model',
      url: getDownloadUrl(result.session_id, result.generated_image_url?.split('/').pop()),
      icon: Image,
      color: 'text-green-600 bg-green-100'
    }
  ];

  if (result.market_report_url) {
    downloadItems.push({
      title: 'Market Report',
      description: 'AI-generated market analysis',
      url: getDownloadUrl(result.session_id, result.market_report_url?.split('/').pop()),
      icon: FileText,
      color: 'text-purple-600 bg-purple-100'
    });
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Success Message */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Generation Complete!</h3>
            <p className="text-sm text-gray-600">Session ID: {result.session_id}</p>
          </div>
        </div>
        
        {result.refined_prompt && (
          <div className="bg-gray-50 rounded-xl p-4">
            <h4 className="font-medium text-gray-900 mb-2">Refined Prompt:</h4>
            <p className="text-sm text-gray-700">{result.refined_prompt}</p>
          </div>
        )}
      </div>

      {/* Downloads Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {downloadItems.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 hover:shadow-2xl transition-shadow"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.color}`}>
                <item.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
            </div>
            
            <motion.a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-center space-x-2 py-3 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium hover:from-indigo-700 hover:to-purple-700 transition-all"
            >
              <Download size={18} />
              <span>Download</span>
            </motion.a>
          </motion.div>
        ))}
      </div>

      {/* Preview Section */}
      {result.generated_image_url && (
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Preview</h3>
          <div className="flex justify-center">
            <img
              src={getDownloadUrl(result.session_id, result.generated_image_url.split('/').pop())}
              alt="Generated 3D model preview"
              className="max-w-full h-auto rounded-xl shadow-lg"
              style={{ maxHeight: '400px' }}
            />
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default ProcessResults;