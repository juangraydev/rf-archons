import Image from 'next/image';

const RaceEmblemShowcase = ({ race }) => (
  <div className="relative flex items-center justify-center w-full min-h-72">
    <div
      className="absolute w-64 h-64 rounded-full blur-3xl opacity-40 transition-all duration-500"
      style={{ background: `radial-gradient(circle, ${race.accent}, transparent 70%)` }}
    /> 
    <Image
      src={race.image}
      alt={`${race.name} warrior`}
      sizes="(max-width: 1023px) calc(100vw - 32px), (max-width: 1279px) 50vw, 512px"
      className="relative w-full max-w-[512px] h-auto object-contain"
    />

    {/* <div
      className="absolute bottom-3 px-4 py-1 rounded-full text-[11px] font-rajdhani font-bold tracking-widest uppercase border backdrop-blur-md"
      style={{
        borderColor: `${race.accent}66`,
        backgroundColor: 'rgba(15, 9, 7, 0.9)',
        color: race.accent,
      }}
    >
      {race.id === 'bellato' ? 'MAU DIVISION' : race.id === 'cora' ? 'ANIMUS LEGION' : 'SIEGE ARTILLERY'}
    </div> */}
  </div>
);

export default RaceEmblemShowcase;
