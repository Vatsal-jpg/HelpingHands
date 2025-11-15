// components/CertificateGenerator.jsx
import { jsPDF } from 'jspdf';

export const generateCertificate = (volunteerName, eventDetails) => {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  // Background gradient
  doc.setFillColor(240, 248, 255);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');
  
  // Blue decorative border
  doc.setDrawColor(30, 64, 175);
  doc.setLineWidth(2);
  doc.rect(10, 10, pageWidth - 20, pageHeight - 20);

  // Green accent line
  doc.setDrawColor(34, 197, 94);
  doc.setLineWidth(3);
  doc.line(20, 30, pageWidth - 20, 30);

  // Title
  doc.setFontSize(32);
  doc.setTextColor(30, 64, 175);
  doc.setFont('helvetica', 'bold');
  doc.text('CERTIFICATE OF APPRECIATION', pageWidth / 2, 50, { align: 'center' });

  // Subtitle
  doc.setFontSize(16);
  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'normal');
  doc.text('Presented to', pageWidth / 2, 70, { align: 'center' });

  // Volunteer Name
  doc.setFontSize(28);
  doc.setTextColor(30, 64, 175);
  doc.setFont('helvetica', 'bold');
  doc.text(volunteerName.toUpperCase(), pageWidth / 2, 95, { align: 'center' });

  // Recognition text
  doc.setFontSize(14);
  doc.setTextColor(71, 85, 105);
  doc.setFont('helvetica', 'normal');
  const recognitionText = `for outstanding volunteer service and dedication in`;
  doc.text(recognitionText, pageWidth / 2, 115, { align: 'center' });

  // Event Name
  doc.setFontSize(18);
  doc.setTextColor(34, 197, 94);
  doc.setFont('helvetica', 'bold');
  doc.text(`"${eventDetails.name}"`, pageWidth / 2, 130, { align: 'center' });

  // Event details
  doc.setFontSize(12);
  doc.setTextColor(71, 85, 105);
  doc.setFont('helvetica', 'normal');
  
  const eventDate = new Date(eventDetails.startDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  const location = [eventDetails.location, eventDetails.city, eventDetails.country]
    .filter(Boolean).join(', ');
  
  doc.text(`Event Date: ${eventDate}`, pageWidth / 2, 150, { align: 'center' });
  doc.text(`Location: ${location}`, pageWidth / 2, 160, { align: 'center' });
  
  if (eventDetails.hours) {
    doc.text(`Volunteer Hours: ${eventDetails.hours}`, pageWidth / 2, 170, { align: 'center' });
  }

  // Organization section
  doc.setFontSize(10);
  doc.setTextColor(100, 116, 139);
  
  // Left organization info
  if (eventDetails.organizerName || eventDetails.organizer?.name) {
    const orgName = eventDetails.organizerName || eventDetails.organizer?.name;
    doc.text('Organization:', 40, pageHeight - 40);
    doc.setFont('helvetica', 'bold');
    doc.text(orgName, 40, pageHeight - 30);
  }

  // Right date issued
  doc.setFont('helvetica', 'normal');
  const issuedDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  doc.text('Date Issued:', pageWidth - 60, pageHeight - 40);
  doc.setFont('helvetica', 'bold');
  doc.text(issuedDate, pageWidth - 60, pageHeight - 30);

  // Certificate ID
  doc.setFontSize(8);
  doc.setTextColor(156, 163, 175);
  const certId = `CERT-${eventDetails._id.slice(-8)}-${Date.now().toString(36)}`;
  doc.text(`Certificate ID: ${certId}`, pageWidth / 2, pageHeight - 10, { align: 'center' });

  // Save the PDF
  const fileName = `Certificate_${volunteerName.replace(/\s+/g, '_')}_${eventDetails.name.replace(/\s+/g, '_')}.pdf`;
  doc.save(fileName);
};