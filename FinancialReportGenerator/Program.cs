using System;
using DocumentFormat.OpenXml;
using DocumentFormat.OpenXml.Packaging;
using DocumentFormat.OpenXml.Wordprocessing;

namespace FinancialReportGenerator
{
    class Program
    {
        static void Main(string[] args)
        {
            // Example usage
            CreateSimpleReport("Kokoodi Corp", "P&L");
            Console.WriteLine("Report generated successfully!");
        }

        public static void CreateSimpleReport(string clientName, string reportType)
        {
            string filePath = "GeneratedReport.docx";

            using (WordprocessingDocument wordDoc = WordprocessingDocument.Create(filePath, WordprocessingDocumentType.Document))
            {
                MainDocumentPart mainPart = wordDoc.AddMainDocumentPart();
                mainPart.Document = new Document();
                Body body = new Body();

                Paragraph para = new Paragraph(new Run(new Text($"Report: {reportType} for Client: {clientName}")));
                body.Append(para);

                mainPart.Document.Append(body);
                mainPart.Document.Save();
            }
        }
    }
}