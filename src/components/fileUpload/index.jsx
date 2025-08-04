import React, { useState } from "react";
import { PDFDocument } from "pdf-lib";
import { Typography, Box } from "@mui/material";
import medlinkLogo from "../../assets/medlink.png";
import CustomButton from "../atoms/customButton";

const FileUpload = ({ title, error = false, onChange }) => {
  const [fileName, setFileName] = useState("No file chosen");
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file) => {
    if (file) {
      setFileName(file.name);
      const event = { target: { files: [file] } };
      onChange(event);
    }
  };

  const processPdfWithWatermark = async (file) => {
    const arrayBuffer = await file.arrayBuffer();
    const pdfDoc = await PDFDocument.load(arrayBuffer);

    const watermarkUrl = medlinkLogo;
    const watermarkImageBytes = await fetch(watermarkUrl).then((res) =>
      res.arrayBuffer()
    );
    const watermarkImage = await pdfDoc.embedPng(watermarkImageBytes);

    const pages = pdfDoc.getPages();
    const watermarkWidth = 1000;
    const watermarkHeight = 500;

    pages.forEach((page) => {
      const { width, height } = page.getSize();
      const xPosition = width / 2 - watermarkWidth / 2;
      const yPosition = height / 2 - watermarkHeight / 2;

      page.drawImage(watermarkImage, {
        x: xPosition,
        y: yPosition,
        width: watermarkWidth,
        height: watermarkHeight,
        opacity: 0.2,
      });
    });

    const modifiedPdfBytes = await pdfDoc.save();
    return new File([modifiedPdfBytes], file.name, {
      type: "application/pdf",
    });
  };

  const handleChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const watermarkedFile = await processPdfWithWatermark(file);
    handleFile(watermarkedFile);
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (!file) return;

    const watermarkedFile = await processPdfWithWatermark(file);
    handleFile(watermarkedFile);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  return (
    <Box>
      <label className="fw-semibold d-block text-start mb-1">{title}</label>
      <Box
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        sx={{
          display: "flex",
          alignItems: "center",
          border: `1px solid ${
            error ? "#d32f2f" : isDragging ? "#1976d2" : "#dee2e6"
          }`,
          borderRadius: "8px",
          overflow: "hidden",
          backgroundColor: isDragging ? "#e3f2fd" : "#f8f9fa",
          width: "100%",
          maxWidth: 500,
          minHeight: 40,
          transition: "all 0.2s ease",
        }}
      >
        <CustomButton
          component="label"
          variant="contained"
          sx={{
            bgcolor: "#64757c",
            color: "white",
            borderRadius: "8px 0 0 8px",
            "&:hover": {
              bgcolor: "#0f172a",
            },
            fontSize: "0.75rem",
            p: 1,
          }}
        >
          Choose File
          <input
            type="file"
            accept="application/pdf"
            hidden
            onChange={handleChange}
          />
        </CustomButton>
        <Typography
          sx={{
            padding: "10px 16px",
            flexGrow: 1,
            color: "#495057",
            fontSize: "0.875rem",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
          title={fileName}
        >
          {fileName}
        </Typography>
      </Box>
    </Box>
  );
};

export default FileUpload;
