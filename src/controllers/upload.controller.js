const apiResponse = require("../utils/apiResponse");
const ApiError = require("../utils/ApiError");

const uploadFile = async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, "No file uploaded.");
  }

  const fileData = {
    originalName: req.file.originalname,
    fileName: req.file.filename,
    mimeType: req.file.mimetype,
    size: req.file.size,
    url: `/uploads/${req.params.type}/${req.file.filename}`,
  };

  return apiResponse({
    res,
    statusCode: 201,
    message: "File uploaded successfully.",
    data: fileData,
  });
};

module.exports = {
  uploadFile,
};
