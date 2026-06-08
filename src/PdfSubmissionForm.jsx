import React, { useState, useRef } from 'react';
import { FileText, Upload, Calendar, User, AlertCircle } from 'lucide-react';

export default function PdfSubmissionForm() {
  const [formData, setFormData] = useState({
    pdfFile: null,
    date: '',
    name: ''
  });
  
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  // 40 MB in Bytes
  const MAX_FILE_SIZE_BYTES = 41943040; 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
 
  
const handleFileChange = (e) => {
  const file = e.target.files?.[0];

  if (!file) return;

  const isPdf =
    file.type === "application/pdf" ||
    file.name.toLowerCase().endsWith(".pdf");

  if (!isPdf) {
    setError("Only PDF files are allowed.");
    e.target.value = "";
    return;
  }

  const MAX_SIZE = 40 * 1024 * 1024;

  if (file.size > MAX_SIZE) {
    setError("PDF size must be less than 40 MB.");
    e.target.value = "";
    return;
  }

  setError("");

  setFormData((prev) => ({
    ...prev,
    pdfFile: file,
  }));
};
  const triggerFileSelect = () => {
    fileInputRef.current.click();
  };

  const handleReset = () => {
    setFormData({ pdfFile: null, date: '', name: '' });
    setError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

 const handleSubmit = (e) => {
  e.preventDefault();

  if (!formData.pdfFile) {
    setError("Please upload a PDF file.");
    return;
  }

  if (!formData.date) {
    setError("Please select a date.");
    return;
  }

  if (!formData.name.trim()) {
    setError("Please enter your name.");
    return;
  }

  setError("");

  console.log("Submitted Data:", formData);
  alert("Form submitted successfully!");
};

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center py-10 px-4 font-sans text-[#1e293b]">
      <div className="w-16 h-16 bg-[#eefaf2] rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-[#d2f4dd]">
        <FileText className="w-8 h-8 text-[#48b973]" strokeWidth={2} />
      </div>

      <h1 className="text-3xl font-semibold tracking-tight mb-2 text-[#0f172a]">
        PDF Submission
      </h1>
      <p className="text-[#64748b] text-base mb-8 text-center">
        Upload your PDF and fill in the details
      </p>

      <form 
        onSubmit={handleSubmit}
        className="w-full max-w-xl bg-white rounded-[24px] border border-[#d7eadb] p-8 shadow-sm flex flex-col gap-6"
      >
        {error && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-[#64748b]">PDF File</label>
            <span className="text-xs text-[#94a3b8]">Max 40 MB</span>
          </div>
          
       <input
  ref={fileInputRef}
  type="file"
  accept=".pdf,application/pdf"
  onChange={handleFileChange}
  className="hidden"
/>
          
          <div onClick={triggerFileSelect}
className={`rounded-2xl cursor-pointer transition-all duration-200 ${
formData.pdfFile
? 'bg-[#edf4e8] border border-[#c7dec5] p-4'
: 'border-2 border-dashed border-[#c7e5c8] bg-[#f8fcf8] p-10 hover:bg-[#eefaf2] hover:border-[#7bcf90]'
}`}>
{formData.pdfFile ? (
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-xl bg-[#e7f6eb] flex items-center justify-center">
<FileText className="w-5 h-5 text-[#48b973]" />
</div>
<div>
<p className="text-sm text-[#475569]">{formData.pdfFile.name}</p>
<p className="text-xs text-[#94a3b8]">{(formData.pdfFile.size/1024).toFixed(1)} KB</p>
</div>
</div>
) : (
<div className="flex flex-col items-center">
<Upload className="w-10 h-10 text-[#7bcf90] mb-4" />
<p className="text-[#64748b]">Drag & drop your PDF here</p>
<p className="text-[#94a3b8] text-sm">or click to browse</p>
</div>
)}
</div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-[#64748b] flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-[#64748b]" /> Date
          </label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-[#cfe6d3] bg-white text-sm outline-none focus:border-[#7bcf90] focus:ring-2 focus:ring-[#dff3e4] transition-all text-[#334155]"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-[#64748b] flex items-center gap-1.5">
            <User className="w-4 h-4 text-[#64748b]" /> Name
          </label>
          <input
  type="text"
  name="name"
  placeholder="Enter your name"
  value={formData.name}
  onChange={handleChange}
  pattern="[A-Za-z ]+"
  title="Only letters and spaces are allowed"
  className="w-full px-4 py-3 rounded-xl border border-[#cfe6d3] bg-white text-sm outline-none placeholder-[#cbd5e1] focus:border-[#7bcf90] focus:ring-2 focus:ring-[#dff3e4] transition-all text-[#334155]"
  required
/>
        </div>

        <div className="flex gap-4 mt-2">
          <button
            type="button"
            onClick={handleReset}
            className="flex-1 py-3 px-4 rounded-xl border border-[#e2e8f0] bg-white text-sm font-medium text-[#64748b] hover:bg-slate-50 transition-colors duration-200"
          >
            Reset
          </button>
          
          <button
  type="submit"
  disabled={
    !formData.pdfFile ||
    !formData.date ||
    !formData.name.trim()
  }
  className={`flex-1 py-3 px-4 rounded-xl text-sm font-medium transition-all ${
    formData.pdfFile &&
    formData.date &&
    formData.name.trim()
      ? "bg-[#48b973] text-white hover:bg-[#3fa565]"
      : "bg-[#c6e6c8] text-white cursor-not-allowed"
  }`}
>
  Submit
</button>
        </div>
      </form>
    </div>
  );
}