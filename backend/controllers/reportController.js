import Report from '../models/Report.js';
import path from 'path';
import fs from 'fs';

// @desc    Upload a medical report
// @route   POST /api/reports/upload
// @access  Private
export const uploadReport = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      });
    }

    const { title, description } = req.body;
    const file = req.file;

    const report = new Report({
      userId: req.user._id,
      title: title || file.originalname,
      description: description || '',
      filePath: file.path,
      fileName: file.originalname,
      fileSize: file.size,
      fileType: file.mimetype
    });

    await report.save();

    res.status(201).json({
      success: true,
      message: 'Report uploaded successfully',
      data: {
        report: {
          id: report._id,
          title: report.title,
          description: report.description,
          fileName: report.fileName,
          fileSize: report.fileSize,
          fileType: report.fileType,
          uploadDate: report.uploadDate
        }
      }
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during upload',
      error: error.message
    });
  }
};

// @desc    Get all reports for a user
// @route   GET /api/reports/all
// @access  Private
export const getAllReports = async (req, res) => {
  try {
    const reports = await Report.find({ userId: req.user._id })
      .sort({ uploadDate: -1 })
      .select('-filePath');

    res.status(200).json({
      success: true,
      message: 'Reports retrieved successfully',
      data: {
        reports,
        count: reports.length
      }
    });
  } catch (error) {
    console.error('Get reports error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching reports',
      error: error.message
    });
  }
};

// @desc    Get single report by ID
// @route   GET /api/reports/:id
// @access  Private
export const getReportById = async (req, res) => {
  try {
    const { id } = req.params;

    const report = await Report.findOne({
      _id: id,
      userId: req.user._id
    });

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Report retrieved successfully',
      data: {
        report: {
          id: report._id,
          title: report.title,
          description: report.description,
          fileName: report.fileName,
          fileSize: report.fileSize,
          fileType: report.fileType,
          uploadDate: report.uploadDate,
          aiAnalysis: report.aiAnalysis,
          isAnalyzed: report.isAnalyzed
        }
      }
    });
  } catch (error) {
    console.error('Get report error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching report',
      error: error.message
    });
  }
};

// @desc    Analyze report with AI (placeholder)
// @route   POST /api/ai/analyze
// @access  Private
export const analyzeReport = async (req, res) => {
  try {
    const { reportId } = req.body;

    if (!reportId) {
      return res.status(400).json({
        success: false,
        message: 'Report ID is required'
      });
    }

    const report = await Report.findOne({
      _id: reportId,
      userId: req.user._id
    });

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found'
      });
    }

    // Placeholder AI analysis - replace with actual Gemini API integration
    const mockAnalysis = `
    AI Analysis Results:
    
    Document Type: Medical Report
    Key Findings:
    - Blood pressure: Normal range
    - Heart rate: Within normal limits
    - Cholesterol levels: Slightly elevated
    - Recommendations: Regular exercise and dietary modifications suggested
    
    Note: This is a placeholder analysis. Integrate with Gemini API for actual AI processing.
    `;

    // Update report with analysis
    report.aiAnalysis = mockAnalysis;
    report.isAnalyzed = true;
    await report.save();

    res.status(200).json({
      success: true,
      message: 'Report analysis completed',
      data: {
        analysis: mockAnalysis,
        reportId: report._id,
        isAnalyzed: true
      }
    });
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during analysis',
      error: error.message
    });
  }
};

