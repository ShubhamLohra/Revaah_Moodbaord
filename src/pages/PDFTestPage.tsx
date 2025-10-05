import React from 'react';
import jsPDF from 'jspdf';

const PDFTestPage: React.FC = () => {
  const testPDFGeneration = () => {
    try {
      const pdf = new jsPDF();
      
      // Add title
      pdf.setFontSize(24);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Test PDF Generation', 20, 30);
      
      // Add content
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'normal');
      pdf.text('This is a test PDF to verify jsPDF is working correctly.', 20, 50);
      pdf.text('If you can open this PDF, the library is properly configured.', 20, 70);
      
      // Add current date
      pdf.text(`Generated on: ${new Date().toLocaleString()}`, 20, 90);
      
      // Save the PDF
      pdf.save('test-pdf.pdf');
      
      alert('Test PDF generated successfully! Check your downloads folder.');
    } catch (error) {
      console.error('PDF generation error:', error);
      alert('Failed to generate test PDF: ' + error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg text-center max-w-md">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">PDF Test Page</h1>
        <p className="text-gray-600 mb-6">
          Click the button below to test PDF generation functionality.
        </p>
        <button
          onClick={testPDFGeneration}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
        >
          Generate Test PDF
        </button>
      </div>
    </div>
  );
};

export default PDFTestPage;
