'use client'

interface PaginationBarProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function PaginationBar({ currentPage, totalPages, onPageChange }: PaginationBarProps) {
  return (
    <div className="flex items-center justify-center gap-2 py-2">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="w-8 h-8 rounded-full bg-cozy-card text-cozy-dark font-bold disabled:opacity-30 hover:bg-cozy-dark hover:text-white transition-all"
      >
        ‹
      </button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`w-8 h-8 rounded-full font-bold text-sm transition-all ${
            page === currentPage
              ? 'bg-cozy-dark text-white shadow-md'
              : 'bg-cozy-card text-cozy-dark hover:bg-cozy-dark/30'
          }`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="w-8 h-8 rounded-full bg-cozy-card text-cozy-dark font-bold disabled:opacity-30 hover:bg-cozy-dark hover:text-white transition-all"
      >
        ›
      </button>
    </div>
  );
}
