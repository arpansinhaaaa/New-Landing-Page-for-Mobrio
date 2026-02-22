export default function ServiceCard({
  title,
  description,
  icon,
}: {
  title: string
  description: string
  icon: React.ReactNode
}) {
  return (
    <div className="relative group">
      {/* Card with exact specifications */}
      <div 
        className="relative flex flex-col items-center transition-all duration-300 mx-auto"
        style={{
          width: 'clamp(240px, 60vw, 293px)',
          height: 'clamp(280px, 70vw, 323px)',
          top: '20px',
          left: '20px',
          borderRadius: '24px',
          border: '1px solid #333333',
          paddingTop: 'clamp(25px, 6vw, 43px)',
          paddingRight: 'clamp(20px, 5vw, 36px)',
          paddingBottom: 'clamp(25px, 6vw, 43px)',
          paddingLeft: 'clamp(20px, 5vw, 36px)',
          gap: 'clamp(15px, 4vw, 22px)',
          background: 'linear-gradient(0deg, #0A0A0A, #0A0A0A), linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 255, 255, 0.2) 100%)',
          boxShadow: '0px -15px 40px 0px #00FFFF33 inset',
          opacity: '1',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'linear-gradient(0deg, #0A0A0A, #0A0A0A), linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 255, 255, 0.2) 100%)';
          e.currentTarget.style.border = '1px solid #00FFFFCC';
          e.currentTarget.style.boxShadow = '0px -15px 40px 0px #00FFFF33 inset, 0px 10px 40px 0px #00FFFF26';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'linear-gradient(0deg, #0A0A0A, #0A0A0A), linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 255, 255, 0.2) 100%)';
          e.currentTarget.style.border = '1px solid #333333';
          e.currentTarget.style.boxShadow = '0px -15px 40px 0px #00FFFF33 inset';
        }}
      >
        {/* Icon container with subtle glow */}
        <div className="relative flex items-center justify-center" style={{ width: '50px', height: '50px' }}>
          {/* Subtle glow background */}
          <div 
            className="absolute"
            style={{
              width: '50px',
              height: '50px',
              background: 'rgba(0, 255, 200, 0.15)',
              filter: 'blur(8px)',
              borderRadius: '50%',
            }}
          />
          {/* Icon */}
          <div className="relative z-10 flex items-center justify-center text-teal-400 text-4xl">
            {icon}
          </div>
        </div>

        {/* Title */}
        <h3 
          className="text-center font-semibold text-white"
          style={{
            fontFamily: 'Manrope',
            fontSize: 'clamp(16px, 4vw, 18px)',
            lineHeight: 'clamp(20px, 5vw, 22px)',
            textTransform: 'capitalize',
          }}
        >
          {title}
        </h3>

        {/* Description */}
        <p 
          className="text-center"
          style={{
            fontFamily: 'Manrope',
            fontWeight: '400',
            fontSize: 'clamp(10px, 2.5vw, 10px)',
            lineHeight: 'clamp(18px, 4vw, 24px)',
            color: '#D1D5DB',
          }}
        >
          {description}
        </p>

        {/* Button */}
        <button 
          className="flex justify-center items-center transition-all duration-200 hover:scale-105 whitespace-nowrap"
          style={{
            width: 'clamp(120px, 35vw, 144px)',
            height: 'clamp(35px, 8vw, 41px)',
            borderRadius: '100px',
            paddingTop: 'clamp(8px, 2vw, 10px)',
            paddingRight: 'clamp(60px, 15vw, 97px)',
            paddingBottom: 'clamp(8px, 2vw, 10px)',
            paddingLeft: 'clamp(60px, 15vw, 97px)',
            gap: '10px',
            background: '#FFFFFF',
            fontFamily: 'Manrope',
            fontWeight: '600',
            fontSize: 'clamp(12px, 3vw, 15px)',
            lineHeight: 'clamp(16px, 4vw, 20px)',
            color: '#000000',
            boxSizing: 'border-box',
            margin: '0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: '1',
            whiteSpace: 'nowrap',
            position: 'absolute',
            bottom: 'clamp(20px, 5vw, 43px)',
            left: '50%',
            transform: 'translateX(-50%)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#00FFFF';
            e.currentTarget.style.color = '#000000';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#FFFFFF';
            e.currentTarget.style.color = '#000000';
          }}
        >
          Learn More
        </button>
      </div>
    </div>
  )
}
