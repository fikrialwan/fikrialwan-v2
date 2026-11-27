const footerInfo = {
  name: 'Fikri Alwan Ramadhan',
  year: 2026,
};

export function Footer() {
  return (
    <footer className="text-mute text-sm text-center">
      <p>
        © {footerInfo.year} {footerInfo.name}. All rights reserved.
      </p>
      <p className="mt-1">
        Design reference and effects:{' '}
        <a className="font-bold text-ink" href="https://sakuga-vfx.vercel.app/gallery/" target="_blank" rel="noopener noreferrer">
          Sakuga VFX
        </a>{' '}
        by Justin Finkelman (
        <a href="https://github.com/finktheartist/sakuga-vfx" target="_blank" rel="noopener noreferrer">
          MIT
        </a>
        ).
      </p>
    </footer>
  );
}
