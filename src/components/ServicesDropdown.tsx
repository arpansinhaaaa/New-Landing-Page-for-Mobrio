"use client";

const services = [
  { title: "KMP Migration" },
  { title: "AI Integration" },
  { title: "Performance & Stability" },
  { title: "MVP & Feature Development" },
  { title: "Compose Migration" },
  { title: "Team Mentoring" },
  { title: "Legacy Code Refactoring" },
  { title: "AI-augmented Workflows" },
  { title: "CI/CD & Release" },
  { title: "Mobile Architecture" }
];

interface ServicesDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ServicesDropdown({ isOpen, onClose }: ServicesDropdownProps) {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed bg-black border border-gray-800 shadow-2xl z-50"
      style={{
        width: '448px',
        height: '216px',
        borderRadius: '12px',
        borderWidth: '1px',
        transform: 'rotate(0deg)',
        opacity: 1,
        display: 'grid',
        gridTemplateRows: 'repeat(5, 1fr)',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '1px',
        backgroundColor: '#000000'
      }}
      onClick={(e) => e.stopPropagation()}
    >
      {services.slice(0, 10).map((service, index) => (
        <div
          key={index}
          className="flex items-center justify-center px-4 py-3 hover:bg-gray-900 transition-colors duration-200 cursor-pointer border border-gray-800"
          style={{
            borderRadius: index === 0 ? '12px 0 0 0' : 
                       index === 1 ? '0 12px 0 0' :
                       index === 8 ? '0 0 0 12px' :
                       index === 9 ? '0 0 12px 0' : '0'
          }}
          onClick={() => {
            console.log('Service clicked:', service.title);
            onClose();
          }}
        >
          <h4 
            className="text-white font-semibold text-sm text-center"
            style={{ fontFamily: 'Manrope, sans-serif' }}
          >
            {service.title}
          </h4>
        </div>
      ))}
    </div>
  );
}
