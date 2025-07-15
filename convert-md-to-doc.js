const fs = require('fs');
const path = require('path');
const MarkdownIt = require('markdown-it');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } = require('docx');

// Initialize markdown parser
const md = new MarkdownIt();

// File paths
const inputFile = path.join(__dirname, 'public', 'cv_jsperu_06_2025.md');
const outputFile = path.join(__dirname, 'public', 'cv_jsperu_06_2025.doc');

// Read markdown file
const markdownContent = fs.readFileSync(inputFile, 'utf8');

// Parse markdown to HTML
const htmlContent = md.render(markdownContent);

// Function to convert HTML-like content to docx elements
function convertToDocxElements(content) {
  const lines = content.split('\n');
  const elements = [];

  lines.forEach(line => {
    // Skip empty lines
    if (!line.trim()) return;

    // Process headings
    if (line.startsWith('# ')) {
      elements.push(new Paragraph({
        text: line.replace('# ', ''),
        heading: HeadingLevel.HEADING_1,
        thematicBreak: true
      }));
    } else if (line.startsWith('## ')) {
      elements.push(new Paragraph({
        text: line.replace('## ', ''),
        heading: HeadingLevel.HEADING_2
      }));
    } else if (line.startsWith('### ')) {
      elements.push(new Paragraph({
        text: line.replace('### ', ''),
        heading: HeadingLevel.HEADING_3
      }));
    } 
    // Process lists
    else if (line.startsWith('- ')) {
      elements.push(new Paragraph({
        text: line.replace('- ', '• '),
        indent: { left: 720 } // 0.5 inch indent
      }));
    } 
    // Process blockquotes
    else if (line.startsWith('> ')) {
      elements.push(new Paragraph({
        text: line.replace('> ', ''),
        indent: { left: 720 },
        style: 'Quote'
      }));
    }
    // Process horizontal rules
    else if (line.startsWith('---')) {
      elements.push(new Paragraph({
        thematicBreak: true
      }));
    }
    // Process regular paragraphs
    else {
      // Handle inline formatting
      const children = [];

      // Process the line for markdown formatting
      let currentText = '';
      let inBold = false;
      let inItalic = false;
      let inCode = false;
      let linkText = '';
      let inLinkText = false;
      let linkUrl = '';
      let inLinkUrl = false;

      for (let i = 0; i < line.length; i++) {
        const char = line[i];
        const nextChar = line[i + 1];

        // Handle bold with **
        if (char === '*' && nextChar === '*') {
          if (currentText) {
            children.push(new TextRun({
              text: currentText,
              bold: inBold,
              italics: inItalic
            }));
            currentText = '';
          }
          inBold = !inBold;
          i++; // Skip the next asterisk
          // Skip adding ** to the output
          continue;
        }
        // Handle italic with *
        else if (char === '*') {
          if (currentText) {
            children.push(new TextRun({
              text: currentText,
              bold: inBold,
              italics: inItalic
            }));
            currentText = '';
          }
          inItalic = !inItalic;
          // Skip adding * to the output
          continue;
        }
        // Handle code with backticks
        else if (char === '`') {
          if (currentText) {
            children.push(new TextRun({
              text: currentText,
              bold: inBold,
              italics: inItalic
            }));
            currentText = '';
          }
          inCode = !inCode;
          // Skip adding ` to the output
          continue;
        }
        // Handle links [text](url)
        else if (char === '[' && !inLinkText && !inLinkUrl) {
          if (currentText) {
            children.push(new TextRun({
              text: currentText,
              bold: inBold,
              italics: inItalic
            }));
            currentText = '';
          }
          inLinkText = true;
        }
        else if (char === ']' && inLinkText && !inLinkUrl && nextChar === '(') {
          inLinkText = false;
          inLinkUrl = true;
          i++; // Skip the opening parenthesis
        }
        else if (char === ')' && !inLinkText && inLinkUrl) {
          inLinkUrl = false;
          children.push(new TextRun({
            text: linkText,
            bold: inBold,
            italics: inItalic,
            style: "Hyperlink",
            underline: {}
          }));
          linkText = '';
          linkUrl = '';
        }
        else if (inLinkText) {
          linkText += char;
        }
        else if (inLinkUrl) {
          linkUrl += char;
        }
        else {
          currentText += char;
        }
      }

      // Add any remaining text
      if (currentText) {
        children.push(new TextRun({
          text: currentText,
          bold: inBold,
          italics: inItalic
        }));
      }

      // Create paragraph with all text runs
      if (children.length > 0) {
        elements.push(new Paragraph({
          children: children
        }));
      } else {
        elements.push(new Paragraph({
          text: line
        }));
      }
    }
  });

  return elements;
}

// Create a new document
const doc = new Document({
  sections: [
    {
      properties: {},
      children: convertToDocxElements(markdownContent)
    }
  ]
});

// Generate the document
Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync(outputFile, buffer);
  console.log(`Document created successfully at: ${outputFile}`);
}).catch(error => {
  console.error('Error creating document:', error);
});
