import { Application, ApplicationStatus, ApplicationType } from "@/data/applications";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const exportToExcel = (applications: Application[], filename = "applications") => {
  const data = applications.map((app, index) => ({
    "No": index + 1,
    "Type": app.type,
    "Job Title": app.jobTitle,
    "Company": app.company,
    "Location": app.location,
    "Allowance (RM)": app.allowance || "-",
    "Platform": app.platform,
    "Application Date": app.applicationDate,
    "Deadline": app.deadline || "-",
    "Status": app.status,
    "Notes": app.notes || "-",
  }));

  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Applications");
  
  // Auto-size columns
  const colWidths = [
    { wch: 5 },  // No
    { wch: 12 }, // Type
    { wch: 40 }, // Job Title
    { wch: 35 }, // Company
    { wch: 25 }, // Location
    { wch: 15 }, // Allowance
    { wch: 15 }, // Platform
    { wch: 15 }, // Application Date
    { wch: 12 }, // Deadline
    { wch: 20 }, // Status
    { wch: 30 }, // Notes
  ];
  ws['!cols'] = colWidths;

  XLSX.writeFile(wb, `${filename}.xlsx`);
};

export const exportToPDF = (applications: Application[], filename = "applications") => {
  const doc = new jsPDF({ orientation: "landscape" });
  
  doc.setFontSize(16);
  doc.text("Job & Internship Applications", 14, 15);
  
  doc.setFontSize(10);
  doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 22);
  doc.text(`Total Applications: ${applications.length}`, 14, 28);

  const tableData = applications.map((app, index) => [
    index + 1,
    app.type,
    app.jobTitle.length > 30 ? app.jobTitle.substring(0, 30) + "..." : app.jobTitle,
    app.company.length > 25 ? app.company.substring(0, 25) + "..." : app.company,
    app.location.length > 20 ? app.location.substring(0, 20) + "..." : app.location,
    app.allowance || "-",
    app.platform,
    app.applicationDate,
    app.status,
  ]);

  autoTable(doc, {
    head: [["#", "Type", "Job Title", "Company", "Location", "Allowance", "Platform", "Applied", "Status"]],
    body: tableData,
    startY: 35,
    styles: { fontSize: 8, cellPadding: 2 },
    headStyles: { fillColor: [59, 130, 246], textColor: 255 },
    alternateRowStyles: { fillColor: [245, 247, 250] },
    columnStyles: {
      0: { cellWidth: 10 },
      1: { cellWidth: 20 },
      2: { cellWidth: 45 },
      3: { cellWidth: 40 },
      4: { cellWidth: 30 },
      5: { cellWidth: 20 },
      6: { cellWidth: 25 },
      7: { cellWidth: 20 },
      8: { cellWidth: 30 },
    },
  });

  doc.save(`${filename}.pdf`);
};

export const parseExcelImport = (file: File): Promise<Omit<Application, 'id' | 'createdAt' | 'updatedAt'>[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);
        
        const applications = jsonData.map((row: any) => {
          // Map common column names to our schema
          const type = (row['Type'] || row['type'] || 'Internship') as ApplicationType;
          const jobTitle = row['Job Title'] || row['jobTitle'] || row['Title'] || row['Position'] || '';
          const company = row['Company'] || row['company'] || '';
          const location = row['Location'] || row['location'] || '';
          const allowance = row['Allowance (RM)'] || row['Allowance'] || row['allowance'] || row['Salary'] || '';
          const platform = row['Platform'] || row['platform'] || row['Application Platform'] || row['Source'] || '';
          const applicationDate = row['Application Date'] || row['applicationDate'] || row['Applied'] || row['Date Applied'] || '';
          const deadline = row['Deadline'] || row['deadline'] || '';
          const status = (row['Status'] || row['status'] || row['Application Status'] || 'Applied (Pending)') as ApplicationStatus;
          const notes = row['Notes'] || row['notes'] || row['Notes / Follow-up'] || '';
          
          return {
            type: ['Job', 'Internship'].includes(type) ? type : 'Internship',
            jobTitle: String(jobTitle),
            company: String(company),
            location: String(location),
            allowance: String(allowance === '-' ? '' : allowance),
            platform: String(platform),
            applicationDate: String(applicationDate),
            deadline: String(deadline === '-' ? '' : deadline),
            status: status,
            notes: String(notes === '-' ? '' : notes),
          };
        }).filter((app: any) => app.jobTitle && app.company);
        
        resolve(applications);
      } catch (error) {
        reject(new Error('Failed to parse Excel file'));
      }
    };
    
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsArrayBuffer(file);
  });
};
