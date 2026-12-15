import mongoose from 'mongoose';
import asyncHandler from '../utils/asyncHandler.js';

/**
 * Health check endpoint to verify server and database status.
 */
export const healthCheck = asyncHandler(async (req, res) => {
  const dbStateMap = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };

  res.status(200).json({
    success: true,
    message: 'Server is healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    database: dbStateMap[mongoose.connection.readyState] || 'unknown',
  });
});
