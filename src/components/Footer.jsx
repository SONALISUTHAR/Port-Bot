export default function Footer() {
  return (
    <footer className="py-6 px-6 border-t border-[#3E3E42] bg-[#252526]">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono">
        <p className="syn-comment">
          {'// © '}{new Date().getFullYear()}{' Sonali Suthar — All rights reserved'}
        </p>
        <p className="text-[#858585]">
          <span className="syn-keyword">built with </span>
          <span className="syn-function">React.js</span>
          <span className="text-[#D4D4D4]"> + </span>
          <span className="syn-type">Tailwind CSS</span>
          <span className="syn-comment"> // v1.0.0</span>
        </p>
      </div>
    </footer>
  );
}
