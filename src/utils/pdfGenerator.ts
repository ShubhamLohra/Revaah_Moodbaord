import { type DecorationImage, type Event } from '../services/api';

export interface CoupleDetails {
  coupleName: string;
  venue: string;
  dateRange: string;
}

export interface PDFGenerationData {
  event: Event;
  imagesByType: Record<string, DecorationImage[]>;
  coupleDetails?: CoupleDetails;
}

export class ProfessionalPDFGenerator {
  private static loadTemplate(): string {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Revaah Moodboard</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Inter:wght@300;400;500;600&display=swap');
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Inter', sans-serif;
            background: #ffffff;
            color: #2d3748;
            line-height: 1.6;
        }
        
        .moodboard-container {
            width: 210mm;
            min-height: 297mm;
            background: linear-gradient(135deg, #faf8f5 0%, #f5f1eb 50%, #fef9f3 100%);
            position: relative;
            overflow: hidden;
        }
        
        .moodboard-container::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: 
                radial-gradient(circle at 20% 20%, rgba(236, 72, 153, 0.03) 0%, transparent 50%),
                radial-gradient(circle at 80% 80%, rgba(251, 191, 36, 0.03) 0%, transparent 50%),
                radial-gradient(circle at 40% 60%, rgba(34, 197, 94, 0.02) 0%, transparent 50%);
            pointer-events: none;
        }
        
        /* Cover Page Styles */
        .cover-page {
            width: 100%;
            height: 297mm;
            background: linear-gradient(135deg, #ec4899 0%, #be185d 100%);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            position: relative;
            color: white;
            text-align: center;
            padding: 40mm;
        }
        
        .cover-page::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="25" cy="25" r="1" fill="rgba(255,255,255,0.1)"/><circle cx="75" cy="75" r="1" fill="rgba(255,255,255,0.05)"/><circle cx="50" cy="10" r="0.5" fill="rgba(255,255,255,0.08)"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
            opacity: 0.3;
        }
        
        .cover-title {
            font-family: 'Playfair Display', serif;
            font-size: 48px;
            font-weight: 900;
            margin-bottom: 20px;
            text-shadow: 0 4px 8px rgba(0,0,0,0.3);
            position: relative;
            z-index: 1;
        }
        
        .cover-subtitle {
            font-size: 24px;
            font-weight: 300;
            margin-bottom: 30px;
            opacity: 0.9;
            position: relative;
            z-index: 1;
        }
        
        .cover-date {
            font-size: 18px;
            font-weight: 400;
            opacity: 0.8;
            position: relative;
            z-index: 1;
        }
        
        .cover-decoration {
            position: absolute;
            bottom: 40px;
            left: 50%;
            transform: translateX(-50%);
            width: 200px;
            height: 2px;
            background: rgba(255,255,255,0.5);
            position: relative;
            z-index: 1;
        }
        
        .cover-decoration::before,
        .cover-decoration::after {
            content: '';
            position: absolute;
            width: 8px;
            height: 8px;
            background: white;
            border-radius: 50%;
            top: -3px;
        }
        
        .cover-decoration::before {
            left: -4px;
        }
        
        .cover-decoration::after {
            right: -4px;
        }
        
        /* Couple Details Page */
        .couple-page {
            width: 100%;
            height: 297mm;
            background: #ffffff;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            position: relative;
            border: 2px solid #e2e8f0;
            padding: 40mm;
        }
        
        .couple-name {
            font-family: 'Playfair Display', serif;
            font-size: 42px;
            font-weight: 700;
            color: #2d3748;
            margin-bottom: 30px;
            text-align: center;
            letter-spacing: 2px;
        }
        
        .couple-venue {
            font-size: 28px;
            font-weight: 500;
            color: #4a5568;
            margin-bottom: 20px;
            text-align: center;
            letter-spacing: 1px;
        }
        
        .couple-date {
            font-size: 24px;
            font-weight: 400;
            color: #718096;
            text-align: center;
            letter-spacing: 1px;
        }
        
        /* Decoration Section Pages */
         .decoration-page {
             width: 100%;
             min-height: 297mm;
             background: linear-gradient(135deg, #fefcfb 0%, #faf8f5 100%);
             position: relative;
             margin-bottom: 20px;
             border-radius: 8px;
             overflow: hidden;
             box-shadow: 0 4px 20px rgba(0,0,0,0.08);
         }
         
         .decoration-page:not(:last-child) {
             page-break-after: always;
         }
        
        .decoration-page::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: 
                radial-gradient(circle at 10% 10%, rgba(236, 72, 153, 0.02) 0%, transparent 40%),
                radial-gradient(circle at 90% 90%, rgba(251, 191, 36, 0.02) 0%, transparent 40%);
            pointer-events: none;
        }
        
        .decoration-header {
            background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
            padding: 40px 50px;
            border-bottom: 4px solid #ec4899;
            position: relative;
            overflow: hidden;
        }
        
        .decoration-header::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 20"><path d="M0,10 Q25,0 50,10 T100,10" stroke="rgba(236,72,153,0.1)" stroke-width="2" fill="none"/></svg>') repeat-x;
            opacity: 0.5;
        }
        
        .decoration-title {
            font-family: 'Playfair Display', serif;
            font-size: 36px;
            font-weight: 700;
            color: #2d3748;
            text-align: center;
            position: relative;
            z-index: 1;
        }
        
        .decoration-subtitle {
            font-size: 16px;
            color: #718096;
            text-align: center;
            margin-top: 10px;
            position: relative;
            z-index: 1;
        }
        
        .images-container {
            padding: 50px;
            display: flex;
            flex-wrap: wrap;
            gap: 25px;
            justify-content: center;
            align-items: center;
            min-height: calc(297mm - 140px);
            position: relative;
        }
        
        .images-container::before {
            content: '';
            position: absolute;
            top: 20px;
            left: 20px;
            right: 20px;
            bottom: 20px;
            border: 2px dashed rgba(236, 72, 153, 0.1);
            border-radius: 12px;
            pointer-events: none;
        }
        
        .single-image {
            max-width: 85%;
            max-height: 85%;
            object-fit: cover;
            border-radius: 16px;
            box-shadow: 
                0 25px 50px rgba(0,0,0,0.15),
                0 0 0 1px rgba(255,255,255,0.8),
                0 0 0 3px rgba(236, 72, 153, 0.1);
            transition: transform 0.3s ease;
            position: relative;
            z-index: 2;
        }
        
        .single-image::before {
            content: '';
            position: absolute;
            top: -5px;
            left: -5px;
            right: -5px;
            bottom: -5px;
            background: linear-gradient(45deg, rgba(236, 72, 153, 0.1), rgba(251, 191, 36, 0.1));
            border-radius: 20px;
            z-index: -1;
        }
        
        .two-images {
            display: flex;
            gap: 30px;
            width: 100%;
            justify-content: center;
            align-items: center;
        }
        
        .two-images img {
            flex: 1;
            max-width: 45%;
            height: 220px;
            object-fit: cover;
            border-radius: 16px;
            box-shadow: 
                0 20px 40px rgba(0,0,0,0.12),
                0 0 0 1px rgba(255,255,255,0.9),
                0 0 0 2px rgba(236, 72, 153, 0.08);
            position: relative;
            z-index: 2;
        }
        
        .two-images img:nth-child(1) {
            transform: rotate(-2deg);
        }
        
        .two-images img:nth-child(2) {
            transform: rotate(2deg);
        }
        
        .three-images {
            display: flex;
            gap: 25px;
            width: 100%;
            justify-content: center;
            align-items: flex-start;
        }
        
        .three-images .large-image {
            flex: 2;
            height: 280px;
            object-fit: cover;
            border-radius: 18px;
            box-shadow: 
                0 25px 50px rgba(0,0,0,0.18),
                0 0 0 1px rgba(255,255,255,0.9),
                0 0 0 3px rgba(236, 72, 153, 0.1);
            position: relative;
            z-index: 3;
            transform: rotate(-1deg);
        }
        
        .three-images .small-images {
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 20px;
        }
        
        .three-images .small-images img {
            width: 100%;
            height: 125px;
            object-fit: cover;
            border-radius: 12px;
            box-shadow: 
                0 15px 30px rgba(0,0,0,0.12),
                0 0 0 1px rgba(255,255,255,0.8),
                0 0 0 2px rgba(251, 191, 36, 0.1);
            position: relative;
            z-index: 2;
        }
        
        .three-images .small-images img:nth-child(1) {
            transform: rotate(1.5deg);
        }
        
        .three-images .small-images img:nth-child(2) {
            transform: rotate(-1deg);
        }
        
        .grid-images {
            display: grid;
            gap: 20px;
            width: 100%;
            padding: 10px;
        }
        
        .grid-2x2 {
            grid-template-columns: repeat(2, 1fr);
        }
        
        .grid-2x3 {
            grid-template-columns: repeat(2, 1fr);
            grid-template-rows: repeat(3, 160px);
        }
        
        .grid-3x3 {
            grid-template-columns: repeat(3, 1fr);
            grid-template-rows: repeat(3, 130px);
        }
        
        .grid-images img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            border-radius: 12px;
            box-shadow: 
                0 12px 24px rgba(0,0,0,0.1),
                0 0 0 1px rgba(255,255,255,0.8),
                0 0 0 2px rgba(236, 72, 153, 0.05);
            position: relative;
            z-index: 1;
            transition: transform 0.3s ease;
        }
        
        .grid-images img:nth-child(odd) {
            transform: rotate(0.5deg);
        }
        
        .grid-images img:nth-child(even) {
            transform: rotate(-0.5deg);
        }
        
        .grid-images img:nth-child(3n) {
            transform: rotate(1deg);
        }
        
        /* Decorative Elements */
        .page-number {
            position: absolute;
            bottom: 25px;
            right: 35px;
            font-size: 11px;
            color: #a0aec0;
            font-weight: 300;
            background: rgba(255,255,255,0.8);
            padding: 4px 8px;
            border-radius: 12px;
            border: 1px solid rgba(236, 72, 153, 0.1);
        }
        
        .corner-decoration {
            position: absolute;
            top: 25px;
            right: 25px;
            width: 50px;
            height: 50px;
            border: 2px solid #ec4899;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            color: #ec4899;
            font-weight: 700;
            background: rgba(255,255,255,0.9);
            box-shadow: 0 4px 12px rgba(236, 72, 153, 0.2);
        }
        
        /* Bohemian-style decorative elements */
        .decoration-page::after {
            content: '';
            position: absolute;
            top: 15px;
            left: 15px;
            width: 30px;
            height: 30px;
            background: linear-gradient(45deg, rgba(236, 72, 153, 0.1), rgba(251, 191, 36, 0.1));
            border-radius: 50%;
            z-index: 1;
        }
        
        .images-container::after {
            content: '';
            position: absolute;
            bottom: 20px;
            right: 20px;
            width: 40px;
            height: 40px;
            background: linear-gradient(135deg, rgba(34, 197, 94, 0.1), rgba(251, 191, 36, 0.1));
            border-radius: 8px;
            z-index: 1;
        }
        
        /* Floating decorative elements */
        .decoration-page .floating-element-1 {
            position: absolute;
            top: 10%;
            left: 5%;
            width: 20px;
            height: 20px;
            background: linear-gradient(45deg, rgba(236, 72, 153, 0.15), rgba(251, 191, 36, 0.15));
            border-radius: 50%;
            z-index: 1;
        }
        
        .decoration-page .floating-element-2 {
            position: absolute;
            top: 70%;
            right: 8%;
            width: 15px;
            height: 15px;
            background: linear-gradient(135deg, rgba(34, 197, 94, 0.15), rgba(236, 72, 153, 0.15));
            border-radius: 3px;
            z-index: 1;
        }
        
        .decoration-page .floating-element-3 {
            position: absolute;
            bottom: 15%;
            left: 10%;
            width: 25px;
            height: 25px;
            background: linear-gradient(45deg, rgba(251, 191, 36, 0.15), rgba(34, 197, 94, 0.15));
            border-radius: 6px;
            z-index: 1;
        }
        
        /* Print Styles */
        @media print {
            .moodboard-container {
                width: 210mm;
                height: 297mm;
            }
            
            .decoration-page {
                page-break-after: always;
            }
            
            .cover-page,
            .couple-page {
                page-break-after: always;
            }
        }
    </style>
</head>
<body>
    <div class="moodboard-container" id="moodboard-container">
        <!-- Content will be dynamically inserted here -->
    </div>
</body>
</html>`;
  }

  private static generateCoverPageHTML(event: Event, coupleDetails?: CoupleDetails): string {
    if (coupleDetails && (coupleDetails.coupleName || coupleDetails.venue || coupleDetails.dateRange)) {
      // Couple details page
      return `
        <div class="couple-page">
          <div class="corner-decoration">${event.name.charAt(0)}</div>
          <h1 class="couple-name">${coupleDetails.coupleName.toUpperCase()}</h1>
          ${coupleDetails.venue ? `<h2 class="couple-venue">${coupleDetails.venue.toUpperCase()}</h2>` : ''}
          ${coupleDetails.dateRange ? `<h3 class="couple-date">${coupleDetails.dateRange.toUpperCase()}</h3>` : ''}
        </div>
      `;
    } else {
      // Event cover page
      return `
        <div class="cover-page">
          <h1 class="cover-title">${event.name.toUpperCase()}</h1>
          <h2 class="cover-subtitle">DECORATION MOODBOARD</h2>
          <h3 class="cover-date">${new Date().toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          }).toUpperCase()}</h3>
          <div class="cover-decoration"></div>
        </div>
      `;
    }
  }

  private static generateDecorationSectionHTML(decorationType: string, images: DecorationImage[], pageNumber: number): string {
    let imagesHTML = '';

    // Debug: Log image information
    console.log(`Generating HTML for decoration type: ${decorationType}`);
    console.log(`Number of images: ${images.length}`);
    images.forEach((img, index) => {
      console.log(`Image ${index + 1}:`, {
        name: img.name,
        imageUrl: img.imageUrl,
        description: img.description
      });
    });

    if (images.length === 1) {
      imagesHTML = `
        <div class="images-container">
          <img src="${images[0].imageUrl}" alt="${images[0].name}" class="single-image" />
        </div>
      `;
    } else if (images.length === 2) {
      imagesHTML = `
        <div class="images-container">
          <div class="two-images">
            ${images.map(img => `<img src="${img.imageUrl}" alt="${img.name}" />`).join('')}
          </div>
        </div>
      `;
    } else if (images.length === 3) {
      imagesHTML = `
        <div class="images-container">
          <div class="three-images">
            <img src="${images[0].imageUrl}" alt="${images[0].name}" class="large-image" />
            <div class="small-images">
              ${images.slice(1).map(img => `<img src="${img.imageUrl}" alt="${img.name}" />`).join('')}
            </div>
          </div>
        </div>
      `;
    } else if (images.length === 4) {
      imagesHTML = `
        <div class="images-container">
          <div class="grid-images grid-2x2">
            ${images.map(img => `<img src="${img.imageUrl}" alt="${img.name}" />`).join('')}
          </div>
        </div>
      `;
    } else if (images.length <= 6) {
      imagesHTML = `
        <div class="images-container">
          <div class="grid-images grid-2x3">
            ${images.map(img => `<img src="${img.imageUrl}" alt="${img.name}" />`).join('')}
          </div>
        </div>
      `;
    } else if (images.length <= 9) {
      imagesHTML = `
        <div class="images-container">
          <div class="grid-images grid-3x3">
            ${images.map(img => `<img src="${img.imageUrl}" alt="${img.name}" />`).join('')}
          </div>
        </div>
      `;
    } else {
      // For more than 9 images, create multiple pages
      const imagesPerPage = 9;
      const pages = [];
      for (let i = 0; i < images.length; i += imagesPerPage) {
        const pageImages = images.slice(i, i + imagesPerPage);
        pages.push(`
          <div class="decoration-page">
            <div class="decoration-header">
              <h1 class="decoration-title">${decorationType.toUpperCase()}</h1>
              <p class="decoration-subtitle">Part ${Math.floor(i / imagesPerPage) + 1} of ${Math.ceil(images.length / imagesPerPage)}</p>
            </div>
            <div class="images-container">
              <div class="grid-images grid-3x3">
                ${pageImages.map(img => `<img src="${img.imageUrl}" alt="${img.name}" />`).join('')}
              </div>
            </div>
            <div class="page-number">Page ${pageNumber + Math.floor(i / imagesPerPage)}</div>
          </div>
        `);
      }
      return pages.join('');
    }

    return `
      <div class="decoration-page">
        <div class="floating-element-1"></div>
        <div class="floating-element-2"></div>
        <div class="floating-element-3"></div>
        <div class="decoration-header">
          <h1 class="decoration-title">${decorationType.toUpperCase()}</h1>
          <p class="decoration-subtitle">${images.length} ${images.length === 1 ? 'Option' : 'Options'} Available</p>
        </div>
        ${imagesHTML}
        <div class="page-number">Page ${pageNumber}</div>
      </div>
    `;
  }

  public static async generatePDF(data: PDFGenerationData): Promise<Blob> {
    try {
      // Load the HTML template
      const template = this.loadTemplate();
      
      // Generate cover page
      const coverPageHTML = this.generateCoverPageHTML(data.event, data.coupleDetails);
      
      // Generate decoration sections
      const decorationTypes = Object.keys(data.imagesByType);
      let decorationPagesHTML = '';
      let pageNumber = data.coupleDetails && (data.coupleDetails.coupleName || data.coupleDetails.venue || data.coupleDetails.dateRange) ? 2 : 2;
      
      decorationTypes.forEach((decorationType) => {
        const images = data.imagesByType[decorationType];
        decorationPagesHTML += this.generateDecorationSectionHTML(decorationType, images, pageNumber);
        pageNumber++;
      });
      
      // Combine all HTML
      const fullHTML = template.replace(
        '<div class="moodboard-container" id="moodboard-container">',
        `<div class="moodboard-container" id="moodboard-container">
          ${coverPageHTML}
          ${decorationPagesHTML}`
      );
      
      // Create a blob URL for the HTML
      const blob = new Blob([fullHTML], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      
      // Open in new window for printing (fallback method)
      const printWindow = window.open(url, '_blank');
      if (printWindow) {
        printWindow.onload = () => {
          setTimeout(() => {
            printWindow.print();
          }, 1000);
        };
      }
      
      // Return the HTML content as blob for potential server-side processing
      return blob;
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      throw new Error('Failed to generate professional PDF');
    }
  }

  // Beautiful HTML-to-PDF generation with direct download
  public static async generatePDFAdvanced(data: PDFGenerationData): Promise<void> {
    try {
      console.log('Starting beautiful HTML-to-PDF generation...');
      
      // Create beautiful HTML content
      const template = this.loadTemplate();
      const coverPageHTML = this.generateCoverPageHTML(data.event, data.coupleDetails);
      
      const decorationTypes = Object.keys(data.imagesByType);
      let decorationPagesHTML = '';
      let pageNumber = data.coupleDetails && (data.coupleDetails.coupleName || data.coupleDetails.venue || data.coupleDetails.dateRange) ? 2 : 2;
      
      decorationTypes.forEach((decorationType) => {
        const images = data.imagesByType[decorationType];
        decorationPagesHTML += this.generateDecorationSectionHTML(decorationType, images, pageNumber);
        pageNumber++;
      });
      
      const fullHTML = template.replace(
        '<div class="moodboard-container" id="moodboard-container">',
        `<div class="moodboard-container" id="moodboard-container">
          ${coverPageHTML}
          ${decorationPagesHTML}`
      );
      
      // Create a temporary div to render the HTML
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = fullHTML;
      tempDiv.style.position = 'fixed';
      tempDiv.style.left = '0px';
      tempDiv.style.top = '0px';
      tempDiv.style.width = '794px'; // A4 width
      tempDiv.style.overflow = 'visible';
      tempDiv.style.zIndex = '9999';
      tempDiv.style.visibility = 'visible';
      tempDiv.style.opacity = '1';
      tempDiv.style.display = 'block';
      tempDiv.style.background = '#ffffff';
      
      document.body.appendChild(tempDiv);
      
      // Convert images to base64 to avoid CORS issues
      const images = tempDiv.querySelectorAll('img');
      console.log(`Found ${images.length} images in the HTML`);
      
      const imagePromises = Array.from(images).map(async (img, index) => {
        console.log(`Image ${index + 1} src:`, img.src);
        
        try {
          // Convert image to base64
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          const tempImg = new Image();
          
          tempImg.crossOrigin = 'anonymous';
          
          await new Promise((resolve) => {
            tempImg.onload = () => {
              canvas.width = tempImg.naturalWidth;
              canvas.height = tempImg.naturalHeight;
              ctx?.drawImage(tempImg, 0, 0);
              
              // Convert to base64
              const base64 = canvas.toDataURL('image/jpeg', 0.8);
              img.src = base64;
              console.log(`Image ${index + 1} converted to base64 successfully`);
              resolve(true);
            };
            
            tempImg.onerror = () => {
              console.error(`Image ${index + 1} failed to load for conversion:`, img.src);
              resolve(true); // Continue even if this image fails
            };
            
            tempImg.src = img.src;
          });
          
        } catch (error) {
          console.error(`Error converting image ${index + 1}:`, error);
        }
      });
      
      await Promise.all(imagePromises);
      
      // Force reflow
      tempDiv.offsetHeight;
      
      // Wait a bit more for rendering
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Force reflow again
      tempDiv.offsetHeight;
      
      // Use html2canvas to convert HTML to image
      const { default: html2canvas } = await import('html2canvas');
      const canvas = await html2canvas(tempDiv, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        width: 794,
        height: tempDiv.scrollHeight,
        scrollX: 0,
        scrollY: 0,
        windowWidth: 794,
        windowHeight: tempDiv.scrollHeight,
        foreignObjectRendering: true,
        removeContainer: false,
        imageTimeout: 15000
      });
      
      // Convert canvas to PDF using jsPDF
      const { jsPDF } = await import('jspdf');
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      let heightLeft = imgHeight;
      let position = 0;
      
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      
      // Clean up
      document.body.removeChild(tempDiv);
      
      // Download the PDF
      const fileName = `${data.event.name.toLowerCase().replace(/\s/g, '_')}_moodboard.pdf`;
      pdf.save(fileName);
      console.log('Beautiful PDF downloaded successfully:', fileName);
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      
      // Fallback: Create a simple text-based PDF
      try {
        console.log('Creating fallback text-based PDF...');
        const { jsPDF } = await import('jspdf');
        const pdf = new jsPDF('p', 'mm', 'a4');
        
        // Add cover page
        pdf.setFontSize(24);
        pdf.text(data.event.name.toUpperCase(), 105, 50, { align: 'center' });
        pdf.setFontSize(16);
        pdf.text('DECORATION MOODBOARD', 105, 70, { align: 'center' });
        
        if (data.coupleDetails && (data.coupleDetails.coupleName || data.coupleDetails.venue || data.coupleDetails.dateRange)) {
          pdf.addPage();
          pdf.setFontSize(20);
          pdf.text(data.coupleDetails.coupleName.toUpperCase(), 105, 50, { align: 'center' });
          if (data.coupleDetails.venue) {
            pdf.setFontSize(16);
            pdf.text(data.coupleDetails.venue.toUpperCase(), 105, 70, { align: 'center' });
          }
          if (data.coupleDetails.dateRange) {
            pdf.setFontSize(14);
            pdf.text(data.coupleDetails.dateRange.toUpperCase(), 105, 90, { align: 'center' });
          }
        }
        
        // Add decoration sections
        const decorationTypes = Object.keys(data.imagesByType);
        decorationTypes.forEach((decorationType, index) => {
          if (index > 0 || (data.coupleDetails && (data.coupleDetails.coupleName || data.coupleDetails.venue || data.coupleDetails.dateRange))) {
            pdf.addPage();
          }
          
          pdf.setFontSize(18);
          pdf.text(decorationType.toUpperCase(), 20, 30);
          
          const images = data.imagesByType[decorationType];
          let yPosition = 50;
          images.forEach((image, imgIndex) => {
            pdf.setFontSize(12);
            pdf.text(`${imgIndex + 1}. ${image.name}`, 30, yPosition);
            yPosition += 10;
          });
        });
        
        const fileName = `${data.event.name.toLowerCase().replace(/\s/g, '_')}_moodboard.pdf`;
        pdf.save(fileName);
        console.log('Fallback PDF generated successfully');
        
      } catch (fallbackError) {
        console.error('Fallback PDF generation failed:', fallbackError);
        throw new Error('Failed to generate PDF with all methods');
      }
    }
  }
}
