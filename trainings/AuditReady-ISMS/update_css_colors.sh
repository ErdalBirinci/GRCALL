cat << 'CSS_EOF' >> src/index.css

@layer base {
  /* Fix sidebar colors to be comic-friendly */
  aside {
    background-color: #3b82f6 !important; /* Bright blue sidebar */
  }
  
  aside a, aside button, aside div {
    color: #fff !important;
  }
  
  aside .text-slate-400 {
    color: #fff !important;
  }
  
  aside .hover\:bg-slate-800\/50:hover {
    background-color: #2563eb !important;
  }
  
  aside .bg-slate-800\/50 {
    background-color: #1e3a8a !important; /* Active item */
    border: 2px solid #000 !important;
    box-shadow: 2px 2px 0px 0px #000 !important;
  }
  
  header {
    background-color: #ef4444 !important; /* Red header */
    color: #fff !important;
  }
  header h1, header h2, header span, header div, header input {
    color: #000 !important;
  }
  
  /* Make sure text is readable everywhere */
  .text-white { color: #fff !important; }
  
  /* Remove gradient backgrounds */
  .bg-gradient-to-br, .bg-gradient-to-b {
    background: none !important;
  }
  
  /* Fun badges */
  .bg-red-100 { background-color: #fca5a5 !important; }
  .bg-amber-100 { background-color: #fcd34d !important; }
  .bg-green-100 { background-color: #86efac !important; }
  .bg-blue-100 { background-color: #93c5fd !important; }
  
  .text-red-800 { color: #7f1d1d !important; }
  .text-yellow-800, .text-amber-800 { color: #78350f !important; }
  .text-green-800 { color: #14532d !important; }
  .text-blue-800 { color: #1e3a8a !important; }
}
CSS_EOF
